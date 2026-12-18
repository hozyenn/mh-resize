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
