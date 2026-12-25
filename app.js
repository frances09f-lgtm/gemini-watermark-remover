/* Gemini Watermark Remover - reverse alpha blending, all in the browser.
 * MIT licensed. Mask data derived from AllenK's GeminiWatermarkTool captures
 * (see NOTICE). No uploads, no server, no tracking.
 */
'use strict';

const ALPHA_FILES = {
  'legacy-96': 'data:image/png;base64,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',
  'legacy-48': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAAAAAByaaZbAAAECUlEQVR42kWWwYud5RXGf7/zzcBQhGmS2piJgpKm1cTWihAQRFooBcGVSEk33XbTP6j7VrDdCpbuWrtpUBdWk3GiRaLVpKVGIxW0nfs+XZz3u3MXw53v3vec5zzv8zznukMcFUegDCaB3V/m1xsrmEigYkxBbYbJGBuAbCIEPH/m/ofgOCJQVamAYRRqiYoBQpVcJN/TRcAo206WSYyGsnSQBB7Hx4gkYEKSwiIpGQ6FIgOUUI/sw/7DICSDZERgRIvKprskZQgkVyI8xQgJQKoSBg4qg0qkMTbOM48SvHQaALShRTUlSxCaDwXqR6DWs8qiElRLA4XMWdIEVJ29jIzw/YMQIFGSMPpAY4dAgfg8iYjPyUiYhGZoWJaQiakwiVeeBBDc//ofFapxzhkrY4SkEuNw8exPwB43P35AIdj8laGAAjZpWOMbVxewAMLui7sy4apAlqkKqgnf/dk5WiOA7B3cGIYpMaCWoibbEXZ+fiGT3AZ2+uwNIxKhQpYCMm+Bnavf2X4dMdSZBw+PrZiJZFmGo6QGlb2rF7pu5hmA0+ePjqX1CSzLKIyA3/7FQRq/wTifn7p86z9d3rgsBlOKT79wX5p/Y7VSILL3w68+iYngxt0NYjz33PkTIFFG12+G7rxyp//B3YwKp5/5gSf31aVBgmlw11/7NDHlkhoPP3Wp+nPbuUy/TvK70LvXbgHuPnTx0n5TU60zZRTr9822sfeuv/exv7p/rboWdX6cJjhtsPn6d003JWGQvkS2oAIznbZ07D3w3cv7tuQn4J5kHl0bAdw7PPrQnYRHrjx6crOmKc1K65xhHL750Ya4g3F869nHMVOlZq1+MlP+9tpdKwwXI4McPH8+YBxmS03WNx//4fZ6oztdc5ArP91Z20cc4uijx3/66wB0hKXa45HbNy/u1dTF6moB7750eDLeUmEGcr586+CbU3J9qn3ywW8/R23p1FI480431w9OMRPE1YXv//5/HXNCyFJ9MkVM3jl35gQTIn//3cZWTFtoKdbEhUqOHjw1GY0oH7y8WRdEO6U93dlakXF0ac9ZHPP5S//tYfs2JEtNc3fsmOMPnyidQ29+85mzAb2iXECSzmhC8eXxhTYH+Mf3pmPN6opWa00hhOC1T2Y7br9OP0u2TJagY6jQK2i8ejy63itsp1krjuqEqYyRJNGqO283Ddf/WSRzN4UKsWr6oncS/fcvISF/bvW6VYkwahpkfZyQ3D0EOPo0ICPJSiqhYtIhNxM6od4Icu0kpMN6vZaxIyKjO6nc+gLu3erdGkklooEUJlpzQ8hgJNwg74RoBr3DsxmjF3v3Wn9plEPkJtyc+p4rJ0Ix2JmhFAeNtiJ89K/lzsyxDQyoIaRG/g+PZnpF+N4YFAAAAABJRU5ErkJggg==',
  'v2-96': 'data:image/png;base64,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',
  'v2-36': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAAAAADEa8dEAAACSElEQVR42m2UX28TSRDEf9WzCwQJ4ygOEJQE6YSQOA6J7/8lQPdy0ekklEvEkcjhYgNKHHuneJgZ2/dntC8709NdXVU9EljIFmCkN+nXLCzqstxZQjaBQbDzjAc3UGKURVghbBvssj3u+911kiwwBEJI9a67w6476muQas2wMRiVbzQJTfahbELN1HKAQQcpO54HCJddQaheABDjYxme7NXfij+MTOs4veyM6Q4DI6vCShTkYJGOXgTI7OQZICyBlFQugNCLn3uMoN+9m+FAwjIJyYVgjX+5byQDaXS1wA1UKrUEGr8ZuSAE+kfzxbqhVPknHb+tMYWRh09W31rfiVIrfnp9z6Wd2lS/v5i7ICnlYvLquHdN0lbsjm/uclOtnzx/2nkjTQMWLM8+zVeg2Bkf7ge4CrEdKHmYnl/f6t1+30U2/78UebW8iLwl01osbdQEQrEzPpwk/oVIjYxSTnI/Ojjq/d+K0uri03TZzBePX+7dHxrbjYK7i/OrbJkkIXz7ebnX4S1oiuH3k+9ZspTCxZdf7x7324ni9uQ0oyJZE9izL6OH6+4Uf3/47JY3bYZwMX/aU4XT7fsZRThrK0heDJMopMdwcuENvlSiy9DMh3ECWavf/mwx9VQubhTDx8ti7OlpLtNROA1T6ZFRPhsALf/IiLUBiYapMH51icJns20uICrndRzyeQ4Nf+U20VYZc1c2i6bTafZ0tjaCXN8Ca2ukh7PV8ny1ziIRZcwz4PaGXK+W11sGNRbdxmIl6uZyuPmnY8wPREoowkXS2tMAAAAASUVORK5CYII=',
};

// Logo sizes and margin/size ratios seen across Gemini output generations.
const SIZES = [96, 84, 76, 70, 64, 48, 46, 44, 42, 36];
const RATIOS = [2.0, 2.67, 1.85, 0.667];
const TEMPLATES = ['legacy', 'v2'];

const BLUR_R = 2;        // high-pass radius used for matching
const SEARCH = 4;        // +/- px searched around the geometric position
const MIN_SCORE = 0.42;  // combined match score needed to touch the image
const MAX_RATIO = 0.40;  // residual watermark structure allowed after removal
const K_MIN = 0.45, K_MAX = 1.35;
const PAD = 6;

const masters = {};
const tplCache = new Map();
const tplHPCache = new Map();

/* ---------- helpers ---------- */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image failed to decode'));
    img.src = src;
  });
}

function boxBlur(src, w, h, r) {
  if (r < 1) return src.slice();
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  const win = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0;
    for (let x = -r; x <= r; x++) sum += src[row + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[row + x] = sum / win;
      sum += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let y = -r; y <= r; y++) sum += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = sum / win;
      sum += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}

function highpass(src, w, h, r) {
  const b = boxBlur(src, w, h, r);
  const out = new Float32Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = src[i] - b[i];
  return out;
}

/* ---------- templates ---------- */

async function loadMasters() {
  for (const [key, url] of Object.entries(ALPHA_FILES)) masters[key] = await loadImage(url);
}

function alphaMaster(name, size) {
  if (name === 'legacy' && size === 48) return masters['legacy-48'];
  if (name === 'v2' && size === 36) return masters['v2-36'];
  return masters[name + '-96'];
}

function templateAlpha(name, size) {
  const key = name + '-' + size;
  let t = tplCache.get(key);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(alphaMaster(name, size), 0, 0, size, size);
  const d = ctx.getImageData(0, 0, size, size).data;
  const a = new Float32Array(size * size);
  for (let i = 0; i < a.length; i++) {
    a[i] = Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) / 255;
  }
  tplCache.set(key, a);
  return a;
}

function templateMatch(name, size) {
  const key = name + '-' + size;
  let z = tplHPCache.get(key);
  if (z) return z;
  const a = templateAlpha(name, size);
  const hp = highpass(a, size, size, BLUR_R);
  let m = 0;
  for (let i = 0; i < hp.length; i++) m += hp[i];
  m /= hp.length;
  let ss = 0;
  for (let i = 0; i < hp.length; i++) { const d = hp[i] - m; ss += d * d; }
  const inv = ss > 1e-9 ? 1 / Math.sqrt(ss) : 0;
  z = new Float32Array(hp.length);
  for (let i = 0; i < hp.length; i++) z[i] = (hp[i] - m) * inv;
  tplHPCache.set(key, z);
  return z;
}

/* ---------- matching ---------- */

function nccAt(hp, W, H, tz, s, x, y) {
  if (x < 0 || y < 0 || x + s > W || y + s > H) return -2;
  let sum = 0, sumsq = 0, dot = 0;
  for (let j = 0; j < s; j++) {
    let o = (y + j) * W + x;
    let t = j * s;
    for (let i = 0; i < s; i++) {
      const v = hp[o + i];
      sum += v;
      sumsq += v * v;
      dot += v * tz[t + i];
    }
  }
  const n = s * s;
  const vr = sumsq - sum * sum / n;
  if (vr <= 1e-9) return -2;
  return dot / Math.sqrt(vr);
}

function detect(hp, ww, wh, W, H, wx, wy) {
  const cands = [];
  for (const s of SIZES) {
    if (s > Math.min(W, H)) continue;
    for (const ratio of RATIOS) {
      const m = Math.round(s * ratio);
      const x0 = W - m - s - wx;
      const y0 = H - m - s - wy;
      if (x0 < -SEARCH || y0 < -SEARCH) continue;
      for (const t of TEMPLATES) {
        const tz = templateMatch(t, s);
        let bv = -2, bx = x0, by = y0;
        for (let dy = -SEARCH; dy <= SEARCH; dy++) {
          for (let dx = -SEARCH; dx <= SEARCH; dx++) {
            const v = nccAt(hp, ww, wh, tz, s, x0 + dx, y0 + dy);
            if (v > bv) { bv = v; bx = x0 + dx; by = y0 + dy; }
          }
        }
        cands.push({ score: bv, name: t, size: s, x: bx, y: by });
      }
    }
  }
  cands.sort((a, b) => b.score - a.score);

  const out = [];
  for (const c of cands.slice(0, 3)) {
    let best = { ...c };
    for (let s = Math.max(20, c.size - 3); s <= Math.min(200, c.size + 3); s++) {
      const tz = templateMatch(c.name, s);
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          const v = nccAt(hp, ww, wh, tz, s, c.x + dx, c.y + dy);
          if (v > best.score) best = { score: v, name: c.name, size: s, x: c.x + dx, y: c.y + dy };
        }
      }
    }
    out.push(best);
  }
  out.sort((a, b) => b.score - a.score);
  return out[0];
}

/* ---------- alpha strength, guard, removal ---------- */

function regionFromGray(gray, W, H, s, x, y, pad) {
  const rw = s + pad * 2;
  const reg = new Float32Array(rw * rw);
  for (let j = 0; j < rw; j++) {
    const sy = y - pad + j;
    for (let i = 0; i < rw; i++) {
      const sx = x - pad + i;
      reg[j * rw + i] = (sy >= 0 && sy < H && sx >= 0 && sx < W) ? gray[sy * W + sx] * 255 : 0;
    }
  }
  return { reg, rw };
}

function alphaRegion(name, s, pad) {
  const a = templateAlpha(name, s);
  const rw = s + pad * 2;
  const am = new Float32Array(rw * rw);
  for (let j = 0; j < s; j++) {
    for (let i = 0; i < s; i++) am[(j + pad) * rw + (i + pad)] = a[j * s + i];
  }
  return am;
}

function rest(v, a, k) {
  if (a <= 0.002) return v;
  const ae = Math.min(0.92, a * k);
  return (v - ae * 255) / (1 - ae);
}

function estimateK(reg, am, rw) {
  const ams = boxBlur(am, rw, rw, 1);
  const sel = [];
  for (let y = 1; y < rw - 1; y++) {
    for (let x = 1; x < rw - 1; x++) {
      const i = y * rw + x;
      const gx = (ams[i + 1] - ams[i - 1]) * 0.5;
      const gy = (ams[i + rw] - ams[i - rw]) * 0.5;
      const mag = Math.hypot(gx, gy);
      if (mag > 0.02) sel.push(i, gx / mag, gy / mag);
    }
  }
  if (sel.length < 90) return { k: 1, ok: false, energy: Infinity };
  let bestK = 1, bestE = Infinity;
  for (let k = 0.35; k <= 1.451; k += 0.02) {
    let e = 0, n = 0;
    for (let t = 0; t < sel.length; t += 3) {
      const i = sel[t], nx = sel[t + 1], ny = sel[t + 2];
      const ox = (rest(reg[i + 1], am[i + 1], k) - rest(reg[i - 1], am[i - 1], k)) * 0.5;
      const oy = (rest(reg[i + rw], am[i + rw], k) - rest(reg[i - rw], am[i - rw], k)) * 0.5;
      const p = ox * nx + oy * ny;
      e += p * p;
      n++;
    }
    e /= Math.max(1, n);
    if (e < bestE) { bestE = e; bestK = k; }
  }
  return { k: Math.round(bestK * 100) / 100, ok: true, energy: bestE };
}

function guardScore(reg, am, rw, name, s, k) {
  const tz = templateMatch(name, s);
  const pad = (rw - s) / 2;
  const after = new Float32Array(reg.length);
  for (let i = 0; i < reg.length; i++) after[i] = rest(reg[i], am[i], k);
  const hb = highpass(reg, rw, rw, BLUR_R);
  const ha = highpass(after, rw, rw, BLUR_R);
  function nccOf(h) {
    let sum = 0, sumsq = 0, dot = 0;
    for (let j = 0; j < s; j++) {
      for (let i = 0; i < s; i++) {
        const idx = (j + pad) * rw + (i + pad);
        const v = h[idx];
        sum += v; sumsq += v * v; dot += v * tz[j * s + i];
      }
    }
    const n = s * s;
    const vr = sumsq - sum * sum / n;
    if (vr <= 1e-9) return 0;
    return dot / Math.sqrt(vr);
  }
  return { before: nccOf(hb), after: nccOf(ha) };
}

function luminanceScore(gray, W, H, s, x, y, name) {
  const a = templateAlpha(name, s);
  let tm = 0;
  for (let i = 0; i < a.length; i++) tm += a[i];
  tm /= a.length;
  let tss = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - tm; tss += d * d; }
  if (tss < 1e-9) return 0;
  let sum = 0, sumsq = 0, dot = 0, n = 0;
  for (let j = 0; j < s; j++) {
    const sy = y + j;
    if (sy < 0 || sy >= H) continue;
    for (let i = 0; i < s; i++) {
      const sx = x + i;
      if (sx < 0 || sx >= W) continue;
      const v = gray[sy * W + sx];
      sum += v; sumsq += v * v; dot += v * (a[j * s + i] - tm); n++;
    }
  }
  if (n < s * s * 0.6) return 0;
  const vr = sumsq - sum * sum / n;
  if (vr <= 1e-9) return 0;
  return dot / Math.sqrt(vr * tss);
}

/* ---------- per-image pipeline ---------- */

async function processImage(file, force) {
  const url = URL.createObjectURL(file);
  let img;
  try {
    img = await loadImage(url);
  } catch (e) {
    URL.revokeObjectURL(url);
    throw new Error('This file could not be decoded here (HEIC needs Safari; try a JPG or PNG copy).');
  }
  const W = img.naturalWidth, H = img.naturalHeight;
  if (!W || !H) throw new Error('Empty image');

  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  URL.revokeObjectURL(url);

  // detection window: bottom-right corner big enough for the largest profile
  const win = 96 + Math.round(96 * 2.67) + 2 * SEARCH + 8;
  const wx = Math.max(0, W - win), wy = Math.max(0, H - win);
  const ww = W - wx, wh = H - wy;
  const wdata = ctx.getImageData(wx, wy, ww, wh).data;
  const gray = new Float32Array(ww * wh);
  for (let i = 0, p = 0; i < gray.length; i++, p += 4) {
    gray[i] = (0.299 * wdata[p] + 0.587 * wdata[p + 1] + 0.114 * wdata[p + 2]) / 255;
  }
  const hp = highpass(gray, ww, wh, BLUR_R);

  const det = detect(hp, ww, wh, W, H, wx, wy);   // window coordinates
  const lum = luminanceScore(gray, ww, wh, det.size, det.x, det.y, det.name);
  const comb = 0.5 * Math.max(0, det.score) + 0.5 * Math.max(0, lum);

  const { reg, rw } = regionFromGray(gray, ww, wh, det.size, det.x, det.y, PAD);
  const am = alphaRegion(det.name, det.size, PAD);
  const est = estimateK(reg, am, rw);
  const g = guardScore(reg, am, rw, det.name, det.size, est.k);
  const ratio = Math.abs(g.after) / (Math.abs(g.before) + 1e-9);

  const accepted = force || (
    comb >= MIN_SCORE && ratio <= MAX_RATIO && est.ok && est.k >= K_MIN && est.k <= K_MAX
  );

  const info = {
    width: W, height: H,
    size: det.size,
    k: est.k,
    score: Math.round(comb * 1000) / 1000,
    residual: Math.round(ratio * 100) / 100,
    accepted,
  };
  if (!accepted) return { blob: null, info, canvas };

  // remove on the full-resolution canvas, inside the watermark box only
  const ix = Math.max(0, det.x + wx), iy = Math.max(0, det.y + wy);
  const rs = Math.min(det.size, W - ix, H - iy);
  const box = ctx.getImageData(ix, iy, rs, rs);
  const a = templateAlpha(det.name, det.size);
  const d = box.data;
  for (let j = 0; j < rs; j++) {
    for (let i = 0; i < rs; i++) {
      const al = Math.min(0.92, a[j * det.size + i] * est.k);
      if (al < 0.002) continue;
      const p = (j * rs + i) * 4;
      const inv = 1 - al;
      d[p] = Math.max(0, Math.min(255, (d[p] - al * 255) / inv));
      d[p + 1] = Math.max(0, Math.min(255, (d[p + 1] - al * 255) / inv));
      d[p + 2] = Math.max(0, Math.min(255, (d[p + 2] - al * 255) / inv));
    }
  }
  ctx.putImageData(box, ix, iy);

  const jpeg = document.querySelector('input[name="format"]:checked')?.value === 'jpeg';
  const blob = await new Promise((res) => canvas.toBlob(res, jpeg ? 'image/jpeg' : 'image/png', jpeg ? 0.95 : undefined));
  return { blob, info, canvas };
}

/* ---------- UI ---------- */

const $ = (sel) => document.querySelector(sel);
const state = { queue: [], busy: false, pending: 0 };

function baseName(name) {
  return name.replace(/\.[^.]+$/, '');
}

function cardFor(file) {
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="pane-wrap">
      <div class="pane"><img alt="before"><span>Before</span></div>
      <div class="pane"><img alt="after"><span>After</span></div>
    </div>
    <div class="card-foot">
      <div class="card-info">
        <div class="fname"></div>
        <div class="fmeta">Waiting…</div>
      </div>
      <div class="card-actions"></div>
    </div>`;
  el.querySelector('.fname').textContent = file.name;
  return el;
}

function setStatus(card, text, cls) {
  const m = card.querySelector('.fmeta');
  m.textContent = text;
  m.className = 'fmeta ' + (cls || '');
}

async function runOne(file, card, force) {
  setStatus(card, force ? 'Removing anyway…' : 'Checking for the watermark…', 'busy');
  const { blob, info } = await processImage(file, force);

  const panes = card.querySelectorAll('.pane img');
  if (!card._beforeURL) card._beforeURL = URL.createObjectURL(file);
  panes[0].src = card._beforeURL;
  panes[1].src = blob ? URL.createObjectURL(blob) : card._beforeURL;
  panes[1].parentElement.classList.toggle('dim', !blob);

  card.querySelector('.fmeta').title =
    `match ${info.score} · residual ${info.residual} · logo ${info.size}px · alpha ${info.k}`;

  const actions = card.querySelector('.card-actions');
  actions.innerHTML = '';

  if (blob) {
    setStatus(card, `${info.width} × ${info.height} · watermark removed`, 'ok');
    const a = document.createElement('a');
    a.className = 'btn';
    a.textContent = 'Download';
    a.download = baseName(file.name) + '-clean' + (blob.type === 'image/jpeg' ? '.jpg' : '.png');
    a.href = URL.createObjectURL(blob);
    actions.appendChild(a);
  } else {
    setStatus(card, 'No watermark found — image untouched', 'warn');
    const b = document.createElement('button');
    b.className = 'btn ghost';
    b.textContent = 'Remove anyway';
    b.onclick = async () => {
      b.disabled = true;
      try {
        await runOne(file, card, true);
      } catch (err) {
        setStatus(card, err.message || 'Failed', 'err');
      }
    };
    actions.appendChild(b);
  }

  card.querySelector('.pane-wrap').onclick = (e) => {
    const src = e.target.closest('.pane')?.querySelector('img')?.src;
    if (src) openLightbox(src);
  };
}

function openLightbox(src) {
  const lb = $('#lightbox');
  lb.querySelector('img').src = src;
  lb.classList.add('open');
}

function handleFiles(files) {
  const list = Array.from(files).filter((f) =>
    f.type.startsWith('image/') || /\.(png|jpe?g|webp|avif|gif|bmp)$/i.test(f.name));
  if (!list.length) return;
  const empty = $('#empty');
  if (empty) empty.hidden = true;
  const grid = $('#results');
  for (const file of list) {
    const card = cardFor(file);
    grid.appendChild(card);
    state.queue.push({ file, card });
  }
  pump();
}

async function pump() {
  if (state.busy) return;
  state.busy = true;
  while (state.queue.length) {
    const { file, card } = state.queue.shift();
    try {
      await runOne(file, card, false);
    } catch (err) {
      setStatus(card, err.message || 'Could not process this file', 'err');
    }
    await new Promise((r) => setTimeout(r, 0));
  }
  state.busy = false;
}

function initTheme() {
  const saved = localStorage.getItem('gwr-theme');
  if (saved) document.documentElement.dataset.theme = saved;
  $('#theme').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('gwr-theme', next);
  };
}

async function init() {
  initTheme();
  await loadMasters();

  const input = $('#file');
  const drop = $('#drop');

  drop.onclick = () => input.click();
  drop.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') input.click(); };
  input.onchange = () => { handleFiles(input.files); input.value = ''; };

  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => {
    e.preventDefault(); drop.classList.add('over');
  }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => {
    e.preventDefault(); drop.classList.remove('over');
  }));
  drop.addEventListener('drop', (e) => handleFiles(e.dataTransfer.files));
  window.addEventListener('paste', (e) => {
    const items = Array.from(e.clipboardData?.files || []);
    if (items.length) handleFiles(items);
  });

  $('#lightbox').onclick = () => $('#lightbox').classList.remove('open');
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $('#lightbox').classList.remove('open');
  });
}

init().catch((e) => {
  console.error(e);
  const d = $('#drop');
  if (d) d.textContent = 'Could not load watermark data: ' + e.message;
});
