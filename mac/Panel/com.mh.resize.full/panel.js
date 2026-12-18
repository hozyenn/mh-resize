// MH Resize panel. Talks to jsx/engine.jsx inside Illustrator.
// Kept inside a function: Illustrator already has a global named `cep`, and names must not clash.
(function () {
const $ = (id) => document.getElementById(id);
const host = window.__adobe_cep__;
const NAMES = [['logo', 'Logo'], ['tagline', 'Tagline'], ['sub', 'Sub tagline'], ['main', 'Main object'], ['terms', 'T&Cs'], ['background', 'Background'], ['website', 'Website'], ['shop', 'CTA']];
const ROLES = [['picture', 'Other picture'], ['text', 'Text'], ['shade', 'Shading'], ['band', 'Colour band'], ['strip', 'Edge strip'], ['mark', 'Corner item'], ['decoration', 'Decoration'], ['detail', 'Detail'], ['skip', 'Leave out']];

let st = { on: MHR_EDITION.start.slice(), custom: [], rearrange: true, formats: ['pdf'], single: false, space: 'normal', logo: 1, useLogos: true, ppi: 72, clear: false, kashida: true, lines: 0, logoSize: null, tagSize: null, mainSize: null, parts: { shop: true, website: true }, bg: null, hi: null };
try { Object.assign(st, JSON.parse(localStorage.getItem(MHR_EDITION.store) || '{}')); } catch (e) { /* first run */ }
st.flip = st.mirror = false; st.logoSize = st.tagSize = st.mainSize = null; // made for one design, so never carried over to the next
const keep = () => { try { localStorage.setItem(MHR_EDITION.store, JSON.stringify(st)); } catch (e) { /* private mode */ } };
let roles = {}, pins = {}, logos = [], parts = {}, inDesign = null, openPin = '', rolesFor = '', busy = false, report = [], view = 'sizes', stale = false;
const PARTS = [['shop', 'CTA'], ['website', 'Website']], show1 = (k) => st.parts[k] !== false, wanted = () => ({ shop: show1('shop'), website: show1('website') });
const layout = () => ({ space: st.space, kashida: st.kashida !== false, lines: +st.lines || 0, flip: !!st.flip, mirror: !!st.mirror, logoSize: st.logoSize, tagSize: st.tagSize, mainSize: st.mainSize });
// What was chosen for one size alone, in Preview: { label: { variant, logo } }.
let picks = {};

// Run a function of the engine and get its answer back.
function call(name, arg) {
  return new Promise((ok, no) => {
    const a = arg === undefined ? '' : JSON.stringify(arg).replace(/[\u007f-\uffff]/g, (c) => '\\u' + ('0000' + c.charCodeAt(0).toString(16)).slice(-4));
    // If the engine cannot start, say why instead of staying silent.
    const fail = `'{"ok":false,"error":"The engine could not start: ' + String(e.message || e).replace(/[^ -~]|["\\\\]/g, ' ') + ' (line ' + (e.line || 0) + ')"}'`;
    host.evalScript(`var MHR_reply; try { ${loadEngine()}MHR_reply = MHR.${name}(${a}); } catch (e) { MHR_reply = ${fail}; } MHR_reply;`, (r) => {
      let v; try { v = JSON.parse(r); } catch (e) { return no(new Error('Illustrator did not answer. Close any open dialog and try again.')); }
      if (v.ok) ok(v.data); else no(new Error(v.error));
    });
  });
}
// Load the engine ourselves if Illustrator has not done it.
function loadEngine() {
  try {
    const p = decodeURIComponent(host.getSystemPath('extension')).replace(/^file:\/\/(\/(?=[A-Za-z]:))?/, '');
    // Both editions can be installed, and Illustrator may share one engine between them.
    return `if (typeof MHR === "undefined" || typeof MHR_EDITION === "undefined" || MHR_EDITION.id !== "${MHR_EDITION.id}") $.evalFile(${JSON.stringify(p + '/jsx/engine.jsx')}); `;
  } catch (e) { return ''; }
}
// Windows paths come with a drive letter and back slashes.
function fileUrl(p) { p = p.replace(/\\/g, '/'); return 'file://' + (p[0] === '/' ? '' : '/') + encodeURI(p).replace(/#/g, '%23'); }
function node(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
function say(t, bad) { $('status').textContent = t; $('status').className = bad ? 'bad' : ''; }

const customSize = MHR_custom;
const PRESET = MHR_list();
const sizes = () => PRESET.concat(st.custom.map((c) => Object.assign(customSize(c), { custom: c })));
// Shown above the rows. Groups without an entry show their own name.
const HEADS = Object.assign({ Custom: 'Over 300 cm is drawn at 1:10' }, MHR_EDITION.heads);
const svg = (d, cls) => { const t = document.createElement('template'); t.innerHTML = `<svg viewBox="0 0 16 16"${cls ? ` class="${cls}"` : ''}><path d="${d}"/></svg>`; return t.content.firstChild; };
// The artboard's true proportions, fitted into a small box.
function shapeOf(w, h) {
  const box = node('span', 'shape'), i = node('i'), k = Math.min(30 / w, 20 / h);
  i.style.width = Math.max(3, Math.round(w * k)) + 'px'; i.style.height = Math.max(3, Math.round(h * k)) + 'px';
  box.append(i); return box;
}
const isOn = (s) => st.on.includes(s.label);
let query = ''; // what is typed in the search box; it looks through every tab
const PLACE = Object.assign({ Custom: 'Your own sizes' }, MHR_EDITION.find);

function show(v) {
  if (view === 'preview' && v !== 'preview' && !busy) call('previewEnd').catch(() => {});
  view = v;
  $(v === 'preview' ? 'pvLook' : 'settings').prepend($('look')); $('more').hidden = v === 'preview'; document.querySelector('footer').classList.toggle('plain', v === 'preview'); $('settings').hidden = v === 'preview' || $('more').getAttribute('aria-expanded') !== 'true';
  document.querySelectorAll('[data-view]').forEach((n) => { n.hidden = n.dataset.view !== v; });
  document.querySelectorAll('#views button').forEach((b) => b.setAttribute('aria-selected', b.dataset.v === v));
  document.querySelector('main').scrollTop = 0;
  count();
  if (v === 'preview') openPreview();
}
function drawTabs() {
  const root = $('tabs'), names = [...new Set(PRESET.map((s) => s.tab)), 'Custom']; root.textContent = '';
  root.classList.toggle('long', names.join('').length > 42); // long names go on two rows
  if (!names.includes(st.tab)) st.tab = names[0];
  for (const t of names) {
    const b = node('button', sizes().some((s) => s.tab === t && isOn(s)) ? 'has' : '', t === 'Custom' ? '+' : t);
    if (t === 'Custom') { b.title = 'Custom size'; b.setAttribute('aria-label', 'Custom size'); }
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', t === st.tab);
    b.onclick = () => { st.tab = t; keep(); drawSizes(); document.querySelector('main').scrollTop = 0; };
    root.append(b);
  }
}
function drawSizes() {
  drawTabs();
  const finding = !!MHR_plain(query);
  $('tabs').hidden = finding; $('top').classList.toggle('finding', finding); $('qx').hidden = !query;
  $('custom').hidden = finding || st.tab !== 'Custom';
  const root = $('sizes'); root.textContent = '';
  const list = sizes().filter((s) => (finding ? MHR_found(s, query) : s.tab === st.tab));
  if (!list.length && finding) root.append(node('div', 'empty', 'No size found. Try a name, such as story, or a measurement, such as 1080.'));
  else if (!list.length) root.append(node('div', 'empty', 'Add a size in pixels or centimetres. The name is optional.'));
  for (const g of [...new Set(list.map((s) => s.group))]) {
    const mine = list.filter((s) => s.group === g), head = node('div', 'head'), all = node('button', 'text'), rows = node('div', 'rows');
    const label = () => { all.textContent = mine.every(isOn) ? 'None' : 'All'; };
    all.setAttribute('aria-label', 'Select all or none: ' + g);
    all.onclick = () => { const off = mine.every(isOn), names = mine.map((s) => s.label); st.on = st.on.filter((l) => !names.includes(l)).concat(off ? [] : names); keep(); drawSizes(); };
    label(); head.append(node('span', '', (finding ? PLACE[g] : HEADS[g]) || g)); if (mine.length > 1) head.append(all);
    for (const s of mine) {
      const t = node('button', 'row'), size = `${s.w}x${s.h}`, plain = !s.title && (s.name === size || !!s.custom);
      t.append(shapeOf(s.w, s.h), node('span', 'name', plain ? s.dim : (s.title || s.name.replace(' ' + size, ''))));
      if (!plain) t.append(node('span', 'dim', s.dim));
      t.append(svg('M3 8.5l3.5 3.5L13 4.5', 'tick'));
      t.setAttribute('aria-pressed', isOn(s));
      t.onclick = () => { st.on = isOn(s) ? st.on.filter((x) => x !== s.label) : st.on.concat(s.label); t.setAttribute('aria-pressed', isOn(s)); keep(); label(); drawTabs(); count(); };
      if (s.custom) {
        const x = node('span', 'x', '\u00d7'); x.title = 'Remove this size';
        x.onclick = (e) => { e.stopPropagation(); st.custom = st.custom.filter((c) => c !== s.custom); st.on = st.on.filter((l) => l !== s.label); keep(); drawSizes(); };
        t.append(x);
      }
      rows.append(t);
    }
    root.append(head, rows);
  }
  count();
}
// The files one run makes: one for all, or one for each tab or size title. [{ name, sizes }]
function filesFor(list) {
  const by = st.split === 'tab' ? (s) => s.tab : (st.split === 'title' ? (s) => s.group : () => ''), out = [];
  for (const s of list) { const k = by(s), f = out.find((x) => x.name === k); if (f) f.sizes.push(s); else out.push({ name: k, sizes: [s] }); }
  return out;
}
function drawSplit(list) {
  $('splitBox').hidden = view === 'result' || new Set(list.map((s) => s.group)).size < 2; if ($('splitBox').hidden) return;
  $('split').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === (st.split || 'one')));
  const names = filesFor(list).map((f) => f.name), n = names.length;
  $('splitNote').textContent = st.split === 'tab' || st.split === 'title' ? `${n} file${n > 1 ? 's' : ''}: ${n > 4 ? names.slice(0, 3).join(', ') + ` and ${n - 3} more` : names.join(', ')}` : '';
}
const chosen = () => sizes().filter((s) => st.on.includes(s.label));
function count() {
  const n = chosen().length;
  const ready = view === 'result' ? report.filter((r) => r.board >= 0).length : 0, many = (k) => `${k} artboard${k > 1 ? 's' : ''}`;
  // In Result the main button exports; everywhere else it creates.
  $('export').hidden = !ready; $('go').dataset.does = ready ? 'export' : 'create';
  if (ready) { $('go').disabled = busy || !st.formats.length; $('go').textContent = st.formats.length ? `Export ${many(ready)}` : 'Choose a file format'; }
  const made = filesFor(chosen()).length; drawSplit(chosen());
  if (!ready) { $('go').disabled = !n || busy; $('go').textContent = n ? `Create ${many(n)}${made > 1 ? ` in ${made} files` : ''}` : 'Choose a size'; }
  $('none').disabled = !st.on.length || busy;
  $('apply').hidden = !stale || !report.some((r) => r.board >= 0); $('apply').disabled = busy;
}
// A size slider: 100% is the widest that fits. On Auto it shows the size the tool gives in the previewed size.
const percent = (v) => Math.round(v * 100) + '%';
function setSize(id, part) {
  const r = $(id), b = r.nextElementSibling, v = st[id], now = pv.data && pv.data.sizes ? pv.data.sizes[part] : null;
  r.value = Math.round((v != null ? v : (now != null ? now : 0.8)) * 100); b.textContent = v != null ? percent(v) : 'Auto'; b.disabled = v == null; r.classList.toggle('auto', v == null);
}
// The tagline fits the width differently in 1, 2 or 3 lines, with or without kashida. So each of these starts
// on Auto with its own scale, and gets its own scale back when it is chosen again.
let tagSizes = {};
function fitTagline(change) {
  const key = () => `${+st.lines || 0} ${st.kashida !== false}`;
  tagSizes[key()] = st.tagSize; change(); const was = tagSizes[key()]; st.tagSize = was === undefined ? null : was;
}
function drawSettings() {
  const word = { tight: 'Tight', normal: 'Normal', airy: 'Airy' }[st.space];
  $('sum').textContent = `${word} spacing${st.logoSize != null ? `, logo ${percent(st.logoSize)}` : ''}${st.tagSize != null ? `, tagline ${percent(st.tagSize)}` : ''}${st.mainSize != null ? `, main object ${percent(st.mainSize)}` : ''}${+st.lines ? `, ${st.lines} line${+st.lines > 1 ? 's' : ''}` : ''}${st.flip || st.mirror ? ', flipped' : ''}${st.rearrange ? '' : ', no rearranging'}${st.kashida === false ? ', no kashida' : ''}`;
  for (const id of ['space', 'lines']) $(id).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === String(st[id])));
  $('flip').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', !!st[b.dataset.v]));
  setSize('logoSize', 'logo'); setSize('tagSize', 'tagline'); setSize('mainSize', 'main');
  $('formats').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', st.formats.includes(b.dataset.v)));
  $('files').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.v === 'all') === st.single));
  const vector = st.formats.some((f) => f === 'pdf' || f === 'ai'), image = st.formats.some((f) => f === 'png' || f === 'jpg');
  $('filesRow').hidden = !vector;
  const png = st.formats.includes('png'), jpg = st.formats.includes('jpg');
  $('ppiRow').hidden = !image; $('backRow').hidden = !png;
  $('ppi').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v === +st.ppi));
  $('back').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.v === 'clear') === !!st.clear));
  const hints = [];
  if (vector && image && st.single) hints.push('PNG and JPG are always one per size.');
  if (vector && st.single && report.some((r) => r.file)) hints.push('PDF and AI: one file for each title.');
  if (image) hints.push(pixelHint());
  if (png && st.clear) hints.push(`Transparent where the design leaves the artboard empty.${jpg ? ' JPG is always on white.' : ''}`);
  $('exportNote').textContent = hints.join(' ');
}

async function refresh() {
  if (busy) return;
  try {
    const d = await call('info');
    $('doc').firstElementChild.textContent = d.doc; $('doc').lastElementChild.textContent = `${d.w}\u00d7${d.h}`; $('doc').title = `${d.doc}, artboard ${d.artboard}`;
    const key = d.doc + '|' + d.artboard + '|' + d.w + 'x' + d.h;
    if (key !== rolesFor) { roles = {}; pins = {}; picks = {}; st.flip = st.mirror = false; st.logoSize = st.tagSize = st.mainSize = null; tagSizes = {}; drawSettings(); openPin = ''; rolesFor = key; $('map').textContent = ''; if (view === 'layers') readMap(); }
  } catch (e) { $('doc').firstElementChild.textContent = e.message; $('doc').lastElementChild.textContent = ''; }
}
const SPOTS = [['tl', 'Top left'], ['tc', 'Top centre'], ['tr', 'Top right'], ['ml', 'Middle left'], ['mc', 'Centre'], ['mr', 'Middle right'], ['bl', 'Bottom left'], ['bc', 'Bottom centre'], ['br', 'Bottom right']];
async function readMap() {
  if (busy) return;
  const root = $('map');
  try {
    const d = await call('map', { roles, pins });
    root.textContent = ''; inDesign = d.items.map((it) => it.role); drawParts();
    for (const it of d.items) {
      const row = node('div', 'row' + (roles[it.id] ? ' mine' : '') + ((it.role === 'shop' || it.role === 'website') && !show1(it.role) ? ' off' : '')), sel = node('select'), name = node('button', 'name', it.name);
      row.dataset.id = it.id; name.title = 'Select in Illustrator: ' + it.name; sel.setAttribute('aria-label', 'Role of ' + it.name);
      name.onclick = () => call('pick', { id: it.id, roles, pins }).then(() => say(''), (e) => say(e.message, true));
      for (const [v, l] of NAMES) { const o = node('option', '', l); o.value = v; o.selected = v === it.role; sel.append(o); }
      const more = node('optgroup'); more.label = 'Other';
      for (const [v, l] of ROLES) { if (v === 'detail' && it.role !== 'detail') continue; const o = node('option', '', l); o.value = v; o.selected = v === it.role; more.append(o); }
      sel.append(more);
      sel.onchange = () => {
        roles[it.id] = sel.value; say(sel.value === 'tagline' && !it.live ? 'This text is outlined or grouped, so its lines stay as they are.' : ''); readMap();
      };
      row.append(name, sel); root.append(row);
      // Backgrounds and bands always fill the artboard, so there is nothing to pin.
      if (['background', 'shade', 'strip', 'band', 'skip'].includes(it.role)) { row.append(node('span', 'pin')); continue; }
      const at = SPOTS.findIndex((x) => x[0] === it.pin), pin = node('button', 'pin' + (at < 0 ? ' free' : '')), i = node('i');
      i.style.setProperty('--x', at % 3); i.style.setProperty('--y', Math.floor(at / 3)); pin.append(i);
      pin.title = at < 0 ? 'Pin to a position' : 'Pinned: ' + SPOTS[at][1]; pin.setAttribute('aria-label', pin.title + ', ' + it.name);
      pin.setAttribute('aria-expanded', openPin === it.id);
      pin.onclick = () => { openPin = openPin === it.id ? '' : it.id; readMap(); };
      row.append(pin);
      if (openPin !== it.id) continue;
      const box = node('div', 'spots'), board = node('div', 'board'), free = node('button', 'soft', 'Let it move');
      for (const [v, l] of SPOTS) {
        const b = node('button'); b.title = l; b.setAttribute('aria-label', l); b.setAttribute('aria-pressed', v === it.pin);
        b.onclick = () => { pins[it.id] = v; openPin = ''; readMap(); }; board.append(b);
      }
      free.disabled = at < 0; free.hidden = at < 0; free.onclick = () => { pins[it.id] = 'auto'; openPin = ''; readMap(); };
      box.append(board, at < 0 ? node('span', 'dim', 'Keeps this spot in every size') : free); root.append(box);
    }
    picked = ''; follow();
    if (!d.items.length) root.append(node('div', 'empty', 'Nothing visible on this artboard.'));
    else if (logos.length && st.useLogos && !d.brand) say('To swap the logo, set the logo in this design to "Logo".');
    if (d.bad && d.bad.length) say(d.bad.length + (d.bad.length === 1 ? ' object' : ' objects') + ' could not be read in full: ' + d.bad.slice(0, 3).join(', '), true);
  } catch (e) { root.textContent = ''; root.append(node('div', 'empty', e.message)); say('This design could not be read: ' + e.message, true); }
}

// ---- what is selected in Illustrator lights up in the list ----
// Illustrator does not tell panels about a new selection, so the panel asks, only while this list is open.
let picked = '', asking = false;
async function follow() {
  if (view !== 'layers' || busy || asking || document.hidden) return;
  asking = true;
  try {
    const ids = (await call('selected')).ids, now = ids.join();
    if (now !== picked) {
      picked = now; let first = null;
      document.querySelectorAll('#map > .row').forEach((r) => { const on = ids.includes(r.dataset.id); r.classList.toggle('picked', on); if (on && !first) first = r; });
      if (first) first.scrollIntoView({ block: 'nearest' });
    }
  } catch (e) { /* a dialog is open, or there is no design: ask again later */ }
  asking = false;
}
setInterval(follow, 500);

// ---- CTA and website: shown or not, from the design or from a file of their own ----
function drawParts() {
  const root = $('parts'); root.textContent = '';
  for (const [k, word] of PARTS) {
    const row = node('div', 'part'), pick = node('label'), box = node('input'), p = parts[k], art = node('span', 'from');
    box.type = 'checkbox'; box.checked = show1(k); box.onchange = () => togglePart(k);
    pick.append(box, ' ' + word);
    if (p) { const w = thumb(p); w.title = p.name; art.append(w); }
    else art.textContent = inDesign ? (inDesign.includes(k) ? 'In design' : 'None') : '';
    const sel = node('button', 'text', 'Selection'), up = node('button', 'text', 'Upload');
    sel.title = `Save the artwork selected in Illustrator as your ${word}`; up.title = `Choose a file with your ${word}`;
    sel.onclick = () => savePart(k, 'selection'); up.onclick = () => savePart(k, 'file');
    row.append(pick, art);
    if (p) { const x = node('button', 'icon'); x.append(svg('M4.5 4.5l7 7M11.5 4.5l-7 7')); x.title = `Remove this ${word}`; x.setAttribute('aria-label', x.title); x.onclick = () => savePart(k, 'none'); row.append(x); }
    row.append(sel, up); root.append(row);
  }
  $('pvParts').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', show1(b.dataset.v)));
}
function togglePart(k) {
  st.parts = Object.assign({}, st.parts, { [k]: !show1(k) }); keep(); drawParts();
  if (view === 'layers') readMap(); else preview();
}
async function savePart(kind, from) {
  if (busy) return;
  const word = PARTS.find((p) => p[0] === kind)[1];
  busy = true; count(); say(from === 'none' ? '' : `Saving the ${word}\u2026`);
  try {
    const d = await call('savePart', { kind, from }); parts = d.parts;
    if (from !== 'none' && !d.cancelled) st.parts = Object.assign({}, st.parts, { [kind]: true });
    keep(); say(d.cancelled || from === 'none' ? '' : `${word} saved. It is used in every size.`);
  } catch (e) { say(e.message, true); }
  busy = false; count(); drawParts();
}
// Shown on white or dark, whichever its own colours stand out from.
function thumb(l) {
  const lum = l.colors.reduce((t, c) => t + (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) * c[3], 0) / (l.colors.reduce((t, c) => t + c[3], 0) || 1);
  const art = node('div', 'art' + (l.colors.length && lum > 170 ? ' night' : '')), img = node('img');
  img.alt = l.name; img.src = fileUrl(l.image); img.onerror = () => { art.textContent = l.ratio > 2 ? 'Wide' : (l.ratio < 0.8 ? 'Tall' : 'Compact'); };
  art.append(img); return art;
}

// ---- saved logo versions ----
// A menu with every saved version; Auto lets the panel choose.
function logoMenu(r, fixed, choose, label) {
  const menu = node('select', 'logoMenu'), add = (v, t) => { const o = node('option', '', t); o.value = v; menu.append(o); };
  const names = r.logoNames || [], word = (l) => (LOGO_USES.find((u) => u[0] === l.kind) || [0, 'Logo'])[1];
  add('', `Auto: ${names[r.logo] ? word(names[r.logo]) : r.logoName}`);
  names.forEach((l, n) => add(n, `${word(l)} \u2013 ${l.name}`));
  menu.value = fixed ? String(r.logo) : ''; menu.setAttribute('aria-label', label);
  menu.onchange = () => choose(menu.value === '' ? null : +menu.value);
  return menu;
}
const LOGO_USES = [['tight', 'Logo wide'], ['tall', 'Logo Vertical'], ['normal', 'Logo Normal']];
function drawLogos() {
  const root = $('logos'); root.textContent = '';
  $('logoUse').hidden = !logos.length; $('useLogos').checked = st.useLogos;
  if (!logos.length) root.append(node('span', '', 'Upload your logo versions once. Each artboard then gets the one that fits its shape and background.'));
  $('logoHint').hidden = !logos.length;
  for (const l of logos) {
    const box = node('div', 'mark'), art = thumb(l), x = node('button', 'x', '\u00d7');
    x.title = 'Remove'; x.setAttribute('aria-label', 'Remove ' + l.name);
    x.onclick = () => saveLogos('removeLogo', l.id);
    const use = node('select'); use.setAttribute('aria-label', 'Use ' + l.name + ' for');
    for (const [v, t] of LOGO_USES) { const o = node('option', '', t); o.value = v; o.selected = v === l.kind; use.append(o); }
    use.onchange = () => saveLogos('logoUse', { id: l.id, use: use.value });
    box.append(art, use, node('span', 'name', l.name), x); box.title = l.name; root.append(box);
  }
}
async function saveLogos(name, arg) {
  if (busy) return;
  busy = true; count(); say(name === 'addLogos' ? 'Saving the logo\u2026' : '');
  try { const d = await call(name, arg), n = d.logos.length - logos.length; logos = d.logos; for (const k in picks) delete picks[k].logo; say((d.problems || []).join(' ') || (n > 0 ? `${n} logo version${n > 1 ? 's' : ''} saved.` : '')); }
  catch (e) { say(e.message, true); }
  busy = false; count(); drawLogos();
}

// ---- preview: the real result for one size, made in a temporary document ----
let pv = { label: '', now: false, again: '', data: null, free: true };
const sized = ({ label, w, h, print, inset, insetName, range, bottom, free }) => ({ label, w, h, print, inset, insetName, range, bottom, free });
function openPreview() {
  const list = chosen(), pick = $('pvSize'); pick.textContent = '';
  for (const s of list) { const o = node('option', '', s.label.replace(' (1-10)', '')); o.value = s.label; pick.append(o); }
  if (!list.some((s) => s.label === pv.label)) { pv.label = list.length ? list[0].label : ''; pv.data = null; }
  pick.value = pv.label; $('pvPick').hidden = !list.length;
  drawPreview();
  if (list.length) preview('fresh');
}
function drawPreview(wrong) {
  const s = chosen().find((x) => x.label === pv.label), d = pv.data && s && pv.data.label === s.label ? pv.data : null, own = picks[pv.label] || {};
  $('pvBoard').hidden = !d; $('pvEmpty').hidden = !!d && !wrong; $('pvOwn').hidden = !d || !(d.logos > 1 || Object.keys(own).length); if (!d) { $('pvPrev').hidden = $('pvNext').hidden = true; $('pvTurn').textContent = ''; }
  $('pvEmpty').textContent = wrong || (s ? 'Making the preview\u2026' : 'Choose at least one size in Sizes to see it here.');
  $('pvFree').textContent = pv.free ? 'Hide the safe area' : 'Show the safe area'; $('pvFree').setAttribute('aria-pressed', pv.free); $('pvFree').hidden = !d || !d.free;
  const notes = $('pvNotes'); notes.textContent = '';
  if (!d) return;
  const k = Math.min(($('pvStage').clientWidth - 84) / d.w, Math.max(150, Math.min(300, document.querySelector('main').clientHeight * 0.45)) / d.h), board = $('pvBoard'), g = $('pvGuide'), part = (v) => v * 100 + '%';
  board.style.width = Math.round(d.w * k) + 'px'; board.style.height = Math.max(2, Math.round(d.h * k)) + 'px';
  g.hidden = !d.free || !pv.free;
  if (d.free) { g.style.left = part(d.free.l / d.w); g.style.top = part(d.free.t / d.h); g.style.right = part(d.free.r / d.w); g.style.bottom = part(d.free.b / d.h); }
  const middle = !['beside', 'other side', 'columns', 'split'].includes(d.mode);
  if (st.flip && middle && d.mode !== 'same' && d.mode !== 'keep') notes.append(node('div', '', 'The copy is in the middle here, so Sides changes little. Picture flips the photo.'));
  if (st.mirror && !d.picture) notes.append(node('div', '', 'There is no background photo to flip.'));
  if (+st.lines && !d.lineCounts.includes(+st.lines)) notes.append(node('div', '', d.lineCounts.length ? `This tagline cannot be set in ${st.lines} lines.` : 'Lines need a live tagline. Outlined or grouped text stays as it is.'));
  for (const n of d.notes.slice(0, 3)) notes.append(node('div', '', n));
  const set = (key, v) => { const p = Object.assign({}, own, { [key]: v }); if (v === null) delete p[key]; if (Object.keys(p).length) picks[pv.label] = p; else delete picks[pv.label]; preview(); };
  // The arrows on both sides of the picture go through the layouts for this size.
  const n = d.variants, slide = (by) => set('variant', (d.variant + by + n) % n);
  $('pvPrev').hidden = $('pvNext').hidden = !(n > 1); $('pvPrev').onclick = () => slide(-1); $('pvNext').onclick = () => slide(1);
  $('pvTurn').textContent = n > 1 ? `Layout ${d.variant + 1} of ${n}` : '';
  const lg = $('pvLogo'); lg.hidden = !(d.logos > 1); while (lg.children.length > 1) lg.lastElementChild.remove();
  if (d.logos > 1) lg.append(logoMenu(d, own.logo != null, (v) => set('logo', v), 'Logo for this size'));
  $('pvReset').hidden = !Object.keys(own).length;
  setSize('logoSize', 'logo'); setSize('tagSize', 'tagline'); setSize('mainSize', 'main');
}
async function preview(how) {
  if (view !== 'preview') return;
  if (pv.now || busy) { pv.again = how === 'fresh' || pv.again === 'fresh' ? 'fresh' : 'yes'; return; }
  const s = chosen().find((x) => x.label === pv.label);
  if (!s) return;
  let wrong = '';
  if (how === 'fresh') await refresh();
  pv.now = busy = true; pv.again = ''; count(); $('pvStage').classList.add('wait'); say('');
  try {
    const logo = st.useLogos && logos.length > 0, key = JSON.stringify([rolesFor, roles, pins, logo && logos.map((l) => [l.id, l.kind]), wanted(), PARTS.map(([k]) => parts[k] && parts[k].id)]);
    const d = await call('preview', { size: sized(s), pick: picks[s.label] || {}, key, fresh: how === 'fresh', roles, pins, logos: logo, parts: wanted(), rearrange: st.rearrange, layout: layout() });
    // Swap the picture only once it has loaded, so the old one stays until then.
    const url = fileUrl(d.image); await new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = url; });
    $('pvImg').src = url; pv.data = d;
  } catch (e) { wrong = e.message; pv.data = null; }
  pv.now = busy = false; $('pvStage').classList.remove('wait'); count();
  if (view !== 'preview') { call('previewEnd').catch(() => {}); return; }
  if (pv.again) preview(pv.again); 
  drawPreview(wrong);
}
// A setting changed: show it, and offer it to finished artboards.
function changed() { stale = true; keep(); drawSettings(); count(); preview(); }
$('pvSize').onchange = () => { pv.label = $('pvSize').value; drawPreview(); preview(); };
$('pvReset').onclick = () => { delete picks[pv.label]; preview(); };
$('pvParts').querySelectorAll('button').forEach((b) => { b.onclick = () => togglePart(b.dataset.v); });
$('pvFree').onclick = () => { pv.free = !pv.free; drawPreview(); };
window.addEventListener('resize', () => { if (view === 'preview' && !pv.now) drawPreview(); });
window.addEventListener('unload', () => { if (view === 'preview') try { host.evalScript('MHR.previewEnd()'); } catch (e) { /* closing anyway */ } });

async function run() {
  if (busy) return;
  await refresh();
  busy = true; report = []; stale = false; count();
  const list = chosen(); let done = 0, failed = '';
  $('bar').hidden = false; $('bar').firstElementChild.style.width = '0';
  try {
    say('Reading the design\u2026');
    const groups = filesFor(list), common = { roles, pins, logos: st.useLogos && logos.length > 0, parts: wanted(), rearrange: st.rearrange, layout: layout() };
    for (const [k, g] of groups.entries()) {
      const b = await call('begin', Object.assign({ sizes: g.sizes.map((s) => Object.assign(sized(s), { pick: picks[s.label] || {} })), file: g.name, more: k > 0 }, common));
      if (b.missed.length && !k) report.push({ label: 'Not copied', board: -1, notes: b.missed });
      for (const [i, s] of g.sizes.entries()) {
        say(`${s.label} (${done + 1} of ${list.length})`);
        report.push(Object.assign(await call('make', i), { file: k, title: groups.length > 1 ? g.name : '' })); done++;
        $('bar').firstElementChild.style.width = (100 * done / list.length) + '%';
      }
      if (k < groups.length - 1) await call('finish');
    }
  } catch (e) { failed = e.message; }
  try { await call('finish'); } catch (e) { failed = failed || e.message; }
  busy = false; $('bar').hidden = true; count();
  showReport(); show('result');
  if (failed) say(`Stopped after ${done} of ${list.length}: ${failed}`, true);
  else { const f = filesFor(list).length; say(`${done} artboard${done > 1 ? 's' : ''} created${f > 1 ? ` in ${f} files` : ''}. Check them, then export.`); }
  // The new document is now in front, so read the header again.
  refresh();
}
// What the chosen resolution means in pixels, for the first artboard in the list.
function pixelHint() {
  const all = sizes(), s = report.map((r) => all.find((x) => x.label === r.label)).find(Boolean);
  if (+st.ppi === 72 && !(s && s.print)) return '72 ppi keeps the exact pixel size.';
  if (!s) return '';
  const k = st.ppi / 72, px = (v) => Math.round(v * k).toLocaleString('en-US');
  return `${s.print ? s.dim : s.dim + ' px'} is saved as ${px(s.w)}\u00d7${px(s.h)} px.`;
}
async function exportFiles() {
  if (busy) return;
  busy = true; count(); let files = 0, failed = '', notes = [], into = '';
  try {
    say('Choose a folder\u2026');
    const t = await call('exportStart', { formats: st.formats, single: st.single, ppi: +st.ppi, clear: !!st.clear });
    if (t.cancelled) { busy = false; count(); say(''); return; }
    notes = t.problems; into = t.folder; $('bar').hidden = false; $('bar').firstElementChild.style.width = '0';
    for (let i = 0; i < t.steps.length; i++) {
      say(`Saving ${t.steps[i]} (${i + 1} of ${t.steps.length})`);
      const d = await call('exportStep', i); files += d.files; notes = notes.concat(d.notes);
      $('bar').firstElementChild.style.width = (100 * (i + 1) / t.steps.length) + '%';
    }
  } catch (e) { failed = e.message; }
  try { await call('exportEnd'); } catch (e) { /* nothing left to tidy */ }
  busy = false; $('bar').hidden = true; count();
  const saved = `${files} file${files === 1 ? '' : 's'} saved${into ? ` in \u201c${into}\u201d` : ''}.`;
  if (failed) say(`Export stopped, ${saved} ${failed}`, true); else say([saved].concat(notes).join(' '), notes.length > 0);
}
// Lay out finished artboards again without making a new file.
async function redo(list, step, logo, lines, flip) {
  if (busy) return;
  busy = true; count(); let failed = '';
  for (const r of list) {
    say(`Updating ${r.label}`);
    try { Object.assign(r, await call('redo', { file: r.file, board: r.board, variant: (r.variant + step + r.variants) % r.variants, layout: layout(), logo: logo !== undefined ? logo : (r.logoFixed ? r.logo : null), lines: lines !== undefined ? lines : (r.linesFixed ? r.lines : null), flip: flip ? flip.flip : (r.own || {}).flip, mirror: flip ? flip.mirror : (r.own || {}).mirror, show: list.length === 1 })); }
    catch (e) { failed = e.message; break; }
    if (flip) r.own = flip;
  }
  busy = false; if (!step && !failed) stale = false;
  count(); showReport();
  if (failed) say(failed, true); else say(`Updated. Undo in Illustrator with ${/Win/.test(navigator.platform) ? 'Ctrl' : 'Cmd'}+Z.`);
}
function showReport() {
  const root = $('reportList'), warn = report.filter((r) => r.notes.length).length, all = sizes();
  root.textContent = ''; $('reportHead').hidden = !report.length; drawSettings();
  if (!report.length) { root.append(node('div', 'empty', 'Your artboards are listed here once you create them.')); return; }
  $('reportSum').textContent = warn ? `${warn} of ${report.length} worth checking` : 'All artboards look fine';
  for (const r of report) {
    const line = node('div', 'res'), left = node('div', 'main'), b = node('button', 'row'), s = all.find((x) => x.label === r.label);
    b.append(s ? shapeOf(s.w, s.h) : node('span', 'shape'), node('span', 'name', r.label.replace(' (1-10)', ''))); b.title = r.label;
    // Artboards in several files: a heading for each file, which brings it to the front.
    if (r.title && !report.some((x, i) => x.file === r.file && x.board >= 0 && i < report.indexOf(r))) {
      const h = node('div', 'head'), o = node('button', 'text', 'Show file'); o.setAttribute('aria-label', 'Show the file ' + r.title);
      o.onclick = () => call('show', { file: r.file, board: 0 }).catch((e) => say(e.message, true)); h.append(node('span', '', r.title), o); root.append(h);
    }
    if (r.board >= 0) b.onclick = () => call('show', { file: r.file, board: r.board }).catch((e) => say(e.message, true)); else b.disabled = true;
    left.append(b);
    for (const n of r.notes.slice(0, 3)) left.append(node('div', 'notes', n));
    if (r.notes.length > 3) { const m = node('div', 'notes', `and ${r.notes.length - 3} more`); m.title = r.notes.slice(3).join('\n'); left.append(m); }
    const step = (d, n, t) => { const x = node('button', 'icon'); x.append(svg(d)); x.title = t; x.setAttribute('aria-label', `${t} for ${r.label}`); x.onclick = n; return x; };
    if (r.logos > 1) {
      const swap = node('div', 'flip swap'); swap.append(logoMenu(r, r.logoFixed, (v) => redo([r], 0, v), `Logo for ${r.label}`)); left.append(swap);
    }
    if ((r.lineCounts || []).length > 1) {
      const swap = node('div', 'flip swap'), c = r.lineCounts, at = Math.max(0, c.indexOf(r.lines)), go = (n) => () => redo([r], 0, undefined, c[(at + n + c.length) % c.length]);
      swap.append(step('M10 4L6 8l4 4', go(-1), 'Fewer lines'), node('span', '', r.lines === 1 ? '1 line' : `${r.lines} lines`), step('M6 4l4 4-4 4', go(1), 'More lines'));
      if (r.linesFixed) { const a = node('button', 'text', 'Auto'); a.title = 'Let the panel choose again'; a.onclick = () => redo([r], 0, undefined, null); swap.append(a); }
      left.append(swap);
    }
    line.append(left);
    // Flip one artboard: the copy changes sides, or the photo does where the copy is in the middle.
    const sided = ['beside', 'other side', 'columns', 'split', 'same', 'keep'].includes(r.mode);
    if (r.board >= 0 && (sided || r.picture)) {
      const own = sided ? { flip: !r.flip, mirror: r.mirror } : { flip: r.flip, mirror: !r.mirror }, x = step('M8 2v12M6 4.5L2 12h4zM10 4.5L14 12h-4z', () => redo([r], 0, undefined, undefined, own), sided ? 'Flip sides' : 'Flip the photo');
      x.classList.add('turn'); x.setAttribute('aria-pressed', sided ? !!r.flip : !!r.mirror); line.append(x);
    }
    if (r.variants > 1) {
      const flip = node('div', 'flip');
      flip.append(step('M10 4L6 8l4 4', () => redo([r], -1), 'Previous layout'), node('span', '', `${r.variant + 1} of ${r.variants}`), step('M6 4l4 4-4 4', () => redo([r], 1), 'Next layout'));
      line.append(flip);
    }
    root.append(line);
  }
}

$('refresh').onclick = refresh; $('read').onclick = readMap; $('go').onclick = () => ($('go').dataset.does === 'export' ? exportFiles() : run());
$('none').onclick = () => { st.on = []; keep(); drawSizes(); };
const find = (t) => { query = t; drawSizes(); document.querySelector('main').scrollTop = 0; };
$('q').oninput = (e) => find(e.target.value);
$('q').onkeydown = (e) => { if (e.key === 'Escape' && query) { e.preventDefault(); $('q').value = ''; find(''); } };
$('qx').onclick = () => { $('q').value = ''; find(''); $('q').focus(); };
document.querySelectorAll('#views button').forEach((b) => { b.onclick = () => { show(b.dataset.v); if (view === 'layers') readMap(); }; });
$('more').onclick = () => { const open = $('settings').hidden; $('settings').hidden = !open; $('more').setAttribute('aria-expanded', open); };
$('ppi').querySelectorAll('button').forEach((b) => { b.onclick = () => { st.ppi = +b.dataset.v; keep(); drawSettings(); }; });
$('back').querySelectorAll('button').forEach((b) => { b.onclick = () => { st.clear = b.dataset.v === 'clear'; keep(); drawSettings(); }; });
$('formats').querySelectorAll('button').forEach((b) => { b.onclick = () => { const f = b.dataset.v; st.formats = st.formats.includes(f) ? st.formats.filter((x) => x !== f) : st.formats.concat(f); keep(); drawSettings(); count(); }; });
$('files').querySelectorAll('button').forEach((b) => { b.onclick = () => { st.single = b.dataset.v === 'all'; keep(); drawSettings(); }; });
for (const id of ['space', 'lines']) {
  $(id).querySelectorAll('button').forEach((b) => { b.onclick = () => { if (id === 'lines') { fitTagline(() => { st.lines = b.dataset.v; }); report.forEach((r) => { r.linesFixed = false; }); } else st[id] = b.dataset.v; changed(); }; });
}
$('flip').querySelectorAll('button').forEach((b) => { b.onclick = () => { st[b.dataset.v] = !st[b.dataset.v]; report.forEach((r) => { delete r.own; }); changed(); }; });
for (const id of ['logoSize', 'tagSize', 'mainSize']) {
  $(id).oninput = () => { $(id).nextElementSibling.textContent = $(id).value + '%'; };
  $(id).onchange = () => { st[id] = $(id).value / 100; changed(); };
  $(id).nextElementSibling.onclick = () => { st[id] = null; changed(); };
}
$('split').querySelectorAll('button').forEach((b) => { b.onclick = () => { st.split = b.dataset.v; keep(); count(); }; });
$('apply').onclick = () => redo(report.filter((r) => r.board >= 0), 0);
$('logoAdd').onclick = () => saveLogos('addLogos', 'file'); $('logoSel').onclick = () => saveLogos('addLogos', 'selection');
$('useLogos').onchange = (e) => { st.useLogos = e.target.checked; keep(); };
$('rearrange').checked = st.rearrange; $('rearrange').onchange = (e) => { st.rearrange = e.target.checked; keep(); drawSettings(); preview(); };
$('kashida').checked = st.kashida !== false; $('kashida').onchange = (e) => { fitTagline(() => { st.kashida = e.target.checked; }); changed(); };
$('custom').onsubmit = (e) => {
  e.preventDefault();
  const unit = $('cu').value, cm = unit === 'cm', w = cm ? +$('cw').value : Math.round(+$('cw').value), h = cm ? +$('ch').value : Math.round(+$('ch').value);
  const lo = cm ? 2 : 16, hi = cm ? 5000 : 15000;
  if (!(w >= lo && h >= lo && w <= hi && h <= hi)) return say(`Enter a width and height from ${lo} to ${hi} ${unit}.`, true);
  const c = { w, h, unit, name: MHR_cleanName($('cn').value) }, label = customSize(c).label;
  // The same size added earlier without a name gets this one.
  const old = c.name && st.custom.find((x) => x.w === w && x.h === h && x.unit === unit && !x.name);
  if (old && !sizes().some((s) => s.label === label)) { const was = customSize(old).label; st.on = st.on.filter((l) => l !== was); old.name = c.name; }
  if (!sizes().some((s) => s.label === label)) st.custom.push(c);
  if (!st.on.includes(label)) st.on.push(label);
  st.tab = 'Custom';
  $('cn').value = $('cw').value = $('ch').value = ''; say(''); keep(); drawSizes();
};

// ---- colours: Illustrator's own brightness with blue buttons, or any two colours ----
const BLUE = '#4da3ff', READY = { bg: ['#323232', '#535353', '#b8b8b8', '#f0f0f0', '#14263d', '#2b1d3a', '#12332c'], hi: [BLUE, '#1473e6', '#22b8a6', '#4cb050', '#ffb02e', '#ff6b4a', '#e0457b'] };
const toRgb = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16)), toHex = (c) => '#' + c.map((v) => ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2)).join('');
const mix = (a, b, k) => a.map((v, n) => v + (b[n] - v) * k);
const light = (c) => { const l = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const apart = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const alike = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 55;
const WHITE = [255, 255, 255], DARK = [18, 18, 18], onTop = (c) => (apart(WHITE, c) >= 3.2 && apart(WHITE, c) > apart(DARK, c) * 0.55 ? WHITE : DARK);
let hostBg = '#535353', picking = '';
const bgNow = () => st.bg || hostBg, hiNow = () => st.hi || (apart(toRgb(BLUE), toRgb(bgNow())) >= 2.6 ? BLUE : '#1060c8');
// Text, lines and hover tones follow from the two colours, so they stay readable on any background.
function skin() {
  try { const c = JSON.parse(host.getHostEnvironment()).appSkinInfo.panelBackgroundColor.color; hostBg = toHex([c.red, c.green, c.blue]); } catch (e) { /* keep the default */ }
  const bg = toRgb(bgNow()), fg = onTop(bg), same = alike(toRgb(hiNow()), bg), hi = same ? fg : toRgb(hiNow()), pale = fg === DARK, css = document.documentElement.style, set = (k, v) => css.setProperty(k, v);
  let k = 0.28; while (k > 0 && apart(mix(fg, bg, k), bg) < 4.6) k -= 0.04;
  set('--bg', toHex(bg)); set('--fg', toHex(fg)); set('--dim', toHex(mix(fg, bg, Math.max(0, k)))); set('--hi', toHex(hi)); set('--ink', toHex(onTop(hi)));
  set('--line', pale ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.13)'); set('--well', pale ? 'rgba(0,0,0,.08)' : 'rgba(0,0,0,.22)'); set('--lift', pale ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.14)');
  set('--hover', pale ? 'rgba(0,0,0,.04)' : 'rgba(255,255,255,.06)'); set('--edge', pale ? 'rgba(0,0,0,.3)' : 'rgba(255,255,255,.4)');
  document.documentElement.classList.toggle('light', pale);
  drawColours();
}
function toHsv(c) {
  const [r, g, b] = c.map((v) => v / 255), m = Math.max(r, g, b), d = m - Math.min(r, g, b);
  const h = !d ? 0 : 60 * (m === r ? ((g - b) / d + 6) % 6 : m === g ? (b - r) / d + 2 : (r - g) / d + 4);
  return [h, m ? d / m : 0, m];
}
function fromHsv(h, s, v) { return toHex([5, 3, 1].map((n) => { const k = (n + h / 60) % 6; return 255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))); })); }
let hsv = [210, 0.7, 1];
function drawColours() {
  document.querySelectorAll('.pair button').forEach((b) => { b.firstElementChild.style.background = b.dataset.c === 'bg' ? bgNow() : hiNow(); b.setAttribute('aria-expanded', b.dataset.c === picking); });
  $('picker').hidden = !picking;
  if (!picking) return;
  const now = picking === 'bg' ? bgNow() : hiNow(), root = $('swatches'); root.textContent = '';
  if (fromHsv(...hsv) !== now) hsv = toHsv(toRgb(now));
  for (const c of READY[picking]) {
    const b = node('button'); b.style.background = c; b.setAttribute('aria-label', c); b.setAttribute('aria-pressed', c === now);
    b.onclick = () => choose(c); root.append(b);
  }
  $('shade').style.setProperty('--h', hsv[0]); $('shade').firstElementChild.style.left = hsv[1] * 100 + '%'; $('shade').firstElementChild.style.top = (1 - hsv[2]) * 100 + '%';
  $('hue').value = Math.round(hsv[0]);
  if (document.activeElement !== $('hex')) $('hex').value = now;
  $('skinNote').hidden = !alike(toRgb(hiNow()), toRgb(bgNow()));
  $('skinReset').textContent = picking === 'bg' ? 'Match Illustrator' : 'Back to blue'; $('skinReset').hidden = !st[picking];
}
function choose(c) { st[picking] = c; keep(); skin(); }
document.querySelectorAll('.pair button').forEach((b) => { b.onclick = () => { picking = picking === b.dataset.c ? '' : b.dataset.c; drawColours(); }; });
$('skinReset').onclick = () => choose(null);
$('hue').oninput = (e) => { hsv[0] = +e.target.value; if (hsv[1] < 0.05) hsv[1] = 0.5; if (hsv[2] < 0.05) hsv[2] = 0.5; choose(fromHsv(...hsv)); };
$('hex').oninput = (e) => { const t = e.target.value.trim().replace(/^#?/, '#').toLowerCase(); if (/^#[0-9a-f]{6}$/.test(t)) choose(t); };
$('hex').onblur = drawColours;
const shadeAt = (e) => { const r = $('shade').getBoundingClientRect(), f = (v) => Math.max(0, Math.min(1, v)); hsv = [hsv[0], f((e.clientX - r.left) / r.width), 1 - f((e.clientY - r.top) / r.height)]; choose(fromHsv(...hsv)); };
$('shade').onpointerdown = (e) => { $('shade').setPointerCapture(e.pointerId); shadeAt(e); $('shade').onpointermove = shadeAt; };
$('shade').onpointerup = () => { $('shade').onpointermove = null; };
$('shade').onkeydown = (e) => {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return;
  e.preventDefault(); const f = (v) => Math.max(0, Math.min(1, v)); hsv = [hsv[0], f(hsv[1] + d[0] * 0.04), f(hsv[2] + d[1] * 0.04)]; choose(fromHsv(...hsv));
};
skin();
drawSizes(); drawSettings(); drawLogos(); drawParts(); showReport(); show('sizes');
if (host) {
  skin();
  host.addEventListener('com.adobe.csxs.events.ThemeColorChanged', skin);
  host.addEventListener('documentAfterActivate', refresh);
  window.addEventListener('focus', refresh);
  refresh();
  call('logos').then((d) => { logos = d.logos; drawLogos(); }, () => {});
  call('parts').then((d) => { parts = d.parts || {}; drawParts(); }, () => {});
}
})();
