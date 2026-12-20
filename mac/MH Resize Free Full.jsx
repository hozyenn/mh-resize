// The sizes and names of the public editions. They all keep the saved logos in the same folder, so an
// upgrade finds them again.
// Sizes: [name, width, height] or [name, width, height, free], where free is the space to keep clear:
// one number for every side, or [top, right, bottom, left].
// Groups are in pixels unless they say unit: 'cm'. scale: 10 means the artboard is drawn at 1:10.
// inset: 20 keeps the content 20 cm away from every edge and draws a guide there. Pieces under 40 cm keep a
// tenth of their short side. range: [50, 100] keeps 50 to 100 px free, following the Spacing setting. bottom: 350
// keeps at least that much free at the foot.
// tab is the tab the group is shown under. heads are the headings above the rows, find the ones in search results.
var MHR_EDITION = { id: 'full', name: 'MH Resize Free Full', store: 'mh-resize-full', folder: 'MH Resize Public', more: '',
  start: ['Instagram Story', 'Instagram Post 4:5', 'X Post 16:9'],
  heads: { 'Roll ups': 'Roll ups. The lowest 15 cm goes inside the base.', 'Backdrops': 'Backdrops. Drawn at 1:10, print at 1000%',
    'MUPI': 'MUPI. Drawn at 1:10, print at 1000%', 'Lamp posts': 'Lamp posts. Drawn at 1:10, print at 1000%', 'Large format': 'Large format. Drawn at 1:10, print at 1000%' },
  find: {}, example: 'story' };
var MHR_PRESETS = [
  { group: 'Instagram', tab: 'Social', sizes: [
    ['Story', 1080, 1920, [269, 65, 672, 65]], ['Reel', 1080, 1920, [269, 65, 672, 65]],
    ['Reel cover', 1080, 1920, [240, 60, 240, 60]], ['Post 4:5', 1080, 1350, 60], ['Post 3:4', 1080, 1440, 60],
    ['Square', 1080, 1080, 60], ['Landscape', 1080, 566, 30]] },
  { group: 'Facebook', tab: 'Social', sizes: [
    ['Story', 1080, 1920, [269, 65, 672, 65]], ['Reel', 1080, 1920, [269, 65, 672, 65]],
    ['Post 4:5', 1080, 1350, 60], ['Square', 1080, 1080, 60], ['Link post', 1200, 630, 35],
    ['Page cover', 851, 315, [20, 146, 20, 146]], ['Event cover', 1920, 1005, 55],
    ['Group cover', 1640, 856, 45]] },
  { group: 'Snapchat', tab: 'Social', sizes: [
    ['Snap or Story ad', 1080, 1920, [192, 65, 672, 65]], ['Collection ad', 1080, 1920, [192, 65, 672, 65]],
    ['Story ad tile', 360, 600, [175, 20, 269, 20]], ['Filter', 1080, 2340, [310, 60, 310, 60]]] },
  { group: 'TikTok', tab: 'Social', sizes: [
    ['Video or photo post', 1080, 1920, [240, 120, 660, 120]], ['Square ad', 640, 640, [35, 140, 195, 60]],
    ['Landscape ad', 960, 540, [30, 210, 78, 100]]] },
  { group: 'X', tab: 'Social', sizes: [
    ['Post 16:9', 1600, 900, 50], ['Square', 1080, 1080, 60], ['Portrait 9:16', 1080, 1920, 60],
    ['Ad landscape', 1200, 628, 35], ['Ad square', 1200, 1200, 65], ['Header', 1500, 500, 60]] },
  { group: 'LinkedIn', tab: 'Social', sizes: [
    ['Post with link', 1200, 627, 35], ['Square', 1200, 1200, 65], ['Portrait 4:5', 1080, 1350, 60],
    ['Vertical ad', 720, 900, 40], ['Carousel', 1080, 1080, 60],
    ['Profile banner', 1584, 396, [40, 160, 40, 420]], ['Company cover', 1512, 256, [28, 150, 56, 340]]] },
  { group: 'YouTube', tab: 'Social', sizes: [
    ['Thumbnail', 3840, 2160, 120], ['Thumbnail, small', 1280, 720, 40],
    ['Shorts', 1080, 1920, [288, 192, 672, 48]], ['Shorts thumbnail', 2160, 3840, [576, 384, 1344, 96]],
    ['Channel banner', 2560, 1440, [509, 508, 509, 508]], ['Video 16:9', 1920, 1080, 60],
    ['Podcast cover', 1280, 1280, 70]] },
  { group: 'Pinterest', tab: 'Social', sizes: [
    ['Pin 2:3', 1000, 1500, 55], ['Square Pin', 1000, 1000, 55],
    ['Full-screen Pin', 1080, 1920, [270, 195, 790, 65]], ['Profile cover', 800, 450, 25]] },
  { group: 'Vimeo', tab: 'Social', sizes: [
    ['Thumbnail', 1920, 1080, 60], ['Thumbnail 4K', 3840, 2160, 120],
    ['Vertical thumbnail', 1080, 1920, [100, 65, 100, 65]]] },
  { group: 'Behance', tab: 'Social', sizes: [
    ['Project cover', 808, 632, 35], ['Profile banner', 3200, 410, [40, 320, 40, 320]],
    ['Project image', 2800, 1575, 120]] },
  { group: 'Threads', tab: 'Social', sizes: [['Post 3:4', 1440, 1920, 80]] },
  { group: 'WhatsApp', tab: 'Social', sizes: [['Status', 1080, 1920, [250, 65, 250, 65]]] },
  { group: 'Meta Ads', tab: 'Digital ADS', sizes: [
    ['Story and Reel', 1440, 2560, [358, 87, 896, 87]], ['Feed 4:5', 1440, 1800, 80],
    ['Feed square', 1440, 1440, 80]] },
  { group: 'Google responsive', tab: 'Digital ADS', sizes: [
    ['Landscape 1.91:1', 1200, 628, 35], ['Square', 1200, 1200, 65], ['Portrait 4:5', 960, 1200, 55],
    ['Vertical 9:16', 1080, 1920, [288, 192, 672, 48]], ['Logo landscape 4:1', 1200, 300, 30],
    ['Logo square', 1200, 1200, 120]] },
  { group: 'Google display', tab: 'Digital ADS', sizes: [
    ['Inline rectangle', 300, 250, 15], ['Large rectangle', 336, 280, 17], ['Square', 250, 250, 15],
    ['Small square', 200, 200, 12], ['Vertical rectangle', 240, 400, 14], ['Triple widescreen', 250, 360, 15],
    ['Netboard', 580, 400, 24], ['Half page', 300, 600, 18], ['Wide skyscraper', 160, 600, 10],
    ['Skyscraper', 120, 600, 7], ['Portrait', 300, 1050, 18], ['Leaderboard', 728, 90, 5],
    ['Billboard', 970, 250, 15], ['Large leaderboard', 970, 90, 5], ['Banner', 468, 60, 4],
    ['Top banner', 930, 180, 11], ['Panorama', 980, 120, 7], ['Large mobile banner', 320, 100, 6],
    ['Mobile banner', 320, 50, 4], ['Small mobile banner', 300, 50, 4]] },
  { group: 'Screens', tab: 'Digital ADS', sizes: [
    ['Screen 16:9', 1920, 1080, 60], ['Screen 9:16', 1080, 1920, 60],
    ['Street screen 9:16', 1080, 1920, [100, 60, 100, 60]], ['Billboard 3:1', 3000, 1000, 55]] },
  { group: 'Amazon ads, mobile', tab: 'Market Place', sizes: [
    ['App banner 414x125', 828, 250, [14, 94, 14, 94]], ['Banner 320x50', 640, 100, 8],
    ['Rectangle 300x250', 600, 500, 30], ['Large banner', 320, 100, 6], ['Small banner', 300, 50, 4],
    ['Half page', 300, 600, 18], ['Square', 300, 300, 18], ['Full screen, small', 320, 480, 18],
    ['Full screen, landscape', 960, 640, 35], ['Full screen, vertical', 1080, 1920, [100, 65, 100, 65]],
    ['Tablet banner 728x90', 1456, 180, 10]] },
  { group: 'Amazon Store', tab: 'Market Place', sizes: [
    ['Top banner', 3000, 600, [35, 480, 35, 1020]], ['Wide tile, mobile', 1680, 840, 45],
    ['Small tile, mobile', 750, 750, 40]] },
  { group: 'Amazon product page', tab: 'Market Place', sizes: [['Premium A+, mobile', 600, 450, 25], ['Premium A+, computer', 1464, 600, 35], ['A+ header', 970, 600, 35]] },
  { group: 'Noon', tab: 'Market Place', sizes: [['Seller page banner', 1440, 240, [15, 240, 15, 240]]] },
  { group: 'Phone screens', tab: 'Phones', sizes: [
    ['iPhone, Galaxy 19.5:9', 1320, 2868, [186, 48, 102, 48]],
    ['Android 20:9', 1080, 2400, [132, 48, 63, 48]], ['Flip and tall 21:9', 1080, 2520, [136, 48, 72, 48]],
    ['iPhone SE 16:9', 750, 1334, [40, 32, 32, 32]], ['Fold, open 4:3', 1848, 2448, [136, 60, 72, 60]]] },
  { group: 'Paper', tab: 'Print', unit: 'cm', scale: 1, sizes: [
    ['A0', 84.1, 118.9, 3], ['A1', 59.4, 84.1, 2], ['A2', 42, 59.4, 1], ['A3', 29.7, 42, 1],
    ['A3 landscape', 42, 29.7, 1], ['A4', 21, 29.7, 0.5], ['A4 landscape', 29.7, 21, 0.5],
    ['A5', 14.8, 21, 0.5], ['A6', 10.5, 14.8, 0.5]] },
  { group: 'Posters', tab: 'Print', unit: 'cm', scale: 1, sizes: [['B1', 70.7, 100, 3], ['B2', 50, 70.7, 2], ['Poster', 50, 70, 2], ['Poster', 70, 100, 3]] },
  { group: 'Stationery', tab: 'Print', unit: 'cm', scale: 1, sizes: [
    ['Business card', 9, 5, 0.3], ['Business card', 8.5, 5.5, 0.3], ['Flyer DL', 9.9, 21, 0.5],
    ['Envelope DL', 22, 11, 0.5], ['Letterhead A4', 21, 29.7, 0.5]] },
  { group: 'Brochures', tab: 'Print', unit: 'cm', scale: 1, sizes: [['Bifold A4, open', 42, 29.7, 1], ['Trifold A4, open', 29.7, 21, 0.5]] },
  { group: 'Retail', tab: 'Print', unit: 'cm', scale: 1, sizes: [
    ['Table tent', 10, 15, 0.5], ['Shelf talker', 10, 7, 0.5], ['Floor sticker', 60, 60, 3],
    ['Floor sticker', 100, 100, 3]] },
  { group: 'Roll ups', tab: 'Print', unit: 'cm', scale: 1, sizes: [
    ['Roll up 80', 80, 215, [10, 10, 25, 10]], ['Roll up 85', 85, 215, [10, 10, 25, 10]],
    ['Roll up 100', 100, 215, [10, 10, 25, 10]], ['Roll up 120', 120, 215, [10, 10, 25, 10]],
    ['Roll up 150', 150, 215, [10, 10, 25, 10]], ['Roll up 200', 200, 215, [10, 10, 25, 10]]] },
  { group: 'Stands', tab: 'Print', unit: 'cm', scale: 1, sizes: [
    ['X banner', 60, 160, 6], ['X banner', 80, 180, 8], ['Table top A3', 29.7, 42, 2],
    ['Table top A4', 21, 29.7, 1.5]] },
  { group: 'Backdrops', tab: 'Print', unit: 'cm', scale: 10, sizes: [
    ['Backdrop', 200, 200, 10], ['Backdrop', 300, 200, 10], ['Backdrop', 300, 250, 10],
    ['Backdrop', 400, 250, 10], ['Backdrop', 500, 250, 10], ['Backdrop', 500, 300, 10],
    ['Backdrop', 600, 300, 10], ['Photo wall 8x8 ft', 244, 244, 10], ['Photo wall 10x8 ft', 305, 244, 10],
    ['Pop-up 3x3, front', 210, 228, 10], ['Pop-up 3x3 + sides', 282, 228, [10, 46, 10, 46]]] },
  { group: 'MUPI', tab: 'Outdoor Media', unit: 'cm', scale: 10, sizes: [['MUPI', 120, 180, 10], ['MUPI landscape', 180, 120, 10], ['MUPI', 200, 300, 10]] },
  { group: 'Lamp posts', tab: 'Outdoor Media', unit: 'cm', scale: 10, sizes: [['Lamp post', 100, 200, 10], ['Lamp post', 150, 250, 10], ['Lamp post', 150, 300, 10]] },
  { group: 'Large format', tab: 'Outdoor Media', unit: 'cm', scale: 10, sizes: [
    ['Billboard', 600, 300, 20], ['Billboard', 800, 400, 20], ['Unipole', 1200, 600, 30],
    ['Unipole', 1600, 800, 40], ['Megapole', 700, 2100, 30], ['Hoarding', 1500, 500, 30]] }
];
// MH Resize: working with sizes. The lists themselves are in editions/.
// One size, ready to build. w and h are in points, which Illustrator also counts as pixels.
// free, when given, is the space to keep clear: one number, or [top, right, bottom, left].
function MHR_size(tab, group, name, w, h, unit, scale, inset, range, bottom, free) {
  if (inset && Math.min(w, h) < 40) inset = Math.round(Math.min(w, h)) / 10;
  var cm = unit === 'cm', k = cm ? 72 / 2.54 / scale : 1, f = null, say = '';
  if (free) {
    f = typeof free === 'number' ? [free, free, free, free] : free;
    say = f[0] === f[1] && f[1] === f[2] && f[2] === f[3] ? String(f[0]) : f[0] + ' top, ' + f[1] + ' right, ' + f[2] + ' bottom, ' + f[3] + ' left';
    say += cm ? ' cm' : ' px'; f = { t: f[0] * k, r: f[1] * k, b: f[2] * k, l: f[3] * k };
  }
  return { tab: tab, group: group, name: name, w: w * k, h: h * k, print: cm, inset: (inset || 0) * k, range: range || null, bottom: bottom || 0, free: f, insetName: say || (inset ? inset + (cm ? ' cm' : ' px') : ''), dim: w + '\u00d7' + h + (cm ? ' cm' : ''),
    label: group + (name ? ' ' + name : '') + (cm ? ' ' + w + 'x' + h + ' cm' + (scale > 1 ? ' (1-' + scale + ')' : '') : '') };
}
// A size of the designer's own: { w, h, unit, name }. The name, when there is one, leads the artboard, layer and file names.
function MHR_custom(c) {
  var cm = c.unit === 'cm', s = MHR_size('Custom', 'Custom', cm ? '' : c.w + 'x' + c.h, c.w, c.h, c.unit, Math.max(c.w, c.h) > 300 ? 10 : 1);
  s.title = MHR_cleanName(c.name);
  if (s.title) s.label = s.title + s.label.substr(6);
  return s;
}
function MHR_cleanName(t) { return String(t || '').replace(/[\x00-\x1f\/\\:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').replace(/^ | $/g, '').substr(0, 40).replace(/ $/, ''); }
function MHR_list() {
  var out = [], i, j, g, s;
  for (i = 0; i < MHR_PRESETS.length; i++) {
    g = MHR_PRESETS[i];
    for (j = 0; j < g.sizes.length; j++) { s = g.sizes[j]; out.push(MHR_size(g.tab || 'Digital', g.group, s[0], s[1], s[2], g.unit, g.scale || 1, g.inset, g.range, g.bottom, s[3])); }
  }
  return out;
}
// Search. Every word typed has to start a word of the size: its group, name or measurements. "story", "gdn 300",
// "1080 x 1920", "80x200 cm", "16:9" and Arabic digits all work.
var MHR_ALSO = { 'X': 'twitter', 'Instagram': 'ig', 'Facebook': 'fb', 'Google Ads': 'gdn', 'GDN V': 'google display vertical', 'GDN H': 'google display horizontal', 'Flag': 'flags',
  'Google display': 'gdn', 'Google responsive': 'gdn pmax performance max demand gen', 'Meta Ads': 'facebook instagram fb ig', 'Roll ups': 'rollup', 'Phone screens': 'mobile app splash wallpaper', 'Backdrops': 'step and repeat', 'Screens': 'digital' };
function MHR_plain(t) {
  var s = String(t || '').toLowerCase().replace(/\u00e7/g, 'c').replace(/[\u0660-\u0669]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 1584); });
  s = s.replace(/[\u00d7*]/g, 'x').replace(/(\d)\s*(px|cm)(?![a-z])/g, '$1 $2').replace(/(\d)\s*x\s*(?=\d)/g, '$1x');
  return s.replace(/[^a-z0-9:.\u0600-\u06ff]+/g, ' ').replace(/^ | $/g, '');
}
function MHR_found(size, query) {
  var q = MHR_plain(query), name = MHR_plain(size.title || size.name), text, words, i, t;
  if (!q) return true;
  text = ' ' + [MHR_plain(size.tab), MHR_plain(size.group), name, name.replace(/ /g, ''), MHR_plain(size.dim), MHR_plain(size.dim).replace(/x/g, ' '), size.print ? '' : 'px', MHR_ALSO[size.group] || ''].join(' ');
  words = q.split(' ');
  for (i = 0; i < words.length; i++) {
    t = words[i];
    if (text.indexOf(' ' + t) >= 0) continue;
    t = t.length > 4 ? t.replace(/ies$/, 'y').replace(/s$/, '') : t;
    if (text.indexOf(' ' + t) < 0) return false;
  }
  return true;
}

// MH Resize: layout engine. Plain ES3, no Illustrator calls, so it can be tested on its own.
// Boxes are {l,t,r,b} with y going down and 0,0 at the artboard's top-left corner.
//
// analyse() decides what each object is. plan() then builds several possible arrangements for the
// new size, scores each one (how big the text stays, how well the space is used) and keeps the best.
var MHL = (function () {
  function bx(l, t, r, b) { return { l: l, t: t, r: r, b: b }; }
  function w(b) { return b.r - b.l; }
  function h(b) { return b.b - b.t; }
  function area(b) { return Math.max(0, w(b)) * Math.max(0, h(b)); }
  function join(a, b) { return a ? bx(Math.min(a.l, b.l), Math.min(a.t, b.t), Math.max(a.r, b.r), Math.max(a.b, b.b)) : bx(b.l, b.t, b.r, b.b); }
  function cut(a, z) { return bx(Math.max(a.l, z.l), Math.max(a.t, z.t), Math.min(a.r, z.r), Math.min(a.b, z.b)); }
  function over(a, b) { return area(cut(a, b)) ; }
  function hits(a, b) { var c = cut(a, b); return w(c) > 0.5 && h(c) > 0.5; }
  function near(a, b, g) { return a.l - g <= b.r && b.l - g <= a.r && a.t - g <= b.b && b.t - g <= a.b; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function within(a, b) { return area(a) > 0 && over(a, b) >= 0.8 * area(a); }
  function mapBox(b, m) { return bx(m.sx * b.l + m.tx, m.sy * b.t + m.ty, m.sx * b.r + m.tx, m.sy * b.b + m.ty); }
  // Map that scales box `b` by s and puts its top-left corner at x,y.
  function mapTo(b, s, x, y) { return { sx: s, sy: s, tx: x - s * b.l, ty: y - s * b.t }; }
  function stretch(b, z) {
    var sx = w(z) / w(b), sy = h(z) / h(b);
    return { sx: sx, sy: sy, tx: z.l - sx * b.l, ty: z.t - sy * b.t };
  }
  function cover(b, z) {
    var s = Math.max(w(z) / w(b), h(z) / h(b));
    return mapTo(b, s, (z.l + z.r) / 2 - w(b) * s / 2, (z.t + z.b) / 2 - h(b) * s / 2);
  }
  function boxOf(list) { var u = null, i; for (i = 0; i < list.length; i++) u = join(u, list[i].v); return u; }

  var LOGO = 'mhlogo';
  var TAGS = { bg: 'background', logo: 'logo', pin: 'mark', tagline: 'tagline', sub: 'sub', terms: 'terms', website: 'website', shop: 'shop', shade: 'shade', text: 'text', main: 'main', photo: 'picture', strip: 'strip', band: 'band', decor: 'decoration', skip: 'skip' };
  var ANCHORS = { tl: ['l', 't'], tc: ['c', 't'], tr: ['r', 't'], ml: ['l', 'm'], mr: ['r', 'm'], mc: ['c', 'm'], bl: ['l', 'b'], bc: ['c', 'b'], br: ['r', 'b'] };
  // Objects named in Illustrator the way the team names them need no tag.
  var NAMES = { logo: 'logo', tagline: 'tagline', subtagline: 'sub', tcs: 'terms', tc: 'terms', tandcs: 'terms', terms: 'terms', background: 'background', website: 'website', shopnow: 'shop', cta: 'shop', mainobject: 'main', mainpicture: 'main' };
  var PARTS = { logo: 1, tagline: 1, sub: 1, terms: 1, website: 1, shop: 1 };
  function tagOf(name) {
    var m = /\[([a-z]+)\]/i.exec(name || ''), t = m ? m[1].toLowerCase() : '';
    if (!t) { t = (name || '').toLowerCase().replace(/[^a-z]/g, ''); return { role: NAMES.hasOwnProperty(t) ? NAMES[t] : null, pin: null }; }
    return { role: TAGS.hasOwnProperty(t) ? TAGS[t] : null, pin: ANCHORS.hasOwnProperty(t) ? t : null };
  }

  // Group a list by a pair test (a joins b, b joins c -> one group).
  function cluster(list, test) {
    var id = [], i, j, k, from, to, out = [], at = {};
    for (i = 0; i < list.length; i++) id[i] = i;
    for (i = 0; i < list.length; i++) for (j = i + 1; j < list.length; j++) {
      if (id[i] === id[j] || !test(list[i], list[j])) continue;
      from = id[j]; to = id[i];
      for (k = 0; k < id.length; k++) if (id[k] === from) id[k] = to;
    }
    for (i = 0; i < list.length; i++) {
      if (at['g' + id[i]] === undefined) { at['g' + id[i]] = out.length; out.push([]); }
      out[at['g' + id[i]]].push(list[i]);
    }
    return out;
  }
  function holds(a, b) { // a text sitting on a shape, either way round
    if (a.text === b.text) return false;
    return a.text ? within(a.v, b.v) : within(b.v, a.v);
  }

  // items: [{id, name, b, text, fill, rtl, role}]   role = the designer's own choice, if any
  function analyse(input, W, H) {
    var page = bx(0, 0, W, H), full = W * H, short1 = Math.min(W, H), tol = short1 * 0.01;
    var A = { W: W, H: H, items: [], bg: [], strips: [], decor: [], marks: [], blocks: [], brand: null, rtl: false };
    var pinned = [], free = [], small = [], rest = [], i, j, it, v, t, g, groups, rtl = 0, ltr = 0;
    for (i = 0; i < input.length; i++) {
      it = { id: input[i].id, name: input[i].name || '', b: input[i].b, text: !!input[i].text, fill: !!input[i].fill, photo: !!input[i].photo, lines: input[i].lines || 1 };
      v = cut(it.b, page); it.v = v;
      if (v.r < v.l || v.b < v.t) continue;
      t = tagOf(input[i].tagName === undefined ? it.name : input[i].tagName); it.pin = input[i].pin || t.pin || null; it.swap = !!input[i].swap; it.boost = input[i].boost || 1; it.color = input[i].color || null; it.ink = input[i].ink || null;
      it.fade = !!input[i].fade; it.set = input[i].role || t.role;
      it.said = input[i].said || (it.text ? it.name : ''); it.part = null;
      if (PARTS[it.set]) it.part = it.set;
      it.named = !!it.part && it.part !== 'logo';
      if (it.set === 'main') { it.main = true; it.named = true; it.set = 'picture'; } // the product or person the design is about
      if (it.set === 'tagline') { it.told = true; it.set = null; it.text = true; }
      if (it.set === 'sub' || it.set === 'terms' || it.set === 'website' || it.set === 'shop') it.set = null;
      if (input[i].spare) A.added = true;
      it.live = !!input[i].live; it.words = input[i].words || 0; it.align = input[i].align || null;
      it.out = it.b.l < -tol || it.b.t < -tol || it.b.r > W + tol || it.b.b > H + tol;
      if (it.text) { if (input[i].rtl) rtl++; else ltr++; }
      if (it.set === 'text') it.text = true;
      if (it.set === 'picture') it.text = false;
      if (it.main && w(v) >= W * 0.95 && h(v) >= H * 0.95) it.set = 'background'; // a whole scene: it stays behind the copy, and is shown larger
      it.role = it.set;
      if (!it.role && !it.text) {
        if (it.fade && area(v) >= full * 0.15 && !(w(v) >= W * 0.95 && h(v) >= H * 0.95)) it.role = null; // a fade is not a colour band
        else if (w(v) >= W * 0.95 && h(v) >= H * 0.95) it.role = 'background';
        else if (w(v) >= W * 0.95 && h(v) <= H * 0.3 && (v.t <= tol || v.b >= H - tol)) it.role = 'strip';
        else if (h(v) >= H * 0.95 && w(v) <= W * 0.3 && (v.l <= tol || v.r >= W - tol)) it.role = 'strip';
        else if (w(v) >= W * 0.95 && h(v) >= H * 0.04 && h(v) <= H * 0.5 && !it.photo) it.role = 'band';
        else if (it.out && area(v) < full * 0.12) it.role = 'decoration';
      }
      A.items.push(it);
      if (it.pin === 'auto') it.pin = null;
      if (it.pin && it.role !== 'background' && it.role !== 'strip' && it.role !== 'band' && it.role !== 'skip') { it.role = it.text ? 'text' : 'mark'; pinned.push(it); continue; }
      if (it.role === 'background') A.bg.push(it);
      else if (it.role === 'strip') A.strips.push({ item: it, kids: [], across: w(v) / W >= h(v) / H });
      else if (it.role === 'decoration') A.decor.push(it);
      else if (it.role !== 'skip') free.push(it);
    }
    A.rtl = rtl > ltr; A.ltr = ltr > 0 && rtl === 0;

    // Pinned objects leave the layout and go to their spot. Neighbours with the same pin stay together.
    groups = cluster(pinned, function (a, b) { return a.pin === b.pin && near(a.v, b.v, short1 * 0.05); });
    for (i = 0; i < groups.length; i++) A.marks.push({ items: groups[i], box: boxOf(groups[i]), anchor: ANCHORS[groups[i][0].pin], pinned: true });

    nameParts(free);
    // Which rules apply: the team's placement by artboard ratio, unless the design is a stack of
    // centred rows without any picture (a sale poster), which fills better row by row.
    A.poster = pictured(free) ? null : posterRows(free);
    A.campaign = campaignOf(free);
    if (A.campaign && A.poster && A.campaign.bands.length) A.campaign = null; // a band poster has its own banner layout
    if (A.campaign) return finish();
    if (!A.poster) A.poster = posterRows(free);
    if (A.poster) return finish();
    for (i = 0; i < free.length; i++) if (free[i].role === 'band' && !free[i].set) free[i].role = null;

    // What sits on an edge strip travels with the strip.
    for (i = 0; i < free.length; i++) {
      it = free[i];
      for (j = 0; j < A.strips.length; j++) if (!it.set && within(it.v, A.strips[j].item.v)) { A.strips[j].kids.push(it); it.role = it.text ? 'text' : 'detail'; it.inStrip = true; break; }
      if (it.inStrip) continue;
      if (it.set === 'logo' || it.set === 'mark' || it.swap) { it.role = it.text ? 'text' : 'mark'; A.marks.push({ items: [it], box: it.v, anchor: spot(it.v, W, H) }); }
      else if (area(it.v) < full * 0.06 && !it.set) small.push(it);
      else rest.push(it);
    }

    // Small things close to the edges: logos, badges, handles, dates.
    groups = cluster(small, function (a, b) {
      if (holds(a, b)) return true;
      return !a.text && !b.text && near(a.v, b.v, short1 * 0.02);
    });
    for (i = 0; i < groups.length; i++) {
      g = boxOf(groups[i]);
      if (isMark(groups[i], g)) {
        A.marks.push({ items: groups[i], box: g, anchor: spot(g, W, H) });
        for (j = 0; j < groups[i].length; j++) groups[i][j].role = groups[i][j].text ? 'text' : 'mark';
      } else rest = rest.concat(groups[i]);
    }
    function isMark(list, b) {
      var dx = Math.min(b.l, W - b.r), dy = Math.min(b.t, H - b.b), allText = true, n;
      var mid = Math.abs((b.l + b.r) / 2 - W / 2) < W * 0.06;
      for (n = 0; n < list.length; n++) if (!list[n].text) allText = false;
      if (area(b) >= full * (allText ? 0.015 : 0.06)) return false;
      if (Math.min(w(b), h(b)) < short1 * 0.01) return false; // a rule or underline
      if (dy > short1 * 0.1) return false;
      if (dx <= short1 * 0.1) return true;
      return mid && (!allText || b.t > H / 2);
    }

    // Everything else forms blocks: a headline with its button, an illustration, a card.
    groups = cluster(rest, function (a, b) {
      if (a.set === 'picture' || b.set === 'picture') return false;
      if (holds(a, b)) return true;
      if (a.text && b.text) return near(a.v, b.v, short1 * 0.05);
      if (!a.text && !b.text) return near(a.v, b.v, short1 * 0.015);
      return area(a.text ? b.v : a.v) < full * 0.08 && near(a.v, b.v, short1 * 0.04);
    });
    for (i = 0; i < groups.length; i++) A.blocks.push(makeBlock(groups[i]));
    function makeBlock(list) {
      var b = boxOf(list), hasText = false, big = 0, n, touch, k;
      for (n = 0; n < list.length; n++) { if (list[n].text) hasText = true; else big = Math.max(big, area(list[n].v)); }
      k = { items: list, box: b, visual: !hasText || (big >= area(b) * 0.5 && big >= full * 0.1) };
      if (!hasText && area(b) < full * 0.03) k.visual = false; // an icon or divider belongs to the copy
      touch = { l: b.l <= tol, t: b.t <= tol, r: b.r >= W - tol, b: b.b >= H - tol };
      k.touch = touch;
      k.panel = k.visual && !hasText && list.length === 1 && ((touch.l && touch.r) || (touch.t && touch.b));
      k.ground = k.visual && touch.b && !k.panel;
      for (n = 0; n < list.length; n++) list[n].role = list[n].text ? 'text' : (k.visual ? 'picture' : 'detail');
      return k;
    }

    return finish();

    // Which object is the brand's logo: the one the designer marked, else one named "logo", else the
    // logo row of a poster, else the largest corner item. Others in the corners are just corner items.
    function findBrand() {
      var told = [], named = [], list = [], n, q, best = null, groups;
      if (A.campaign) { if (A.campaign.logo) A.brand = { items: A.campaign.logo.items, box: A.campaign.logo.box }; return; }
      for (n = 0; n < A.items.length; n++) {
        q = A.items[n];
        if (q.role === 'background' || q.role === 'strip' || q.role === 'band' || q.role === 'skip' || q.role === 'decoration') continue;
        if (q.set === 'logo' || q.swap) told.push(q);
        else if (!q.set && !q.text && /logo|\u0634\u0639\u0627\u0631/i.test(q.name)) named.push(q);
      }
      if (told.length) list = told;
      else if (named.length) list = named;
      else if (A.poster) { for (n = 0; n < A.poster.length; n++) if (A.poster[n].kind === 'logo') list = A.poster[n].items; }
      if (!list.length) for (n = 0; n < A.marks.length; n++) {
        for (q = 0, best = A.marks[n].items; q < A.marks[n].items.length; q++) if (A.marks[n].items[q].text || A.marks[n].items[q].set) best = null;
        if (best && (!list.length || area(A.marks[n].box) > area(boxOf(list)))) list = best;
      }
      if (!list.length) return;
      groups = cluster(list, function (a, b) { return near(a.v, b.v, short1 * 0.05); }); best = groups[0];
      for (n = 1; n < groups.length; n++) if (area(boxOf(groups[n])) > area(boxOf(best))) best = groups[n];
      for (n = 0; n < told.length; n++) told[n].role = 'mark';
      for (n = 0; n < best.length; n++) best[n].role = 'logo';
      A.brand = { items: best, box: boxOf(best) };
    }

    function finish() {
    var m = Infinity, i;
    findBrand();
    for (i = 0; i < A.marks.length; i++) m = Math.min(m, gapOf(A.marks[i].box));
    for (i = 0; i < A.blocks.length; i++) if (!A.blocks[i].panel && !A.blocks[i].ground) m = Math.min(m, gapOf(A.blocks[i].box));
    function gapOf(b) { return Math.min(b.l, b.t, W - b.r, H - b.b); }
    A.margin = clamp(isFinite(m) ? m : short1 * 0.05, short1 * 0.04, short1 * 0.08);
    return A;
    }

    // Recognise the parts of a campaign design by what they say and where they are.
    function nameParts(list) {
      var n, q, o, big = null, sub = null, size, t;
      for (n = 0; n < list.length; n++) {
        o = list[n];
        if (o.part || o.set || !o.said) continue;
        t = o.said.replace(/\u0640/g, ''); // Arabic is often stretched: \u0640 is the stretching mark
        if (/^\s*(www\.)?[a-z0-9\-]+\.(sa|com|net|org|store|shop|ae|eg|co)(\/\S*)?\s*$/i.test(t)) o.part = 'website';
        else if (t.length < 32 && /shop now|buy now|order now|\u062a\u0633\u0648\u0642|\u0627\u0637\u0644\u0628|\u0627\u0634\u062a\u0631/i.test(t)) o.part = 'shop';
        else if (/terms|conditions|valid (until|from|till)|\u0627\u0644\u0634\u0631\u0648\u0637|\u0627\u0644\u0623\u062d\u0643\u0627\u0645|\u0633\u0627\u0631\u064a/i.test(t)) o.part = 'terms';
      }
      for (n = 0; n < list.length; n++) { // the largest remaining text
        o = list[n];
        if (!o.text || o.set || (o.part && o.part !== 'tagline') || !(o.words >= 2 || o.part)) continue;
        size = (o.part ? 1000000 : 0) + h(o.v) / o.lines;
        if (!o.part) for (q = 0; q < list.length; q++) if (!list[q].text && list[q].role !== 'band' && area(list[q].v) < full * 0.2 && within(o.v, list[q].v)) size = 0;
        if (size > 0 && (!big || size > big.size)) big = { it: o, size: size };
      }
      if (!big) return;
      if (!big.it.part && big.it.words <= 16) big.it.part = 'tagline';
      // The same headline in the other language is about as large.
      size = h(big.it.v) / big.it.lines;
      for (n = 0; n < list.length; n++) { o = list[n]; if (o.text && !o.part && !o.set && o.words >= 2 && o.words <= 16 && h(o.v) / o.lines >= size * 0.75 && near(o.v, big.it.v, short1 * 0.06)) o.part = 'tagline'; }
      for (n = 0; n < list.length; n++) if (list[n].part === 'sub') return;
      for (n = 0; n < list.length; n++) { // the next text under it
        o = list[n];
        if (o.part || o.set || !o.said || o.v.t < big.it.v.b - h(big.it.v) * 0.2) continue;
        if (!o.text && area(o.v) > full * 0.12) continue;
        if (!sub || o.v.t < sub.v.t) sub = o;
      }
      if (sub && sub.said.split(' ').length > 1) sub.part = 'sub';
    }

    function pictured(list) {
      for (var n = 0; n < list.length; n++) if (list[n].main) return true;
      for (n = 0; n < A.bg.length; n++) if (A.bg[n].photo) return true;
      for (n = 0; n < list.length; n++) if (list[n].photo && list[n].part !== 'logo' && !list[n].swap && area(list[n].v) > full * 0.04) return true;
      return false;
    }
    // Sorts a design into the parts that have a place of their own at every ratio: logo, tagline, sub
    // tagline, T&Cs, website, shop now, the main picture, and any other text. Null when there is
    // neither a tagline nor anything the designer named.
    function campaignOf(list) {
      var P = { logo: [], tagline: [], sub: [], terms: [], website: [], shop: [] }, C = { shades: [] }, left = [], n, q, o, key, best, d, edges, groups, top, low, copy;
      C.bands = []; C.strips = []; C.hero = null; C.extra = []; C.wide = [];
      for (n = 0, d = false; n < list.length; n++) if (list[n].part === 'tagline' || list[n].named) d = true;
      if (!d) return null;
      for (n = 0; n < A.strips.length; n++) C.strips.push({ item: A.strips[n].item, across: A.strips[n].across, kids: [] });
      for (n = 0; n < list.length; n++) {
        o = list[n];
        if (o.role === 'band') { C.bands.push({ item: o, key: null }); continue; }
        if (o.swap) o.part = 'logo';
        for (q = 0, d = null; q < C.strips.length; q++) if (!o.set && within(o.v, C.strips[q].item.v)) d = C.strips[q];
        if (d) { d.kids.push(o); continue; } // a footer bar takes its contents along
        if (o.part) P[o.part].push(o); else left.push(o);
      }
      if (!P.tagline.length && !P.logo.length && !P.sub.length) return null;
      // Shapes behind a text (a pill, a button) belong to that text.
      for (n = left.length - 1; n >= 0; n--) for (key in P) if (left[n] && key !== 'logo' && P.hasOwnProperty(key)) for (q = 0; q < P[key].length; q++) {
        if (!left[n].text && !left[n].photo && area(left[n].v) < full * 0.2 && within(P[key][q].v, left[n].v)) { P[key].push(left[n]); left.splice(n, 1); break; }
      }
      // A large picture running to the edges is the background, even when it covers only one side.
      for (n = left.length - 1; n >= 0; n--) {
        o = left[n]; edges = (o.v.l <= tol ? 1 : 0) + (o.v.t <= tol ? 1 : 0) + (o.v.r >= W - tol ? 1 : 0) + (o.v.b >= H - tol ? 1 : 0);
        if (o.photo && !o.set && edges >= 3 && area(o.v) >= full * 0.3) { C.wide.push(o); left.splice(n, 1); }
      }
      // Large flat areas along the edges are shading over the picture.
      for (n = left.length - 1; n >= 0; n--) {
        o = left[n]; edges = (o.v.l <= tol ? 1 : 0) + (o.v.t <= tol ? 1 : 0) + (o.v.r >= W - tol ? 1 : 0) + (o.v.b >= H - tol ? 1 : 0);
        if (o.set === 'shade' || (!o.set && !o.text && !o.photo && !o.said && edges >= 2 && area(o.v) >= full * 0.15)) { C.shades.push(o); left.splice(n, 1); }
      }
      if (!P.logo.length) { // the topmost group of plain shapes, unless it is large
        groups = cluster(left, function (a, b) { return !a.text && !b.text && near(a.v, b.v, short1 * 0.03); }); best = null;
        for (n = 0; n < groups.length; n++) {
          o = boxOf(groups[n]); d = groups[n][0].text || groups[n][0].set || groups[n][0].said;
          for (q = 0; q < groups[n].length; q++) if (groups[n][q].photo && area(o) > full * 0.05) d = true;
          if (!d && area(o) < full * 0.12 && (o.b < H * 0.4 || o.t > H * 0.75) && area(o) > full * 0.0015 && (!best || o.t < boxOf(best).t)) best = groups[n];
        }
        if (best) for (n = 0; n < best.length; n++) { P.logo.push(best[n]); for (q = 0; q < left.length; q++) if (left[q] === best[n]) left.splice(q, 1); }
      }
      if (!P.logo.length) { // named like a logo, a short text above the tagline, or else a small wide piece of artwork, wherever it stands
        groups = cluster(left, function (a, b) { return near(a.v, b.v, short1 * 0.02); }); best = null; d = 0;
        for (n = 0; n < groups.length; n++) {
          o = boxOf(groups[n]); q = logoLike(groups[n], o);
          if (q > d) { d = q; best = groups[n]; }
        }
        if (best) for (n = 0; n < best.length; n++) { P.logo.push(best[n]); for (q = 0; q < left.length; q++) if (left[q] === best[n]) left.splice(q, 1); }
      }
      // What is left: the main picture with everything on or close to it, and other texts or details.
      groups = cluster(left, function (a, b) { return near(a.v, b.v, short1 * 0.025); });
      for (n = 0; n < groups.length; n++) {
        o = boxOf(groups[n]); d = 0;
        for (q = 0; q < groups[n].length; q++) if (!groups[n][q].text) d = Math.max(d, groups[n][q].main ? full : area(groups[n][q].v) * (groups[n][q].photo || groups[n][q].set === 'picture' ? 10 : 1));
        if (d >= full * 0.05) { C.hero = C.hero || { items: [], pieces: [] }; C.hero.items = C.hero.items.concat(groups[n]); C.hero.pieces.push({ items: groups[n], box: o }); continue; }
        best = null;
        if (area(o) < full * 0.03) for (key in P) if (P.hasOwnProperty(key) && P[key].length && near(o, boxOf(P[key]), short1 * 0.03)) best = key;
        if (best) P[best] = P[best].concat(groups[n]); // an icon beside the website stays beside it
        else C.extra.push({ items: groups[n], box: o, kind: 'extra' });
      }
      if (C.extra.length > 4) { o = []; for (n = 3; n < C.extra.length; n++) o = o.concat(C.extra[n].items); C.extra.length = 3; C.extra.push({ items: o, box: boxOf(o), kind: 'extra' }); }
      C.extra.sort(function (a, b) { return a.box.t - b.box.t; });
      for (n = 0; n < C.extra.length; n++) for (q = 0; q < C.extra[n].items.length; q++) C.extra[n].items[q].role = C.extra[n].items[q].text ? 'text' : 'detail';
      if (C.hero) {
        C.hero.box = boxOf(C.hero.items); C.hero.ground = C.hero.box.b >= H - tol;
        for (n = 0; n < C.hero.items.length; n++) C.hero.items[n].role = C.hero.items[n].text ? 'text' : 'picture';
      }
      copy = null;
      for (key in P) if (P.hasOwnProperty(key) && P[key].length) {
        C[key] = { items: P[key], box: boxOf(P[key]), kind: key }; copy = join(copy, C[key].box);
        for (n = 0; n < P[key].length; n++) P[key][n].role = key === 'logo' ? 'logo' : (P[key][n].text ? 'text' : 'detail');
      }
      for (n = 0; n < C.extra.length; n++) copy = join(copy, C.extra[n].box);
      for (n = 0; n < C.strips.length; n++) for (q = 0; q < C.strips[n].kids.length; q++) { C.strips[n].kids[q].inStrip = true; C.strips[n].kids[q].role = C.strips[n].kids[q].text ? 'text' : 'detail'; }
      // A colour band goes behind the part that sits on it.
      for (n = 0; n < C.bands.length; n++) for (key in P) if (C[key] && within(C[key].box, C.bands[n].item.v)) C.bands[n].key = key;
      C.text = null; // the colour the copy is set in, so that nothing behind it ends up too close
      o = C.tagline || C.sub; if (o) for (n = 0; n < o.items.length; n++) if (o.items[n].text && o.items[n].ink) C.text = o.items[n].ink;
      for (n = 0; n < C.shades.length; n++) C.shades[n].role = 'shade';
      for (n = 0; n < C.wide.length; n++) { C.wide[n].role = 'background'; A.bg.push(C.wide[n]); }
      if (C.terms) { C.terms.pieces = pieces(C.terms.items); C.terms.line = 0; splitLines(C.terms); }
      d = (copy.l + copy.r) / 2;
      C.side = w(copy) < W * 0.62 && Math.abs(d - W / 2) > W * 0.12 ? (d > W / 2 ? 'r' : 'l') : null;
      // The part of the picture that was left free is the part to show.
      C.scene = bx(0, 0, W, H);
      if (C.side) C.scene = C.side === 'r' ? bx(0, 0, copy.l, H) : bx(copy.r, 0, W, H);
      if (C.side) C.focus = [C.side === 'r' ? copy.l / 2 : (copy.r + W) / 2, H / 2];
      else {
        top = 0; low = H;
        for (key in P) if (C[key]) { if ((C[key].box.t + C[key].box.b) / 2 < H / 2) top = Math.max(top, C[key].box.b); else low = Math.min(low, C[key].box.t); }
        C.focus = [W / 2, low > top ? (top + low) / 2 : H / 2];
        if (low - top > H * 0.2) C.scene = bx(0, top, W, low);
        C.copyTop = top; C.copyLow = low;
      }
      return C;
    }
    function logoLike(list, b) {
      var n, o, named = false, above, t = null, plain = true, words = 0;
      for (n = 0; n < input.length; n++) if (input[n].part === 'tagline' || input[n].role === 'tagline') t = input[n].b;
      for (n = 0; n < list.length; n++) {
        o = list[n];
        if (o.set || o.main || o.part) return 0;
        if (/logo|\u0634\u0639\u0627\u0631/i.test(o.name || '')) named = true;
        if (o.text || o.said) { plain = false; words += o.said ? o.said.split(' ').length : (o.words || 1); }
      }
      if (area(b) > full * 0.15 || area(b) < full * 0.0015) return 0;
      if (named) return 4 + area(b) / full;
      above = t && b.b <= t.t + short1 * 0.02;
      if (!plain) return above && words <= 3 ? 3 - b.t / H : 0;
      if (above) return 2 + area(b) / full;
      return area(b) < full * 0.08 && w(b) / h(b) >= 2 && w(b) / h(b) <= 14 ? 1 + area(b) / full : 0;
    }
    // Terms set as separate lines count as separate pieces, so they can sit side by side.
    function splitLines(T) {
      var sorted = T.items.slice(0), out = [], n;
      sorted.sort(function (a, b) { return a.v.t - b.v.t; });
      for (n = 0; n < sorted.length; n++) T.line = Math.max(T.line, h(sorted[n].v) / sorted[n].lines);
      if (T.pieces.length > 1) return;
      for (n = 0; n < sorted.length; n++) {
        if (!out.length || sorted[n].v.t >= out[out.length - 1].box.b - T.line * 0.4) out.push({ items: [] });
        out[out.length - 1].items.push(sorted[n]); out[out.length - 1].box = boxOf(out[out.length - 1].items);
      }
      T.pieces = out; T.stacked = out.length > 1;
    }

    // A poster is a stack of centred rows, often with a colour band running edge to edge: logo, offer,
    // big number, terms. Returns its rows from top to bottom, or null when the design is something else.
    function posterRows(list) {
      var bands = [], loose = [], rows = [], n, q, o, end, cur, on, centred = true, photo = false, mains = 0, lift;
      if (A.strips.length) return null;
      for (n = 0; n < list.length; n++) if (list[n].role === 'band') bands.push({ band: list[n], items: [], v: list[n].v });
      for (n = 0; n < list.length; n++) {
        o = list[n]; on = null;
        if (o.role === 'band') continue;
        if (o.photo || (!o.text && h(o.v) > H * 0.4)) photo = true; // led by a picture
        for (q = 0; q < bands.length; q++) {
          if (h(o.v) <= 0 ? (o.v.t >= bands[q].v.t && o.v.b <= bands[q].v.b) : within(o.v, bands[q].v)) { on = bands[q]; break; }
          lift = Math.min(o.v.b, bands[q].v.b) - Math.max(o.v.t, bands[q].v.t);
          if (lift > 0.2 * h(o.v)) return null; // something stands across the band: not a stack of rows
        }
        if (on) on.items.push(o); else loose.push(o);
      }
      loose.sort(function (a, b) { return a.v.t - b.v.t; });
      for (n = 0; n < loose.length; n++) {
        o = loose[n]; cur = rows[rows.length - 1];
        if (!cur || o.v.t - end > H * 0.003 || split(end, o.v.t)) { cur = { band: null, items: [] }; rows.push(cur); end = -Infinity; }
        cur.items.push(o); end = Math.max(end, o.v.b);
      }
      function split(a, b) { // a band lies between the two
        for (var z = 0; z < bands.length; z++) { var m = (bands[z].v.t + bands[z].v.b) / 2; if (Math.min(a, b) < m && Math.max(a, b) > m) return true; }
        return false;
      }
      rows = rows.concat(bands);
      for (n = 0; n < rows.length; n++) {
        o = rows[n];
        o.box = o.items.length ? boxOf(o.items) : o.band.v;
        o.at = o.band ? o.band.v : o.box;
        o.pieces = pieces(o.items);
        if (Math.abs((o.box.l + o.box.r) / 2 - W / 2) > W * 0.08) centred = false;
      }
      if (rows.length < (bands.length ? 2 : 3)) return null;
      if (!bands.length && (photo || !centred)) return null;
      rows.sort(function (a, b) { return (a.at.t + a.at.b) - (b.at.t + b.at.b); });
      for (n = 0; n < rows.length; n++) {
        o = rows[n]; o.line = 0;
        for (q = 0; q < o.items.length; q++) o.line = Math.max(o.line, h(o.items[q].v) / o.items[q].lines);
        o.kind = 'main';
        if (!o.band && o.line <= short1 * 0.03) o.kind = 'fine';
      }
      lift = 0;
      for (n = 0; n < rows.length; n++) {
        for (q = 0, on = !rows[n].band && rows[n].items.length > 0; q < rows[n].items.length; q++) if (rows[n].items[q].set !== 'logo' && !rows[n].items[q].swap) on = false;
        if (on) { rows[n].kind = 'logo'; lift = -1; }
      }
      o = rows[0];
      for (q = 0, on = lift !== -1 && o.kind === 'main' && !o.band; q < o.items.length; q++) if (o.items[q].text) on = false;
      if (on && rows.length > 2 && area(o.box) < full * 0.12 && w(o.box) < W * 0.65) o.kind = 'logo';
      for (n = 0; n < rows.length; n++) {
        if (rows[n].kind === 'main') mains++;
        for (q = 0; q < rows[n].items.length; q++) if (!rows[n].items[q].role) rows[n].items[q].role = rows[n].kind === 'logo' ? 'mark' : (rows[n].items[q].photo ? 'picture' : (rows[n].items[q].text ? 'text' : 'detail'));
      }
      return mains ? rows : null;
    }
    // Parts of one row that sit far apart, such as English terms on the left and Arabic on the right.
    function pieces(list) {
      var sorted = list.slice(0), out = [], end = -Infinity, n;
      sorted.sort(function (a, b) { return a.v.l - b.v.l; });
      for (n = 0; n < sorted.length; n++) {
        if (!out.length || sorted[n].v.l - end > W * 0.08) out.push({ items: [] });
        out[out.length - 1].items.push(sorted[n]);
        end = Math.max(end, sorted[n].v.r);
      }
      for (n = 0; n < out.length; n++) out[n].box = boxOf(out[n].items);
      return out;
    }
  }

  function spot(b, W, H) {
    var x = (b.l + b.r) / 2 / W, y = (b.t + b.b) / 2 / H;
    return [x < 0.36 ? 'l' : (x > 0.64 ? 'r' : 'c'), y < 0.36 ? 't' : (y > 0.64 ? 'b' : 'm')];
  }

  // opts: { keepOnly, variant: 0.., space: 'tight' | 'normal' | 'airy', logoSize, tagSize, mainSize: 0..1 }
  // Returns { mode, variant, variants, maps: { id: {sx, sy, tx, ty, box, clip, role} } }. `clip` is set when part of the
  // object must be hidden: unlike Photoshop, Illustrator shows whatever hangs over an artboard.
  function plan(A, W2, H2, opts) {
    var o = opts || {}, seen = [], total = 1, i, j, p, same;
    for (i = 0; i < total; i++) {
      p = planOne(A, W2, H2, { keepOnly: o.keepOnly, print: o.print, inset: o.inset, space: o.space, logo: o.logo, flip: o.flip, mirror: o.mirror, variant: i });
      total = p.variants; same = false;
      for (j = 0; j < seen.length; j++) if (alike(p.maps, seen[j].maps)) same = true;
      if (!same) seen.push(p);
    }
    i = (o.variant || 0) % seen.length;
    seen[i].variant = i; seen[i].variants = seen.length;
    resize(A, seen[i], W2, H2, o);
    return seen[i];

    // Two arrangements a designer would call the same: no object differs by more than a few percent.
    function alike(a, b) {
      var id, t = Math.min(W2, H2) * 0.05, x, y;
      for (id in a) {
        if (!a.hasOwnProperty(id) || a[id].role === 'background') continue;
        if (!b[id]) return false;
        x = a[id].box; y = b[id].box;
        if (Math.abs(x.l - y.l) > t || Math.abs(x.t - y.t) > t || Math.abs(x.r - y.r) > t || Math.abs(x.b - y.b) > t) return false;
      }
      return true;
    }
  }
  // ---- the size of the logo, the tagline and the main object ----
  // opts.logoSize, opts.tagSize and opts.mainSize: 0 to 1, where 1 is the widest that fits this size. Left out, the part
  // keeps the size the arrangement gives it. Everything keeps its alignment; see resizeText and resizeMain. P.sizes tells the size of each part on that scale, null when there is none.
  function resize(A, P, W2, H2, opts) {
    var L = own(opts.logoSize), T = own(opts.tagSize), S = own(opts.mainSize), E = edges(opts.inset), maps = P.maps, C = A.campaign, page = bx(0, 0, W2, H2), low = Math.min(W2, H2), gap = low * 0.035;
    var inner = E ? bx(E.l, E.t, W2 - E.r, H2 - E.b) : bx(low * 0.03, low * 0.03, W2 - low * 0.03, H2 - low * 0.03), tag, hero, logo, i, photo = null, byId = {};
    for (i = 0; i < A.items.length; i++) byId[A.items[i].id] = A.items[i];
    logo = idsOf('logo'); tag = idsOf('tagline'); hero = idsOf('main');
    if (!hero.length) for (i = 0; i < A.bg.length; i++) if (A.bg[i].photo && maps[A.bg[i].id] && (!photo || A.bg[i].main)) photo = A.bg[i];
    P.sizes = { logo: logo.length ? (byId[logo[0]].inStrip ? resizeInStrip(logo, L) : resizeText(logo, L, 'logo')) : null };
    P.sizes.tagline = tag.length ? resizeText(tag, T, 'tagline') : null;
    P.sizes.main = hero.length ? resizeMain(hero, S) : (photo ? zoom(photo, S) : null);

    function has(list, v) { for (var i = 0; i < list.length; i++) if (list[i] === v) return true; return false; }
    function own(v) { return v === null || v === undefined ? null : clamp(Number(v), 0.06, 1); }
    function idsOf(kind) {
      var out = [], n, list, q, told = false;
      if (C) list = kind === 'tagline' ? C.tagline : (kind === 'main' ? C.hero : C.logo);
      if (list) { for (n = 0; n < list.items.length; n++) if (maps[list.items[n].id]) out.push(list.items[n].id); return out; }
      if (C) return out;
      if (kind === 'logo') { if (A.brand) for (n = 0; n < A.brand.items.length; n++) if (maps[A.brand.items[n].id]) out.push(A.brand.items[n].id); return out; }
      for (n = 0; n < A.items.length; n++) if (A.items[n].set === kind) told = true;
      if (!told && kind === 'tagline') { list = taglines(A); for (n = 0; n < list.length; n++) if (maps[list[n]]) out.push(list[n]); return out; }
      for (n = 0; n < A.items.length; n++) { q = A.items[n]; if (maps[q.id] && free(maps[q.id].role) && !q.inStrip && (told ? q.set === kind : q.photo)) out.push(q.id); }
      return out;
    }
    function free(role) { return role !== 'background' && role !== 'strip' && role !== 'band' && role !== 'shade' && role !== 'decoration'; }
    function seenAt(id) { return maps[id].clip ? cut(maps[id].box, maps[id].clip) : maps[id].box; }
    function unite(ids) { var u = null, n; for (n = 0; n < ids.length; n++) u = join(u, seenAt(ids[n])); return u; }
    // Scale by f, with the point (x0, y0) going to (x1, y1).
    function shift(ids, f, x0, y0, x1, y1) {
      var n, m, whole;
      for (n = 0; n < ids.length; n++) {
        m = maps[ids[n]]; whole = m.clip && m.clip.l <= 0.5 && m.clip.t <= 0.5 && m.clip.r >= W2 - 0.5 && m.clip.b >= H2 - 0.5;
        m.sx *= f; m.sy *= f; m.tx = (m.tx - x0) * f + x1; m.ty = (m.ty - y0) * f + y1; m.box = go(m.box);
        if (m.clip) m.clip = whole ? page : cut(go(m.clip), page);
        else if (m.box.l < -0.5 || m.box.t < -0.5 || m.box.r > W2 + 0.5 || m.box.b > H2 + 0.5) m.clip = page;
      }
      function go(b) { return bx((b.l - x0) * f + x1, (b.t - y0) * f + y1, (b.r - x0) * f + x1, (b.b - y0) * f + y1); }
    }
    function across(k) { return k === 'l' || k === 'r'; }
    function early(k) { return k === 'l' || k === 't'; }
    // What stands above, below, left and right of a part, the room around it and the distances to keep.
    function around(ids) {
      var u = unite(ids), side = { t: [], b: [], l: [], r: [] }, n, o, b, gx, gy, edge, X;
      for (n = 0; n < A.items.length; n++) {
        o = A.items[n];
        if (has(ids, o.id) || !maps[o.id] || !free(maps[o.id].role) || o.inStrip) continue;
        b = seenAt(o.id); gx = Math.max(b.l - u.r, u.l - b.r); gy = Math.max(b.t - u.b, u.t - b.b);
        // Boxes of text touch easily. Only what really lies on it is the designer's own overlap, and stays.
        if (gx < -0.35 * Math.min(w(b), w(u)) && gy < -0.35 * Math.min(h(b), h(u))) continue;
        if (gy >= gx) side[b.t + b.b >= u.t + u.b ? 'b' : 't'].push(o.id); else side[b.l + b.r >= u.l + u.r ? 'r' : 'l'].push(o.id);
      }
      edge = bx(Math.min(inner.l, u.l), Math.min(inner.t, u.t), Math.max(inner.r, u.r), Math.max(inner.b, u.b));
      for (n = 0; n < A.strips.length; n++) if (maps[A.strips[n].item.id]) { b = seenAt(A.strips[n].item.id); if (A.strips[n].across) { if (b.b <= u.t + 1) edge = bx(edge.l, Math.max(edge.t, b.b), edge.r, edge.b); if (b.t >= u.b - 1) edge = bx(edge.l, edge.t, edge.r, Math.min(edge.b, b.t)); } }
      X = { u: u, side: side, edge: edge };
      X.space = function (k, b) { var d = k === 't' ? u.t - b.b : (k === 'l' ? u.l - b.r : (k === 'b' ? b.t - u.b : b.l - u.r)); return Math.min(d, gap); };
      X.outer = function (k, b) { return early(k) ? Math.min(b[k], inner[k]) : Math.max(b[k], inner[k]); };
      // Up to its nearest neighbour on side k, which stays where it is.
      X.upTo = function (k, list) {
        var n, b, v = edge[k];
        for (n = 0; n < list.length; n++) { b = seenAt(list[n]); v = early(k) ? Math.max(v, (k === 't' ? b.b : b.r) + X.space(k, b)) : Math.min(v, (k === 'b' ? b.t : b.l) - X.space(k, b)); }
        return early(k) ? Math.min(v, u[k]) : Math.max(v, u[k]);
      };
      return X;
    }
    function at(c, size, lo, hi) { var a = lo + size / 2, z = hi - size / 2; return a > z ? (a + z) / 2 : clamp(c, a, z); }
    // The neighbours on side k move outwards along the line they are on, and shrink when that is not enough.
    function push(X, k, edge, axis) {
      var b, q = early(k) ? 1 : -1, now, to, x, f, least;
      if (!X.side[k].length) return;
      b = unite(X.side[k]); now = k === 't' ? b.b : b.t; to = edge - q * Math.max(0, X.space(k, b)); x = axis === 'l' ? b.l : (axis === 'r' ? b.r : (b.l + b.r) / 2);
      if ((now - to) * q <= 0.01) return;
      least = Math.abs(to - X.outer(k, b)) / h(b);
      if (least < 1) { to = edge - q * Math.max(0, X.space(k, b)) * 0.6; least = Math.abs(to - X.outer(k, b)) / h(b); }
      f = Math.min(1, least);
      shift(X.side[k], f, x, now, x, to);
    }
    function squeezed(X, k, f) { // how far side k can be pushed: to its outer edge, at f of its size
      var b, d, size;
      if (!X.side[k].length) return X.edge[k];
      b = unite(X.side[k]); d = X.outer(k, b); size = h(b) * f + Math.max(0, X.space(k, b)) * 0.6;
      return early(k) ? Math.min(d + size, X.u[k]) : Math.max(d - size, X.u[k]);
    }
    // The main object changes in its own place. Only when it gets larger than its room does the copy give way.
    function resizeMain(ids, want) {
      var X = around(ids), u = X.u, cx = (u.l + u.r) / 2, cy = (u.t + u.b) / 2, t0 = X.upTo('t', X.side.t), b0 = X.upTo('b', X.side.b), give = T === null && L === null ? 0.75 : 1, t = squeezed(X, 't', give), b = squeezed(X, 'b', give), most, f, y, ground = u.b >= H2 - low * 0.01;
      most = Math.max(1, Math.min((b - t) / h(u), 2 * Math.min(cx - X.upTo('l', X.side.l), X.upTo('r', X.side.r) - cx) / w(u)));
      if (want === null) return 1 / most;
      f = want * most;
      if (h(u) * f > b0 - t0) y = at(cy, h(u) * f, t, b); else { y = at(cy, h(u) * f, t0, b0); if (ground) y = u.b - h(u) * f / 2; }
      shift(ids, f, cx, cy, cx, y);
      push(X, 't', y - h(u) * f / 2, 'c'); push(X, 'b', y + h(u) * f / 2, 'c');
      return want;
    }
    // A logo in a coloured strip stays in the strip.
    function resizeInStrip(ids, want) {
      var u = unite(ids), cx = (u.l + u.r) / 2, cy = (u.t + u.b) / 2, n, b, f = 1, most = 1;
      for (n = 0; n < A.strips.length; n++) if (maps[A.strips[n].item.id]) { b = seenAt(A.strips[n].item.id); if (cx > b.l && cx < b.r && cy > b.t && cy < b.b) most = Math.max(1, Math.min(2 * Math.min(cx - b.l, b.r - cx) * 0.92 / w(u), 2 * Math.min(cy - b.t, b.b - cy) * 0.86 / h(u))); }
      if (want === null) return 1 / most;
      f = want * most; shift(ids, f, cx, cy, cx, cy);
      return want;
    }
    // The tagline or the logo grows on the line it is aligned to. The main object makes room for it, and what
    // stands between them moves along. Everything else keeps its place.
    function resizeText(ids, want, kind) {
      var X = around(ids), u = X.u, side = X.side, plans = { t: parts('t'), b: parts('b') }, stack = plans.t || plans.b, rows = 1, n, k, ax, cy = (u.t + u.b) / 2, cap = {}, most, f, small, y, z, sides = ['t', 'b', 'l', 'r'], lo, hi, to, beside = false;
      for (n = 0; n < ids.length; n++) if (byId[ids[n]].lines > rows) rows = byId[ids[n]].lines;
      if (kind === 'tagline' && P.mode === 'same' && byId[ids[0]].was) {
        inPlace(); X = around(ids); u = X.u; side = X.side; cy = (u.t + u.b) / 2; plans = { t: parts('t'), b: parts('b') }; stack = plans.t || plans.b;
      }
      ax = axis();
      for (n = 0; n < 4; n++) { k = sides[n]; cap[k] = limit(k); }
      for (n = 0; n < hero.length; n++) if (has(side.l, hero[n]) || has(side.r, hero[n])) beside = true;
      beside = beside && ax === 'c' && kind === 'tagline' && side.t.length + side.b.length > 0;
      z = beside ? cap.r - cap.l : (ax === 'l' ? cap.r - u.l : (ax === 'r' ? u.r - cap.l : 2 * Math.min(mid(u) - cap.l, cap.r - mid(u))));
      most = Math.max(1, Math.min((cap.b - cap.t) / h(u), z / w(u)));
      f = want === null ? 1 : want * most;
      // On Auto a tagline is never set in very small type, whatever the number of lines.
      if (want === null && C && most > 1 && kind === 'tagline') {
        small = Math.min(w(inner), h(inner)) * (rows > 1 ? 0.09 : 0.07);
        if (h(u) / rows < small) f = Math.min(small * rows / h(u), Math.max(1, most * 0.85));
      }
      if (want === null && f === 1) return 1 / most;
      lo = X.upTo('t', side.t); hi = X.upTo('b', side.b); // first without touching what does not have to move
      if (plans.b) hi = cap.b; if (plans.t) lo = cap.t;
      z = h(u) * f;
      if (f <= 1) y = cy;
      else if (z <= hi - lo) y = at(cy, z, lo, hi);
      else if (plans.b) y = Math.max(cap.t + z / 2, hi - z / 2);
      else if (plans.t) y = Math.min(cap.b - z / 2, lo + z / 2);
      else y = at(cy, z, cap.t, cap.b);
      to = line(u);
      if (beside) { // a wide tagline needs a wider column: everything in it moves with its middle line
        to = at(to, w(u) * f, cap.l, cap.r);
        if (Math.abs(to - line(u)) > 0.01) { shift(side.t, 1, 0, 0, to - line(u), 0); shift(side.b, 1, 0, 0, to - line(u), 0); }
      }
      shift(ids, f, line(u), cy, to, y);
      if (f > 1) {
        z = bx(0, y - h(u) * f / 2, 0, y + h(u) * f / 2);
        if (plans.t) yields('t', z.t); else push(X, 't', z.t, ax);
        if (plans.b) yields('b', z.b); else push(X, 'b', z.b, ax);
        z = unite(ids); aside('l', z.l); aside('r', z.r);
      }
      return f / most;

      // Set in other lines, the tagline stays between the same neighbours as in the design.
      function inPlace() {
        var was = byId[ids[0]].was, c = (was.t + was.b) / 2, a = X.edge.t, z = X.edge.b, n, o, b, s;
        for (n = 0; n < A.items.length; n++) {
          o = A.items[n];
          if (has(ids, o.id) || !maps[o.id] || !free(maps[o.id].role) || Math.min(o.v.r, was.r) - Math.max(o.v.l, was.l) <= 0) continue;
          b = seenAt(o.id);
          if ((o.v.t + o.v.b) / 2 < c) a = Math.max(a, b.b + gap * 0.5); else z = Math.min(z, b.t - gap * 0.5);
        }
        if (z - a < low * 0.01) return;
        s = Math.min(1, (z - a) / h(u)); shift(ids, s, mid(u), cy, mid(u), at(cy, h(u) * s, a, z));
      }
      function mid(b) { return (b.l + b.r) / 2; }
      function line(b) { return ax === 'l' ? b.l : (ax === 'r' ? b.r : mid(b)); }
      // What the tagline is aligned by: its middle, its right or its left edge, seen from what is above and below.
      function axis() {
        var list = side.t.concat(side.b), n, b, c = 0, l = 0, r = 0, tol = low * 0.012;
        for (n = 0; n < list.length; n++) if (!has(hero, list[n])) {
          b = seenAt(list[n]);
          if (Math.abs(mid(b) - mid(u)) < tol) c++; if (Math.abs(b.l - u.l) < tol) l++; if (Math.abs(b.r - u.r) < tol) r++;
        }
        if (r > c && r >= l) return 'r';
        if (l > c) return 'l';
        if (!c && X.edge.r - u.r < tol * 2 && X.edge.r - u.r < u.l - X.edge.l) return 'r';
        if (!c && u.l - X.edge.l < tol * 2 && u.l - X.edge.l < X.edge.r - u.r) return 'l';
        return 'c';
      }
      function limit(k) {
        var b, d, size, list = [], n, v;
        if (!side[k].length) return X.edge[k];
        if (across(k)) { // a main object at the side can get smaller, the others stay
          for (n = 0; n < side[k].length; n++) if (!has(hero, side[k][n])) list.push(side[k][n]);
          v = X.upTo(k, list);
          if (list.length < side[k].length) { b = unite(hero); size = w(b) * 0.35 + X.space(k, b); d = X.outer(k, b); v = k === 'l' ? Math.max(v, Math.min(d + size, u.l)) : Math.min(v, Math.max(d - size, u.r)); }
          return v;
        }
        if (!plans[k]) return squeezed(X, k, kind === 'tagline' && L !== null ? 1 : 0.55);
        b = unite(side[k]); d = X.outer(k, b); n = plans[k];
        size = n.g0 * 0.6 + (n.N ? h(n.N) * 0.85 + n.g1 * 0.6 : 0) + h(n.H) * 0.18 + (n.F ? n.g2 * 0.6 + h(n.F) * 0.6 : 0);
        return early(k) ? Math.min(d + size, u[k]) : Math.max(d - size, u[k]);
      }
      // One side of the tagline, split into what stands before the main object, the main object and what
      // comes after it. Null when the main object is not there, or when they are mixed.
      function parts(k) {
        var near = [], far = [], big = [], n, b, q, c, down = k === 'b', H;
        if (!C || !C.hero || !hero.length || !has(side[k], hero[0])) return null;
        for (n = 0; n < hero.length; n++) if (has(side[k], hero[n])) big.push(hero[n]);
        H = unite(big);
        for (n = 0; n < side[k].length; n++) if (!has(big, side[k][n])) {
          b = seenAt(side[k][n]); q = Math.min(b.b, H.b) - Math.max(b.t, H.t); c = (b.t + b.b) / 2;
          if (q > 0.35 * h(b)) return null;
          (down === (c < (H.t + H.b) / 2) ? near : far).push(side[k][n]);
        }
        b = { near: near, far: far, hero: big, H: H, N: near.length ? unite(near) : null, F: far.length ? unite(far) : null };
        b.g0 = X.space(k, unite(side[k])); b.g1 = b.N ? Math.max(gap * 0.7, between(b.N, H)) : b.g0; b.g2 = b.F ? between(H, b.F) : 0;
        return b;
        function between(a, z) { return Math.max(0, Math.min(down ? z.t - a.b : a.t - z.b, gap)); }
      }
      // The sub tagline keeps up with the tagline: about 4/10 of its line, within the width.
      function follow(p, f) {
        var n, i, sub = C.sub, own;
        if (!p.N || !sub || kind !== 'tagline') return 1;
        for (n = 0; n < p.near.length; n++) { own = false; for (i = 0; i < sub.items.length; i++) if (sub.items[i].id === p.near[n]) own = true; if (!own) return 1; }
        return clamp(h(u) * f / rows * 0.4 / (h(p.N) / sub.items[0].lines), 1, Math.max(1, Math.min(w(inner) * 0.9 / w(p.N), w(u) * f * 1.5 / w(p.N), 2.5)));
      }
      function yields(k, edge) {
        var p = plans[k], q = k === 'b' ? 1 : -1, g = p.N ? follow(p, f) : 1, e = 1, c, o = X.outer(k, unite(side[k])), all = (o - edge) * q, a, z, s, m, t, least = h(p.H) * 0.35, room;
        // What comes after the main object stays where it is, as long as the main object keeps a good size.
        z = p.F ? (q > 0 ? p.F.t : p.F.b) - q * p.g2 : q * Math.max(q * (q > 0 ? p.H.b : p.H.t), q * X.outer(k, p.H));
        room = (z - edge) * q - p.g0 - (p.N ? h(p.N) * g + p.g1 : 0);
        if (room < least) {
          room = all - rest(1);
          if (room < least && g > 1) { g = clamp((all - rest(1) + h(p.N) * g - least) / h(p.N), 1, g); room = all - rest(1); }
          if (room < least) { e = 0.6; room = all - rest(1); }
          t = 1;
          if (room < least && p.F) { t = clamp(1 - (least - room) / h(p.F), 0.6, 1); room = all - rest(t); }
          if (room < h(p.H) * 0.18 && p.N) g = Math.max(0.85, g - (h(p.H) * 0.18 - room) / h(p.N));
          if (p.F) { c = line(p.F); m = q > 0 ? p.F.b : p.F.t; shift(p.far, t, c, m, c, o); z = o - q * (h(p.F) * t + p.g2 * e); } else z = o;
        }
        a = edge + q * p.g0 * e;
        if (p.N) {
          c = q > 0 ? p.N.t : p.N.b; a = q * Math.max(q * a, e < 1 ? q * a : q * c);
          shift(p.near, g, line(p.N), c, line(p.N), a); a += q * (h(p.N) * g + p.g1 * e);
        }
        s = clamp((z - a) * q / h(p.H), 0.02, 1); m = (p.H.t + p.H.b) / 2; c = mid(p.H);
        shift(p.hero, s, c, m, c, clamp(m, Math.min(a, z) + h(p.H) * s / 2, Math.max(a, z) - h(p.H) * s / 2));
        function rest(t) { return p.g0 * e + (p.N ? h(p.N) * g + p.g1 * e : 0) + (p.F ? p.g2 * e + h(p.F) * t : 0); }
      }
      function aside(k, edge) {
        var b, q = early(k) ? 1 : -1, now, to, g, y;
        if (!hero.length || !has(side[k], hero[0])) return;
        b = unite(hero); now = k === 'l' ? b.r : b.l; to = edge - q * X.space(k, b);
        if ((now - to) * q <= 0.01) return;
        g = Math.min(1, Math.abs(to - X.outer(k, b)) / w(b)); y = b.b >= H2 - low * 0.01 ? b.b : (b.t + b.b) / 2;
        shift(hero, g, now, y, to, y);
      }
    }
    // The main object is the scene in the photo itself: show it closer, always covering what it covered.
    // 0 is the least that fills the artboard, 1 is 60% closer than the arrangement shows it.
    function zoom(it, want) {
      var m = maps[it.id], b = m.box, z = m.clip ? cut(b, m.clip) : b, c = C && C.focus ? C.focus : [(it.v.l + it.v.r) / 2, (it.v.t + it.v.b) / 2], x, y, nw, nh, l, t, least = Math.min(1, Math.max(w(z) / w(b), h(z) / h(b))), f;
      if (want === null) return (1 - least) / (1.6 - least);
      f = least + (1.6 - least) * (want <= 0.06 ? 0 : want);
      x = clamp(m.mirror ? m.tx + m.sx * (A.W - c[0]) : m.tx + m.sx * c[0], z.l, z.r); y = clamp(m.ty + m.sy * c[1], z.t, z.b);
      nw = w(b) * f; nh = h(b) * f;
      l = clamp(x - (x - b.l) * f, z.r - nw, z.l); t = clamp(y - (y - b.t) * f, z.b - nh, z.t);
      m.sx *= f; m.sy *= f; m.tx = l + (m.tx - b.l) * f; m.ty = t + (m.ty - b.t) * f; m.box = bx(l, t, l + nw, t + nh); m.clip = z;
      return want;
    }
  }
  // With an inset, the content is laid out on the smaller inner area. Whatever touches the edge of that
  // area on purpose (background, bands, full-bleed pictures) is carried on to the real edge.
  // Free space: one number for every side, or { l, t, r, b }. Null when there is none.
  function edges(v) {
    if (!v) return null;
    return typeof v === 'number' ? { l: v, t: v, r: v, b: v } : v;
  }
  function planOne(A, W2, H2, opts) {
    var inset = edges(opts.inset), P, id, m, o = {}, general = !(A.campaign && (!A.poster || W2 / H2 > 2.2)), mid;
    for (id in opts) if (opts.hasOwnProperty(id)) o[id] = opts[id];
    if (inset && opts.flip && general) inset = { l: inset.r, t: inset.t, r: inset.l, b: inset.b }; // it is turned over as a whole below
    o.inset = inset;
    P = planInner(A, W2 - (inset ? inset.l + inset.r : 0), H2 - (inset ? inset.t + inset.b : 0), o);
    if (inset) for (id in P.maps) if (P.maps.hasOwnProperty(id)) {
      m = P.maps[id]; m.tx += inset.l; m.ty += inset.t; m.box = moved(m.box);
      if (m.clip) m.clip = moved(m.clip);
    }
    if (inset && P.extras) for (m = 0; m < P.extras.length; m++) P.extras[m].box = moved(P.extras[m].box);
    if (opts.flip && (general || P.mode === 'same')) {
      mid = general || !inset ? W2 / 2 : (inset.l + W2 - inset.r) / 2;
      turnOver(A, P.maps, mid, !general && A.campaign.side);
    }
    return P;
    function moved(b) { return bx(b.l + inset.l, b.t + inset.t, b.r + inset.l, b.b + inset.t); }
  }
  // The left goes to the right and the other way round. Things that belong together move as one piece and
  // are not mirrored themselves, so words and products still read the right way.
  function turnOver(A, maps, mid, side) {
    var list = [], i, n, C = A.campaign, keys = ['logo', 'tagline', 'sub', 'website', 'shop', 'terms', 'hero'], S, it, m;
    function add(items) { if (items && items.length) list.push(items); }
    for (i = 0; i < A.marks.length; i++) add(A.marks[i].items);
    for (i = 0; i < A.blocks.length; i++) add(A.blocks[i].items);
    for (i = 0; i < A.decor.length; i++) add([A.decor[i]]);
    if (A.poster && !C) for (i = 0; i < A.poster.length; i++) add(A.poster[i].items);
    S = C ? C.strips : A.strips;
    for (i = 0; i < S.length; i++) { if (!S[i].across) add([S[i].item].concat(S[i].kids)); else for (n = 0; n < S[i].kids.length; n++) add([S[i].kids[n]]); }
    if (C) {
      for (i = 0; i < keys.length; i++) if (C[keys[i]]) add(C[keys[i]].items);
      for (i = 0; i < C.extra.length; i++) add(C.extra[i].items);
      for (i = 0; i < C.shades.length; i++) { // shading that comes in from one side comes in from the other
        it = C.shades[i]; m = maps[it.id];
        if (side && m && w(it.v) < A.W * 0.9) { m.turn = 180; add([it]); }
      }
    }
    for (i = 0; i < list.length; i++) over1(list[i]);
    function over1(items) {
      var q, u = null, dx;
      for (q = 0; q < items.length; q++) if (maps[items[q].id]) { m = maps[items[q].id]; u = join(u, m.clip ? cut(m.box, m.clip) : m.box); }
      if (!u) return;
      dx = 2 * mid - u.l - u.r;
      for (q = 0; q < items.length; q++) if (maps[items[q].id]) {
        m = maps[items[q].id]; m.tx += dx; m.box = bx(m.box.l + dx, m.box.t, m.box.r + dx, m.box.b);
        if (m.clip) m.clip = bx(m.clip.l + dx, m.clip.t, m.clip.r + dx, m.clip.b);
      }
    }
  }
  function planInner(A, W2, H2, opts) {
    var keepOnly = !!opts.keepOnly, want = opts.variant || 0, logoSize = opts.logo || 1;
    var air = opts.space === 'tight' ? 0.6 : (opts.space === 'airy' ? 1.5 : 1), fill = opts.space === 'airy' ? 0.88 : 1;
    var W = A.W, H = A.H, rx = W2 / W, ry = H2 / H, page = bx(0, 0, W2, H2), inset = opts.inset || null, E = inset || { l: 0, t: 0, r: 0, b: 0 }, sheet = bx(-E.l, -E.t, W2 + E.r, H2 + E.b);
    var k = Math.min(W2, H2) / Math.min(W, H), geo = Math.sqrt(rx * ry);
    var M = A.margin * k * air * (inset ? 0.3 : 1), G = Math.min(W2, H2) * 0.04 * air, textCap = Math.max(k, geo) * 1.2;
    var mirror = !!opts.mirror, change = (W2 / H2) / (W / H), maps = {}, safe = bx(M, M, W2 - M, H2 - M), i, j;

    function toEdge(z) { // carry a full-bleed area on to the real edge
      return bx(z.l <= 0.5 ? z.l - E.l : z.l, z.t <= 0.5 ? z.t - E.t : z.t, z.r >= W2 - 0.5 ? z.r + E.r : z.r, z.b >= H2 - 0.5 ? z.b + E.b : z.b);
    }
    function put(it, m, zone) {
      var b = mapBox(it.b, m), c = zone ? cut(zone, sheet) : sheet;
      if (!zone && it.out && it.role !== 'background' && it.role !== 'decoration') c = cut(mapBox(it.v, m), sheet);
      maps[it.id] = { sx: m.sx, sy: m.sy, tx: m.tx, ty: m.ty, box: b, role: it.role,
        clip: (b.l < c.l - 0.5 || b.t < c.t - 0.5 || b.r > c.r + 0.5 || b.b > c.b + 0.5) ? c : null };
      if (it.glass) maps[it.id].mirror = true;
    }
    // A background photo seen in the mirror: the same picture with left and right swapped.
    function glass(it) {
      if (!mirror || !it.photo) return it;
      return { id: it.id, role: it.role, photo: true, main: it.main, fill: it.fill, out: it.out, glass: true, b: bx(W - it.b.r, it.b.t, W - it.b.l, it.b.b), v: bx(W - it.v.r, it.v.t, W - it.v.l, it.v.b) };
    }
    function putAll(list, m, zone) { for (var n = 0; n < list.length; n++) put(list[n], m, zone); }

    var flat = W2 / H2 >= 3.5, marks = [];

    // Logos, small corner items and anything the designer pinned. Very flat sizes put corner items at
    // mid-height, like a web banner; pinned ones always go exactly where they were told.
    function laneOf(mk) { return mk.anchor[0] + ((flat && !mk.pinned) ? 'm' : mk.anchor[1]); }
    function placeMarks() {
      var used = {}, lane = {}, i, mk, key, sw, sh, room, tall, sc, boost, mw, mh, push, side, up, x, y, mm;
      for (i = 0; i < A.marks.length; i++) lane[laneOf(A.marks[i])] = (lane[laneOf(A.marks[i])] || 0) + 1;
      for (i = 0; i < A.marks.length; i++) {
        mk = A.marks[i]; key = laneOf(mk); sw = w(safe); sh = h(safe); boost = mk.items[0].boost || 1;
        room = (key.charAt(0) === 'c' && !flat) ? 0.5 : (sw < sh * 0.5 ? 0.46 : 0.3);
        tall = flat ? 0.7 : 0.2 * clamp(boost, 1, 1.5);
        if (mk.pinned) { room = (key === 'lm' || key === 'rm') ? 0.45 : Math.max(room, clamp(w(mk.box) / W + 0.05, 0.3, 0.6)); tall = Math.max(tall, clamp(h(mk.box) / H + 0.05, 0.2, 0.6)); }
        sc = Math.min(clamp(geo, k, Math.max(k, 1.5)) * boost, sw * room / lane[key] / w(mk.box), sh * tall / h(mk.box));
        if (mk.items[0].role === 'logo') sc = Math.min(sc * logoSize, sw * 0.8 / lane[key] / w(mk.box), sh * (flat ? 0.95 : Math.max(0.35, tall)) / h(mk.box));
        mw = w(mk.box) * sc; mh = h(mk.box) * sc; push = used[key] || 0; side = key.charAt(0); up = key.charAt(1);
        x = side === 'l' ? safe.l + push : (side === 'r' ? safe.r - mw - push : (W2 - mw) / 2 + push);
        y = up === 't' ? safe.t : (up === 'b' ? safe.b - mh : (safe.t + safe.b - mh) / 2);
        used[key] = push + mw + G;
        mm = mapTo(mk.box, sc, x, y);
        putAll(mk.items, mm);
        marks.push({ box: mapBox(mk.box, mm), src: mk.box, middle: key === 'cm', beside: !!mk.pinned && (key === 'lm' || key === 'rm') });
      }
    }
    // Room left once the logos are out of the way, taken as rows or as side columns.
    function clear(zone, rows) {
      var o = bx(zone.l, zone.t, zone.r, zone.b), q, m;
      for (q = 0; q < marks.length; q++) {
        m = marks[q].box;
        if (marks[q].middle || !hits(m, zone)) continue;
        if (rows && !marks[q].beside) { if ((m.t + m.b) / 2 < (zone.t + zone.b) / 2) o.t = Math.max(o.t, m.b + G); else o.b = Math.min(o.b, m.t - G); }
        else if ((m.l + m.r) / 2 < (zone.l + zone.r) / 2) o.l = Math.max(o.l, m.r + G); else o.r = Math.min(o.r, m.l - G);
      }
      return o;
    }

    // A text-only design is stacked row by row, but on flat banners it follows the general placement.
    if (A.campaign && (!A.poster || W2 / H2 > 2.2)) return planCampaign(withPads(A.campaign));

    // A part on a colour band takes up the height of the band around it.
    function withPads(C) {
      var o = {}, key, n, B, p, q, hh;
      for (key in C) if (C.hasOwnProperty(key)) o[key] = C[key];
      for (n = 0; n < C.bands.length; n++) {
        B = C.bands[n]; p = B.key ? o[B.key] : null;
        if (!p || p.raw) continue;
        q = {}; for (key in p) if (p.hasOwnProperty(key)) q[key] = p[key];
        hh = h(p.box) * 0.4; q.raw = p.box;
        q.box = bx(p.box.l, p.box.t - clamp(p.box.t - B.item.v.t, 0, hh), p.box.r, p.box.b + clamp(B.item.v.b - p.box.b, 0, hh));
        o[B.key] = q;
      }
      return o;
    }
    // ---- placement by artboard ratio ----
    // The proportions come from the team's reference designs: landscape has the picture on one side and
    // the copy on the other, square and 4:5 have the copy on top and the terms along the bottom, tall
    // sizes add website and shop now at the foot. Any part may be missing; others are added.
    function planCampaign(C) {
      var shape = W2 / H2, menu, pick, i, n, one, ox, oy, extras = [], low = Math.min(W2, H2), Z = bx(0, 0, W2, H2), ZW, ZH, ref, tall;
      var first = C.side || (A.ltr ? 'l' : 'r'), home = opts.flip ? (first === 'r' ? 'l' : 'r') : first, away = home === 'r' ? 'l' : 'r', focus = C.focus, scene = C.scene, heroShare = 0, names = ['logo', 'tagline', 'sub', 'website', 'shop', 'terms'], plain = !C.hero && !hasPhoto();
      if (keepOnly) menu = ['same'];
      else {
        if (plain) menu = shape > 2.6 ? ['columns', 'centred'] : ['centred'].concat(shape >= 1.19 ? ['columns'] : []);
        else menu = shape > 2.6 ? ['columns', 'beside'] : (shape >= 1.19 ? ['beside', 'other side', 'centred'] : ['above', 'below']);
        if (change < 1.04 && change > 1 / 1.04 && !(opts.flip && shape >= 1.19) && !A.added) menu.unshift('same');
      }
      pick = menu[want % menu.length];
      // Turning the original over as it is: the free part of the picture has to change sides with the copy.
      if (pick === 'same' && opts.flip && C.side) mirror = !mirror;
      if (mirror) { focus = [W - C.focus[0], C.focus[1]]; scene = bx(W - C.scene.r, C.scene.t, W - C.scene.l, C.scene.b); }
      for (i = 0; i < A.decor.length; i++) {
        var pd = A.decor[i], pa = spot(pd.v, W, H);
        put(pd, mapTo(pd.b, geo, edge(pd.b.l, pd.b.r, W, W2, pa[0]), edge(pd.b.t, pd.b.b, H, H2, pa[1])), sheet);
      }
      if (pick === 'same') {
        one = Math.min(rx, ry); ox = (W2 - W * one) / 2; oy = (H2 - H * one) / 2; n = { sx: one, sy: one, tx: ox, ty: oy };
        for (i = 0; i < names.length; i++) if (C[names[i]]) putAll(C[names[i]].items, n);
        for (i = 0; i < C.extra.length; i++) putAll(C.extra[i].items, n);
        if (C.hero) putAll(C.hero.items, n);
        for (i = 0; i < C.strips.length; i++) strip(C.strips[i]);
        for (i = 0; i < C.bands.length; i++) bandTo(C.bands[i].item, bx(0, C.bands[i].item.v.t * one + oy, W2, C.bands[i].item.v.b * one + oy));
        placeMarks(); picture(null);
      } else {
        for (i = 0; i < C.strips.length; i++) { // footer and header bars first; the rest shares what is left
          strip(C.strips[i]); n = maps[C.strips[i].item.id].box; n = maps[C.strips[i].item.id].clip || n;
          if (C.strips[i].across) { if ((n.t + n.b) / 2 < H2 / 2) Z.t = Math.max(Z.t, n.b); else Z.b = Math.min(Z.b, n.t); }
          else if ((n.l + n.r) / 2 < W2 / 2) Z.l = Math.max(Z.l, n.r); else Z.r = Math.min(Z.r, n.l);
        }
        placeMarks();
        ZW = w(Z); ZH = h(Z); ref = Math.min(ZH, ZW * 1.78); tall = clamp((ZH / ZW - 1) / 0.78, 0, 1);
        if (pick === 'beside' || pick === 'other side') beside(pick === 'beside' ? home : away);
        else if (pick === 'columns') columns(home);
        else { // the copy gives way, step by step, until the main object is large
          for (i = 0; i < 7; i++) { upright(pick, 1 - i * 0.07); if (!C.hero || heroShare >= 1) break; }
        }
        for (i = 0; i < C.bands.length; i++) behindPart(C.bands[i]);
      }
      return { mode: pick, placed: true, variant: want % menu.length, variants: menu.length, maps: maps, extras: extras };

      function hasPhoto() { for (var q = 0; q < A.bg.length; q++) if (A.bg[q].photo) return true; return false; }
      // How large a part may get: share of the width, share of the height, and for single lines the
      // height of a line.
      function scaleOf(p, wide, high, line) {
        var s = Math.min(wide / w(p.box), high / h(p.box)), n, big = 0;
        if (line) { for (n = 0; n < p.items.length; n++) if (p.items[n].text || p.items.length === 1) big = Math.max(big, h(p.items[n].v) / p.items[n].lines); if (big) s = Math.min(s, line / big); }
        return s;
      }
      function fineOf(T, room, stacked, cap) {
        var F = {}, P = T.pieces, n, wide = 0, sum = 0, high = 0, a, b;
        for (n = 0; n < P.length; n++) { wide = Math.max(wide, w(P[n].box)); sum += w(P[n].box); high += h(P[n].box); }
        a = Math.min(cap / Math.max(T.line, 0.01), (room - low * 0.05 * (P.length - 1)) / sum); b = Math.min(cap / Math.max(T.line, 0.01), room / wide);
        F.stack = P.length > 1 && (stacked || a < b * 0.8); F.s = F.stack ? b : a; F.gap = T.line * F.s * 0.25;
        F.h = F.stack ? high * F.s + F.gap * (P.length - 1) : h(P[0].box) * F.s;
        for (n = 1; n < P.length && !F.stack; n++) F.h = Math.max(F.h, h(P[n].box) * F.s);
        return F;
      }
      function fineAt(T, F, top, zone) {
        var P = T.pieces, n, q, y = top, pw;
        for (n = 0; n < P.length; n++) {
          pw = w(P[n].box) * F.s;
          if (F.stack) { // pieces from one line start with the side that is read first
            q = T.stacked || A.ltr ? n : P.length - 1 - n;
            putAll(P[q].items, mapTo(P[q].box, F.s, (zone.l + zone.r - w(P[q].box) * F.s) / 2, y)); y += h(P[q].box) * F.s + F.gap;
          } else {
            q = T.stacked && !A.ltr ? P.length - 1 - n : n;
            putAll(P[n].items, mapTo(P[n].box, F.s, P.length === 1 ? (zone.l + zone.r - pw) / 2 : zone.l + (w(zone) - pw) * q / (P.length - 1), top));
          }
        }
      }
      // Parts under each other inside a zone. list: { p, s or F, gap above, pad }.
      function stack(list, zone, from, spread) {
        var total = 0, gaps = 0, n, f, room = h(zone), y, o, gap, fixed = 0, slack;
        if (!list.length) return { t: from === 'b' ? zone.b : zone.t, b: from === 'b' ? zone.b : zone.t };
        for (n = 0; n < list.length; n++) {
          o = list[n];
          if (o.F) fixed += o.F.h; else total += h(o.p.box) * o.s;
          if (n) gaps += o.gap;
        }
        f = total ? Math.max(0.02, Math.min(1, (room - fixed - gaps) / total)) : 1;
        if (f < 0.75 && gaps) { gaps *= 0.6; for (n = 0; n < list.length; n++) list[n].gap *= 0.6; f = total ? Math.max(0.02, Math.min(1, (room - fixed - gaps) / total)) : 1; }
        slack = Math.max(0, room - fixed - gaps - total * f);
        gap = spread && list.length > 1 ? Math.min(slack / (list.length - 1), room * 0.06) : 0;
        slack -= gap * (list.length - 1);
        y = from === 't' ? zone.t : (from === 'b' ? zone.b - (room - slack) : zone.t + slack / 2);
        o = { t: y };
        for (n = 0; n < list.length; n++) {
          if (n) y += list[n].gap + gap;
          if (list[n].F) { fineAt(list[n].p, list[n].F, y, zone); y += list[n].F.h; }
          else { putAll(list[n].p.items, mapTo(list[n].p.box, list[n].s * f, (zone.l + zone.r - w(list[n].p.box) * list[n].s * f) / 2, y)); y += h(list[n].p.box) * list[n].s * f; }
        }
        o.b = y;
        return o;
      }
      // A sub tagline the designer drew smaller than the tagline stays the smaller one of the two.
      function below(s, base) {
        var t = C.tagline, u = C.sub;
        if (!t || !base || h(t.box) / t.items[0].lines <= h(u.box) / u.items[0].lines) return s;
        return Math.min(s, base * Math.max(1.15, 0.8 * h(t.box) / t.items[0].lines / (h(u.box) / u.items[0].lines)));
      }
      // Parts keep the order of the design. Parts that stand next to each other keep the order given here.
      function inOrder(list) {
        var n, q, o;
        if (C.side || W / H > 1.3) return list;
        for (n = 1; n < list.length; n++) for (q = n; q > 0 && under(list[q - 1].p.box, list[q].p.box); q--) { o = list[q]; list[q] = list[q - 1]; list[q - 1] = o; o = list[q].gap; list[q].gap = list[q - 1].gap; list[q - 1].gap = o; }
        return list;
        function under(a, b) { return (a.t + a.b) / 2 > (b.t + b.b) / 2 && Math.min(a.b, b.b) - Math.max(a.t, b.t) < 0.5 * Math.min(h(a), h(b)); }
      }
      function boost() { return clamp(C.logo.items[0].boost || 1, 1, 1.6); }
      // Other texts keep their size relative to the tagline, and their place before or after the sub tagline.
      function withExtras(list, base, wide, high, gap, where) {
        var n, e, s, at;
        for (n = 0; n < C.extra.length; n++) {
          e = C.extra[n];
          if ((where === 'end') !== isLow(e) && where !== 'all') continue;
          s = Math.min(wide / w(e.box), high / h(e.box), base || Infinity);
          for (at = list.length; at > 0; at--) if (list[at - 1].p.kind === 'logo' || list[at - 1].p.box.t <= e.box.t) break;
          list.splice(at, 0, { p: e, gap: gap, s: s });
        }
        return list;
      }
      function isLow(e) { return (e.box.t + e.box.b) / 2 > H * 0.68; }

      // Square, 4:5, tall: copy on top, picture in the middle, the rest at the foot.
      function upright(kind, give) {
        var slim = ZH / ZW > 2.1, few = !C.website && !C.shop, mx = ZW * 0.045 * (inset ? 0.3 : 1) * air, wide = ZW - 2 * mx;
        var top = inset ? ref * 0.01 : (ref * 0.02 + (ZH * 0.035 + ref * 0.015) * tall) * air, foot = inset ? ref * 0.01 : (ref * (0.02 + 0.008 * tall) + (few && !print() ? ZH * 0.06 * tall : 0)) * air;
        var l = Z.l + mx, rr = Z.r - mx, head = [], end = [], lead = [], a, b, high = kind === 'centred' && !plain ? 0.62 : (plain ? 0.95 : 0.48), big = (plain ? 1.12 : 1) * give, base, mid;
        if (C.hero) high *= 0.94 * give;
        if (C.logo && ZH / ZW >= 1.5 && w(C.logo.box) < h(C.logo.box) * 1.25) {
          // An upright logo on an upright artboard is as wide as the copy, as far as the picture can spare the height.
          lead.push({ p: C.logo, gap: 0, s: scaleOf(C.logo, wide, ZH * (0.2 + 0.12 * clamp(ZH / ZW - 1.5, 0, 1)) * clamp(logoSize, 0.75, 1.2)) }); high = Math.max(high, 0.56);
        } else if (C.logo) lead.push({ p: C.logo, gap: 0, s: scaleOf(C.logo, Math.min(wide, ZW * (0.55 + 0.17 * tall) * clamp(1 / (C.logo.items[0].boost || 1), 1, 1.25) * logoSize), ref * (0.135 - 0.03 * tall) * boost() * logoSize * give) });
        if (C.tagline) { base = scaleOf(C.tagline, Math.min(wide, ZW * (0.77 + 0.05 * tall + (slim ? 0.06 : 0)) * big) * fill, ref * 0.26 * big * big); head.push({ p: C.tagline, gap: ref * 0.04 * air, s: base }); }
        if (C.sub) head.push({ p: C.sub, gap: ref * 0.018 * air, s: below(scaleOf(C.sub, Math.min(wide, ZW * (0.7 + 0.045 * tall + (slim ? 0.1 : 0)) * big) * fill, ref * 0.105 * big), base) });
        withExtras(head, base, wide * 0.9, ref * (plain ? 0.36 : 0.2), ref * 0.025 * air, 'head');
        if (C.website) end.push({ p: C.website, gap: ref * 0.045 * air, s: scaleOf(C.website, ZW * 0.5, ref * 0.08 * give, low * 0.066 * give) });
        if (C.shop) end.push({ p: C.shop, gap: ref * 0.026 * air, s: scaleOf(C.shop, ZW * 0.5, ref * 0.09 * give, low * 0.078 * give) });
        withExtras(end, base, wide * 0.7, ref * 0.12, ref * 0.025 * air, 'end');
        if (C.terms) { // along the bottom edge of a square, above the website on a tall size
          n = { p: C.terms, gap: ref * 0.035 * air, F: fineOf(C.terms, wide, ZW / ZH < 0.7, low * (0.022 + 0.005 * tall)) };
          if (ZW / ZH < 0.7) end.unshift(n); else end.push(n);
        }
        if (C.hero && kind === 'above' && !C.side && W / H <= 1.3) { // above and below the main object as in the design
          n = lead.concat(head, end); lead = []; head = []; end = []; mid = (C.hero.box.t + C.hero.box.b) / 2;
          for (b = 0; b < n.length; b++) if ((n[b].p.box.t + n[b].p.box.b) / 2 < mid) head.push(n[b]); else end.push(n[b]);
        }
        if (kind === 'below') { end = head.concat(end); head = []; }
        if (plain) { head = inOrder(lead.concat(head)); lead = C.logo && head.length && head[0].p === C.logo ? [head.shift()] : []; }
        if (!plain) { lead = inOrder(lead.concat(head)); head = []; }
        end = inOrder(end);
        b = stack(end, bx(l, Z.t + ZH * (kind === 'below' ? 0.42 : 0.62), rr, Z.b - foot), 'b', false);
        a = stack(lead, bx(l, Z.t + top, rr, Math.min(Z.t + ZH * high, b.t - ref * 0.02)), 't', false);
        if (head.length) { mid = stack(head, bx(l, a.b + ref * 0.04, rr, b.t - ref * 0.04), 'm', true); a.b = mid.b; }
        main(bx(Z.l, a.b + ref * (C.hero ? 0.032 : 0.018), Z.r, b.t - (end.length ? ref * (C.hero ? 0.028 : 0.018) : 0)), 0.97, 0.58);
        picture(bx(0, a.b, W2, Math.max(a.b + 1, b.t)));
      }
      function print() { return !!opts.print; }

      // Landscape: one half for the copy, the other for the picture.
      function beside(side) {
        var m = ZW * 0.02 * (inset ? 0.4 : 1), col = ZW * (C.hero ? (shape < 1.45 ? 0.42 : 0.39) : (shape < 1.45 ? 0.47 : 0.45)), top = Z.t + ZH * (inset ? 0.01 : 0.035 * air), foot = Z.b - ZH * (inset ? 0.01 : 0.065 * air), edge = ZH * 0.045 * air, list = [], base, x = side === 'r' ? Z.r - m - col : Z.l + m, zone = bx(x, top, x + col, foot);
        if (C.logo) list.push({ p: C.logo, gap: 0, s: scaleOf(C.logo, col * Math.min(1, 0.97 * logoSize), ZH * 0.2 * boost() * logoSize) });
        if (C.tagline) { base = scaleOf(C.tagline, col * 0.97 * fill, ZH * 0.3); list.push({ p: C.tagline, gap: ZH * 0.06 * air, s: base }); }
        if (C.sub) list.push({ p: C.sub, gap: edge, s: below(scaleOf(C.sub, col * fill, ZH * 0.12), base) });
        withExtras(list, base, col * 0.95, ZH * 0.24, edge, 'all');
        if (C.website) list.push({ p: C.website, gap: edge, s: scaleOf(C.website, col * 0.6, ZH * 0.1, low * 0.07) });
        if (C.shop) list.push({ p: C.shop, gap: edge * 0.6, s: scaleOf(C.shop, col * 0.6, ZH * 0.12, low * 0.088) });
        if (C.terms) list.push({ p: C.terms, gap: edge * 1.2, F: fineOf(C.terms, col, true, low * 0.028) });
        stack(inOrder(list), zone, 'm', true);
        n = side === 'r' ? bx(Z.l, Z.t, zone.l - m, Z.b) : bx(zone.r + m, Z.t, Z.r, Z.b);
        main(n);
        picture(side === 'r' ? bx(0, 0, zone.l, H2) : bx(zone.r, 0, W2, H2), side);
      }

      // Flat banners: picture, then logo, text and action next to each other, in reading order.
      function columns(side) {
        var share = plain ? 1 : (shape > 5 ? 0.8 : 0.68) - (C.hero ? (shape > 5 ? 0.04 : 0.1) : 0), m = Math.min(ZW * 0.02, ZH * 0.12), top = Z.t + ZH * 0.08, foot = Z.b - ZH * 0.08, zone = side === 'r' ? bx(Z.r - ZW * share + (plain ? m : 0), top, Z.r - m, foot) : bx(Z.l + m, top, Z.l + ZW * share - (plain ? m : 0), foot);
        var acts = !!(C.website || C.shop), gap = Math.min(ZW * 0.025, ZH * 0.2), parts = C.logo ? (acts ? [0.29, 0.5, 0.21] : [0.33, 0.67]) : (acts ? [0.75, 0.25] : [1]), x, cols = [], list, cw, width = w(zone) - gap * (parts.length - 1), t = C.logo ? 1 : 0, base;
        if (C.logo) cols.push([{ p: C.logo, gap: 0, s: scaleOf(C.logo, width * parts[0], h(zone) * Math.min(0.95, 0.6 * boost() * logoSize)) }]);
        list = [];
        if (C.tagline) { base = scaleOf(C.tagline, width * parts[t] * fill, h(zone) * 0.6); list.push({ p: C.tagline, gap: 0, s: base }); }
        if (C.sub) list.push({ p: C.sub, gap: ZH * 0.05, s: below(scaleOf(C.sub, width * parts[t] * fill, h(zone) * 0.3), base) });
        withExtras(list, base, width * parts[t], h(zone) * 0.5, ZH * 0.05, 'all');
        if (C.terms) list.push({ p: C.terms, gap: ZH * 0.05, F: fineOf(C.terms, width * parts[t], false, low * 0.06) });
        cols.push(list);
        if (acts) {
          list = [];
          if (C.website) list.push({ p: C.website, gap: 0, s: scaleOf(C.website, width * parts[t + 1], h(zone) * 0.4) });
          if (C.shop) list.push({ p: C.shop, gap: ZH * 0.06, s: scaleOf(C.shop, width * parts[t + 1], h(zone) * 0.45) });
          cols.push(list);
        }
        x = side === 'r' ? zone.r : zone.l;
        for (n = 0; n < cols.length; n++) {
          inOrder(cols[n]);
          cw = width * parts[n];
          stack(cols[n], side === 'r' ? bx(x - cw, zone.t, x, zone.b) : bx(x, zone.t, x + cw, zone.b), 'm', false);
          x += (cw + gap) * (side === 'r' ? -1 : 1);
        }
        n = side === 'r' ? bx(Z.l, Z.t, zone.l - gap * 0.6, Z.b) : bx(zone.r + gap * 0.6, Z.t, Z.r, Z.b);
        main(n);
        picture(side === 'r' ? bx(0, 0, zone.l, H2) : bx(zone.r, 0, W2, H2), side);
      }

      // The product or main picture: whole and as large as its room allows. Several separate pictures
      // are set out again in the rows and columns that suit the room best.
      function main(room, wantW, wantH) {
        var P, n, s, best = 0, cols = 0, c, rows, cw, ch, t, gap = low * 0.03, q, x, y, k;
        if (!C.hero || w(room) <= 2 || h(room) <= 2) { if (C.hero) putAll(C.hero.items, mapTo(C.hero.box, 0.02, room.l, room.t)); return; }
        s = Math.min(w(room) / w(C.hero.box), h(room) / h(C.hero.box)); P = C.hero.pieces;
        // How close it comes to the size it should have here: most of the width, or half the height.
        if (wantW) heroShare = s / Math.min(ZW * wantW / w(C.hero.box), ZH * wantH / h(C.hero.box));
        if (P.length > 1 && P.length <= 12) for (c = 1; c <= P.length; c++) {
          rows = Math.ceil(P.length / c); cw = (w(room) - gap * (c - 1)) / c; ch = (h(room) - gap * (rows - 1)) / rows; t = Infinity;
          for (n = 0; n < P.length; n++) t = Math.min(t, cw / w(P[n].box), ch / h(P[n].box));
          if (t > best) { best = t; cols = c; }
        }
        if (best <= s * 1.15) {
          y = C.hero.ground && room.b >= Z.b - ZH * 0.07 ? Z.b - h(C.hero.box) * s : (room.t + room.b - h(C.hero.box) * s) / 2;
          putAll(C.hero.items, mapTo(C.hero.box, s, (room.l + room.r - w(C.hero.box) * s) / 2, y));
          return;
        }
        P = P.slice(0); P.sort(function (a, b) { return Math.abs(a.box.t - b.box.t) > Math.min(h(a.box), h(b.box)) * 0.4 ? a.box.t - b.box.t : (A.ltr ? a.box.l - b.box.l : b.box.r - a.box.r); });
        rows = Math.ceil(P.length / cols); ch = 0; cw = 0;
        for (n = 0; n < P.length; n++) { cw = Math.max(cw, w(P[n].box) * best); ch = Math.max(ch, h(P[n].box) * best); }
        for (n = 0; n < P.length; n++) {
          q = Math.floor(n / cols); k = Math.min(cols, P.length - q * cols); c = n - q * cols; if (!A.ltr) c = k - 1 - c;
          x = (room.l + room.r) / 2 - (k * cw + (k - 1) * gap) / 2 + c * (cw + gap) + (cw - w(P[n].box) * best) / 2;
          y = (room.t + room.b) / 2 - (rows * ch + (rows - 1) * gap) / 2 + q * (ch + gap) + (ch - h(P[n].box) * best) / 2;
          putAll(P[n].items, mapTo(P[n].box, best, x, y));
        }
      }
      // A colour band runs edge to edge behind its part, as high as it was around it.
      function behindPart(B) {
        var p = B.key ? C[B.key] : null, u = null, n, up, down, v = B.item.v;
        if (p) for (n = 0; n < p.items.length; n++) if (maps[p.items[n].id]) u = join(u, maps[p.items[n].id].box);
        if (!u) { bandTo(B.item, bx(0, v.t * ry, W2, v.b * ry)); return; }
        n = h(u) / h(p.raw || p.box); up = p.raw ? (p.raw.t - p.box.t) * n : 0; down = p.raw ? (p.box.b - p.raw.b) * n : 0;
        if (pick === 'beside' || pick === 'other side' || pick === 'columns') {
          n = low * 0.03;
          bandTo(B.item, bx((u.l + u.r) / 2 > W2 / 2 || pick === 'columns' ? u.l - n : 0, u.t - up, (u.l + u.r) / 2 > W2 / 2 && pick !== 'columns' ? W2 : u.r + n, u.b + down));
        } else bandTo(B.item, bx(0, u.t - up, W2, u.b + down));
      }

      // Quarter turn, so the edge it starts from becomes the copy's side. It reaches as far past the copy
      // as it did in the design. Only the shading behind the headline turns.
      function turnShade(it, free, side) {
        var v = it.v, up = v.t <= H * 0.02 && v.b < H * 0.95, down = v.b >= H * 0.98 && v.t > H * 0.05, t = C.tagline || C.sub || C.logo, deep, copy, d, b;
        if (!(it.fade || it.set === 'shade') || it.photo || up === down || !t) return false;
        if (up ? (t.box.t + t.box.b) / 2 > H / 2 : (t.box.t + t.box.b) / 2 < H / 2) return false;
        deep = up ? v.b : H - v.t; copy = up ? C.copyTop : H - C.copyLow;
        d = (W2 - free) * clamp(deep / Math.max(copy, H * 0.05), 1.15, 1.9) + (side === 'r' ? E.r : E.l); d = Math.min(d, w(sheet));
        b = side === 'r' ? bx(sheet.r - d, sheet.t, sheet.r, sheet.b) : bx(sheet.l, sheet.t, sheet.l + d, sheet.b);
        maps[it.id] = { sx: d / h(it.b), sy: h(sheet) / w(it.b), tx: 0, ty: 0, box: b, role: 'shade', clip: null, turn: (side === 'r') === up ? -90 : 90 };
        return true;
      }

      // The background always fills the artboard, with its free part in the free space. A photo too
      // narrow for a wide artboard covers its own side and fades into a plain colour behind the copy.
      function picture(room, side) {
        var n, it, s, x, y, reach, gap = false, photo = false, b, share, rich = false, end, more, turned = false;
        for (n = 0; n < A.bg.length; n++) {
          it = glass(A.bg[n]); b = it.b;
          if (it.fill) { put(it, stretch(b, sheet)); continue; }
          if (!room && (w(it.v) < W * 0.95 || h(it.v) < H * 0.95)) { // a picture on one side keeps its side
            put(it, cover(it.v, toEdge(bx(it.v.l * rx, it.v.t * ry, it.v.r * rx, it.v.b * ry))), sheet); continue;
          }
          if (!room || (C.hero && it.photo)) { put(it, cover(it.v, sheet), sheet); continue; } // behind a product it is only a backdrop
          s = Math.max(w(sheet) / w(b), h(sheet) / h(b));
          if (it.photo) photo = true;
          more = it.photo && area(b) > area(it.v) * 1.3;
          if (more) { // there is more picture than the design shows: zoom out until the free part of the scene fits its room
            rich = true;
            end = Math.min(Math.max(w(sheet) / w(it.v), h(sheet) / h(it.v)), 1.15 * Math.min(w(room) / w(scene), h(room) / h(scene)));
            if (it.main) end *= 1.18;
            s = side ? Math.max(h(sheet) / h(b), end) : Math.max(s, end);
            if (side) {
              x = (room.l + room.r) / 2; // a little larger when that lets the picture run on behind the copy
              end = side === 'r' ? (sheet.r - x) / (b.r - focus[0]) : (x - sheet.l) / (focus[0] - b.l);
              if (end > s && end <= s * 1.3) s = end;
              share = side === 'r' ? (x - sheet.l) / (focus[0] - b.l) : (sheet.r - x) / (b.r - focus[0]);
              if (share > s && share <= s * 1.5) s = share;
              x -= (focus[0] - b.l) * s;
              if (side === 'r') x = Math.min(x, sheet.l); else x = Math.max(x, sheet.r - w(b) * s);
              if (w(b) * s >= w(sheet)) x = clamp(x, sheet.r - w(b) * s, sheet.l);
              end = side === 'r' ? x + w(b) * s : W2 - x; gap = side === 'r' ? end < sheet.r - 0.5 : x > sheet.l + 0.5;
            } else x = clamp((room.l + room.r) / 2 - (focus[0] - b.l) * s, sheet.r - w(b) * s, sheet.l);
          } else if (side && it.photo && w(b) / h(b) < 0.8 * shape) {
            share = w(room) / W2; reach = (share + 0.1) * W2 + (side === 'r' ? E.l : E.r);
            s = Math.max(h(sheet) / h(b), reach / w(b)); gap = true;
            x = (room.l + room.r) / 2 - (focus[0] - b.l) * s;
            if (side === 'r') x = Math.max(Math.min(x, sheet.l), sheet.l + reach - w(b) * s); else x = Math.min(Math.max(x, sheet.r - w(b) * s), sheet.r - reach);
          } else x = clamp((room.l + room.r) / 2 - (focus[0] - b.l) * s, sheet.r - w(b) * s, sheet.l);
          y = clamp((room.t + room.b) / 2 - (focus[1] - b.t) * s, sheet.b - h(b) * s, sheet.t);
          put(it, mapTo(b, s, x, y), sheet);
        }
        // Shading made for another arrangement would darken the wrong side, so it is left out there.
        if (!room || (C.side || null) === (side || null)) for (n = 0; n < C.shades.length; n++) {
          it = C.shades[n];
          put(it, stretch(it.b, bx(sheet.l + it.b.l * w(sheet) / W, sheet.t + it.b.t * h(sheet) / H, sheet.l + it.b.r * w(sheet) / W, sheet.t + it.b.b * h(sheet) / H)), sheet);
        }
        // Landscape: shading made for copy at the top (or foot) turns with the copy and comes in from its side.
        else if (side && !C.side) for (n = 0; n < C.shades.length; n++) turned = turnShade(C.shades[n], w(room), side) || turned;
        if (gap) extras.push({ kind: 'base', box: sheet });
        if (side && photo && (gap || !C.shades.length || C.side !== side)) {
          share = w(room);
          b = side === 'r' ? bx(share - W2 * 0.12, sheet.t, sheet.r, sheet.b) : bx(sheet.l, sheet.t, W2 - share + W2 * 0.12, sheet.b);
          n = W2 * 0.16;
          if (rich) { n = W2 * 0.26; if (gap) n = clamp(end - (share - W2 * 0.12) - W2 * 0.01, W2 * 0.05, n); }
          extras.push({ kind: 'fade', box: b, side: side, solid: n / w(b), strength: gap ? 100 : (turned ? 60 : (rich ? 88 : 80)) });
        }
      }
    }

    // 1. Backgrounds fill the size: plain rectangles are stretched, pictures are cropped.
    for (i = 0; i < A.bg.length; i++) {
      if (A.bg[i].fill) put(A.bg[i], stretch(A.bg[i].b, sheet));
      else put(glass(A.bg[i]), cover(glass(A.bg[i]).v, sheet), sheet);
    }

    if (A.poster) {
      for (i = 0; i < A.decor.length; i++) {
        var pd = A.decor[i], pa = spot(pd.v, W, H);
        put(pd, mapTo(pd.b, geo, edge(pd.b.l, pd.b.r, W, W2, pa[0]), edge(pd.b.t, pd.b.b, H, H2, pa[1])), sheet);
      }
      placeMarks();
      var roomy = clear(safe, W2 / H2 <= 2.2);
      if (w(roomy) > W2 * 0.3 && h(roomy) > H2 * 0.3) safe = roomy;
      var shape = W2 / H2, menu = [], bandRow = null, others = 0, pick;
      for (i = 0; i < A.poster.length; i++) {
        if (A.poster[i].band) bandRow = (bandRow || !A.poster[i].items.length) ? 'no' : A.poster[i];
        else if (A.poster[i].kind !== 'fine') others++;
      }
      var canSplit = bandRow && bandRow !== 'no' && others > 0 && shape >= 0.95 && shape < 5;
      if (keepOnly || (change < 1.04 && change > 1 / 1.04)) menu.push('same');
      if (!keepOnly) {
        if (shape > 2.2) { menu.push('columns'); if (canSplit) menu.push('split'); if (shape < 4) menu.push('stack'); }
        else { menu.push('stack'); if (canSplit) menu.push('split'); menu.push('grouped'); if (shape > 1.4) menu.push('columns'); }
      }
      pick = menu[want % menu.length];
      if (pick === 'same') {
        // A straight scale, with bands still running edge to edge.
        var one = Math.min(rx, ry), ox = (W2 - W * one) / 2, oy = (H2 - H * one) / 2;
        for (i = 0; i < A.poster.length; i++) {
          if (A.poster[i].band) bandTo(A.poster[i].band, bx(0, A.poster[i].band.v.t * one + oy, W2, A.poster[i].band.v.b * one + oy));
          putAll(A.poster[i].items, { sx: one, sy: one, tx: ox, ty: oy });
        }
      } else if (pick === 'columns') posterAcross();
      else if (pick === 'split') posterSplit(bandRow);
      else posterDown(A.poster, safe, pick === 'grouped');
      return { mode: pick, variant: want % menu.length, variants: menu.length, maps: maps };
    }
    function bandTo(it, z) { z = toEdge(z); if (it.fill) put(it, stretch(it.b, z)); else put(it, cover(it.v, z), z); }

    // Small print: side by side where that is readable, otherwise one line under the other.
    function finePlan(row, room) {
      var P = row.pieces, sum = 0, wide = 0, tall = 0, n, cap = Math.min(W2, H2) * 0.024 / Math.max(row.line, 0.01), a, b, o = {};
      for (n = 0; n < P.length; n++) { sum += w(P[n].box); wide = Math.max(wide, w(P[n].box)); tall += h(P[n].box); }
      a = Math.min(cap, (room - G * (P.length - 1)) / sum); b = Math.min(cap, room / wide);
      o.stack = P.length > 1 && a < b * 0.8 && (W2 / H2 <= 2.2 || room < W2 * 0.7);
      o.s = o.stack ? b : a;
      o.gap = row.line * o.s * 0.5;
      o.h = o.stack ? tall * o.s + o.gap * (P.length - 1) : h(row.box) * o.s;
      return o;
    }
    function putFine(row, F, top, zone) {
      var P = row.pieces, n, q, x, y = top, pw;
      if (F.stack) {
        for (q = 0; q < P.length; q++) {
          n = A.ltr ? q : P.length - 1 - q; // Arabic, on the right, goes first
          putAll(P[n].items, mapTo(P[n].box, F.s, (zone.l + zone.r - w(P[n].box) * F.s) / 2, y));
          y += h(P[n].box) * F.s + F.gap;
        }
        return;
      }
      for (n = 0; n < P.length; n++) {
        pw = w(P[n].box) * F.s;
        x = P.length === 1 ? (zone.l + zone.r - pw) / 2 : zone.l + (w(zone) - pw) * n / (P.length - 1);
        putAll(P[n].items, mapTo(P[n].box, F.s, x, top + (P[n].box.t - row.box.t) * F.s));
      }
    }

    // Rows under each other. Every row grows towards the full width by itself, and the height that is
    // left goes into the bands and the gaps, so the stack reaches from the top to the bottom.
    // `grouped` keeps the offer together in the middle, with the logo and terms at the two ends.
    function posterDown(R, zone, grouped) {
      var n, top = zone.t, bottom = zone.b, sizes = [], low = Infinity, room, need = 0, fixed = 0, f, slack, y, g0, s, pad, bandH = 0, extra, z, hh, side, gw, open = [], opens = 0;
      if (H2 / W2 >= 1.6 && W2 >= 900 && !opts.print) { top = Math.max(top, H2 * 0.1); bottom = Math.min(bottom, H2 * 0.9); } // clear of the story buttons
      for (n = 0; n < R.length; n++) if (R[n].kind === 'main') low = Math.min(low, w(zone) / w(R[n].box));
      for (n = 0; n < R.length; n++) {
        if (R[n].kind === 'fine') { sizes[n] = finePlan(R[n], w(zone)); fixed += sizes[n].h; continue; }
        s = w(zone) / w(R[n].box);
        if (R[n].kind === 'logo') s = Math.min(s, Math.min(s * 0.6 * clamp(1 / (R[n].items[0].boost || 1), 1, 1.35), H2 * 0.14 * clamp(R[n].items[0].boost || 1, 1, 1.5) / h(R[n].box)) * logoSize);
        else s = Math.min(s, low * 1.6) * fill;
        sizes[n] = { s: s };
        need += rowH(R[n]) * s;
        if (R[n].band) bandH += h(R[n].band.v) * s;
      }
      function rowH(row) { return row.band ? h(row.band.v) : h(row.box); }
      for (n = 0; n < R.length - 1; n++) {
        open[n] = (!grouped || R[n].kind === 'logo' || R[n + 1].kind === 'logo' || R[n + 1].kind === 'fine') ? 1 : 0;
        opens += open[n];
      }
      room = bottom - top; g0 = Math.min(W2, H2) * 0.035 * air;
      f = Math.max(0.01, Math.min(1, (room - fixed - g0 * (R.length - 1)) / need));
      slack = Math.max(0, room - fixed - g0 * (R.length - 1) - need * f);
      pad = bandH ? Math.min(1.4, 1 + slack * 0.3 / (bandH * f)) : 1;
      slack -= bandH * f * (pad - 1);
      y = opens ? top : top + slack / 2;
      for (n = 0; n < R.length; n++) {
        if (R[n].kind === 'fine') { putFine(R[n], sizes[n], y, zone); y += sizes[n].h; }
        else {
          s = sizes[n].s * f; hh = rowH(R[n]) * s * (R[n].band ? pad : 1);
          if (R[n].band) {
            z = bx(0, y, W2, y + hh); bandTo(R[n].band, z);
            extra = (hh - h(R[n].band.v) * s) / 2 + (R[n].box.t - R[n].band.v.t) * s;
          } else extra = 0;
          gw = w(R[n].box) * s; side = spot(R[n].box, W, H)[0];
          if (R[n].items.length) putAll(R[n].items, mapTo(R[n].box, s, side === 'l' ? zone.l : (side === 'r' ? zone.r - gw : (zone.l + zone.r - gw) / 2), y + extra));
          y += hh;
        }
        y += g0 + (open[n] ? slack / opens : 0);
      }
    }

    // Two halves: the band becomes a full-height block of colour, everything else stacks beside it.
    function posterSplit(row) {
      var R = [], n, half = W2 * 0.5, right = !A.ltr, s, z, zone, pad = Math.max(M, W2 * 0.04);
      for (n = 0; n < A.poster.length; n++) if (A.poster[n] !== row) R.push(A.poster[n]);
      z = right ? bx(W2 - half, 0, W2, H2) : bx(0, 0, half, H2);
      bandTo(row.band, z);
      s = Math.min((half - 2 * pad) / w(row.box), H2 * 0.62 / h(row.box)) * fill;
      putAll(row.items, mapTo(row.box, s, (z.l + z.r - w(row.box) * s) / 2, (H2 - h(row.box) * s) / 2));
      zone = right ? bx(Math.max(pad, safe.l), safe.t, W2 - half - pad, safe.b) : bx(half + pad, safe.t, Math.min(W2 - pad, safe.r), safe.b);
      posterDown(R, zone, false);
    }

    // Banners: the rows become columns. A band becomes a block of colour around its own text.
    function posterAcross() {
      var R = A.poster, cols = [], n, F, bottom = safe.b, top = safe.t, hh, sum = 0, f, x, gapX, s, z, c, gw, inset, stop = H2;
      for (n = 0; n < R.length; n++) {
        if (R[n].kind !== 'fine') { cols.push({ row: R[n] }); continue; }
        F = finePlan(R[n], w(safe)); bottom -= F.h; putFine(R[n], F, bottom, safe); stop = bottom - M * 0.6; bottom = stop;
      }
      if (stop === H2) bottom = safe.b;
      hh = bottom - top; gapX = Math.max(G, H2 * 0.12); inset = H2 * 0.14;
      for (n = 0; n < cols.length; n++) {
        c = cols[n]; c.s = hh * (c.row.kind === 'logo' ? Math.min(0.9, 0.5 * clamp(c.row.items[0].boost || 1, 1, 1.5) * logoSize) : (c.row.band ? 0.8 : 1)) / h(c.row.box);
        if (c.row.kind === 'logo') c.s = Math.min(c.s, w(safe) * Math.min(0.45, 0.32 * logoSize) / w(c.row.box));
        c.pad = c.row.band ? inset : 0; if (c.row.kind !== 'logo') c.s *= fill; sum += w(c.row.box) * c.s;
      }
      z = 0; for (n = 0; n < cols.length; n++) z += 2 * cols[n].pad;
      f = Math.min(1, (w(safe) - gapX * (cols.length - 1) - z) / sum);
      z = Math.max(0, w(safe) - sum * f - z - gapX * (cols.length - 1));
      x = safe.l; gapX += cols.length > 1 ? Math.min(z / (cols.length - 1), W2 * 0.08) : 0;
      z = -gapX; for (n = 0; n < cols.length; n++) z += w(cols[n].row.box) * cols[n].s * f + 2 * cols[n].pad + gapX;
      x = (safe.l + safe.r - z) / 2;
      if (A.rtl) cols.reverse();
      for (n = 0; n < cols.length; n++) {
        c = cols[n]; s = c.s * f; gw = w(c.row.box) * s;
        if (c.row.band) bandTo(c.row.band, bx(x, 0, x + gw + 2 * c.pad, stop));
        putAll(c.row.items, mapTo(c.row.box, s, x + c.pad, ((c.row.band ? stop : top + bottom) - h(c.row.box) * s) / 2));
        x += gw + 2 * c.pad + gapX;
      }
    }

    // 2. Edge strips keep their edge and take what sits on them along.
    for (i = 0; i < A.strips.length; i++) strip(A.strips[i]);
    function strip(S) {
      var it = S.item, v = it.v, z, th, s, n, kid, b, fit = Infinity, start, a, m, x, y;
      if (S.across) {
        th = Math.min(h(v) * k, H2 * 0.25);
        start = (v.t + v.b) / 2 < H / 2;
        z = start ? bx(0, 0, W2, th) : bx(0, H2 - th, W2, H2);
        if (start) safe.t = Math.max(safe.t, th + G); else safe.b = Math.min(safe.b, H2 - th - G);
      } else {
        th = Math.min(w(v) * k, W2 * 0.25);
        start = (v.l + v.r) / 2 < W / 2;
        z = start ? bx(0, 0, th, H2) : bx(W2 - th, 0, W2, H2);
        if (start) safe.l = Math.max(safe.l, th + G); else safe.r = Math.min(safe.r, W2 - th - G);
      }
      bandTo(it, z);
      if (!S.kids.length) return;
      b = boxOf(S.kids);
      // Enough room: each piece keeps its side of the strip. Not enough: they move as one piece.
      s = S.across ? th / h(v) : th / w(v);
      fit = S.across ? (W2 - 2 * M) / w(b) : (H2 - 2 * M) / h(b);
      if (s > fit) {
        s = fit;
        putAll(S.kids, mapTo(b, s, (z.l + z.r) / 2 - w(b) * s / 2, (z.t + z.b) / 2 - h(b) * s / 2));
        return;
      }
      var groups = cluster(S.kids, function (p, q) { return near(p.v, q.v, Math.min(W, H) * 0.05); });
      for (n = 0; n < groups.length; n++) {
        kid = boxOf(groups[n]); a = spot(kid, W, H);
        if (S.across) { y = z.t + (kid.t - v.t) * s; x = along(kid.l, kid.r, W, W2, a[0], s); }
        else { x = z.l + (kid.l - v.l) * s; y = along(kid.t, kid.b, H, H2, a[1], s); }
        m = mapTo(kid, s, x, y);
        putAll(groups[n], m);
      }
    }
    // Position along one side: keeps the distance to the nearest edge, or to the centre.
    function along(lo, hi, size1, size2, side, s) {
      if (side === 'l' || side === 't') return lo * k;
      if (side === 'r' || side === 'b') return size2 - (size1 - hi) * k - (hi - lo) * s;
      return size2 / 2 + ((lo + hi) / 2 - size1 / 2) * s - (hi - lo) * s / 2;
    }

    // 3. Decorations keep hanging off the same edge.
    for (i = 0; i < A.decor.length; i++) {
      var d = A.decor[i], da = spot(d.v, W, H);
      put(d, mapTo(d.b, geo, edge(d.b.l, d.b.r, W, W2, da[0]), edge(d.b.t, d.b.b, H, H2, da[1])), sheet);
    }
    function edge(lo, hi, size1, size2, side) {
      if (side === 'l' || side === 't') return lo * geo - E[side];
      if (side === 'r' || side === 'b') return size2 - (size1 - lo) * geo + E[side];
      return ((lo + hi) / 2) * size2 / size1 - (hi - lo) * geo / 2;
    }

    placeMarks();
    if (!A.blocks.length) return { mode: 'keep', variant: 0, variants: 1, maps: maps };

    // 5. Content. A similar shape keeps the designer's arrangement; a different one is re-arranged.
    var close = change < 1.4 && change > 1 / 1.4, kept = (close || keepOnly) ? keep() : null;
    if (keepOnly) { apply(kept.parts); return { mode: 'keep', variant: 0, variants: 1, maps: maps }; }
    var list = arrange();
    if (kept && kept.clean) list.unshift({ name: 'keep', parts: kept.parts });
    var best = list[want % list.length];
    apply(best.parts);
    return { mode: best.name, variant: want % list.length, variants: list.length, maps: maps };

    function apply(parts) { for (var n = 0; n < parts.length; n++) putAll(parts[n].items, parts[n].map, parts[n].zone); }

    function keep() {
      var parts = [], s = Math.min(rx, ry), clean = true, n, q, b, a, z, m, t;
      for (n = 0; n < A.blocks.length; n++) {
        b = A.blocks[n];
        if (b.panel) {
          z = bx(b.box.l * rx, b.box.t * ry, b.box.r * rx, b.box.b * ry);
          parts.push({ items: b.items, map: cover(b.box, toEdge(z)), zone: toEdge(z), box: z, src: b.box });
          continue;
        }
        a = spot(b.box, W, H);
        var bs = Math.min(clamp(geo, s, s * 1.04), w(safe) / Math.min(w(b.box), W - 2 * A.margin), h(safe) / Math.min(h(b.box), H - 2 * A.margin));
        m = mapTo(b.box, bs, along(b.box.l, b.box.r, W, W2, a[0], bs), b.ground ? H2 - (H - b.box.b) * k - h(b.box) * bs : along(b.box.t, b.box.b, H, H2, a[1], bs));
        t = mapBox(b.box, m);
        if (t.l < -1 || t.t < -1 || t.r > W2 + 1 || t.b > H2 + 1) clean = false;
        parts.push({ items: b.items, map: m, zone: null, box: t, src: b.box });
      }
      for (n = 0; n < parts.length; n++) {
        for (q = n + 1; q < parts.length; q++) if (hits(parts[n].box, parts[q].box) && !hits(parts[n].src, parts[q].src)) clean = false;
        for (q = 0; q < marks.length; q++) if (hits(parts[n].box, marks[q].box) && !hits(parts[n].src, marks[q].src)) clean = false;
      }
      return { parts: parts, clean: clean };
    }

    function arrange() {
      var copy = [], pics = [], panel = null, all = [], n, zones = [], found = [], main = null;
      for (n = 0; n < A.blocks.length; n++) {
        var b = A.blocks[n];
        if (b.panel && (!panel || area(b.box) > area(panel.box))) panel = b;
      }
      for (n = 0; n < A.blocks.length; n++) {
        if (A.blocks[n] === panel) continue;
        all = all.concat(A.blocks[n].items);
        if (A.blocks[n].visual) { pics = pics.concat(A.blocks[n].items); if (!main || area(A.blocks[n].box) > area(main.box)) main = A.blocks[n]; }
        else copy = copy.concat(A.blocks[n].items);
      }
      var fixed = [], base = safe;
      if (panel) {
        // A picture that ran edge to edge becomes a full-bleed half of the new size.
        var share = clamp(area(panel.box) / (W * H), 0.38, 0.6), p = panel.box, z;
        if (!all.length) share = 1;
        if (W2 / H2 >= 1.15) {
          var left = (panel.touch.t && panel.touch.b && !(panel.touch.l && panel.touch.r)) ? (p.l + p.r) / 2 < W / 2 : A.rtl;
          z = left ? bx(0, 0, W2 * share, H2) : bx(W2 * (1 - share), 0, W2, H2);
          base = left ? bx(z.r + G, safe.t, safe.r, safe.b) : bx(safe.l, safe.t, z.l - G, safe.b);
        } else {
          var top = (p.t + p.b) / 2 <= H / 2;
          if (panel.touch.t && panel.touch.b) top = true;
          z = top ? bx(0, 0, W2, H2 * share) : bx(0, H2 * (1 - share), W2, H2);
          base = top ? bx(safe.l, z.b + G, safe.r, safe.b) : bx(safe.l, safe.t, safe.r, z.t - G);
        }
        fixed.push({ items: panel.items, map: cover(panel.box, toEdge(z)), zone: toEdge(z) });
        if (!all.length) return [{ name: 'panel', parts: fixed }];
      }
      zones.push(clear(base, true)); zones.push(clear(base, false));
      for (n = 0; n < zones.length; n++) {
        consider('whole', [all], n, 'row', [1], 0.05);
        if (copy.length && pics.length) {
          consider('split', pair('row'), n, 'row', [0.6, 0.8, 1, 1.25, 1.6, 2], 0);
          consider('split', pair('col'), n, 'col', [0.6, 0.8, 1, 1.25, 1.6, 2], 0);
        }
        consider('sections', slices('t', 'b', H), n, 'row', [1], -0.04);
        consider('sections', slices('l', 'r', W), n, 'col', [1], -0.04);
        consider('stack', grid(), n, 'col', [1], -0.04);
      }
      // The best version of each arrangement, best first. Clearly weaker ones are dropped.
      found.sort(function (a, b) { return b.score - a.score; });
      var out = [];
      for (n = 0; n < found.length && out.length < 4; n++) if (found[n].score > found[0].score * 0.6) out.push({ name: found[n].name, parts: fixed.concat(found[n].parts) });
      return out;

      // Order of picture and copy: kept if they already sat that way, else copy starts where reading starts.
      function pair(dir) {
        var c = boxOf(copy), v = boxOf(pics), first;
        if (dir === 'col') first = (c.t + c.b) <= (v.t + v.b);
        else if (Math.min(c.r, v.r) - Math.max(c.l, v.l) < 0.2 * Math.min(w(c), w(v))) first = c.l < v.l;
        else first = !A.rtl;
        return first ? [copy, pics] : [pics, copy];
      }
      // Rows first, then each row's pieces: a title over three cards becomes four pieces in a column.
      function grid() {
        var rows = slices('t', 'b', H), out = [], q;
        if (A.rtl) rows.reverse();
        for (q = 0; q < rows.length; q++) out = out.concat(slices('l', 'r', W, rows[q]));
        return out.length > 8 ? [] : out;
      }
      // Cut the content along its empty gaps, in reading order.
      function slices(lo, hi, extent, from) {
        var list = (from || all).slice(0), out = [], end = -Infinity, q;
        list.sort(function (a, b) { return a.v[lo] - b.v[lo]; });
        for (q = 0; q < list.length; q++) {
          if (!out.length || list[q].v[lo] - end > extent * 0.012) out.push([]);
          out[out.length - 1].push(list[q]);
          end = Math.max(end, list[q].v[hi]);
        }
        if (out.length > 6) return [];
        if (A.rtl) out.reverse(); // rows become columns from the right; columns become rows, right one first
        return out;
      }
      function consider(name, groups, zi, dir, ratios, bonus) {
        var zone = zones[zi], n, q, gs = [], text = false, parts, s, sum, cross, len, gaps, grow, cover2, score, tScale, pos, lim;
        if (zi === 1 && W2 / H2 < 2) bonus -= 0.06; // side columns push the content off centre
        if (!groups.length || (name !== 'whole' && groups.length < 2) || w(zone) <= 4 || h(zone) <= 4) return;
        for (n = 0; n < groups.length; n++) {
          gs[n] = { items: groups[n], box: boxOf(groups[n]), text: false, pic: name === 'split' && groups[n] === pics };
          for (q = 0; q < groups[n].length; q++) if (groups[n][q].text) { gs[n].text = true; text = true; }
        }
        for (q = 0; q < ratios.length; q++) {
          sum = 0; cross = 0; lim = Infinity;
          for (n = 0; n < gs.length; n++) {
            gs[n].q = gs[n].pic ? ratios[q] : 1;
            sum += (dir === 'row' ? w(gs[n].box) : h(gs[n].box)) * gs[n].q;
            cross = Math.max(cross, (dir === 'row' ? h(gs[n].box) : w(gs[n].box)) * gs[n].q);
            lim = Math.min(lim, (gs[n].text ? textCap : Math.max(rx, ry)) / gs[n].q);
          }
          len = dir === 'row' ? w(zone) : h(zone); gaps = G * (gs.length - 1);
          if (len <= gaps) return;
          s = Math.min(lim, (len - gaps) / Math.max(sum, 0.01), (dir === 'row' ? h(zone) : w(zone)) / Math.max(cross, 0.01)) * fill;
          grow = len - gaps - sum * s;
          if (gs.length > 1) gaps += Math.min(grow * 0.5, len * 0.06 * (gs.length - 1));
          parts = []; cover2 = 0; tScale = 0;
          pos = (dir === 'row' ? (zone.l + zone.r) : (zone.t + zone.b)) / 2 - (sum * s + gaps) / 2;
          for (n = 0; n < gs.length; n++) {
            var gsz = s * gs[n].q, gw = w(gs[n].box) * gsz, gh = h(gs[n].box) * gsz, gx, gy;
            if (dir === 'row') { gx = pos; gy = (zone.t + zone.b - gh) / 2; pos += gw + gaps / Math.max(1, gs.length - 1); }
            else { gy = pos; gx = (zone.l + zone.r - gw) / 2; pos += gh + gaps / Math.max(1, gs.length - 1); }
            if (gs[n].pic && main && main.ground && (dir === 'row' || n === gs.length - 1)) gy = ground(gx, gy, gw, gh);
            parts.push({ items: gs[n].items, map: mapTo(gs[n].box, gsz, gx, gy), zone: null });
            cover2 += gw * gh;
            if (gs[n].text) tScale = tScale ? Math.min(tScale, gsz) : gsz;
          }
          cover2 = cover2 / (W2 * H2);
          score = (text ? 0.55 * Math.min(1.15, tScale / geo) + 0.45 * cover2 : cover2) + bonus - 0.08 * Math.abs(Math.log(ratios[q]));
          keepBest({ score: score, name: name, dir: dir, parts: parts });
        }
      }
      function keepBest(c) {
        for (var q = 0; q < found.length; q++) if (found[q].name === c.name && found[q].dir === c.dir) { if (c.score > found[q].score + 0.0001) found[q] = c; return; }
        found.push(c);
      }
      // A picture that stood on the bottom edge stands on it again, unless something is in the way.
      function ground(x, y, gw, gh) {
        var floor = H2 - (H - main.box.b) * k, b = bx(x, floor - gh, x + gw, floor), q;
        if (safe.b < H2 - M - 1) return y;
        for (q = 0; q < marks.length; q++) if (hits(b, marks[q].box)) return y;
        return b.t;
      }
    }
  }

  // Checks on the finished size. got: [{id, name, role, text, lines, box}], A: analysis of the original.
  function check(got, A, W2, H2, print, inset) {
    var out = [], src = {}, list = [], i, j, a, b, o, short2 = Math.min(W2, H2);
    inset = edges(inset);
    for (i = 0; i < A.items.length; i++) src[A.items[i].id] = A.items[i];
    for (i = 0; i < got.length; i++) if (got[i].role !== 'background' && got[i].role !== 'strip' && got[i].role !== 'band' && got[i].role !== 'shade' && got[i].role !== 'decoration') list.push(got[i]);
    for (i = 0; i < list.length; i++) {
      a = list[i]; b = a.box;
      if (!src[a.id].out && (b.l < -2 || b.t < -2 || b.r > W2 + 2 || b.b > H2 + 2)) out.push(a.name + ' is cut off at the edge');
      else if ((a.role === 'logo' || a.role === 'mark') && !src[a.id].inStrip && Math.min(b.l, b.t, W2 - b.r, H2 - b.b) < short2 * 0.01) out.push(a.name + ' is tight against the edge');
      if (inset && Math.min(b.l - inset.l, b.t - inset.t, W2 - b.r - inset.r, H2 - b.b - inset.b) < -1) { if (!src[a.id].out && !(a.role === 'picture' && area(b) > W2 * H2 * 0.3)) out.push(a.name + ' enters the free space'); }
      if (a.text && h(b) / (a.lines || 1) < (print ? 7 : 11)) out.push(a.name + ' may be too small to read');
      for (j = i + 1; j < list.length; j++) {
        o = over(b, list[j].box);
        if (o > 0.05 * Math.min(area(b), area(list[j].box)) && !hits(src[a.id].v, src[list[j].id].v)) out.push(a.name + ' overlaps ' + list[j].name);
      }
    }
    return out;
  }

  // ---- tagline in 1, 2 or 3 lines ----
  // The headline texts: those the designer marked, and live text clearly larger than the rest.
  function taglines(A) {
    var out = [], big = 0, i, it, size, short1 = Math.min(A.W, A.H);
    function fits(t) { return t.text && t.live && t.words >= 2 && !t.out && !t.inStrip && t.role !== 'skip'; }
    for (i = 0; i < A.items.length; i++) if (fits(A.items[i]) && A.items[i].words <= 16) big = Math.max(big, h(A.items[i].b) / A.items[i].lines);
    for (i = 0; i < A.items.length; i++) {
      it = A.items[i]; size = h(it.b) / it.lines;
      if (fits(it) && (it.told || it.part === 'tagline' || (!A.campaign && !it.part && !it.set && it.words <= 16 && size >= big * 0.55 && size >= short1 * 0.025))) out.push(it.id);
    }
    return out;
  }
  // Where to break `words` into n lines: even lines, not ending on a small joining word.
  var JOINERS = /^(the|a|an|of|to|in|on|at|for|and|with|or|&|by|\u0645\u0646|\u0641\u064a|\u0639\u0644\u0649|\u0625\u0644\u0649|\u0627\u0644\u0649|\u0645\u0639|\u0623\u0648|\u0627\u0648|\u0648|\u0639\u0646|\u062d\u062a\u0649)$/i;
  // stiff(line): true for a line that kashida cannot stretch. It must not end up shorter than the others.
  function breakAt(words, n, stiff) {
    var best = null, total = 0, i;
    for (i = 0; i < words.length; i++) total += words[i].length + 1;
    function cost(from, to) {
      var len = -1, q, c;
      for (q = from; q <= to; q++) len += words[q].length + 1;
      c = len - total / n; c = c * c;
      if (to < words.length - 1 && JOINERS.test(words[to])) c += total * total / 12;
      if (to < words.length - 1 && /[,.!:;\u060c\u061b\u061f?]$/.test(words[to])) c -= total * total / 60;
      return c;
    }
    function tooShort(cuts) {
      var q, from = 0, to, len = [], most = 0, sum = 0;
      for (q = 0; q <= cuts.length; q++) { to = q < cuts.length ? cuts[q] + 1 : words.length; len.push({ n: words.slice(from, to).join(' ').length, line: words.slice(from, to) }); most = Math.max(most, len[q].n); from = to; }
      for (q = 0; q < len.length; q++) if (len[q].n < most * 0.93 && stiff(len[q].line)) sum += total * total;
      return sum;
    }
    function go(from, left, cuts, sum) {
      var q;
      if (left === 1) { sum += cost(from, words.length - 1) + (stiff ? tooShort(cuts) : 0); if (!best || sum < best.sum) best = { sum: sum, cuts: cuts }; return; }
      for (q = from; q <= words.length - left; q++) go(q + 1, left - 1, cuts.concat([q]), sum + cost(from, q));
    }
    go(0, n, [], 0);
    return best.cuts; // a line ends after each of these words
  }
  // Give taglines their new size inside an analysed design, and make room for it.
  // sizes: { 'i' + id: { w, h, lines } }
  function reline(A, sizes) {
    var i, n, it, z, old, nb, dh, side, mates, holder, row;
    for (i = 0; i < A.items.length; i++) {
      it = A.items[i]; z = sizes['i' + it.id];
      if (!z) continue;
      old = it.v; dh = z.h - h(old);
      side = it.align || (Math.abs((old.l + old.r) / 2 - A.W / 2) < A.W * 0.06 ? 'c' : (A.rtl ? 'r' : 'l'));
      nb = side === 'l' ? bx(old.l, old.t, old.l + z.w, old.t + z.h) : (side === 'r' ? bx(old.r - z.w, old.t, old.r, old.t + z.h) : bx((old.l + old.r - z.w) / 2, old.t, (old.l + old.r + z.w) / 2, old.t + z.h));
      mates = null; row = null; holder = null;
      if (A.poster) for (n = 0; n < A.poster.length; n++) if (has(A.poster[n].items, it)) { row = A.poster[n]; mates = row.items; }
      if (A.campaign && A.campaign.tagline && has(A.campaign.tagline.items, it)) mates = A.campaign.tagline.items;
      if (!mates) for (n = 0; n < A.marks.length; n++) if (has(A.marks[n].items, it)) mates = A.marks[n].items;
      if (!mates) for (n = 0, mates = []; n < A.blocks.length; n++) mates = mates.concat(A.blocks[n].items);
      for (n = 0; n < mates.length; n++) if (!mates[n].text && mates[n] !== it && within(old, mates[n].v)) holder = mates[n];
      if (holder) { // text on a button or card stays in the middle of it, and only if it fits
        nb = bx(nb.l, nb.t - dh / 2, nb.r, nb.b - dh / 2);
        if (nb.l < holder.v.l || nb.r > holder.v.r || nb.t < holder.v.t || nb.b > holder.v.b) { it.kept = true; continue; }
      } else for (n = 0; n < mates.length; n++) {
        if (mates[n] === it || mates[n].v.t < old.b - 0.35 * h(old) / it.lines || mates[n].v.r < Math.min(old.l, nb.l) || mates[n].v.l > Math.max(old.r, nb.r)) continue;
        mates[n].v = down(mates[n].v, dh); mates[n].b = down(mates[n].b, dh);
      }
      // The place the designer gave it, for the arrangement that stays as it is.
      if (!it.was) it.was = old;
      it.v = nb; it.b = bx(nb.l, nb.t, nb.r, nb.b); it.lines = z.lines;
      if (row && row.band) { row.band.v = bx(row.band.v.l, row.band.v.t, row.band.v.r, row.band.v.b + dh); row.band.b = bx(row.band.b.l, row.band.b.t, row.band.b.r, row.band.b.b + dh); }
    }
    if (A.poster) for (i = 0; i < A.poster.length; i++) {
      row = A.poster[i];
      if (row.items.length) row.box = boxOf(row.items);
      for (n = 0; n < row.pieces.length; n++) row.pieces[n].box = boxOf(row.pieces[n].items);
    }
    if (A.campaign && A.campaign.tagline) A.campaign.tagline.box = boxOf(A.campaign.tagline.items);
    for (i = 0; i < A.marks.length; i++) A.marks[i].box = boxOf(A.marks[i].items);
    for (i = 0; i < A.blocks.length; i++) A.blocks[i].box = boxOf(A.blocks[i].items);
    return A;
    function has(list, o) { for (var q = 0; q < list.length; q++) if (list[q] === o) return true; return false; }
    function down(b, d) { return bx(b.l, b.t + d, b.r, b.b + d); }
  }
  // choices: [{ n, A }], ids: the taglines. The winner gives the largest tagline for the least cost to the rest.
  function pickLines(choices, ids, first, W2, H2, opts) {
    var best = null, i, n, p, A, it, m, tag, rest, count, score, got, notes, is = {}, same = (W2 / H2) / (choices[0].A.W / choices[0].A.H);
    for (i = 0; i < ids.length; i++) is['i' + ids[i]] = true;
    for (i = 0; i < choices.length; i++) {
      if (same < 1.04 && same > 1 / 1.04 && choices[i].n !== first) continue; // same shape: the designer already chose
      A = choices[i].A; p = plan(A, W2, H2, opts); tag = Infinity; rest = 0; count = 0; got = [];
      for (n = 0; n < A.items.length; n++) {
        it = A.items[n]; m = p.maps[it.id];
        if (!m) continue;
        got.push({ id: it.id, name: '', role: it.role, text: false, lines: 1, box: m.clip ? cut(m.box, m.clip) : m.box });
        if (is['i' + it.id]) tag = Math.min(tag, m.sx);
        else if (it.role !== 'background' && it.role !== 'band' && it.role !== 'strip' && it.role !== 'decoration') { rest += Math.log(Math.sqrt(m.sx * m.sy)); count++; }
      }
      if (p.placed) { // the fewest lines that read well: one above a picture, usually two beside it
        tag = Infinity;
        for (n = 0; n < A.items.length; n++) if (is['i' + A.items[n].id] && p.maps[A.items[n].id]) tag = Math.min(tag, h(p.maps[A.items[n].id].box) / A.items[n].lines);
        n = p.mode === 'columns' ? 0.3 * H2 : (p.mode === 'beside' || p.mode === 'other side' ? 0.12 * H2 : 0.06 * W2 * clamp(Math.sqrt(H2 / W2 / 1.78), 1, 1.8));
        score = Math.min(1, tag / n) - 0.04 * choices[i].n;
        if (!best || score > best.score + 0.0001) best = { score: score, n: choices[i].n };
        continue;
      }
      notes = check(got, A, W2, H2, opts.print, opts.inset);
      score = Math.log(tag) + 0.6 * (count ? rest / count : 0) + (choices[i].n === first ? 0.04 : 0) - 0.5 * notes.length;
      if (!best || score > best.score + 0.0001) best = { score: score, n: choices[i].n };
    }
    return best ? best.n : first;
  }

  // ---- logo versions ----
  // The same design with its logo swapped for another version of it, at the same height and side.
  function withLogo(input, A, art) {
    var out = [], ids = {}, b = A.brand.box, bh = h(b), bw = bh * art.ratio, n, x, side = spot(b, A.W, A.H)[0], put = false, boost, lo = A.H * 0.035, hi = A.H * 0.965, mid, o;
    if (bw > A.W * 0.8) { bw = A.W * 0.8; bh = bw / art.ratio; }
    boost = Math.sqrt(area(b) / (bw * bh)); mid = (b.t + b.b) / 2;
    for (n = 0; n < A.brand.items.length; n++) ids['i' + A.brand.items[n].id] = true;
    if (bw * bh < area(b) * 0.7) { // a more compact logo may use the free height around it, to carry the same weight
      for (n = 0; n < A.items.length; n++) {
        o = A.items[n];
        if (ids['i' + o.id] || o.role === 'background' || o.role === 'shade' || o.role === 'skip' || o.role === 'decoration' || o.v.r < b.l || o.v.l > b.r) continue;
        if (o.v.t >= b.b - 1) hi = Math.min(hi, b.b + (o.v.t - b.b) * 0.3);
        else if (o.v.b <= b.t + 1) lo = Math.max(lo, b.t - (b.t - o.v.b) * 0.3);
        else { lo = b.t; hi = b.b; }
      }
      lo = Math.min(lo, b.t); hi = Math.max(hi, b.b); n = Math.max(bh, Math.min(Math.sqrt(area(b) * 0.7 / art.ratio), hi - lo));
      bh = n; bw = bh * art.ratio; mid = clamp(mid, lo + bh / 2, hi - bh / 2);
    }
    x = side === 'l' ? b.l : (side === 'r' ? b.r - bw : (b.l + b.r - bw) / 2);
    for (n = 0; n < A.brand.items.length; n++) ids['i' + A.brand.items[n].id] = true;
    for (n = 0; n < input.length; n++) {
      if (!ids['i' + input[n].id]) { out.push(input[n]); continue; }
      if (put) continue;
      put = true;
      out.push({ id: LOGO, name: 'Logo', tagName: '', b: bx(x, mid - bh / 2, x + bw, mid + bh / 2), text: false, swap: true, pin: A.brand.items[0].pin || 'auto', boost: boost });
    }
    return out;
  }
  function light(c) {
    function f(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  function contrast(a, b) { var x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function tone(colors) { var t = 0, s = 0, i; for (i = 0; i < colors.length; i++) { t += light(colors[i]) * colors[i][3]; s += colors[i][3]; } return s ? t / s : null; }
  // The plain colour behind the logo, or null when it is a picture or something mixed.
  function behind(A, maps) {
    var i, b = maps[LOGO].box, m, c, below = false, it;
    for (i = 0; i < A.items.length; i++) {
      it = A.items[i];
      if (it.id === LOGO) { below = true; continue; }
      m = maps[it.id];
      if (!below || !m || it.text) continue;
      c = m.clip ? cut(m.box, m.clip) : m.box;
      if (over(b, c) < area(b) * 0.6) continue;
      return it.fill ? it.color : null;
    }
    return [255, 255, 255];
  }
  // Three shapes of artboard, each with its own logo: very tall ones the vertical logo, square and nearly
  // square ones the wide logo, landscape and rectangles the normal one.
  function roomKind(W2, H2) {
    var r = W2 / H2;
    return r <= 0.605 ? 'tall' : (r <= 1.25 ? 'tight' : 'normal');
  }
  // Which kind each saved logo is for: what the designer chose, else judged by comparing their shapes.
  function kinds(list) {
    var sorted = [], groups = [], i, n, g, out = [];
    for (i = 0; i < list.length; i++) if (!list[i].use) sorted.push(i);
    sorted.sort(function (a, b) { return list[a].ratio - list[b].ratio; });
    for (i = 0; i < sorted.length; i++) {
      g = groups[groups.length - 1];
      if (!g || list[sorted[i]].ratio > list[g[0]].ratio * 1.25) groups.push([sorted[i]]); else g.push(sorted[i]);
    }
    for (i = 0; i < list.length; i++) out[i] = list[i].use || 'normal';
    for (i = 0; i < groups.length; i++) for (n = 0; n < groups[i].length; n++) {
      if (groups.length > 1 && i === 0) out[groups[i][n]] = 'tall';
      else if (groups.length > 2 && i === groups.length - 1) out[groups[i][n]] = 'tight';
    }
    return out;
  }
  // versions: [{ A, art: { ratio, colors: [[r, g, b, share]], paths } }], original: { box, colors, W, H }
  // It must stand out from what is behind it. Then the logo meant for this kind of artboard wins, and
  // only when there is none, or several, do size and likeness to the original decide.
  function pickLogo(versions, original, W2, H2, opts, forced) {
    var best = null, i, n, v, p, m, size, want, score, back, low, t0 = tone(original.colors || []), t1, r0 = w(original.box) / h(original.box), plans = [], kind = null;
    want = Math.min(0.035, area(original.box) / (original.W * original.H)) * 0.8 * W2 * H2;
    for (i = 0; i < versions.length; i++) plans[i] = plan(versions[i].A, W2, H2, opts);
    kind = roomKind(W2, H2);
    for (i = 0; i < versions.length; i++) {
      if (forced !== null && forced !== undefined && forced !== i) continue;
      v = versions[i]; p = plans[i]; m = p.maps[LOGO];
      if (!m) continue;
      size = area(m.box);
      score = Math.min(1, size / want) - 0.05 * Math.abs(Math.log(v.art.ratio / r0));
      if (v.art.kind === kind) score += 1.6;
      if (!opts.print && size < 3000) score -= 0.3 * Math.min(1, v.art.paths / 12); // tiny: the simplest mark reads best
      back = behind(v.A, p.maps); t1 = tone(v.art.colors);
      if (back && v.art.colors.length) {
        low = Infinity;
        for (n = 0; n < v.art.colors.length; n++) if (v.art.colors[n][3] >= 0.15) low = Math.min(low, contrast(v.art.colors[n], back));
        if (low < 2) score -= 2 - low * 0.1;
      }
      if (t0 !== null && t1 !== null) score -= (back ? 0.15 : 0.6) * Math.abs(t0 - t1);
      if (!best || score > best.score + 0.0001) best = { score: score, index: i, plan: p, A: v.A };
    }
    return best;
  }

  return { analyse: analyse, taglines: taglines, breakAt: breakAt, reline: reline, pickLines: pickLines, withLogo: withLogo, contrast: contrast, pickLogo: pickLogo, kinds: kinds, roomKind: roomKind, LOGO: LOGO, plan: plan, check: check, tagOf: tagOf };
})();

// MH Resize: the part that talks to Illustrator. The open design is only read, never changed:
// everything is built in a new document.
var MHR = (function () {
  var GAP = 120, EDGE = 400, MAX_CANVAS = 16300;
  var job = null, files = [], WINDOWS = File.fs === 'Windows';

  // ---- small helpers ----
  function quote(s) {
    s = String(s); var out = '"', i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if (c === 34 || c === 92) out += '\\' + s.charAt(i);
      else if (c < 32 || c > 126) out += '\\u' + ('0000' + c.toString(16)).slice(-4);
      else out += s.charAt(i);
    }
    return out + '"';
  }
  function json(v) {
    var parts = [], i, k;
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'number') return isFinite(v) ? String(v) : 'null';
    if (typeof v === 'boolean') return String(v);
    if (typeof v === 'string') return quote(v);
    if (v instanceof Array) { for (i = 0; i < v.length; i++) parts.push(json(v[i])); return '[' + parts.join(',') + ']'; }
    for (k in v) if (v.hasOwnProperty(k) && typeof v[k] !== 'function') parts.push(quote(k) + ':' + json(v[k]));
    return '{' + parts.join(',') + '}';
  }
  function reply(fn) {
    try { return json({ ok: true, data: fn() }); }
    catch (e) { return json({ ok: false, error: e.message || String(e), line: e.line || 0 }); }
  }
  // Runs tidy() whether or not fn fails. Written without "finally": in Illustrator's script engine that
  // can bring back an error that was already dealt with inside fn.
  function after(fn, tidy) {
    var out, bad = null;
    try { out = fn(); } catch (e) { bad = e; }
    try { tidy(); } catch (e2) {}
    if (bad) throw bad;
    return out;
  }
  function inDocCoords(fn) {
    var before = app.coordinateSystem;
    app.coordinateSystem = CoordinateSystem.DOCUMENTCOORDINATESYSTEM;
    return after(fn, function () { app.coordinateSystem = before; });
  }

  // ---- measuring ----
  // [left, top, right, bottom], y up. A clipped group is measured by its mask: Illustrator's own
  // numbers include the hidden part of the picture.
  function rawBounds(it) {
    var i, kid, u = null, b, n;
    if (it.typename === 'GroupItem') {
      n = it.pageItems.length;
      if (it.clipped) {
        for (i = 0; i < n; i++) if (isMask(it.pageItems[i])) return it.pageItems[i].geometricBounds;
      }
      for (i = 0; i < n; i++) {
        kid = it.pageItems[i];
        if (kid.hidden) continue;
        b = rawBounds(kid);
        if (!b) continue;
        u = u ? [Math.min(u[0], b[0]), Math.max(u[1], b[1]), Math.max(u[2], b[2]), Math.min(u[3], b[3])] : [b[0], b[1], b[2], b[3]];
      }
      return u;
    }
    // Text is measured without effects, shapes with their stroke.
    return it.typename === 'TextFrame' ? it.geometricBounds : it.visibleBounds;
  }
  function isMask(it) {
    try {
      if (it.typename === 'PathItem') return it.clipping;
      if (it.typename === 'CompoundPathItem') return it.pathItems.length > 0 && it.pathItems[0].clipping;
    } catch (e) {}
    return false;
  }
  function toBox(b, art) { return { l: b[0] - art[0], t: art[1] - b[1], r: b[2] - art[0], b: art[1] - b[3] }; }
  function sizeOf(b) { return Math.max(0, b.r - b.l) * Math.max(0, b.b - b.t); }
  function shared(a, b) {
    var x = Math.min(a.r, b.r) - Math.max(a.l, b.l), y = Math.min(a.b, b.b) - Math.max(a.t, b.t);
    if (x < 0 || y < 0) return -1;
    return x * y;
  }

  // ---- reading the design ----
  function textual(it) {
    var i, n = 0, t = 0;
    if (it.typename === 'TextFrame') return true;
    if (it.typename !== 'GroupItem' || it.clipped) return false;
    for (i = 0; i < it.pageItems.length; i++) { if (it.pageItems[i].hidden) continue; n++; if (textual(it.pageItems[i])) t++; }
    return n > 0 && t / n >= 0.6;
  }
  function words(it) {
    var i, s = '';
    if (it.typename === 'TextFrame') return it.contents;
    if (it.typename === 'GroupItem') for (i = 0; i < it.pageItems.length; i++) s += words(it.pageItems[i]) + ' ';
    return s;
  }
  function wordCount(it) { return it.typename === 'TextFrame' ? wordsOf(it).length : 0; }
  function lineCount(it) {
    try { if (it.typename === 'TextFrame') return Math.max(1, it.lines.length); } catch (e) {}
    return 1;
  }
  function plainRect(it) {
    var i, p, b, e = 0.5;
    if (it.typename !== 'PathItem' || it.pathPoints.length !== 4 || !it.filled || it.stroked || !it.closed) return false;
    b = it.geometricBounds;
    for (i = 0; i < 4; i++) {
      p = it.pathPoints[i].anchor;
      if (Math.abs(p[0] - b[0]) > e && Math.abs(p[0] - b[2]) > e) return false;
      if (Math.abs(p[1] - b[1]) > e && Math.abs(p[1] - b[3]) > e) return false;
      if (Math.abs(it.pathPoints[i].leftDirection[0] - p[0]) > e || Math.abs(it.pathPoints[i].leftDirection[1] - p[1]) > e) return false;
      if (Math.abs(it.pathPoints[i].rightDirection[0] - p[0]) > e || Math.abs(it.pathPoints[i].rightDirection[1] - p[1]) > e) return false;
    }
    return true;
  }
  function label(it, text) {
    var s = it.name || '';
    if (!s && text) s = words(it).replace(/[\r\n\t\u0003]+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (!s) s = { GroupItem: 'Group', PathItem: 'Shape', CompoundPathItem: 'Shape', RasterItem: 'Image', PlacedItem: 'Linked image', SymbolItem: 'Symbol', MeshItem: 'Mesh', PluginItem: 'Live object', TextFrame: 'Text' }[it.typename] || it.typename;
    return s.length > 34 ? s.substr(0, 33) + '\u2026' : s;
  }
  function shownInLayers(it) {
    var p = it.parent;
    while (p && p.typename === 'Layer') { if (!p.visible) return false; p = p.parent; }
    return true;
  }
  // Big loose groups are opened so each part can find its own place. Groups with transparency or a
  // blend mode stay whole, because opening them would change how they look.
  function opens(it, box, W, H) {
    var i, n = 0, b, band = false;
    if (it.typename !== 'GroupItem' || MHL.tagOf(it.name).role) return false;
    if (it.opacity < 100 || it.blendingMode !== BlendModes.NORMAL) return false;
    for (i = 0; i < it.pageItems.length; i++) if (!it.pageItems[i].hidden && !isMask(it.pageItems[i])) {
      n++;
      // A colour band grouped with its text: open it, so the band can keep running edge to edge.
      if (!it.clipped && box.r - box.l >= W * 0.95 && plainRect(it.pageItems[i])) { b = it.pageItems[i].geometricBounds; if (b[2] - b[0] >= W * 0.95) band = true; }
    }
    // A group around a single object adds nothing: the object itself is what matters (and text stays live).
    if (n === 1 && !it.clipped) return true;
    if (n < 2) return false;
    if (!it.clipped && textual(it) && copyBlock(it)) return true;
    // A mask the size of the artboard is only a frame around the whole design.
    if (it.clipped) return shared(box, { l: 0, t: 0, r: W, b: H }) >= W * H * 0.95;
    if (band) return true;
    return !textual(it) && sizeOf(box) >= W * H * 0.3;
  }

  // A group called Tagline, Website and so on with one single text in it: the text is used, under the
  // name of its group, so it can still be set in other lines and with kashida.
  function loneText(it) {
    var r = it.typename === 'GroupItem' ? MHL.tagOf(it.name).role : null, i, kid, n;
    if (r !== 'tagline' && r !== 'sub' && r !== 'terms' && r !== 'website' && r !== 'shop' && r !== 'text') return null;
    while (it.typename === 'GroupItem') {
      if (it.clipped || it.opacity < 100 || it.blendingMode !== BlendModes.NORMAL) return null;
      for (i = 0, n = 0, kid = null; i < it.pageItems.length; i++) if (!it.pageItems[i].hidden) { n++; kid = it.pageItems[i]; }
      if (n !== 1) return null;
      it = kid;
    }
    return it.typename === 'TextFrame' ? it : null;
  }

  // A headline grouped with its sub tagline, its pill or the terms: separate messages that each have a
  // place of their own. A price or "50% OFF", built from single words, stays in one piece.
  function copyBlock(it) {
    var i, o, texts = 0;
    for (i = 0; i < it.pageItems.length; i++) {
      o = it.pageItems[i];
      if (o.hidden) continue;
      if (textual(o)) { if (words(o).replace(/^[ \t\r\n\u0003\u2028]+|[ \t\r\n\u0003\u2028]+$/g, '').split(GAPS).length < 2) return false; texts++; }
      else if (o.typename !== 'PathItem' && o.typename !== 'CompoundPathItem') return false;
    }
    return texts > 1;
  }
  // A shape filled with a gradient: shading over the picture when it is large.
  function faded(it) {
    try { return it.typename === 'PathItem' && it.filled && it.fillColor.typename === 'GradientColor'; } catch (e) {}
    return false;
  }

  // A picture in a rectangular crop usually has more to show outside it. [l, t, r, b] of the whole
  // picture, or null when this is anything else, or turned, or has nothing more to offer.
  function wholePicture(g) {
    var i, o, m = null, pic = null, a, b, t;
    if (g.typename !== 'GroupItem' || !g.clipped) return null;
    try {
      for (i = 0; i < g.pageItems.length; i++) {
        o = g.pageItems[i];
        if (isMask(o)) { if (m || o.typename !== 'PathItem' || o.pathPoints.length !== 4) return null; m = o; continue; }
        if (o.hidden) continue;
        if (pic || (o.typename !== 'PlacedItem' && o.typename !== 'RasterItem')) return null;
        pic = o;
      }
      if (!m || !pic) return null;
      t = pic.matrix; if (Math.abs(t.mValueB) > 0.001 * Math.abs(t.mValueA) || Math.abs(t.mValueC) > 0.001 * Math.abs(t.mValueD)) return null;
      a = m.geometricBounds; b = pic.geometricBounds;
      for (i = 0; i < 4; i++) { // the crop must be a plain upright rectangle
        t = m.pathPoints[i].anchor;
        if (Math.min(Math.abs(t[0] - a[0]), Math.abs(t[0] - a[2])) > 0.5 || Math.min(Math.abs(t[1] - a[1]), Math.abs(t[1] - a[3])) > 0.5) return null;
      }
      if (b[0] > a[0] + 1 || b[1] < a[1] - 1 || b[2] < a[2] - 1 || b[3] > a[3] + 1) return null;
      return (b[2] - b[0]) * (b[1] - b[3]) > 1.1 * (a[2] - a[0]) * (a[1] - a[3]) ? [b[0], b[1], b[2], b[3]] : null;
    } catch (e) {}
    return null;
  }
  // Open the crop of a copy as far as the picture goes. True when it worked.
  function openCrop(g) {
    var i, n, m = null, a, b = wholePicture(g), p, x, y, at = [];
    if (!b) return false;
    for (i = 0; i < g.pageItems.length; i++) if (isMask(g.pageItems[i])) m = g.pageItems[i];
    a = m.geometricBounds;
    for (i = 0; i < 4; i++) { p = m.pathPoints[i].anchor; at.push([Math.abs(p[0] - a[0]) < Math.abs(p[0] - a[2]) ? b[0] : b[2], Math.abs(p[1] - a[1]) < Math.abs(p[1] - a[3]) ? b[1] : b[3]]); }
    for (i = 0; i < 4; i++) { p = m.pathPoints[i]; p.anchor = at[i]; p.leftDirection = at[i]; p.rightDirection = at[i]; }
    a = rawBounds(g);
    for (n = 0; n < 4; n++) if (Math.abs(a[n] - b[n]) > 1) return false;
    return true;
  }

  function photo(it) {
    var i;
    if (it.typename === 'RasterItem' || it.typename === 'PlacedItem') return true;
    if (it.typename === 'GroupItem') for (i = 0; i < it.pageItems.length; i++) if (photo(it.pageItems[i])) return true;
    return false;
  }

  // [r, g, b] of a plain colour, or null for gradients and patterns.
  function rgb(c) {
    var k, v, t;
    if (!c) return null;
    if (c.typename === 'RGBColor') return [c.red, c.green, c.blue];
    if (c.typename === 'GrayColor') { v = 255 * (1 - c.gray / 100); return [v, v, v]; }
    if (c.typename === 'CMYKColor') { k = 1 - c.black / 100; return [255 * (1 - c.cyan / 100) * k, 255 * (1 - c.magenta / 100) * k, 255 * (1 - c.yellow / 100) * k]; }
    if (c.typename === 'SpotColor') { v = rgb(c.spot.color); t = c.tint / 100; return v ? [255 - (255 - v[0]) * t, 255 - (255 - v[1]) * t, 255 - (255 - v[2]) * t] : null; }
    return null;
  }
  // The main colours of some artwork, with the share each one covers, and how many shapes it has.
  function palette(list) {
    var found = [], total = 0, paths = 0, i, out = [];
    function add(c, size) {
      var n; c = rgb(c);
      if (!c || !(size > 0)) return;
      total += size;
      for (n = 0; n < found.length; n++) if (Math.abs(found[n][0] - c[0]) + Math.abs(found[n][1] - c[1]) + Math.abs(found[n][2] - c[2]) < 24) { found[n][3] += size; return; }
      found.push([Math.round(c[0]), Math.round(c[1]), Math.round(c[2]), size]);
    }
    function walk(o) {
      var n, b, s = 0, p;
      if (o.hidden || o.guides || isMask(o)) return;
      if (o.typename === 'GroupItem') { for (n = 0; n < o.pageItems.length; n++) walk(o.pageItems[n]); return; }
      paths++;
      if (o.typename === 'TextFrame') { b = o.geometricBounds; add(o.textRange.characterAttributes.fillColor, (b[2] - b[0]) * (b[1] - b[3]) * 0.3); return; }
      p = o.typename === 'PathItem' ? o : (o.typename === 'CompoundPathItem' && o.pathItems.length ? o.pathItems[0] : null);
      if (!p) return;
      if (o.typename === 'PathItem') s = o.area; else for (n = 0; n < o.pathItems.length; n++) s += o.pathItems[n].area;
      if (p.filled) add(p.fillColor, Math.abs(s));
      else if (p.stroked) add(p.strokeColor, p.length * p.strokeWidth);
    }
    for (i = 0; i < list.length; i++) try { walk(list[i]); } catch (e) {}
    for (i = 0; i < found.length; i++) { found[i][3] = Math.round(found[i][3] / total * 1000) / 1000; if (found[i][3] >= 0.03) out.push(found[i]); }
    return { colors: out, paths: paths };
  }

  // ---- live text in another number of lines ----
  var GAPS = /[ \t\r\n\u0003\u2028]+/;
  function wordsOf(tf) { var a = tf.contents.replace(/^[ \t\r\n\u0003\u2028]+|[ \t\r\n\u0003\u2028]+$/g, ''); return a ? a.split(GAPS) : []; }
  function inkOf(o) { try { if (o.typename === 'TextFrame' && o.contents.length) return rgb(o.characters[0].characterAttributes.fillColor); } catch (e) {} return null; }
  function canBreak(o) {
    if (o.typename !== 'TextFrame') return false;
    try {
      if (o.kind === TextType.POINTTEXT) return true; // only text boxes can be linked: asking point text is an error
      if (o.kind === TextType.AREATEXT) return !o.nextFrame && !o.previousFrame;
    } catch (e) {}
    return false;
  }
  function alignOf(tf) {
    if (!tf.contents.length) return null;
    try {
      var j = tf.paragraphs[0].paragraphAttributes.justification;
      if (j === Justification.CENTER) return 'c';
      if (j === Justification.RIGHT) return 'r';
      if (j === Justification.LEFT) return 'l';
    } catch (e) {}
    return null;
  }
  // One look throughout? Then the text can be set in one go without losing any formatting.
  function plainText(tf) {
    var i, a, first = tf.characters[0].characterAttributes, c0 = rgb(first.fillColor), c;
    for (i = 1; i < tf.words.length; i++) {
      a = tf.words[i].characterAttributes; c = rgb(a.fillColor);
      if (a.size !== first.size || a.textFont.name !== first.textFont.name || String(c) !== String(c0)) return false;
    }
    return true;
  }
  // cuts: a line ends after each of these words (counted from 0).
  function setLines(tf, words, cuts) {
    var ends = {}, i, text = '', at, s, want;
    for (i = 0; i < cuts.length; i++) ends['w' + cuts[i]] = true;
    for (i = 0; i < words.length; i++) text += words[i] + (i === words.length - 1 ? '' : (ends['w' + i] ? '\r' : ' '));
    if (tf.contents === text) return true;
    if (plainText(tf)) tf.contents = text;
    else {
      // Mixed formatting: only the gaps between words are changed.
      if (tf.contents.length !== text.length) return false;
      for (at = text.length - 1; at >= 0; at--) {
        s = tf.contents.charAt(at); want = text.charAt(at);
        if (s !== want) tf.characters[at].contents = want;
      }
    }
    return tf.contents.replace(/[\n\u0003\u2028]/g, '\r') === text;
  }
  // ---- kashida: Arabic lines stretched to one width ----
  // Plain lists of letters, so nothing depends on how the script engine reads Arabic ranges in a pattern.
  var DUAL = '\u0626\u0628\u062A\u062B\u062C\u062D\u062E\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0640\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u064A\u067E\u0686\u06A4\u06A9\u06AF\u06CC';
  var JOINS = DUAL + '\u0622\u0623\u0624\u0625\u0627\u0629\u062F\u0630\u0631\u0632\u0648\u0649';
  var MARKS = '\u064B\u064C\u064D\u064E\u064F\u0650\u0651\u0652\u0653\u0654\u0655\u0656\u0657\u0658\u0670';
  function among(c, list) { return c !== '' && list.indexOf(c) >= 0; }
  // Where a word can be stretched, best place first: after seen and sad, before a closing ha or dal, before
  // an alef, and so on. Never inside lam-alef or the name of God, and after the article only as a last resort.
  function stretchAt(word) {
    var out = [], i, a, b, n, rank, plain = '', art = 0, seen = 0, last, len = word.length;
    for (i = 0; i < len; i++) { a = word.charAt(i); if (!among(a, MARKS) && a !== '\u0640') plain += a; }
    if (plain.length >= 3 && plain.substr(plain.length - 3) === '\u0644\u0644\u0647') return out;
    if (plain.substr(0, 2) === '\u0627\u0644') art = 2;
    else if (among(plain.charAt(0), '\u0648\u0641\u0628\u0643') && plain.substr(1, 2) === '\u0627\u0644') art = 3;
    for (i = 0; i < len; i++) {
      a = word.charAt(i);
      if (among(a, MARKS)) continue;
      if (a !== '\u0640') seen++;
      n = i + 1;
      while (n < len && among(word.charAt(n), MARKS)) n++;
      if (n >= len) break;
      b = word.charAt(n);
      if (!among(a, DUAL)) continue;
      if (!among(b, JOINS)) continue;
      if (a === '\u0644' && among(b, '\u0622\u0623\u0625\u0627')) continue;
      last = n === len - 1;
      if (a === '\u0640' || b === '\u0640') rank = 9;
      else if (art && seen === art) rank = 0;
      else if (among(a, '\u0633\u0634\u0635\u0636')) rank = 7;
      else if (last && among(b, '\u0629\u0647\u062F\u0630')) rank = 6;
      else if (among(b, '\u0622\u0623\u0625\u0627')) rank = 5;
      else if (last && among(b, '\u0643\u0644\u0637\u0638\u06A9')) rank = 4;
      else if (among(b, '\u0631\u0632\u0648\u064A\u0649')) rank = 3;
      else rank = 2;
      out.push({ at: n, rank: rank + i * 0.01 });
    }
    out.sort(function (x, y) { return y.rank - x.rank; });
    return out;
  }
  // These words with n strokes added, shared out evenly: one place in each word.
  function stretched(words, n) {
    var out = [], spots = [], i, q, c, t, s;
    for (i = 0; i < words.length; i++) { q = stretchAt(words[i]); out.push(words[i]); if (q.length) spots.push({ i: i, at: q[0].at, rank: q[0].rank, n: 0 }); }
    if (!spots.length) return null;
    spots.sort(function (x, y) { return y.rank - x.rank; });
    for (c = 0; c < n; c++) spots[c % spots.length].n++;
    for (q = 0; q < spots.length; q++) {
      s = spots[q]; t = ''; for (c = 0; c < s.n; c++) t += '\u0640';
      out[s.i] = words[s.i].substr(0, s.at) + t + words[s.i].substr(s.at);
    }
    return { words: out, spots: spots.length };
  }
  function stiff(words) { return !stretched(words, 1); }
  function wideOf(tf, words, base) {
    var b;
    tf.contents = words.join(' '); tf.textRange.characterAttributes.horizontalScale = base;
    b = tf.geometricBounds; return b[2] - b[0];
  }
  // All lines as wide as the widest one. Strokes do the work; the last hair's breadth, less than half a
  // stroke, is taken up by the width of the letters. Null when this text cannot be stretched.
  function evenLines(tf, words, cuts, base) {
    var lines = [], from = 0, i, w = [], most = 0, out = [], scales = [], pull = 0, one, k, n, now, v, cap, tries, best;
    for (i = 0; i <= cuts.length; i++) { lines.push(words.slice(from, i < cuts.length ? cuts[i] + 1 : words.length)); from = i < cuts.length ? cuts[i] + 1 : 0; }
    for (i = 0; i < lines.length; i++) { w[i] = wideOf(tf, lines[i], base); most = Math.max(most, w[i]); }
    for (i = 0; i < lines.length; i++) {
      pull = Math.max(pull, 1 - w[i] / most);
      best = { words: lines[i], w: w[i] };
      one = w[i] < most * 0.998 ? stretched(lines[i], 1) : null;
      if (one) {
        k = wideOf(tf, one.words, base) - w[i]; cap = one.spots * 30;
        if (k > most * 0.0005) {
          n = Math.max(0, Math.min(cap, Math.round((most - w[i]) / k)));
          for (tries = 0; tries < 8; tries++) {
            v = n ? stretched(lines[i], n).words : lines[i]; now = wideOf(tf, v, base);
            if (Math.abs(now - most) < Math.abs(best.w - most)) best = { words: v, w: now };
            if (now > most + k / 2 && n > 0) n--; else if (now < most - k / 2 && n < cap) n++; else break;
          }
        }
      }
      k = most / best.w;
      if (k > 1.1) pull = 1; // nothing in this line can be stretched
      scales.push(Math.abs(k - 1) < 0.0005 ? base : base * Math.max(0.9, Math.min(1.1, k)));
      out = out.concat(best.words);
    }
    return { words: out, scales: scales, pull: pull };
  }
  // Set a headline the way one version asks for.
  function setVersion(tf, set, v, raw) {
    var i, ok = setLines(tf, raw || !v.words ? set.words : v.words, v.cuts);
    if (set.base) try { // the width of letters is a finishing touch: never a reason to fail
      tf.textRange.characterAttributes.horizontalScale = set.base;
      if (!raw && v.scales && tf.paragraphs.length === v.scales.length) for (i = 0; i < v.scales.length; i++) if (v.scales[i] !== set.base) tf.paragraphs[i].characterAttributes.horizontalScale = v.scales[i];
    } catch (e) {}
    return ok;
  }
  // Measure one headline in 1, 2 and 3 lines, on a working copy. Null when it cannot be done safely.
  // Arabic headlines are measured twice: with kashida, and in set.plain without.
  function lineSet(tf) {
    var set = measureLines(tf, true);
    if (set && set.base) set.plain = measureLines(tf, false);
    return set;
  }
  function measureLines(tf, kashida) {
    var words = wordsOf(tf), now = [], i, n, at = -1, parts, b, set = { words: words, first: 0, versions: {}, base: 0, plain: null }, count, even, v;
    if (/[\u0620-\u064A]/.test(tf.contents) && plainText(tf)) try { set.base = tf.characters[0].characterAttributes.horizontalScale || 100; } catch (e) { set.base = 0; }
    parts = tf.contents.replace(/^[ \t\r\n\u0003\u2028]+|[ \t\r\n\u0003\u2028]+$/g, '').split(/[ \t]*[\r\n\u0003\u2028]+[ \t]*/);
    for (i = 0; i < parts.length - 1; i++) { at += parts[i].split(GAPS).length; now.push(at); }
    set.first = now.length + 1;
    for (n = 1; n <= Math.max(3, set.first); n++) {
      if (n > words.length || (n > 3 && n !== set.first)) continue;
      at = n === set.first ? now : MHL.breakAt(words, n, kashida && set.base ? stiff : null); // the designer's own breaks are kept
      if (!setLines(tf, words, at)) { if (n === set.first) return null; continue; }
      v = { lines: n, cuts: at, words: null, scales: null };
      if (set.base && !kashida) setVersion(tf, set, v, true);
      if (set.base && kashida && n > 1) {
        try { even = evenLines(tf, words, at, set.base); v.words = even.words; v.scales = even.scales; v.pull = even.pull; } catch (e1) { v.words = null; v.scales = null; }
        if (!setVersion(tf, set, v)) { v.words = null; v.scales = null; setVersion(tf, set, v, true); }
      }
      b = tf.geometricBounds; v.w = b[2] - b[0]; v.h = b[1] - b[3];
      set.versions['n' + n] = v;
    }
    if (!set.versions['n' + set.first]) return null;
    setVersion(tf, set, { cuts: now }, true);
    for (n in set.versions) if (set.versions.hasOwnProperty(n)) count = (count || 0) + 1;
    return count > 1 ? set : null;
  }
  // The measurements in use: with or without kashida, as the settings say.
  function setOf(J, set) { return J.opts.layout && J.opts.layout.kashida === false && set.plain ? set.plain : set; }
  // The version of one headline that comes closest to n lines.
  function versionFor(set, n) {
    for (; n > 0; n--) if (set.versions['n' + n]) return set.versions['n' + n];
    return set.versions['n' + set.first];
  }

  // ---- saved logos: one .ai and one .png each, plus a small list, in the user's own data folder ----
  function logoFolder(kind) {
    var a = new Folder(Folder.userData.fsName + '/' + MHR_EDITION.folder), b = new Folder(a.fsName + '/' + (kind || 'logos'));
    if (!a.exists) a.create();
    if (!b.exists) b.create();
    return b;
  }
  function logoList() {
    var f = new File(logoFolder().fsName + '/logos.txt'), out = [], lines, i, j, p, c, colors;
    if (!f.exists) return out;
    f.encoding = 'UTF-8'; f.open('r'); lines = f.read().replace(/\r/g, '').split('\n'); f.close();
    for (i = 0; i < lines.length; i++) {
      p = lines[i].split('\t');
      if (p.length < 5 || !(new File(logoFolder().fsName + '/' + p[0] + '.ai')).exists) continue;
      colors = []; c = p[4] ? p[4].split(';') : [];
      for (j = 0; j < c.length; j++) { colors[j] = c[j].split(','); colors[j] = [Number(colors[j][0]), Number(colors[j][1]), Number(colors[j][2]), Number(colors[j][3])]; }
      out.push({ id: p[0], name: p[1], ratio: Number(p[2]), paths: Number(p[3]), colors: colors, use: p[5] === 'banner' ? 'tight' : (p[5] || ''), image: logoFolder().fsName + '/' + p[0] + '.png' });
    }
    return sorted(out);
  }
  function sorted(list) {
    var k = MHL.kinds(list), order = ['tight', 'tall', 'normal'], out = [], i, n;
    for (i = 0; i < list.length; i++) list[i].kind = k[i];
    for (n = 0; n < order.length; n++) for (i = 0; i < list.length; i++) if (list[i].kind === order[n]) out.push(list[i]);
    return out;
  }
  function logoUse(q) {
    var list = logoList(), i;
    for (i = 0; i < list.length; i++) if (list[i].id === q.id) list[i].use = q.use;
    saveLogoList(list);
    return { logos: sorted(list) };
  }
  function saveLogoList(list) {
    var f = new File(logoFolder().fsName + '/logos.txt'), i, j, c, rows = [];
    for (i = 0; i < list.length; i++) {
      for (j = 0, c = []; j < list[i].colors.length; j++) c.push(list[i].colors[j].join(','));
      rows.push([list[i].id, list[i].name.replace(/[\t\r\n]/g, ' '), list[i].ratio, list[i].paths, c.join(';'), list[i].use || ''].join('\t'));
    }
    f.encoding = 'UTF-8';
    if (!f.open('w')) throw new Error('The logo list could not be saved.');
    f.write(rows.join('\n')); f.close();
  }
  function quietly(fn) {
    var before = app.userInteractionLevel;
    app.userInteractionLevel = UserInteractionLevel.DONTDISPLAYALERTS;
    return after(fn, function () { app.userInteractionLevel = before; });
  }
  // Keep a clean copy of this artwork, cut to its own edges.
  function storeLogo(items, name, space, part) {
    var P = palette(items), d, layer, g, i, b, big, o, id = (part || 'logo') + '-' + (new Date()).getTime() + '-' + Math.floor(Math.random() * 1000), path = logoFolder(part ? 'parts' : 'logos').fsName + '/' + id;
    while ((new File(path + '.ai')).exists) { id += 'b'; path += 'b'; }
    d = app.documents.add(space, 1000, 1000);
    after(function () {
      layer = d.layers[0]; g = layer.groupItems.add(); g.name = 'Logo';
      for (i = 0; i < items.length; i++) { o = items[i].duplicate(layer, ElementPlacement.PLACEATEND); if (o.locked) o.locked = false; o.move(g, ElementPlacement.PLACEATEND); }
      b = rawBounds(g); big = Math.max(b[2] - b[0], b[1] - b[3]);
      if (!(big > 0) || !(b[1] - b[3] > 0) || !(b[2] - b[0] > 0)) throw new Error('"' + name + '" is empty.');
      o = 600 / big * 100;
      g.resize(o, o, true, true, true, true, o, Transformation.CENTER);
      b = rawBounds(g);
      d.artboards[0].artboardRect = [b[0], b[1], b[2], b[3]];
      d.selection = null;
      o = new ExportOptionsPNG24(); o.artBoardClipping = true; o.antiAliasing = true; o.transparency = true; o.horizontalScale = 50; o.verticalScale = 50;
      d.exportFile(new File(path + '.png'), ExportType.PNG24, o);
      o = new IllustratorSaveOptions(); o.embedLinkedFiles = true; o.pdfCompatible = true;
      d.saveAs(new File(path + '.ai'), o);
    }, function () { d.close(SaveOptions.DONOTSAVECHANGES); });
    return { id: id, name: name, ratio: Math.round((b[2] - b[0]) / (b[1] - b[3]) * 1000) / 1000, paths: P.paths, colors: P.colors, image: path + '.png' };
  }
  // The loose artwork on one artboard of an opened file, without the coloured sheet behind a white logo.
  function artOn(d, n) {
    var all = [], mine = [], j, o, b, art = d.artboards[n].artboardRect, page = { l: 0, t: 0, r: art[2] - art[0], b: art[1] - art[3] };
    for (j = 0; j < d.pageItems.length; j++) { o = d.pageItems[j]; if (o.parent.typename === 'Layer' && shownInLayers(o) && !o.hidden && !o.guides) all.push(o); }
    for (j = 0; j < all.length; j++) {
      b = rawBounds(all[j]); if (!b) continue;
      b = toBox(b, art);
      if (d.artboards.length > 1 && !(shared(b, page) > 0)) continue;
      if (all.length > 1 && plainRect(all[j]) && shared(b, page) >= 0.95 * page.r * page.b) continue;
      mine.push(all[j]);
    }
    return mine;
  }

  // ---- CTA and website of the designer's own: one saved piece of artwork for each ----
  var PARTS = { shop: 'CTA', website: 'Website' };
  function partFile() { return new File(logoFolder('parts').fsName + '/parts.txt'); }
  function partPath(kind) { return logoFolder('parts').fsName + '/' + partList()[kind].id + '.ai'; }
  function partList() {
    var f = partFile(), out = {}, lines, i, p, c, j;
    if (!f.exists) return out;
    f.encoding = 'UTF-8'; f.open('r'); lines = f.read().replace(/\r/g, '').split('\n'); f.close();
    for (i = 0; i < lines.length; i++) {
      p = lines[i].split('\t');
      if (p.length < 4 || !PARTS.hasOwnProperty(p[0]) || !(new File(logoFolder('parts').fsName + '/' + p[1] + '.ai')).exists) continue;
      c = p[4] ? p[4].split(';') : [];
      for (j = 0; j < c.length; j++) { c[j] = c[j].split(','); c[j] = [Number(c[j][0]), Number(c[j][1]), Number(c[j][2]), Number(c[j][3])]; }
      out[p[0]] = { id: p[1], name: p[2], ratio: Number(p[3]), colors: c, image: logoFolder('parts').fsName + '/' + p[1] + '.png' };
    }
    return out;
  }
  function setPart(kind, art) {
    var list = partList(), old = list[kind], rows = [], key, i, c, f = partFile();
    if (art) list[kind] = art;
    for (key in PARTS) if (PARTS.hasOwnProperty(key) && list[key] && (art || key !== kind)) {
      for (i = 0, c = []; i < list[key].colors.length; i++) c.push(list[key].colors[i].join(','));
      rows.push([key, list[key].id, list[key].name.replace(/[\t\r\n]/g, ' '), list[key].ratio, c.join(';')].join('\t'));
    }
    f.encoding = 'UTF-8';
    if (!f.open('w')) throw new Error('The ' + PARTS[kind] + ' could not be saved.');
    f.write(rows.join('\n')); f.close();
    if (old) { f = new File(logoFolder('parts').fsName + '/' + old.id + '.ai'); if (f.exists) f.remove(); f = new File(logoFolder('parts').fsName + '/' + old.id + '.png'); if (f.exists) f.remove(); }
    return { parts: partList() };
  }
  // q: { kind: 'shop' | 'website', from: 'file' | 'selection' | 'none' }
  function savePart(q) {
    var file = null;
    if (q.from === 'none') return setPart(q.kind, null);
    if (q.from === 'file') {
      file = File.openDialog('Choose the artwork for ' + PARTS[q.kind], WINDOWS ? 'Artwork:*.ai;*.eps;*.pdf;*.svg;*.png' : function (f) { return f instanceof Folder || /\.(ai|eps|pdf|svg|png)$/i.test(f.name); }, false);
      if (!file) return { cancelled: true, parts: partList() };
      if (!file.fsName) file = file[0];
    }
    return inDocCoords(function () { return quietly(function () {
      var back = app.documents.length ? app.activeDocument : null, d, all, mine = [], i, art, name = PARTS[q.kind];
      if (!file) {
        d = current(); all = d.selection;
        if (all && all.length && all.typename !== 'TextRange') for (i = 0; i < all.length; i++) mine.push(all[i]);
        if (!mine.length) throw new Error('Select the ' + name + ' in Illustrator first.');
        art = storeLogo(mine, name, d.documentColorSpace, q.kind);
      } else {
        d = app.open(file);
        after(function () {
          for (i = 0; i < d.artboards.length && !mine.length; i++) mine = artOn(d, i);
          if (!mine.length) throw new Error('No artwork was found in that file.');
          art = storeLogo(mine, decodeURI(file.name).replace(/\.[^.]+$/, ''), d.documentColorSpace, q.kind);
        }, function () { d.close(SaveOptions.DONOTSAVECHANGES); });
      }
      if (back) app.activeDocument = back;
      return setPart(q.kind, art);
    }); });
  }
  // Leaves out what is switched off, and puts saved artwork in the place of what the design has, or below the
  // copy when it has none. want: { shop: true, website: false }; a part that is not named stays as it is.
  function withParts(R, A, want) {
    var kind, i, n, put = [], saved = partList(), changed = false, box, role = {}, hh, ww, mid, y, spots, above, clash, o;
    for (i = 0; i < A.items.length; i++) role['i' + A.items[i].id] = partOf(A, A.items[i]);
    for (kind in PARTS) if (PARTS.hasOwnProperty(kind) && want.hasOwnProperty(kind)) {
      if (want[kind] && !saved[kind]) continue;
      for (i = 0, box = null; i < R.items.length; i++) if (role['i' + R.items[i].id] === kind) {
        o = R.items[i].b; box = box ? { l: Math.min(box.l, o.l), t: Math.min(box.t, o.t), r: Math.max(box.r, o.r), b: Math.max(box.b, o.b) } : { l: o.l, t: o.t, r: o.r, b: o.b };
        R.items[i].role = 'skip'; changed = true;
      }
      if (!want[kind]) continue;
      if (box) { hh = box.b - box.t; ww = hh * saved[kind].ratio; mid = (box.l + box.r) / 2; y = box.t; }
      else {
        above = null; hh = Math.min(R.H * 0.07, R.W * 0.4 / saved[kind].ratio); ww = hh * saved[kind].ratio; mid = R.W / 2;
        for (i = 0; i < A.items.length; i++) { n = role['i' + A.items[i].id]; if ((n === 'tagline' || n === 'sub') && (!above || A.items[i].v.b > above.b)) above = A.items[i].v; }
        if (above) mid = (above.l + above.r) / 2;
        spots = [above ? above.b + hh * 0.5 : R.H * 0.7, R.H * 0.8, R.H * 0.72, R.H * 0.88, R.H * 0.62]; y = spots[0];
        for (n = 0; n < spots.length; n++) { // the first place where it covers nothing but the background
          for (i = 0, clash = false; i < A.items.length && !clash; i++) { o = A.items[i]; clash = o.role !== 'background' && o.role !== 'shade' && o.role !== 'skip' && role['i' + o.id] !== kind && shared(o.v, { l: mid - ww / 2, t: spots[n], r: mid + ww / 2, b: spots[n] + hh }) > 0; }
          for (i = 0; i < put.length && !clash; i++) clash = shared(put[i], { l: mid - ww / 2, t: spots[n], r: mid + ww / 2, b: spots[n] + hh }) > 0;
          if (!clash && spots[n] + hh < R.H) { y = spots[n]; break; }
        }
      }
      R.items.unshift({ id: 'mh' + kind, name: PARTS[kind], tagName: '', role: kind, text: false, lines: 1, words: 0, said: '', live: false, b: { l: mid - ww / 2, t: y, r: mid + ww / 2, b: y + hh }, added: kind, spare: !box });
      put.push(R.items[0].b); R.refs.unshift(null); changed = true;
    }
    return changed;
  }

  // ---- what is selected in Illustrator, as the ids the panel knows ----
  function selected() {
    var out = [], seen = {}, sel, i, p, n = 0;
    function add(o) { var u = null; try { u = o.uuid; } catch (e) {} if (u && !seen['u' + u]) { seen['u' + u] = true; out.push('u' + u); } }
    function inside(o, depth) { var k; if (depth > 6 || n > 400) return; n++; add(o); if (o.typename === 'GroupItem') for (k = 0; k < o.pageItems.length; k++) inside(o.pageItems[k], depth + 1); }
    if (!app.documents.length) return { ids: out };
    sel = app.activeDocument.selection;
    if (sel && sel.typename === 'TextRange') { try { sel = [sel.parent.textFrames[0]]; } catch (e1) { sel = null; } } // typing in a text
    for (i = 0; sel && i < sel.length && i < 60; i++) {
      inside(sel[i], 0);
      for (p = sel[i].parent; p && p.typename === 'GroupItem'; p = p.parent) add(p);
    }
    return { ids: out };
  }
  function addLogos(from) {
    var files = null;
    if (from !== 'selection') {
      files = File.openDialog('Choose your logo files', WINDOWS ? 'Logo files:*.ai;*.eps;*.pdf;*.svg;*.png' : function (f) { return f instanceof Folder || /\.(ai|eps|pdf|svg|png)$/i.test(f.name); }, true);
      if (!files) return { cancelled: true, logos: logoList() };
      if (files.fsName) files = [files];
    }
    return inDocCoords(function () { return quietly(function () {
      var list = logoList(), i, n, d, back = app.documents.length ? app.activeDocument : null, all, mine, name, problems = [], before = list.length;
      if (from === 'selection') {
        d = current(); all = d.selection; mine = [];
        if (all && all.length && all.typename !== 'TextRange') for (i = 0; i < all.length; i++) mine.push(all[i]);
        if (!mine.length) throw new Error('Select the logo in Illustrator first.');
        list.push(storeLogo(mine, 'Logo ' + (list.length + 1), d.documentColorSpace));
      } else {
        for (i = 0; i < files.length; i++) {
          name = decodeURI(files[i].name).replace(/\.[^.]+$/, '');
          d = null;
          try {
            d = app.open(files[i]);
            // A file can hold several versions, one on each artboard.
            for (n = 0; n < d.artboards.length; n++) {
              mine = artOn(d, n);
              if (mine.length) list.push(storeLogo(mine, d.artboards.length > 1 ? name + ' ' + (n + 1) : name, d.documentColorSpace));
            }
          } catch (e) { problems.push(name + ': ' + (e.message || e)); }
          if (d) d.close(SaveOptions.DONOTSAVECHANGES);
        }
      }
      if (list.length > before) saveLogoList(list);
      if (back) app.activeDocument = back;
      if (list.length === before) throw new Error(problems.length ? problems.join(' ') : 'No artwork was found in that file.');
      return { logos: sorted(list), problems: problems };
    }); });
  }
  function removeLogo(id) {
    var list = logoList(), keep = [], i, f;
    for (i = 0; i < list.length; i++) {
      if (list[i].id !== id) { keep.push(list[i]); continue; }
      f = new File(logoFolder().fsName + '/' + id + '.ai'); if (f.exists) f.remove();
      f = new File(logoFolder().fsName + '/' + id + '.png'); if (f.exists) f.remove();
    }
    saveLogoList(keep);
    return { logos: sorted(keep) };
  }
  // Bring a saved logo into a layer of the document being built.
  function fetchLogo(art, layer) {
    return fetchArt(logoFolder().fsName + '/' + art.id + '.ai', layer);
  }
  function fetchArt(path, layer) {
    return quietly(function () {
      var d = app.open(new File(path));
      return after(function () { return d.layers[0].pageItems[0].duplicate(layer, ElementPlacement.PLACEATEND); }, function () { d.close(SaveOptions.DONOTSAVECHANGES); });
    });
  }

  function read(doc, roles, pins) {
    var index = doc.artboards.getActiveArtboardIndex(), art = doc.artboards[index].artboardRect;
    var W = art[2] - art[0], H = art[1] - art[3], page = { l: 0, t: 0, r: W, b: H }, items = [], refs = [], i, it, n, others = [], bad = [];
    for (i = 0; i < doc.artboards.length; i++) if (i !== index) others.push(toBox(doc.artboards[i].artboardRect, art));
    n = doc.pageItems.length;
    for (i = 0; i < n; i++) {
      it = doc.pageItems[i];
      if (it.parent.typename === 'Layer' && shownInLayers(it)) take(it, 0);
    }
    if (items.length > 1500) throw new Error('This artboard has ' + items.length + ' loose objects. Group the parts of each illustration or logo (' + (WINDOWS ? 'Ctrl' : 'Cmd') + '+G), then try again.');
    return { W: W, H: H, items: items, refs: refs, bad: bad, name: doc.artboards[index].name };

    function take(o, depth) {
      var raw, b, mine, j, text, id, it, called = o.name;
      if (o.hidden || o.guides || isMask(o)) return;
      try { raw = rawBounds(o); } catch (e1) { bad.push(o.typename); return; }
      if (!raw) return;
      b = toBox(raw, art);
      mine = shared(b, page);
      if (mine < 0 || (mine === 0 && sizeOf(b) > 0)) return;
      if (depth === 0) for (j = 0; j < others.length; j++) if (shared(b, others[j]) > mine) return;
      if (depth < 6 && opens(o, b, W, H)) { for (j = 0; j < o.pageItems.length; j++) take(o.pageItems[j], depth + 1); return; }
      if (loneText(o)) { o = loneText(o); raw = rawBounds(o); if (!raw) return; b = toBox(raw, art); }
      id = 'n' + items.length;
      try { if (o.uuid) id = 'u' + o.uuid; } catch (e) {}
      // An object that cannot be read in full still takes part, with what is known about it.
      it = { id: id, name: o.typename, tagName: '', b: b, text: o.typename === 'TextFrame', fill: false, color: null, pin: pins && pins[id], photo: false, live: false, ink: null, said: '', words: 0, align: null, rtl: false, lines: 1, role: roles && roles[id] };
      try { text = textual(o); it = { id: id, name: called ? label({ name: called }, text) : label(o, text), tagName: called, b: b, text: text, fill: plainRect(o), fade: faded(o), color: plainRect(o) ? rgb(o.fillColor) : null, pin: (pins && pins[id]) || MHL.tagOf(called).pin, photo: photo(o), live: canBreak(o), ink: inkOf(o), said: (text || o.typename === 'GroupItem') ? words(o).replace(/[\r\n\t\u0003]+/g, ' ').replace(/^\s+|\s+$/g, '').substr(0, 200) : '', words: text ? wordCount(o) : 0, align: canBreak(o) ? alignOf(o) : null, rtl: text && /[\u0590-\u08ff]/.test(words(o)), lines: lineCount(o), role: (roles && roles[id]) || MHL.tagOf(called).role }; } catch (e2) { bad.push(it.name); }
      // The background may use the whole picture, not only the part this artboard shows.
      if (it.photo && o.typename === 'GroupItem' && b.l <= W * 0.03 && b.t <= H * 0.03 && b.r >= W * 0.97 && b.b >= H * 0.97) { raw = wholePicture(o); if (raw) { it.crop = b; it.b = toBox(raw, art); } }
      items.push(it);
      refs.push(o);
    }
  }

  function current() {
    if (!app.documents.length) throw new Error('Open a design first.');
    return app.activeDocument;
  }

  // ---- placing ----
  // Rows of artboards inside Illustrator's canvas limit.
  function pack(sizes) {
    var order = [], i, P;
    for (i = 0; i < sizes.length; i++) order.push(i);
    P = rows(sizes, order);
    if (!P) { // tallest first wastes less room
      order.sort(function (a, b) { return sizes[b].h - sizes[a].h; });
      P = rows(sizes, order);
    }
    if (!P) P = squeeze(sizes);
    if (!P) {
      throw new Error('These sizes do not fit on one Illustrator canvas. Under Open in, choose Tab, Title or Artboard.');
    }
    return P;
  }
  // Too many for rows: fill every free corner, the longest artboards first. Holds all the ready sizes at once.
  function squeeze(sizes) {
    var gap = 60, most = MAX_CANVAS - 300, sorts = [longest, area], i, P = null;
    for (i = 0; i < sorts.length && !P; i++) P = corners(sizes, gap, most, sorts[i]);
    return P;
    function longest(s) { return Math.max(s.w, s.h); }
    function area(s) { return s.w * s.h; }
  }
  function corners(sizes, gap, most, by) {
    var order = [], free = [{ x: 0, y: 0, w: most + gap, h: most + gap }], spots = [], next, i, j, k, f, r, w, h, best, score, low, inside, wide = 0, high = 0;
    for (i = 0; i < sizes.length; i++) order.push(i);
    order.sort(function (a, b) { return by(sizes[b]) - by(sizes[a]) || a - b; });
    for (i = 0; i < order.length; i++) {
      w = sizes[order[i]].w + gap; h = sizes[order[i]].h + gap; best = null; low = Infinity;
      for (j = 0; j < free.length; j++) {
        f = free[j];
        if (f.w < w || f.h < h) continue;
        score = Math.min(f.w - w, f.h - h);
        if (score < low) { low = score; best = f; }
      }
      if (!best) return null;
      r = { x: best.x, y: best.y, w: w, h: h }; spots[order[i]] = { x: r.x, y: r.y };
      wide = Math.max(wide, r.x + w - gap); high = Math.max(high, r.y + h - gap);
      next = [];
      for (j = 0; j < free.length; j++) {
        f = free[j];
        if (r.x >= f.x + f.w || r.x + w <= f.x || r.y >= f.y + f.h || r.y + h <= f.y) { next.push(f); continue; }
        if (r.x > f.x) next.push({ x: f.x, y: f.y, w: r.x - f.x, h: f.h });
        if (r.x + w < f.x + f.w) next.push({ x: r.x + w, y: f.y, w: f.x + f.w - r.x - w, h: f.h });
        if (r.y > f.y) next.push({ x: f.x, y: f.y, w: f.w, h: r.y - f.y });
        if (r.y + h < f.y + f.h) next.push({ x: f.x, y: r.y + h, w: f.w, h: f.y + f.h - r.y - h });
      }
      free = [];
      for (j = 0; j < next.length; j++) {
        inside = false;
        for (k = 0; k < next.length && !inside; k++) if (k !== j) inside = holds(next[k], next[j]) && (k < j || !holds(next[j], next[k]));
        if (!inside) free.push(next[j]);
      }
    }
    return { spots: spots, w: wide, h: high };
    function holds(a, b) { return a.x <= b.x && a.y <= b.y && a.x + a.w >= b.x + b.w && a.y + a.h >= b.y + b.h; }
  }
  function rows(sizes, order) {
    var spots, i, s, x, y, row, wide, limit, total = 0, most = MAX_CANVAS - 2 * EDGE;
    for (i = 0; i < sizes.length; i++) total = Math.max(total, sizes[i].w);
    for (limit = Math.min(most, Math.max(6000, total)); ; limit = Math.min(most, limit * 1.15)) {
      spots = []; x = 0; y = 0; row = 0; wide = 0;
      for (i = 0; i < order.length; i++) {
        s = sizes[order[i]];
        if (x > 0 && x + s.w > limit) { x = 0; y += row + GAP; row = 0; }
        spots[order[i]] = { x: x, y: y };
        x += s.w + GAP; row = Math.max(row, s.h); wide = Math.max(wide, x - GAP);
      }
      if (wide <= most && y + row <= most) return { spots: spots, w: wide, h: y + row };
      if (limit >= most) return null;
    }
  }

  function place(o, m, origin) {
    var want = { l: origin[0] + m.box.l, t: origin[1] - m.box.t, w: m.box.r - m.box.l, h: m.box.b - m.box.t };
    var b = rawBounds(o), w0 = b[2] - b[0], h0 = b[1] - b[3], sx, sy, lw;
    if (Math.abs(m.sx - m.sy) < 0.0001) { sx = w0 >= h0 ? want.w / w0 : want.h / h0; sy = sx; }
    else { sx = w0 > 0.01 ? want.w / w0 : 1; sy = h0 > 0.01 ? want.h / h0 : 1; }
    if (!isFinite(sx) || !isFinite(sy) || sx <= 0 || sy <= 0) { sx = 1; sy = 1; }
    lw = Math.sqrt(sx * sy) * 100;
    if (Math.abs(sx - 1) > 0.0005 || Math.abs(sy - 1) > 0.0005) o.resize(sx * 100, sy * 100, true, true, true, true, lw, Transformation.CENTER);
    b = rawBounds(o);
    o.translate(want.l - b[0], want.t - b[1]);
    b = rawBounds(o);
    return Math.abs(b[0] - want.l) < 2 && Math.abs(b[1] - want.t) < 2 && Math.abs(b[2] - want.l - want.w) < Math.max(2, want.w * 0.02);
  }
  function mask(o, c, origin, name) {
    var g = o.layer.groupItems.add(), r;
    g.move(o, ElementPlacement.PLACEBEFORE);
    o.move(g, ElementPlacement.PLACEATEND);
    r = g.pathItems.rectangle(origin[1] - c.t, origin[0] + c.l, Math.max(0.1, c.r - c.l), Math.max(0.1, c.b - c.t));
    r.move(g, ElementPlacement.PLACEATBEGINNING);
    r.filled = false; r.stroked = false; r.clipping = true;
    g.clipped = true;
    g.name = name;
    return g;
  }

  // ---- steps the panel calls, one at a time so it can show progress ----
  function info() {
    return inDocCoords(function () {
      var d = current(), a = d.artboards[d.artboards.getActiveArtboardIndex()], r = a.artboardRect;
      return { doc: d.name, artboard: a.name, w: Math.round(r[2] - r[0]), h: Math.round(r[1] - r[3]) };
    });
  }
  // The team's name for an object. A pill or button goes by the text it carries.
  function partOf(A, it) {
    var C = A.campaign, key, i;
    if (it.main) return 'main';
    if (C && C.hero && !it.text) for (i = 0; i < C.hero.items.length; i++) if (C.hero.items[i] === it) return 'main';
    if (C) for (key in LABELS) if (LABELS.hasOwnProperty(key) && C[key] && C[key].items) for (i = 0; i < C[key].items.length; i++) if (C[key].items[i] === it) return key;
    return it.part && it.role !== 'background' && it.role !== 'skip' ? it.part : it.role;
  }
  var LABELS = { logo: 'Logo', tagline: 'Tagline', sub: 'Sub tagline', main: 'Main object', terms: 'T&Cs', website: 'Website', shop: 'CTA', background: 'Background' };
  function pick(q) {
    return inDocCoords(function () {
      var d = current(), R = read(d, q.roles, q.pins), i;
      for (i = 0; i < R.items.length; i++) if (R.items[i].id === q.id) {
        d.selection = null;
        try { d.selection = [R.refs[i]]; } catch (e) {}
        if (!d.selection || !d.selection.length) throw new Error('"' + R.items[i].name + '" is locked. Unlock it in Illustrator to select it.');
        app.redraw();
        return {};
      }
      throw new Error('That object is no longer there. Press Read again.');
    });
  }
  function map(q) {
    return inDocCoords(function () {
      var d = current(), R = read(d, q.roles, q.pins), A = MHL.analyse(R.items, R.W, R.H), role = {}, out = [], i, tags = MHL.taglines(A);
      for (i = 0; i < A.items.length; i++) role[A.items[i].id] = partOf(A, A.items[i]);
      for (i = 0; i < tags.length; i++) role[tags[i]] = 'tagline';
      for (i = 0; i < R.items.length; i++) out.push({ live: R.items[i].live, id: R.items[i].id, name: R.items[i].name, role: role[R.items[i].id] || 'skip', pin: R.items[i].pin === 'auto' ? null : R.items[i].pin });
      return { items: out, w: R.W, h: R.H, brand: !!A.brand, bad: R.bad };
    });
  }
  // opts: { sizes: [{label, w, h}], roles, pins, logos, rearrange, layout }
  // The next file of the same run is made from the same design, so bring that to the front first.
  function toDesign() {
    for (var i = 0; files.length && i < app.documents.length; i++) if (app.documents[i] === files[0].src) { app.activeDocument = files[0].src; return; }
    throw new Error('Your design was closed, so the other files could not be made.');
  }
  function begin(opts, testing) {
    if (!testing) previewEnd();
    if (opts.more) toDesign();
    return inDocCoords(function () {
      var src = current(), R, A, i, dst, P, master, copy, it, art, wasLocked, missed = [], kept = [], swap = null, saved, brand = {}, old = [], spotted = false, tags, isTag = {}, text = null, set, work, split = {}, tint, back = false;
      job = null;
      if (!opts.sizes.length) throw new Error('Choose at least one size.');
      R = read(src, opts.roles, opts.pins);
      if (!R.items.length) throw new Error('Nothing visible was found on the active artboard.');
      A = MHL.analyse(R.items, R.W, R.H);
      if (opts.parts && withParts(R, A, opts.parts)) A = MHL.analyse(R.items, R.W, R.H);
      P = pack(opts.sizes);
      saved = opts.logos ? logoList() : [];
      if (saved.length && A.brand) {
        for (i = 0; i < A.brand.items.length; i++) brand['i' + A.brand.items[i].id] = true;
        for (i = 0; i < R.items.length; i++) if (brand['i' + R.items[i].id]) old.push(R.refs[i]);
        swap = { versions: [], original: { box: A.brand.box, colors: palette(old).colors, W: R.W, H: R.H }, refs: [] };
        for (i = 0; i < saved.length; i++) swap.versions.push({ art: saved[i], input: MHL.withLogo(R.items, A, saved[i]) });
      } else if (saved.length) missed.push('Logo versions were not used: no object is marked Logo in Layers');
      dst = app.documents.add(src.documentColorSpace, P.w, P.h);
      try { dst.rulerUnits = RulerUnits.Pixels; } catch (e) {}
      art = dst.artboards[0].artboardRect;
      master = dst.layers[0];
      master.name = 'MH Resize working copy';
      // One clean copy of the design goes into the new document; every size is made from it.
      for (i = 0; i < R.items.length; i++) {
        it = R.refs[i]; copy = null;
        if (A.items && roleOf(A, R.items[i].id) === 'skip') continue;
        if (swap && brand['i' + R.items[i].id]) { // its place in the stacking order is kept for the chosen version
          if (!spotted) kept.push({ logo: true, item: { id: MHL.LOGO, name: 'Logo', text: false, lines: 1 } });
          spotted = true; continue;
        }
        if (R.items[i].added) { try { copy = fetchArt(partPath(R.items[i].added), master); app.activeDocument = dst; } catch (e0) { missed.push(R.items[i].name + ' (the saved artwork could not be opened)'); } }
        else try { copy = it.duplicate(master, ElementPlacement.PLACEATEND); }
        catch (e1) {
          // Locked objects can refuse to be copied: unlock for a moment, then lock again.
          wasLocked = it.locked;
          try { it.locked = false; copy = it.duplicate(master, ElementPlacement.PLACEATEND); } catch (e2) { missed.push(R.items[i].name); }
          if (wasLocked) it.locked = true;
        }
        if (copy) { if (copy.locked) copy.locked = false; if (R.items[i].crop && !openCrop(copy)) { R.items[i].b = R.items[i].crop; back = true; } kept.push({ ref: copy, item: R.items[i] }); }
      }
      // Two-line T&Cs become two pieces, so a square can have one on each side.
      for (i = kept.length - 1; A.campaign && A.campaign.terms && i >= 0; i--) if (!kept[i].logo && kept[i].item.live && kept[i].item.lines === 2 && roleIn(A, kept[i].item.id) === 'terms') {
        set = halves(kept[i].ref, kept[i].item, master);
        if (!set) continue;
        split['i' + kept[i].item.id] = [set[0].item, set[1].item];
        kept[i].ref.remove(); kept.splice(i, 1, set[0], set[1]);
      }
      for (i = 0, work = []; i < R.items.length; i++) if (split['i' + R.items[i].id]) work = work.concat(split['i' + R.items[i].id]); else work.push(R.items[i]);
      if (work.length !== R.items.length || back) {
        R.items = work; A = MHL.analyse(R.items, R.W, R.H);
        if (swap) for (i = 0; i < saved.length; i++) swap.versions[i].input = MHL.withLogo(R.items, A, saved[i]);
      }
      tint = tintOf(A, kept);
      // Headlines that can be set in another number of lines.
      tags = MHL.taglines(A);
      for (i = 0; i < tags.length; i++) isTag['i' + tags[i]] = true;
      for (i = 0; i < kept.length; i++) if (!kept[i].logo && isTag['i' + kept[i].item.id]) {
        work = null; set = null;
        try {
          work = kept[i].ref.duplicate(master, ElementPlacement.PLACEATEND);
          if (work.kind === TextType.AREATEXT) work = work.convertAreaObjectToPointObject() || work;
          set = lineSet(work);
        } catch (e3) { set = null; }
        if (!set) { try { if (work) work.remove(); } catch (e4) {} continue; }
        kept[i].ref.remove(); kept[i].ref = work; kept[i].set = set;
        if (!text) text = { ids: [], sets: {}, first: 0, counts: [] };
        text.ids.push(kept[i].item.id); text.sets['i' + kept[i].item.id] = set; text.first = Math.max(text.first, set.first);
      }
      if (text) for (i = 1; i <= Math.max(3, text.first); i++) for (it = 0; it < text.ids.length; it++) if (text.sets['i' + text.ids[it]].versions['n' + i]) { text.counts.push(i); break; }
      if (swap) for (i = 0; i < saved.length; i++) swap.refs.push(fetchLogo(saved[i], master));
      app.activeDocument = dst;
      if (!kept.length) { dst.close(SaveOptions.DONOTSAVECHANGES); throw new Error('Illustrator would not copy this design. Unlock its layers and try again.'); }
      job = { src: src, dst: dst, A: A, input: R.items, W: R.W, H: R.H, cache: {}, tint: tint, text: text, swap: swap, kept: kept, master: master, P: P, art: [art[0], art[1]], opts: opts, made: [], written: {}, base: src.name.replace(/\.[^.]+$/, '') };
      return { count: opts.sizes.length, missed: missed };
    });
  }
  function roleIn(A, id) { for (var i = 0; i < A.items.length; i++) if (A.items[i].id === id) return partOf(A, A.items[i]); return 'skip'; }
  // One text of two lines as two texts. Null when that cannot be done without losing formatting.
  function halves(tf, item, layer) {
    var parts, out = [], i, c, b, y = item.b.t, mid = (item.b.l + item.b.r) / 2, wide;
    try {
      parts = tf.contents.replace(/^\s+|\s+$/g, '').split(/\s*[\r\n\u0003\u2028]+\s*/);
      if (parts.length !== 2 || tf.kind === TextType.AREATEXT || !plainText(tf)) return null;
      for (i = 0; i < 2; i++) {
        c = tf.duplicate(tf, ElementPlacement.PLACEBEFORE); c.contents = parts[i]; b = c.geometricBounds; wide = b[2] - b[0];
        out.push({ ref: c, item: { id: item.id + (i ? 'b' : 'a'), name: parts[i].length > 34 ? parts[i].substr(0, 33) + '\u2026' : parts[i], tagName: '', role: 'terms', said: parts[i], text: true, lines: 1, rtl: item.rtl, align: item.align, live: false, words: 0, b: { l: mid - wide / 2, t: y, r: mid + wide / 2, b: y + b[1] - b[3] } } });
        y += b[1] - b[3];
      }
      return out;
    } catch (e) { for (i = 0; i < out.length; i++) out[i].ref.remove(); return null; }
  }
  // The plain colour behind the copy where the picture ends. It comes from the design itself (behind the
  // sub tagline, the shading, the background) and must stand well apart from the colour of the text.
  function tintOf(A, kept) {
    var i, n, c, best = null, score, near = [], far = [], ink = A.campaign && A.campaign.text, part;
    if (!A.campaign) return null;
    for (i = 0; i < kept.length; i++) if (!kept[i].logo) {
      part = roleIn(A, kept[i].item.id);
      if (part === 'sub') near.push(kept[i].ref); else if (part === 'shade' || part === 'background' || part === 'shop') far.push(kept[i].ref);
    }
    c = palette(near).colors.concat(palette(far).colors);
    for (n = 0; n < c.length; n++) {
      score = ink ? MHL.contrast(c[n], ink) : 5;
      if (score >= 3 && (!best || Math.min(score, 8) > best.score + 0.5)) best = { score: Math.min(score, 8), c: c[n] };
    }
    if (best) return [best.c[0], best.c[1], best.c[2]];
    return ink && MHL.contrast(ink, [255, 255, 255]) > MHL.contrast(ink, [12, 18, 34]) ? [255, 255, 255] : [12, 18, 34];
  }
  function colorOf(d, c) {
    var o, k;
    if (d.documentColorSpace !== DocumentColorSpace.CMYK) { o = new RGBColor(); o.red = c[0]; o.green = c[1]; o.blue = c[2]; return o; }
    k = 1 - Math.max(c[0], c[1], c[2]) / 255; o = new CMYKColor(); o.black = k * 100;
    o.cyan = k < 1 ? (1 - c[0] / 255 - k) / (1 - k) * 100 : 0; o.magenta = k < 1 ? (1 - c[1] / 255 - k) / (1 - k) * 100 : 0; o.yellow = k < 1 ? (1 - c[2] / 255 - k) / (1 - k) * 100 : 0;
    return o;
  }
  // The plain colour and the fade that some arrangements need around the picture.
  function drawExtras(J, made, extras, o, notes) {
    var i, n, x, r, g, gc, top = null, bottom = null, part, s;
    for (i = 0; i < made.extras.length; i++) try { made.extras[i].remove(); } catch (e) {}
    made.extras = [];
    if (!extras || !extras.length) return;
    for (i = 0; i < made.parts.length; i++) {
      part = made.parts[i];
      if (made.F.plan.maps[part.k.item.id] && made.F.plan.maps[part.k.item.id].role === 'background') { if (!top) top = part.g || part.c; bottom = part.g || part.c; }
    }
    if (!top) return;
    for (i = 0; i < extras.length; i++) {
      x = extras[i].box;
      r = made.layer.pathItems.rectangle(o[1] - x.t, o[0] + x.l, x.r - x.l, x.b - x.t);
      r.stroked = false; r.filled = true; r.name = extras[i].kind === 'base' ? 'Background colour' : 'Background fade';
      made.extras.push(r);
      if (extras[i].kind === 'base') { r.fillColor = colorOf(J.dst, J.tint); r.move(bottom, ElementPlacement.PLACEAFTER); continue; }
      r.move(top, ElementPlacement.PLACEBEFORE);
      try {
        g = J.dst.gradients.add(); g.type = GradientType.LINEAR;
        while (g.gradientStops.length < 3) g.gradientStops.add();
        s = extras[i].side === 'r' ? [[0, 0], [extras[i].solid * 100, extras[i].strength], [100, extras[i].strength]] : [[0, extras[i].strength], [100 - extras[i].solid * 100, extras[i].strength], [100, 0]];
        for (n = 0; n < 3; n++) { g.gradientStops[n].color = colorOf(J.dst, J.tint); g.gradientStops[n].rampPoint = s[n][0]; g.gradientStops[n].opacity = s[n][1]; }
        gc = new GradientColor(); gc.gradient = g; r.fillColor = gc;
      } catch (e2) { r.remove(); made.extras.pop(); notes.push('The fade beside the picture could not be made'); }
    }
  }
  function roleOf(A, id) {
    for (var i = 0; i < A.items.length; i++) if (A.items[i].id === id) return A.items[i].role;
    return 'skip';
  }
  function make(n) {
    return inDocCoords(function () {
      var J = job, S = J.opts.sizes[n], spot = J.P.spots[n], d = J.dst, o = [Math.round(J.art[0] + spot.x), Math.round(J.art[1] - spot.y)]; // whole pixels, so exports come out at the exact size
      var rect = [o[0], o[1], o[0] + S.w, o[1] - S.h], board, layer, plan, F, i, k, m, c, got = [], notes = [], v, ready = [];
      app.activeDocument = d;
      if (n === 0) { board = d.artboards[0]; board.artboardRect = rect; } else board = d.artboards.add(rect);
      board.name = S.label;
      F = planFor(J, S, S.pick || {}); plan = F.plan;
      layer = d.layers.add(); layer.name = S.label;
      for (i = 0; i < J.kept.length; i++) {
        k = J.kept[i];
        c = (k.logo ? J.swap.refs[F.logo] : k.ref).duplicate(layer, ElementPlacement.PLACEATEND);
        ready.push({ c: c, k: k, which: k.logo ? F.logo : null });
        m = k.logo ? 'logo' : roleIn(J.A, k.item.id); if (J.A.campaign && LABELS.hasOwnProperty(m)) c.name = LABELS[m];
      }
      J.made[n] = { layer: layer, parts: ready, extras: [], F: F, guide: null, guideKey: '' };
      try { guide(J, S, o, J.made[n]); } catch (e0) { notes.push('The free space guide could not be drawn'); }
      notes = notes.concat(settle(J, S, ready, F, o, layer));
      drawExtras(J, J.made[n], plan.extras, o, notes);
      return report(J, S, n, notes, F);
    });
  }
  // The free space of one size: { l, t, r, b } or null. Social sizes follow the Spacing setting.
  function freeOf(J, S) {
    var v = S.inset || 0, sp = (J.opts.layout || {}).space;
    if (S.free) return { l: S.free.l, t: S.free.t, r: S.free.r, b: S.free.b };
    if (S.range) v = Math.min(S.w, S.h) < 700 || sp === 'tight' ? S.range[0] : (sp === 'airy' ? S.range[1] : (S.range[0] + S.range[1]) / 2);
    return v || S.bottom ? { l: v, t: v, r: v, b: Math.max(v, S.bottom || 0) } : null;
  }
  // A guide around the area the content must stay in. Guides never print or export.
  function guide(J, S, o, made) {
    var r, e = freeOf(J, S), key = e ? [e.l, e.t, e.r, e.b].join(',') : '', was;
    if (made.guideKey === key) return;
    if (!J.guides) { J.guides = J.dst.layers.add(); J.guides.name = 'Free space guides'; }
    was = J.guides.locked; J.guides.locked = false;
    if (made.guide) try { made.guide.remove(); } catch (e1) {}
    made.guide = null; made.guideKey = key;
    if (e) {
      r = J.guides.pathItems.rectangle(o[1] - e.t, o[0] + e.l, S.w - e.l - e.r, S.h - e.t - e.b);
      r.filled = false; r.stroked = false; r.guides = true;
      r.name = (S.insetName || e.l + ' px' + (e.b > e.l ? ', ' + e.b + ' px at the foot' : '')) + ' free space, ' + S.label;
      made.guide = r;
    }
    J.guides.locked = was;
  }
  // The analysed design with its headlines in n lines and, when l is a number, with logo version l.
  function designWith(J, n, l) {
    var key = 'n' + n + 'l' + l + (J.opts.layout && J.opts.layout.kashida === false ? 'p' : ''), i, sizes = {}, A;
    if (J.cache[key]) return J.cache[key];
    A = MHL.analyse(l === null ? J.input : J.swap.versions[l].input, J.W, J.H);
    if (J.text) {
      for (i = 0; i < J.text.ids.length; i++) sizes['i' + J.text.ids[i]] = versionFor(setOf(J, J.text.sets['i' + J.text.ids[i]]), n);
      MHL.reline(A, sizes);
    }
    J.cache[key] = A;
    return A;
  }
  // 'tight', 'normal' or 'tall', or nothing when several saved logos share one use.
  function kindName(J, n) {
    var v = J.swap.versions, i, same = 0;
    for (i = 0; i < v.length; i++) if (v[i].art.kind === v[n].art.kind) same++;
    return same === 1 ? v[n].art.kind : '';
  }
  function logoNames(J) { var out = [], i; for (i = 0; J.swap && i < J.swap.versions.length; i++) out.push({ name: J.swap.versions[i].art.name, kind: J.swap.versions[i].art.kind }); return out; }
  function pictureIn(J) { for (var i = 0; i < J.A.bg.length; i++) if (J.A.bg[i].photo) return true; return false; }
  function report(J, S, n, notes, F) {
    return { label: S.label, board: n, notes: notes, variant: F.plan.variant, variants: F.plan.variants, mode: F.plan.mode,
      logo: F.logo, logos: J.swap ? J.swap.versions.length : 0, logoNames: logoNames(J), logoName: J.swap ? J.swap.versions[F.logo].art.name : '', logoKind: J.swap ? kindName(J, F.logo) : '', logoFixed: F.logoFixed, flip: F.flip, mirror: F.mirror, sizes: F.plan.sizes, picture: pictureIn(J), lines: F.lines, lineCounts: J.text ? J.text.counts : [], linesFixed: F.linesFixed };
  }
  // Lines of very different length need kashida strokes longer than half the line. That is only done when asked for.
  function overStretched(J, n) {
    var i, v;
    for (i = 0; i < J.text.ids.length; i++) { v = versionFor(setOf(J, J.text.sets['i' + J.text.ids[i]]), n); if (v.pull > 0.45) return true; }
    return false;
  }
  // The arrangement for one size and, when versions of the logo are saved, the version that suits it.
  // own: what was chosen for this size alone { variant, logo, lines, flip, mirror }. The rest follows the settings.
  function given(v) { return v !== null && v !== undefined; }
  function planFor(J, S, own) {
    var L = J.opts.layout || {}, flip = given(own.flip) ? !!own.flip : !!L.flip, mirror = given(own.mirror) ? !!own.mirror : !!L.mirror, logo = given(own.logo) ? own.logo : null, lines = given(own.lines) ? own.lines : (L.lines || null);
    var o = { keepOnly: !J.opts.rearrange, variant: own.variant || 0, print: S.print, inset: freeOf(J, S), space: L.space, flip: flip, mirror: mirror }, best, n = 0, i, list = [], fixed = given(lines), F;
    if (J.text) {
      n = fixed ? lines : J.text.first;
      if (!fixed && J.opts.rearrange) {
        for (i = 0; i < J.text.counts.length; i++) if (J.text.counts[i] === J.text.first || !overStretched(J, J.text.counts[i])) list.push({ n: J.text.counts[i], A: designWith(J, J.text.counts[i], null) });
        n = MHL.pickLines(list, J.text.ids, J.text.first, S.w, S.h, o);
      }
    }
    F = { logo: null, lines: n, linesFixed: given(own.lines), logoFixed: given(own.logo), flip: flip, mirror: mirror };
    if (!J.swap) { F.A = designWith(J, n, null); return sized(); }
    for (i = 0, list = []; i < J.swap.versions.length; i++) list.push({ art: J.swap.versions[i].art, A: designWith(J, n, i) });
    if (given(logo)) logo = logo % list.length;
    best = MHL.pickLogo(list, J.swap.original, S.w, S.h, o, logo);
    F.A = best.A; F.logo = best.index;
    return sized();
    // Lines and logo are chosen without the size sliders, so moving one does not change them.
    function sized() { o.logoSize = L.logoSize; o.tagSize = L.tagSize; o.mainSize = L.mainSize; F.plan = MHL.plan(F.A, S.w, S.h, o); return F; }
  }
  // Move the objects of one size to where the plan wants them. Works on fresh copies and again later,
  // because every step measures the object as it is now.
  // A headline inside a button or card that has no room for other lines.
  function keptAsIs(A, id) { for (var i = 0; i < A.items.length; i++) if (A.items[i].id === id) return !!A.items[i].kept; return false; }
  // False for artwork that was deleted or undone: Illustrator refuses to read anything from it.
  function alive(o) { try { return !!o && !!o.typename && !!o.parent; } catch (e) { return false; } }
  // Turn shading by quarter turns. How far it is turned is kept on the object itself (its note), so it
  // stays right after an undo.
  function turnTo(c, angle) {
    var p = /\[turned (-?\d+)\]/.exec(c.note || ''), now = p ? Number(p[1]) : 0, rest;
    if (now === angle) return;
    c.rotate(angle - now, true, true, true, true, Transformation.CENTER);
    rest = (c.note || '').replace(/\s*\[turned -?\d+\]/, '');
    c.note = angle ? rest + (rest ? ' ' : '') + '[turned ' + angle + ']' : rest;
  }
  // A picture with its left and right swapped. Like the turn, this is remembered on the object itself.
  function mirrorTo(c, on) {
    var now = /\[mirrored\]/.test(c.note || ''), rest;
    if (now === on) return;
    c.transform(app.getScaleMatrix(-100, 100), true, true, true, true, 100, Transformation.CENTER);
    rest = (c.note || '').replace(/\s*\[mirrored\]/, '');
    c.note = on ? rest + (rest ? ' ' : '') + '[mirrored]' : rest;
  }
  function settle(J, S, parts, F, o, layer) {
    var i, c, k, m, v, g, got = [], notes = [], plan = F.plan, o2 = J.opts.layout || {};
    for (i = 0; i < parts.length; i++) {
      k = parts[i].k; m = plan.maps[k.item.id];
      try {
        if (k.logo && (parts[i].which !== F.logo || !alive(parts[i].c))) { // another version of the logo takes its place
          g = alive(parts[i].g) ? parts[i].g : (alive(parts[i].c) ? parts[i].c : null);
          c = fetchLogo(J.swap.versions[F.logo].art, layer);
          app.activeDocument = J.dst;
          if (g) c.move(g, ElementPlacement.PLACEBEFORE); else c.move(layer, ElementPlacement.PLACEATBEGINNING);
          c.name = 'Logo';
          parts[i].c = c; parts[i].g = null; parts[i].which = F.logo;
          if (g) g.remove(); // last: nothing of the old logo can be read after this
        }
        c = parts[i].c;
        (parts[i].g || c).hidden = !m; // some arrangements leave the shading out
        if (!m) continue;
        if (parts[i].g) { // take it out of its old crop first
          g = parts[i].g; c.move(g, ElementPlacement.PLACEBEFORE); g.remove(); parts[i].g = null;
        }
        if (k.set && !keptAsIs(F.A, k.item.id)) setVersion(c, setOf(J, k.set), versionFor(setOf(J, k.set), F.lines));
        if (k.set && keptAsIs(F.A, k.item.id)) setVersion(c, k.set, k.set.versions['n' + k.set.first], true);
        try { turnTo(c, m.turn || 0); } catch (e9) { notes.push('The shading could not be turned'); }
        try { mirrorTo(c, !!m.mirror); } catch (e10) { notes.push('The picture could not be mirrored'); }
        if (!place(c, m, o)) notes.push(k.item.name + ' did not land exactly in place');
        if (m.clip) parts[i].g = mask(c, m.clip, o, (J.A.campaign && c.name ? c.name : k.item.name) + ' (cropped)');
      } catch (e) { notes.push(k.item.name + ' could not be placed: ' + (e.message || e)); continue; }
      v = m.clip ? { l: Math.max(m.box.l, m.clip.l), t: Math.max(m.box.t, m.clip.t), r: Math.min(m.box.r, m.clip.r), b: Math.min(m.box.b, m.clip.b) } : m.box;
      got.push({ id: k.item.id, name: k.item.name, role: m.role, text: k.item.text, lines: k.set ? versionFor(k.set, F.lines).lines : k.item.lines, box: v });
    }
    if (plan.sizes && given(o2.logoSize) && plan.sizes.logo === null) notes.push('No logo was found to resize. Choose it in Layers');
    if (plan.sizes && given(o2.tagSize) && plan.sizes.tagline === null) notes.push('No tagline was found to resize. Choose it in Layers');
    if (plan.sizes && given(o2.mainSize) && plan.sizes.main === null) notes.push('No main object was found to resize. Choose it in Layers');
    return notes.concat(MHL.check(got, F.A, S.w, S.h, S.print, freeOf(J, S)));
  }
  // One run can make several files. n is the number of the file, counted from 0.
  function openResult(n) {
    var J = files[n || 0], i;
    for (i = 0; i < app.documents.length; i++) if (J && app.documents[i] === J.dst) return J;
    throw new Error((J && files.length > 1 ? 'The file "' + J.opts.file + '"' : 'The finished file') + ' is no longer open. Create the artboards again.');
  }
  function boardOf(J, S) {
    for (var i = 0; i < J.dst.artboards.length; i++) if (J.dst.artboards[i].name === S.label) return i;
    return -1;
  }
  // Lay out a finished artboard again, in place: another arrangement, or other spacing.
  function redo(q) {
    return inDocCoords(function () {
      var J = openResult(q.file), S, n, r, back;
      S = J.opts.sizes[q.board];
      if (!J.made[q.board]) throw new Error('This size was not finished.');
      app.activeDocument = J.dst;
      n = boardOf(J, S);
      if (n < 0) throw new Error('The artboard "' + S.label + '" was renamed or deleted.');
      r = J.dst.artboards[n].artboardRect;
      if (Math.abs(r[2] - r[0] - S.w) > 1 || Math.abs(r[1] - r[3] - S.h) > 1) throw new Error('The artboard "' + S.label + '" was resized.');
      J.opts.layout = q.layout;
      back = again(J, S, q.board, r, q);
      if (q.show) { J.dst.artboards.setActiveArtboardIndex(n); try { app.executeMenuCommand('fitin'); } catch (e2) {} }
      app.redraw();
      return back;
    });
  }
  function again(J, S, n, r, own) {
    var M = J.made[n], F = planFor(J, S, own), notes;
    J.dst.selection = null;
    try { guide(J, S, [r[0], r[1]], M); } catch (e0) {}
    notes = settle(J, S, M.parts, F, [r[0], r[1]], M.layer);
    M.F = F; drawExtras(J, M, F.plan.extras, [r[0], r[1]], notes);
    return report(J, S, n, notes, F);
  }

  // ---- preview: one size, made for real in a temporary document that is never saved ----
  var trial = null;
  function trialOpen() { for (var i = 0; trial && i < app.documents.length; i++) if (app.documents[i] === trial.dst) return true; return false; }
  function previewEnd() {
    var J = trial;
    if (!J) return {};
    if (trialOpen()) try { J.dst.close(SaveOptions.DONOTSAVECHANGES); } catch (e) {}
    trial = null;
    try { app.activeDocument = J.src; } catch (e1) {}
    return {};
  }
  // q: { size, pick, key, fresh, roles, pins, logos, rearrange, layout }. The same key means the same design,
  // so only the arrangement is done again.
  function preview(q) {
    var J, S = q.size, out, o, f, k, big = Math.max(S.w, S.h) > 7000, was = job;
    S.pick = q.pick || {};
    if (trial && (q.fresh || trial.key !== q.key || big || trial.big || !trialOpen())) previewEnd();
    if (trial) try { if (app.activeDocument === trial.dst) app.activeDocument = trial.src; if (app.activeDocument !== trial.src) previewEnd(); } catch (e) { previewEnd(); }
    try {
      if (!trial) {
        out = begin({ sizes: [S], roles: q.roles, pins: q.pins, logos: q.logos, parts: q.parts, rearrange: q.rearrange, layout: q.layout }, true);
        trial = job; trial.key = q.key; trial.big = big; trial.missed = out.missed;
      }
      J = trial; J.opts.layout = q.layout; J.opts.rearrange = q.rearrange;
      J.master.visible = true; app.activeDocument = J.dst;
      if (J.made.length && J.opts.sizes[0].label === S.label) {
        J.opts.sizes[0] = S; job = was;
        out = inDocCoords(function () { return again(J, S, 0, J.dst.artboards[0].artboardRect, S.pick); });
      } else {
        if (J.made.length) { J.made[0].layer.remove(); J.made = []; if (J.guides) { J.guides.locked = false; J.guides.remove(); J.guides = null; } }
        J.opts.sizes = [S]; J.P = pack([S]); job = J;
        out = make(0);
      }
      J.master.visible = false; // only the finished size is in the picture
      J.count = (J.count || 0) + 1;
      f = new File(Folder.temp.fsName + '/mh-resize-preview-' + (new Date()).getTime() + '-' + J.count + '.png');
      k = Math.max(0.03, Math.min(3, 760 / S.w, 900 / S.h));
      saveImage(J.dst, 0, f, 'png', { ppi: 72 * k, clear: false });
      if (J.shot && J.shot.exists) J.shot.remove();
      J.shot = f; o = freeOf(J, S);
      out.image = f.fsName; out.free = o; out.w = S.w; out.h = S.h; out.missed = J.missed;
      app.activeDocument = J.src;
    } catch (e2) { if (job && !trial) { trial = job; } job = was; previewEnd(); throw e2; }
    job = was;
    return out;
  }
  function fileName(J, S) { return J.base + '-' + S.label + (S.print || S.label.indexOf(S.w + 'x' + S.h) >= 0 ? '' : '-' + S.w + 'x' + S.h); }

  // ---- export: a step of its own, so the files hold the artboards as they are now, edits included ----
  var task = null;
  function typeFolder(folder, ext) {
    var kind = ext.toUpperCase(), f;
    if (decodeURI(folder.name).toUpperCase() === kind) return folder; // a folder of that name was chosen: no PDF inside PDF
    f = new Folder(folder.fsName + '/' + kind);
    if (!f.exists) f.create();
    if (!f.exists) throw new Error('The folder "' + kind + '" could not be made there. Choose another place.');
    return f;
  }
  // Never writes over a file that this run of the panel did not make itself.
  // Each file type has its own folder, named after it: AI, PDF, PNG, JPG.
  function target(J, folder, name, ext) {
    var stem = typeFolder(folder, ext).fsName + '/' + name.replace(/[^A-Za-z0-9\u00C0-\u024F\u0600-\u06FF_.]+/g, '-').replace(/-+$/, ''), n = 1, f;
    do { f = new File(stem + (n > 1 ? '-' + n : '') + '.' + ext); n++; } while (f.exists && !J.written[f.fsName]);
    J.written[f.fsName] = true;
    return f;
  }
  // look: { ppi, clear }. 72 ppi is the exact pixel size; clear leaves empty areas of a PNG transparent.
  function saveImage(d, n, f, format, look) {
    var o, png = format === 'png', white;
    d.artboards.setActiveArtboardIndex(n);
    if (png) { o = new ExportOptionsPNG24(); o.transparency = !!look.clear; } else { o = new ExportOptionsJPEG(); o.qualitySetting = look.ppi > 72 ? 100 : 90; }
    o.matte = !(png && look.clear);
    if (o.matte) { white = new RGBColor(); white.red = 255; white.green = 255; white.blue = 255; o.matteColor = white; }
    o.artBoardClipping = true; o.antiAliasing = true; o.horizontalScale = look.ppi / 72 * 100; o.verticalScale = o.horizontalScale;
    d.exportFile(f, png ? ExportType.PNG24 : ExportType.JPEG, o);
  }
  // The finest resolution up to `ppi` that image files and Illustrator can still take at this size.
  function ppiFor(S, ppi) {
    var side = 30000 / (Math.max(S.w, S.h) / 72), all = Math.sqrt(300000000 / (S.w * S.h / 5184));
    return Math.min(ppi, Math.floor(Math.min(side, all)));
  }
  // ---- Illustrator does not write the resolution into its images: without it every file opens as 72 ppi ----
  function bytes(v, n) { var s = '', i; for (i = n - 1; i >= 0; i--) s += String.fromCharCode(Math.floor(v / Math.pow(256, i)) % 256); return s; }
  function numberAt(s, at, n) { var v = 0, i; for (i = 0; i < n; i++) v = v * 256 + s.charCodeAt(at + i); return v; }
  function crc(s) {
    var c = -1, i, k;
    for (i = 0; i < s.length; i++) { c = c ^ s.charCodeAt(i); for (k = 0; k < 8; k++) c = (c & 1) ? (c >>> 1) ^ 0xEDB88320 : c >>> 1; }
    c = (c ^ -1) >>> 0;
    return bytes(c, 4);
  }
  function chunk(type, data) { return bytes(data.length, 4) + type + data + crc(type + data); }
  // What to write where, given the first part of the file: [[position, text]], or null when it is laid out in another way.
  function ppiMarks(s, ppi) {
    var at, len, marker, seg, p, size, dot, out = [], name;
    if (s.substr(1, 3) === 'PNG') {
      dot = Math.round(ppi / 0.0254);
      for (at = 8; at + 8 < s.length; at += 12 + len) {
        len = numberAt(s, at, 4); marker = s.substr(at + 4, 4);
        if (marker === 'IDAT') return null;
        if (marker === 'pHYs') return [[at, chunk('pHYs', bytes(dot, 4) + bytes(dot, 4) + '\x01')]];
        // The note "Software: Adobe..." makes room for the resolution, so the file keeps its length.
        if (marker === 'tEXt' && len >= 12) { seg = 'n\x00'; while (seg.length < len - 21) seg += ' '; return [[at, chunk('pHYs', bytes(dot, 4) + bytes(dot, 4) + '\x01') + chunk('tEXt', seg)]]; }
      }
      return null;
    }
    if (numberAt(s, 0, 2) !== 0xFFD8) return null;
    for (at = 2; at + 4 < s.length && s.charCodeAt(at) === 255; at += 2 + len) {
      marker = s.charCodeAt(at + 1); len = numberAt(s, at + 2, 2);
      if (marker === 0xDA) break;
      if (marker === 0xE0 && s.substr(at + 4, 4) === 'JFIF') out.push([at + 11, '\x01' + bytes(ppi, 2) + bytes(ppi, 2)]);
      if (marker === 0xED && s.substr(at + 4, 13) === 'Photoshop 3.0') for (p = at + 18; p + 12 < at + 2 + len && s.substr(p, 4) === '8BIM';) {
        name = s.charCodeAt(p + 6) + 1; if (name % 2) name++;
        size = numberAt(s, p + 6 + name, 4);
        if (numberAt(s, p + 4, 2) === 0x03ED && size >= 16) { seg = bytes(ppi, 2) + '\x00\x00\x00\x01\x00\x01'; out.push([p + 10 + name, seg + seg]); }
        p += 10 + name + size + size % 2;
      }
    }
    return out.length ? out : null;
  }
  function tagPpi(f, ppi) {
    var s, marks, i, size, ok = true;
    f.encoding = 'BINARY'; f.lineFeed = 'Unix';
    if (!f.open('r')) return true;
    s = f.read(65536); f.close(); size = f.length;
    marks = ppiMarks(s, ppi);
    if (!marks) return true; // left as Illustrator made it
    if (!f.open('e')) return true;
    for (i = 0; i < marks.length; i++) { f.seek(marks[i][0]); f.write(marks[i][1]); }
    f.close();
    if (f.length !== size || !f.open('r')) return false;
    s = f.read(65536); f.close();
    for (i = 0; i < marks.length; i++) if (s.substr(marks[i][0], marks[i][1].length) !== marks[i][1]) ok = false;
    return ok;
  }
  function saveAI(d, f) {
    var o = new IllustratorSaveOptions(); o.pdfCompatible = true; o.embedLinkedFiles = true;
    d.saveAs(f, o);
  }
  function savePDF(d, f) {
    var o = new PDFSaveOptions(); o.preserveEditability = false; o.viewAfterSaving = false;
    d.saveAs(f, o);
  }
  // A new document that holds only these artboards and what is on them.
  function copyOut(J, boards) {
    var d = J.dst, list = [], i, n, it, b, t, layer, rect, art, box, c, a, dx, dy, known, empty = [];
    if (J.guides) J.guides.locked = false;
    try {
      for (i = 0; i < d.pageItems.length; i++) {
        it = d.pageItems[i];
        if (it.parent.typename !== 'Layer' || it.hidden || !shownInLayers(it)) continue;
        b = rawBounds(it);
        if (b) list.push({ it: it, b: b });
      }
      t = app.documents.add(d.documentColorSpace, J.P.w, J.P.h);
      for (n = 0; n < boards.length; n++) {
        rect = d.artboards[boards[n].n].artboardRect; known = false; dx = 0; dy = 0;
        box = { l: 0, t: 0, r: rect[2] - rect[0], b: rect[1] - rect[3] };
        layer = n === 0 ? t.layers[0] : t.layers.add(); layer.name = boards[n].S.label;
        for (i = 0; i < list.length; i++) {
          if (shared(toBox(list[i].b, rect), box) < 0) continue;
          c = list[i].it.duplicate(layer, ElementPlacement.PLACEATEND);
          if (known) continue;
          a = rawBounds(c); dx = a[0] - list[i].b[0]; dy = a[1] - list[i].b[1]; known = true; // where the copy landed
        }
        if (!known) empty.push(boards[n].S.label);
        art = [rect[0] + dx, rect[1] + dy, rect[2] + dx, rect[3] + dy];
        if (n === 0) t.artboards[0].artboardRect = art; else t.artboards.add(art);
        t.artboards[n].name = boards[n].S.label;
      }
      t.artboards.setActiveArtboardIndex(0); t.selection = null;
    } catch (e) { if (t) t.close(SaveOptions.DONOTSAVECHANGES); if (J.guides) J.guides.locked = true; throw e; }
    if (J.guides) J.guides.locked = true;
    return { doc: t, empty: empty };
  }
  // q: { formats: ['pdf', 'ai', 'png', 'jpg'], single: true for one PDF or AI with every artboard }
  function exportStart(q) {
    var J, folder, i, k, n, found = 0, boards = [], sets = [], shut = '', images = [], vectors = [], problems = [], steps = [];
    for (i = 0; i < q.formats.length; i++) if (q.formats[i] === 'png' || q.formats[i] === 'jpg') images.push(q.formats[i]); else vectors.push(q.formats[i]);
    if (!q.formats.length) throw new Error('Choose a file format.');
    for (k = 0; k < files.length; k++) {
      try { J = openResult(k); } catch (e) { shut = e.message; problems.push('"' + files[k].opts.file + '" is closed, so it was not exported.'); continue; }
      boards = [];
      for (i = 0; i < J.made.length; i++) {
        n = boardOf(J, J.opts.sizes[i]);
        if (n < 0) problems.push(J.opts.sizes[i].label + ' was renamed or deleted'); else boards.push({ n: n, S: J.opts.sizes[i] });
      }
      found += boards.length;
      if (boards.length) sets.push({ file: k, name: files.length > 1 ? J.opts.file : '', boards: boards });
    }
    if (shut && !sets.length) throw new Error(files.length > 1 ? 'The finished files are no longer open. Create the artboards again.' : shut);
    if (!files.length) openResult(0);
    if (!found) throw new Error('None of the artboards were found.');
    folder = Folder.selectDialog('Save the files in');
    if (!folder) return { cancelled: true };
    for (k = 0; k < sets.length; k++) {
      boards = sets[k].boards;
      for (i = 0; i < boards.length; i++) if (!q.single || images.length) steps.push({ file: sets[k].file, boards: [boards[i]], images: images, vectors: q.single ? [] : vectors, label: boards[i].S.label });
      if (q.single && vectors.length) steps.push({ file: sets[k].file, all: true, name: sets[k].name, boards: boards, images: [], vectors: vectors, label: sets[k].name || 'One file for all' });
    }
    task = { folder: folder, steps: steps, ppi: Math.max(36, Math.min(500, q.ppi || 72)), clear: !!q.clear };
    n = []; for (i = 0; i < steps.length; i++) n.push(steps[i].label);
    return { steps: n, problems: problems, folder: decodeURI(folder.name) };
  }
  function exportStep(i) {
    return inDocCoords(function () { return quietly(function () {
      var s = task.steps[i], J = openResult(s.file), all = !!s.all, k, copy = null, files = 0, pdf = false, ai = false, notes = [], name, look, f;
      name = all ? J.base + '-' + (s.name || 'all-sizes') : fileName(J, s.boards[0].S);
      app.activeDocument = J.dst;
      for (k = 0; k < s.images.length; k++) {
        look = { ppi: ppiFor(s.boards[0].S, task.ppi), clear: task.clear };
        f = target(J, task.folder, name + (look.ppi === 72 ? '' : '-' + look.ppi + 'ppi'), s.images[k]);
        try {
          saveImage(J.dst, s.boards[0].n, f, s.images[k], look); files++;
          if (look.ppi < task.ppi) notes.push(s.boards[0].S.label + ' is saved at ' + look.ppi + ' ppi, the most an image this large can have.');
        } catch (e1) { notes.push(s.boards[0].S.label + ' (' + s.images[k].toUpperCase() + ') could not be saved at ' + look.ppi + ' ppi: ' + (e1.message || e1) + (look.ppi > 72 ? ' Try a lower resolution.' : '')); continue; }
        try { if (!tagPpi(f, look.ppi)) saveImage(J.dst, s.boards[0].n, f, s.images[k], look); } catch (e2) {}
      }
      for (k = 0; k < s.vectors.length; k++) if (s.vectors[k] === 'pdf') pdf = true; else ai = true;
      if (pdf || (ai && !all)) {
        copy = copyOut(J, s.boards);
        after(function () {
          if (pdf) { savePDF(copy.doc, target(J, task.folder, name, 'pdf')); files++; }
          if (ai && !all) { saveAI(copy.doc, target(J, task.folder, name, 'ai')); files++; }
        }, function () { copy.doc.close(SaveOptions.DONOTSAVECHANGES); app.activeDocument = J.dst; });
        for (k = 0; k < copy.empty.length; k++) notes.push(copy.empty[k] + ' is empty');
      }
      // One AI file for everything is simply the open document, saved.
      if (ai && all) { saveAI(J.dst, target(J, task.folder, name, 'ai')); files++; }
      return { files: files, notes: notes };
    }); });
  }
  function exportEnd() {
    task = null;
    if (files.length) try { app.activeDocument = files[0].dst; files[0].dst.artboards.setActiveArtboardIndex(0); } catch (e) {}
    return {};
  }

  function finish() {
    var J = job;
    if (!J) return {};
    job = null;
    app.activeDocument = J.dst;
    if (J.dst.layers.length > 1) { J.master.visible = true; J.master.locked = false; J.master.remove(); }
    if (J.guides) J.guides.locked = true;
    J.dst.selection = null;
    J.dst.artboards.setActiveArtboardIndex(0);
    try { app.executeMenuCommand('fitall'); } catch (e) {}
    MHR.result = J.dst;
    if (J.opts.more) files.push(J); else files = [J];
    return {};
  }
  // q: the number of the artboard, or { file, board } when there are several files
  function show(q) {
    var one = typeof q === 'number', J = openResult(one ? 0 : q.file), n = one ? q : q.board;
    app.activeDocument = J.dst;
    J.dst.artboards.setActiveArtboardIndex(n);
    app.executeMenuCommand('fitin');
    return {};
  }

  return {
    result: null,
    raw: { parts: partList, exportStart: exportStart, exportStep: exportStep, exportEnd: exportEnd, logos: logoList, info: info, begin: begin, make: make, finish: finish },
    info: function () { return reply(info); },
    preview: function (q) { return reply(function () { return preview(q); }); },
    previewEnd: function () { return reply(previewEnd); },
    map: function (q) { return reply(function () { return map(q); }); },
    pick: function (q) { return reply(function () { return pick(q); }); },
    selected: function () { return reply(selected); },
    parts: function () { return reply(function () { return { parts: partList() }; }); },
    savePart: function (q) { return reply(function () { return savePart(q); }); },
    logos: function () { return reply(function () { return { logos: logoList() }; }); },
    addLogos: function (from) { return reply(function () { return addLogos(from); }); },
    logoUse: function (q) { return reply(function () { return logoUse(q); }); },
    removeLogo: function (id) { return reply(function () { return removeLogo(id); }); },
    begin: function (o) { return reply(function () { return begin(o); }); },
    make: function (n) { return reply(function () { return make(n); }); },
    finish: function () { return reply(finish); },
    redo: function (q) { return reply(function () { return redo(q); }); },
    exportStart: function (q) { return reply(function () { return exportStart(q); }); },
    exportStep: function (i) { return reply(function () { return exportStep(i); }); },
    exportEnd: function () { return reply(exportEnd); },
    show: function (n) { return reply(function () { return show(n); }); }
  };
})();

// MH Resize as a plain script: File > Scripts. Same engine as the panel, in a simple window.
(function () {
  var here, w, col, i, j, s, c, boxes = [], many = {}, start = '|' + MHR_EDITION.start.join('|') + '|';
  try { here = MHR.raw.info(); } catch (e) { alert(e.message, MHR_EDITION.name); return; }
  w = new Window('dialog', MHR_EDITION.name);
  w.alignChildren = 'fill';
  w.add('statictext', undefined, here.doc + '   ' + here.artboard + '   ' + here.w + ' x ' + here.h + ' px');
  var top = w.add('group'), q, seen, none;
  top.add('statictext', undefined, 'Search all sizes:'); q = top.add('edittext', undefined, ''); q.characters = 24;
  seen = top.add('statictext', undefined, ''); seen.characters = 14;
  none = top.add('button', undefined, 'Deselect all');
  var all = MHR_list(), tabs = w.add('tabbedpanel'), tab = null, tabName = '', group = '', used = 0;
  tabs.alignChildren = 'fill';
  for (i = 1; i < all.length; i++) if (all[i].tab === all[i - 1].tab && all[i].group !== all[i - 1].group) many[all[i].tab] = true;
  for (i = 0; i < all.length; i++) {
    s = all[i];
    if (s.tab !== tabName) { tab = tabs.add('tab', undefined, s.tab); tab.orientation = 'row'; tab.alignChildren = ['left', 'top']; tabName = s.tab; col = null; group = ''; }
    if (!col || used >= 17) { col = tab.add('group'); col.orientation = 'column'; col.alignChildren = 'left'; col.spacing = 3; col.margins = [8, 8, 14, 4]; used = 0; }
    if (many[s.tab] && s.group !== group) { col.add('statictext', undefined, s.group); group = s.group; used++; }
    c = col.add('checkbox', undefined, s.name + (s.name.indexOf(s.w + 'x' + s.h) >= 0 ? '' : '  ' + s.dim));
    c.value = start.indexOf('|' + s.label + '|') >= 0;
    boxes.push({ c: c, size: s, tab: tab }); used++;
  }
  tabs.selection = 0;
  none.onClick = function () { for (var n = 0; n < boxes.length; n++) boxes[n].c.value = false; };
  // Sizes that do not match are greyed out, and the first tab with a match comes to the front.
  q.onChanging = function () {
    var n, hit, count = 0, first = null, here = false;
    for (n = 0; n < boxes.length; n++) {
      hit = MHR_found(boxes[n].size, q.text); boxes[n].c.enabled = hit;
      if (hit) { count++; first = first || boxes[n].tab; if (boxes[n].tab === tabs.selection) here = true; }
    }
    if (first && !here) tabs.selection = first;
    seen.text = MHR_plain(q.text) ? count + ' found' : '';
  };
  var row = w.add('group'), cn, cw, ch, un, re, fmt, one, b;
  row.add('statictext', undefined, 'Custom name:'); cn = row.add('edittext', undefined, ''); cn.characters = 14;
  row.add('statictext', undefined, 'Size:'); cw = row.add('edittext', undefined, ''); cw.characters = 6;
  row.add('statictext', undefined, 'x'); ch = row.add('edittext', undefined, ''); ch.characters = 6;
  un = row.add('dropdownlist', undefined, ['px', 'cm']); un.selection = 0;
  re = row.add('checkbox', undefined, 'Rearrange when the shape changes'); re.value = true;
  row.add('statictext', undefined, 'Also export:'); fmt = row.add('dropdownlist', undefined, ['Nothing', 'PDF', 'AI', 'PNG', 'JPG']); fmt.selection = 0;
  one = row.add('checkbox', undefined, 'One file for all (PDF, AI)');
  var row3 = w.add('group'), pp, cl;
  row3.add('statictext', undefined, 'PNG and JPG:'); pp = row3.add('dropdownlist', undefined, ['72 ppi (exact pixels)', '150 ppi', '300 ppi']); pp.selection = 0;
  cl = row3.add('checkbox', undefined, 'Transparent background (PNG)');
  var row2 = w.add('group'), sp, lg;
  row2.add('statictext', undefined, 'Spacing:'); sp = row2.add('dropdownlist', undefined, ['Tight', 'Normal', 'Airy']); sp.selection = 1;
  row2.add('statictext', undefined, 'Sizes in %, 100 = widest that fits. Logo:'); lg = row2.add('edittext', undefined, 'Auto'); lg.characters = 4;
  var lv = row2.add('checkbox', undefined, 'Use my saved logo versions'); lv.value = lv.enabled = MHR.raw.logos().length > 0;
  var ka = row3.add('checkbox', undefined, 'Kashida'), li, fl, mi, ts, ms, spl; ka.value = true;
  row2.add('statictext', undefined, 'Tagline lines:'); li = row2.add('dropdownlist', undefined, ['Auto', '1', '2', '3']); li.selection = 0;
  row2.add('statictext', undefined, 'Tagline:'); ts = row2.add('edittext', undefined, 'Auto'); ts.characters = 4;
  row2.add('statictext', undefined, 'Main object:'); ms = row2.add('edittext', undefined, 'Auto'); ms.characters = 4;
  function share(t) { var v = parseFloat(t.text); return v >= 0 ? Math.min(1, v / 100) : null; }
  row3.add('statictext', undefined, 'Open in:'); spl = row3.add('dropdownlist', undefined, ['One file', 'A file for each tab', 'A file for each title', 'A file for each artboard']); spl.selection = 0;
  fl = row3.add('checkbox', undefined, 'Flip sides'); mi = row3.add('checkbox', undefined, 'Flip the photo');
  w.add('statictext', undefined, '\u00A9 2026 MH Solution. All rights reserved. hello@solutionbymh.com');
  b = w.add('group'); b.alignment = 'right';
  b.add('button', undefined, 'Cancel', { name: 'cancel' }); // Without the name 'ok', Enter in the search box does not start the artboards.
  b.add('button', undefined, 'Create artboards').onClick = function () { w.close(1); };
  if (w.show() !== 1) return;

  var sizes = [], x = parseFloat(cw.text), y = parseFloat(ch.text), lines = [], r, start, ui, done = 0;
  for (i = 0; i < boxes.length; i++) if (boxes[i].c.value) sizes.push(boxes[i].size);
  if (x > 0 && y > 0) sizes.push(MHR_custom({ w: x, h: y, unit: un.selection.text, name: cn.text }));
  try {
    // One file for everything, or one for each tab or size title.
    var sets = [], at = {}, key;
    for (i = 0; i < sizes.length; i++) { key = [ '', sizes[i].tab, sizes[i].group, sizes[i].label ][spl.selection.index]; if (!at.hasOwnProperty(key)) { at[key] = sets.length; sets.push({ name: key, sizes: [] }); } sets[at[key]].sizes.push(sizes[i]); }
    ui = new Window('palette', MHR_EDITION.name); ui.bar = ui.add('progressbar', [0, 0, 280, 10], 0, sizes.length); ui.show();
    for (s = 0; s < sets.length; s++) {
      start = MHR.raw.begin({ sizes: sets[s].sizes, file: sets[s].name, more: s > 0, roles: {}, pins: {}, logos: lv.value, rearrange: re.value, layout: { space: ['tight', 'normal', 'airy'][sp.selection.index], kashida: ka.value, lines: li.selection.index, flip: fl.value, mirror: mi.value, logoSize: share(lg), tagSize: share(ts), mainSize: share(ms) } });
      for (i = 0; i < start.missed.length && s === 0; i++) lines.push('Not copied: ' + start.missed[i]);
      for (i = 0; i < sets[s].sizes.length; i++) {
        r = MHR.raw.make(i); done++;
        for (j = 0; j < r.notes.length; j++) lines.push(r.label + ': ' + r.notes[j]);
        ui.bar.value = done; ui.update();
      }
      if (s < sets.length - 1) MHR.raw.finish();
    }
  } catch (e2) { lines.unshift('Stopped: ' + (e2.message || e2)); }
  try { MHR.raw.finish(); } catch (e3) { lines.push(e3.message); }
  if (done && fmt.selection.index) try {
    start = MHR.raw.exportStart({ formats: [['', 'pdf', 'ai', 'png', 'jpg'][fmt.selection.index]], single: one.value, ppi: [72, 150, 300][pp.selection.index], clear: cl.value });
    if (!start.cancelled) for (i = 0; i < start.steps.length; i++) { r = MHR.raw.exportStep(i); for (j = 0; j < r.notes.length; j++) lines.push(r.notes[j]); ui.bar.value = sizes.length * (i + 1) / start.steps.length; ui.update(); }
    MHR.raw.exportEnd();
  } catch (e4) { lines.unshift('Export stopped: ' + (e4.message || e4)); }
  if (ui) ui.close();
  alert(done + ' artboards created.' + (lines.length ? '\n\nWorth a look:\n' + lines.slice(0, 18).join('\n') + (lines.length > 18 ? '\nand ' + (lines.length - 18) + ' more' : '') : ''), MHR_EDITION.name);
})();
