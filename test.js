/* Runs the same app.js the browser runs, on synthetic fixtures built from the
 * shipped alpha maps. No image files needed, no dependencies.
 *
 *   node test/run.js
 *
 * Exits non-zero if a marked image is missed or a clean image is touched.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const APP = path.join(__dirname, 'app.js');
const GWR = require(APP);

/* ---------- minimal PNG reader for the 8-bit grey alpha maps ---------- */

function readGrayPng(buf) {
  let pos = 8;
  let w = 0, h = 0, bitDepth = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      bitDepth = data[8]; colorType = data[9];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  if (bitDepth !== 8 || (colorType !== 0 && colorType !== 4)) {
    throw new Error('expected an 8-bit grey PNG');
  }
  const bpp = colorType === 4 ? 2 : 1;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const out = new Float32Array(w * h);
  const line = Buffer.alloc(w * bpp);
  let prev = Buffer.alloc(w * bpp);
  let p = 0;
  for (let y = 0; y < h; y++) {
    const filter = raw[p++];
    const row = raw.subarray(p, p + w * bpp);
    p += w * bpp;
    for (let i = 0; i < row.length; i++) {
      const a = i >= bpp ? line[i - bpp] : 0;
      const b = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      let v = row[i];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const pp = a + b - c;
        const pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c);
        v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
      }
      line[i] = v & 255;
    }
    for (let x = 0; x < w; x++) out[y * w + x] = line[x * bpp] / 255;
    prev = Buffer.from(line);
  }
  return { data: out, w, h };
}

/* ---------- fixtures ---------- */

// the alpha maps ship inside app.js as base64 PNG, so decode them from there
const appSrc = fs.readFileSync(APP, 'utf8');
const masters = {};
for (const fam of ['legacy', 'v2']) {
  const re = new RegExp("'" + fam + "-96':\\s*'data:image/png;base64,([A-Za-z0-9+/=]+)'");
  const m = appSrc.match(re);
  if (!m) throw new Error('no ' + fam + ' alpha map in app.js');
  const img = readGrayPng(Buffer.from(m[1], 'base64'));
  const a = new Float32Array(img.data.length);
  for (let i = 0; i < a.length; i++) a[i] = img.data[i] < 0.03 ? 0 : img.data[i];
  masters[fam] = a;
}
GWR.setMasters(masters);

const W = 960, H = 1280;

function makeBg(kind) {
  const g = new Float32Array(W * H);
  let seed = 12345;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let v;
      if (kind === 'black') v = 0.01 + 0.004 * rnd();
      else if (kind === 'grey') v = 0.42 + 0.03 * (rnd() - 0.5);
      else if (kind === 'bright') v = 0.88 + 0.02 * (rnd() - 0.5);
      else if (kind === 'grad') v = 0.05 + 0.85 * (y / H);
      else { // textured: soft waves plus grain
        v = 0.30 + 0.22 * Math.sin(x / 37) * Math.cos(y / 53) + 0.05 * (rnd() - 0.5);
      }
      g[y * W + x] = Math.max(0, Math.min(1, v));
    }
  }
  return g;
}

function mark(bg, fam, size, margin, k) {
  const out = Float32Array.from(bg);
  const a = GWR.resample(masters[fam], 96, 96, size, size);
  const x = W - margin - size, y = H - margin - size;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const al = Math.min(0.92, a[j * size + i] * k);
      if (al <= 0) continue;
      const o = (y + j) * W + x + i;
      out[o] = al + (1 - al) * bg[o];
    }
  }
  return { img: out, x, y, size };
}

function blur(img, r) {
  const out = new Float32Array(img.length);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let s = 0, n = 0;
      for (let dy = -r; dy <= r; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= H) continue;
        for (let dx = -r; dx <= r; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= W) continue;
          s += img[yy * W + xx]; n++;
        }
      }
      out[y * W + x] = s / n;
    }
  }
  return out;
}

const cases = [];
const add = (name, img, expect, truth) => cases.push({ name, img, expect, truth });

const bgs = { black: makeBg('black'), grey: makeBg('grey'), bright: makeBg('bright'), grad: makeBg('grad'), tex: makeBg('tex') };

// positives: the geometries Gemini uses, plus odd sizes and odd margins
const pos = [
  ['legacy', 96, 192, 'black'], ['legacy', 96, 256, 'black'], ['legacy', 48, 32, 'black'],
  ['v2', 36, 67, 'black'], ['legacy', 54, 35, 'black'], ['legacy', 20, 0, 'black'],
  ['legacy', 120, 240, 'black'], ['legacy', 64, 144, 'tex'], ['legacy', 30, 30, 'grad'],
  ['v2', 110, 55, 'grad'], ['legacy', 42, 78, 'tex'], ['v2', 26, 7, 'black'],
  ['legacy', 76, 76, 'grey'], ['v2', 96, 64, 'bright'],
];
for (const [fam, size, margin, bgk] of pos) {
  const m = mark(bgs[bgk], fam, size, margin, 1);
  add(`${fam} ${size}px margin ${margin} on ${bgk}`, m.img, true, m);
}
// a mark that survived a re-encode (blurred edges)
{
  const m = mark(bgs.black, 'legacy', 54, 35, 1);
  add('legacy 54px margin 35, soft edges', blur(m.img, 1), true, m);
}

// negatives: nothing here may be touched
add('plain black', bgs.black, false);
add('plain grey', bgs.grey, false);
add('plain bright', bgs.bright, false);
add('gradient', bgs.grad, false);
add('texture', bgs.tex, false);
{
  const g = Float32Array.from(bgs.black);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const d2 = ((x - 890) ** 2 + (y - 1215) ** 2) / (2 * 30 * 30);
      g[y * W + x] += Math.exp(-d2) * 0.9;
    }
  }
  add('corner highlight', g, false);
}
{
  const g = Float32Array.from(bgs.black);
  for (let y = 1180; y < 1240; y++) for (let x = 860; x < 920; x++) g[y * W + x] = 0.98;
  add('white square in the corner', g, false);
}
{
  const g = Float32Array.from(bgs.black);
  for (let y = 1150; y < 1280; y++) {
    for (let x = 830; x < 960; x++) {
      const dx = x - 890, dy = y - 1215;
      const ang = Math.atan2(dy, dx), rad = Math.hypot(dx, dy);
      const rstar = 28 * (0.45 + 0.55 * Math.abs(Math.cos(2.5 * ang + 0.3)));
      if (rad < rstar) g[y * W + x] = 0.96;
    }
  }
  add('five-point star in the corner', g, false);
}

/* ---------- run ---------- */

let failures = 0;
for (const c of cases) {
  const t0 = Date.now();
  const res = GWR.detect(c.img, W, H);
  const ms = Date.now() - t0;
  const accepted = !!(res && res.accepted);
  let ok = accepted === c.expect;
  let detail = '';
  if (res) {
    detail = `size ${res.size} at (${res.x},${res.y}) k ${res.k} score ${res.score.toFixed(3)} residual ${res.residual.toFixed(3)}`;
  }
  if (ok && c.expect && c.truth) {
    const dt = Math.abs(res.size - c.truth.size) <= 4 &&
               Math.abs(res.x - c.truth.x) <= 4 && Math.abs(res.y - c.truth.y) <= 4;
    if (!dt) { ok = false; detail += ` (expected ${c.truth.size}px at ${c.truth.x},${c.truth.y})`; }
  }
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${c.name.padEnd(42)} ${accepted ? 'removed' : 'untouched'}  ${detail}  ${ms}ms`);
}
console.log(`\n${cases.length - failures}/${cases.length} passed`);
process.exit(failures ? 1 : 0);
