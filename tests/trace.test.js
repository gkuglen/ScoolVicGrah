// Run with: node tests/trace.test.js
// Pulls the tracing core out of index.html (the block between the CORE markers) and checks it on a synthetic image.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const core = html.split('/*CORE_START*/')[1].split('/*CORE_END*/')[0];
const { buildSvg } = new Function(core + '\nreturn { buildSvg };')();

const w = 160, h = 100, px = new Uint8ClampedArray(w * h * 4);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  let c = [40, 90, 200];                                         // blue background
  if ((x - 60) ** 2 + (y - 50) ** 2 < 900) c = [230, 60, 50];   // red disc
  if ((x - 60) ** 2 + (y - 50) ** 2 < 144) c = [250, 240, 200]; // cream centre
  if (x > 110 && x < 150 && y > 20 && y < 80) c = [30, 160, 90]; // green rectangle
  const i = (y * w + x) * 4; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255;
}
const base = { mode: 'color', colors: 4, thr: 128, detail: 6, smooth: 2, speck: 8, corner: 60, rmbg: false, denoise: 0, layering: 'stacked' };

function check(name, ok) { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) process.exitCode = 1; }

let r = buildSvg(px, w, h, w, h, base);
check('finds the four colours', r.swatches.length === 4);
check('produces an SVG document', r.svg.startsWith('<svg') && r.svg.endsWith('</svg>'));
check('stacked mode has no strokes', !r.svg.includes('stroke='));

r = buildSvg(px, w, h, w, h, { ...base, layering: 'cutout' });
check('cut-out mode strokes shapes to hide seams', r.svg.includes('stroke='));

r = buildSvg(px, w, h, w, h, { ...base, rmbg: true });
check('remove background drops the largest layer', r.layers === 3);

r = buildSvg(px, w, h, w, h, { ...base, mode: 'two', colors: 2 });
check('two-tone mode makes two colours', r.swatches.length === 2);
