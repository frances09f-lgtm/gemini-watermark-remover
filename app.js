const ALPHA_FILES = {
  'legacy-96':
    'data:image/png;base64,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',
  'v2-96':
    'data:image/png;base64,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',
};
/* ---------- core: find the sparkle, solve the blend ----------
 * Everything below is pure arithmetic on Float32Arrays so the same code runs
 * in the browser and in the node test harness (test/run.js).
 */

const SHAPES = ['legacy', 'v2'];
const SIZE_LO = 20;              // smallest logo we look for
const SIZE_HI = 120;             // largest logo we look for
const MAX_MARGIN_FRAC = 0.15;    // margin never exceeds 15% of the shorter side
const BLUR_R = 2;                // high-pass radius used for matching
const PAD = 6;                   // ring around the logo used for the blend maths
const MIN_SCORE = 0.50;          // combined match score needed to touch an image
const MAX_RATIO = 0.35;          // residual sparkle structure allowed after removal
const K_MIN = 0.45, K_MAX = 1.35;
const ALPHA_MIN = 0.02;          // alpha below this is treated as clear
const MASTER = 96;               // every profile is resampled from the 96 px master

let MASTERS = null;              // {legacy: Float32Array(96*96), v2: ...}
const tplCache = new Map();

function setMasters(m) { MASTERS = m; tplCache.clear(); }

/* ---------- resampling ---------- */

function resample(src, sw, sh, dw, dh) {
  const out = new Float32Array(dw * dh);
  if (dw === sw && dh === sh) { out.set(src); return out; }
  if (dw <= sw && dh <= sh) {
    const xs = new Float64Array(dw + 1), ys = new Float64Array(dh + 1);
    for (let i = 0; i <= dw; i++) xs[i] = i * sw / dw;
    for (let j = 0; j <= dh; j++) ys[j] = j * sh / dh;
    for (let j = 0; j < dh; j++) {
      const y0 = ys[j], y1 = ys[j + 1];
      for (let i = 0; i < dw; i++) {
        const x0 = xs[i], x1 = xs[i + 1];
        let acc = 0, wsum = 0;
        for (let yy = Math.floor(y0); yy < Math.ceil(y1); yy++) {
          const wy = Math.min(y1, yy + 1) - Math.max(y0, yy);
          if (wy <= 0) continue;
          for (let xx = Math.floor(x0); xx < Math.ceil(x1); xx++) {
            const wx = Math.min(x1, xx + 1) - Math.max(x0, xx);
            if (wx <= 0) continue;
            acc += src[yy * sw + xx] * wx * wy;
            wsum += wx * wy;
          }
        }
        out[j * dw + i] = wsum > 0 ? acc / wsum : 0;
      }
    }
    return out;
  }
  const sx = sw / dw, sy = sh / dh;
  for (let j = 0; j < dh; j++) {
    let fy = (j + 0.5) * sy - 0.5;
    let y0 = Math.floor(fy); let ty = fy - y0;
    if (y0 < 0) { y0 = 0; ty = 0; }
    let y1 = y0 + 1; if (y1 > sh - 1) y1 = sh - 1;
    for (let i = 0; i < dw; i++) {
      let fx = (i + 0.5) * sx - 0.5;
      let x0 = Math.floor(fx); let tx = fx - x0;
      if (x0 < 0) { x0 = 0; tx = 0; }
      let x1 = x0 + 1; if (x1 > sw - 1) x1 = sw - 1;
      const a = src[y0 * sw + x0], b = src[y0 * sw + x1];
      const c = src[y1 * sw + x0], d = src[y1 * sw + x1];
      out[j * dw + i] = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
    }
  }
  return out;
}

/* ---------- filters ---------- */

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

function template(fam, s) {
  const key = fam + ':' + s;
  let t = tplCache.get(key);
  if (t) return t;
  let a = resample(MASTERS[fam], MASTER, MASTER, s, s);
  const al = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) al[i] = a[i] < ALPHA_MIN ? 0 : a[i];
  const hp = highpass(al, s, s, BLUR_R);
  let m = 0;
  for (let i = 0; i < hp.length; i++) m += hp[i];
  m /= hp.length;
  let ss = 0;
  for (let i = 0; i < hp.length; i++) { const d = hp[i] - m; ss += d * d; }
  const inv = ss > 1e-9 ? 1 / Math.sqrt(ss) : 0;
  const tz = new Float32Array(hp.length);
  for (let i = 0; i < hp.length; i++) tz[i] = (hp[i] - m) * inv;
  t = { alpha: al, tz: tz };
  tplCache.set(key, t);
  return t;
}

/* ---------- matching ---------- */

function nccAt(img, W, H, tz, s, x, y) {
  if (x < 0 || y < 0 || x + s > W || y + s > H) return -2;
  let sum = 0, sumsq = 0, dot = 0;
  for (let j = 0; j < s; j++) {
    let o = (y + j) * W + x;
    let t = j * s;
    for (let i = 0; i < s; i++) {
      const v = img[o + i];
      sum += v; sumsq += v * v; dot += v * tz[t + i];
    }
  }
  const n = s * s;
  const vr = sumsq - sum * sum / n;
  if (vr <= 1e-7) return -2;
  return dot / Math.sqrt(vr);
}

function searchWindow(W, H) {
  const mm = Math.round(MAX_MARGIN_FRAC * Math.min(W, H));
  return Math.min(Math.min(W, H), SIZE_HI + mm + 8);
}

/* Pyramid pass: catches logo sizes and margins that are not on the canonical
 * grid, without sweeping every position at every full-resolution size. */
function pyramidSeeds(gray, W, H, out) {
  const win = searchWindow(W, H);
  const wx = Math.max(0, W - win), wy = Math.max(0, H - win);
  const ww = W - wx, wh = H - wy;
  const f = Math.max(4, Math.min(10, Math.round(win / 80)));
  const w4 = Math.floor(ww / f), h4 = Math.floor(wh / f);
  if (w4 < 8 || h4 < 8) return;
  const small = new Float32Array(w4 * h4);
  for (let y = 0; y < h4; y++) {
    for (let x = 0; x < w4; x++) {
      let acc = 0;
      for (let dy = 0; dy < f; dy++) {
        const row = (wy + y * f + dy) * W + wx + x * f;
        for (let dx = 0; dx < f; dx++) acc += gray[row + dx];
      }
      small[y * w4 + x] = acc / (f * f);
    }
  }
  const hp = highpass(small, w4, h4, BLUR_R);
  // integral images for mean / variance of every window
  const ii = new Float64Array((w4 + 1) * (h4 + 1));
  const ii2 = new Float64Array((w4 + 1) * (h4 + 1));
  for (let y = 0; y < h4; y++) {
    let rs = 0, rs2 = 0;
    for (let x = 0; x < w4; x++) {
      const v = hp[y * w4 + x];
      rs += v; rs2 += v * v;
      const o = (y + 1) * (w4 + 1) + x + 1;
      ii[o] = ii[o - (w4 + 1)] + rs;
      ii2[o] = ii2[o - (w4 + 1)] + rs2;
    }
  }
  const s4lo = Math.max(3, Math.ceil(SIZE_LO / f));
  const s4hi = Math.min(Math.min(w4, h4) - 1, Math.floor(SIZE_HI / f));
  for (const fam of SHAPES) {
    for (let s4 = s4lo; s4 <= s4hi; s4++) {
      const tz = template(fam, s4).tz;
      const n = s4 * s4;
      const cols = w4 - s4 + 1;
      let best = [];
      for (let y = 0; y < h4 - s4 + 1; y++) {
        for (let x = 0; x < cols; x++) {
          const o = (y + s4) * (w4 + 1) + x + s4;
          const S = ii[o] - ii[o - s4 * (w4 + 1)] - ii[o - s4] + ii[o - s4 * (w4 + 1) - s4];
          const S2 = ii2[o] - ii2[o - s4 * (w4 + 1)] - ii2[o - s4] + ii2[o - s4 * (w4 + 1) - s4];
          const vr = S2 - S * S / n;
          if (vr / n < 4e-6) continue;
          let dot = 0;
          for (let j = 0; j < s4; j++) {
            let po = (y + j) * w4 + x;
            let t = j * s4;
            for (let i = 0; i < s4; i++) dot += hp[po + i] * tz[t + i];
          }
          const sc = dot / Math.sqrt(vr);
          if (best.length < 3) {
            best.push({ score: sc, fam, size: s4 * f, x: wx + x * f, y: wy + y * f });
            best.sort((a, b) => b.score - a.score);
          } else if (sc > best[2].score) {
            best[2] = { score: sc, fam, size: s4 * f, x: wx + x * f, y: wy + y * f };
            best.sort((a, b) => b.score - a.score);
          }
        }
      }
      for (const b of best) out.push(b);
    }
  }
}

/* Canonical pass: the geometries Gemini actually uses, scored at full
 * resolution. Cheap, exact on known tiers, and a safety net for very large
 * images where the pyramid runs at a coarse step. */
function canonicalSeeds(gray, W, H, out) {
  const ratios = [0, 0.15, 0.25, 0.4, 0.5, 0.667, 0.85, 1.0, 1.35, 1.6, 1.85, 2.0, 2.4, 2.67];
  const hp = highpass(gray, W, H, BLUR_R);
  for (let s = SIZE_LO; s <= SIZE_HI; s += 2) {
    if (s > Math.min(W, H)) break;
    for (const r of ratios) {
      const m = Math.round(s * r);
      const x = W - m - s, y = H - m - s;
      if (x < 0 || y < 0) continue;
      for (const fam of SHAPES) {
        const sc = nccAt(hp, W, H, template(fam, s).tz, s, x, y);
        if (sc > 0.15) out.push({ score: sc, fam, size: s, x, y });
      }
    }
  }
}

function refine(hp, W, H, seed) {
  const fam = seed.fam;
  let best = { score: nccAt(hp, W, H, template(fam, seed.size).tz, seed.size, seed.x, seed.y),
               fam, size: seed.size, x: seed.x, y: seed.y };
  const score = (s, x, y) => (s < 8 || s > 160) ? -2 : nccAt(hp, W, H, template(fam, s).tz, s, x, y);
  for (let round = 0; round < 3; round++) {
    const startScore = best.score;
    const s0 = best.size, x0 = best.x, y0 = best.y;
    const lo = Math.max(8, Math.round(s0 * 0.78)), hi = Math.min(160, Math.round(s0 * 1.28));
    for (let s = lo; s <= hi; s++) {
      const v = score(s, x0, y0);
      if (v > best.score) best = { score: v, fam, size: s, x: x0, y: y0 };
    }
    let bx = best.x, by = best.y, bs = best.score;
    for (let dy = -8; dy <= 8; dy++) {
      for (let dx = -8; dx <= 8; dx++) {
        const v = score(best.size, bx + dx, by + dy);
        if (v > bs) { bs = v; best = { score: v, fam, size: best.size, x: bx + dx, y: by + dy }; }
      }
    }
    if (best.score <= startScore + 1e-6) break;
  }
  return best;
}

/* Joint pass: size and position are coupled, so once we are close, search the
 * small neighbourhood in both at the same time. */
function polish(hp, W, H, cand) {
  let best = cand;
  for (let s = Math.max(8, cand.size - 3); s <= Math.min(160, cand.size + 3); s++) {
    const tz = template(cand.fam, s).tz;
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        const v = nccAt(hp, W, H, tz, s, cand.x + dx, cand.y + dy);
        if (v > best.score) best = { score: v, fam: cand.fam, size: s, x: cand.x + dx, y: cand.y + dy };
      }
    }
  }
  return best;
}

/* ---------- blend maths ---------- */

function rest(v, a, k) {
  if (a <= 0.002) return v;
  const ae = Math.min(0.92, a * k);
  return (v - ae * 255) / (1 - ae);
}

function readRegion(gray, W, H, s, x, y, pad) {
  const rw = s + pad * 2;
  const reg = new Float32Array(rw * rw);
  for (let j = 0; j < rw; j++) {
    const sy = y - pad + j;
    if (sy < 0 || sy >= H) continue;
    for (let i = 0; i < rw; i++) {
      const sx = x - pad + i;
      if (sx >= 0 && sx < W) reg[j * rw + i] = gray[sy * W + sx] * 255;
    }
  }
  return reg;
}

function alphaRegion(alpha, s, pad) {
  const rw = s + pad * 2;
  const am = new Float32Array(rw * rw);
  for (let j = 0; j < s; j++)
    for (let i = 0; i < s; i++) am[(j + pad) * rw + (i + pad)] = alpha[j * s + i];
  return am;
}

function estimateK(reg, am, rw) {
  const ams = boxBlur(am, rw, rw, 1);
  const idx = [], nx = [], ny = [], mg = [];
  for (let y = 1; y < rw - 1; y++) {
    for (let x = 1; x < rw - 1; x++) {
      const i = y * rw + x;
      const gx = (ams[i + 1] - ams[i - 1]) * 0.5;
      const gy = (ams[i + rw] - ams[i - rw]) * 0.5;
      const mag = Math.hypot(gx, gy);
      if (mag > 0.02) { idx.push(i); nx.push(gx / mag); ny.push(gy / mag); mg.push(mag); }
    }
  }
  if (idx.length < 30) return { k: 1, ok: false };
  // keep the strongest edges: they carry the blend estimate, and it caps the cost
  if (idx.length > 800) {
    const mags = [];
    for (let i = 0; i < idx.length; i++) mags.push([mg[i], i]);
    mags.sort((a, b) => b[0] - a[0]);
    const keep = mags.slice(0, 800);
    const si = [], sx2 = [], sy2 = [];
    for (const [, i] of keep) { si.push(idx[i]); sx2.push(nx[i]); sy2.push(ny[i]); }
    idx.length = 0; nx.length = 0; ny.length = 0;
    for (let i = 0; i < si.length; i++) { idx.push(si[i]); nx.push(sx2[i]); ny.push(sy2[i]); }
  }
  let bestK = 1, bestE = Infinity;
  for (let k = 0.35; k <= 1.451; k += 0.02) {
    let e = 0;
    for (let t = 0; t < idx.length; t++) {
      const i = idx[t];
      const ox = (rest(reg[i + 1], am[i + 1], k) - rest(reg[i - 1], am[i - 1], k)) * 0.5;
      const oy = (rest(reg[i + rw], am[i + rw], k) - rest(reg[i - rw], am[i - rw], k)) * 0.5;
      const p = ox * nx[t] + oy * ny[t];
      e += p * p;
    }
    e /= idx.length;
    if (e < bestE) { bestE = e; bestK = k; }
  }
  return { k: Math.round(bestK * 100) / 100, ok: true };
}

/* The sparkle profile is a flat top with a sharp edge, so the blend strength
 * can also be read straight off the picture: compare the plateau with the ring
 * of untouched pixels around it. */
function estimateKPlateau(reg, am, rw) {
  const inside = [], ring = [];
  let amax = 0;
  for (let i = 0; i < am.length; i++) if (am[i] > amax) amax = am[i];
  if (amax < 0.05) return null;
  for (let i = 0; i < am.length; i++) {
    if (am[i] >= amax * 0.92) inside.push(i);
    else if (am[i] === 0) ring.push(reg[i]);
  }
  if (inside.length < 25 || ring.length < 60) return null;
  ring.sort((a, b) => a - b);
  const bg = ring[Math.floor(ring.length / 2)];
  if (255 - bg < 12) return null;
  const obs = [];
  for (const i of inside) obs.push(Math.min(1, Math.max(-0.2, (reg[i] - bg) / (255 - bg))));
  obs.sort((a, b) => a - b);
  const med = obs[Math.floor(obs.length / 2)];
  const k = med / amax;
  if (!isFinite(k) || k <= 0.02) return null;
  return Math.round(k * 100) / 100;
}

function stepAfter(reg, am, k) {
  const inside = [], ring = [];
  let amax = 0;
  for (let i = 0; i < am.length; i++) if (am[i] > amax) amax = am[i];
  for (let i = 0; i < am.length; i++) {
    if (am[i] >= amax * 0.92) inside.push(rest(reg[i], am[i], k));
    else if (am[i] === 0) ring.push(reg[i]);
  }
  if (!inside.length || !ring.length) return 0;
  const mean = (a) => a.reduce((p, q) => p + q, 0) / a.length;
  return Math.abs(mean(inside) - mean(ring));
}

function luminanceScore(gray, W, H, s, x, y, alpha) {
  let tm = 0;
  for (let i = 0; i < alpha.length; i++) tm += alpha[i];
  tm /= alpha.length;
  let tss = 0;
  for (let i = 0; i < alpha.length; i++) { const d = alpha[i] - tm; tss += d * d; }
  if (tss < 1e-9) return 0;
  let sum = 0, sumsq = 0, dot = 0, n = 0;
  for (let j = 0; j < s; j++) {
    const sy = y + j;
    if (sy < 0 || sy >= H) continue;
    for (let i = 0; i < s; i++) {
      const sx = x + i;
      if (sx < 0 || sx >= W) continue;
      const v = gray[sy * W + sx];
      sum += v; sumsq += v * v; dot += v * (alpha[j * s + i] - tm); n++;
    }
  }
  if (n < s * s * 0.6) return 0;
  const vr = sumsq - sum * sum / n;
  if (vr <= 1e-9) return 0;
  return dot / Math.sqrt(vr * tss);
}

function assess(reg, am, rw, tz, s, pad, k) {
  const rw2 = rw * rw;
  const after = new Float32Array(reg.length);
  for (let i = 0; i < reg.length; i++) after[i] = rest(reg[i], am[i], k);
  const hb = highpass(reg, rw, rw, BLUR_R);
  const ha = highpass(after, rw, rw, BLUR_R);
  const nccOf = (h) => {
    let sum = 0, sumsq = 0, dot = 0;
    for (let j = 0; j < s; j++) {
      for (let i = 0; i < s; i++) {
        const o = (j + pad) * rw + (i + pad);
        const v = h[o];
        sum += v; sumsq += v * v; dot += v * tz[j * s + i];
      }
    }
    const n = s * s;
    const vr = sumsq - sum * sum / n;
    if (vr <= 1e-9) return 0;
    return dot / Math.sqrt(vr);
  };
  // how much of the sparkle's own structure survives, as an energy ratio
  let eBefore = 0, eAfter = 0, cnt = 0;
  let amax = 0;
  for (let i = 0; i < am.length; i++) if (am[i] > amax) amax = am[i];
  const inIdx = [], ringIdx = [];
  for (let i = 0; i < rw2; i++) {
    if (am[i] >= amax * 0.92) inIdx.push(i);
    else if (am[i] === 0) ringIdx.push(i);
  }
  // how much of the sparkle's own structure is left: compare the change the
  // removal made with the structure that was there, inside the star only
  for (let j = 0; j < s; j++) {
    for (let i = 0; i < s; i++) {
      const o = (j + pad) * rw + (i + pad);
      if (am[o] <= 0.02) continue;
      eBefore += hb[o] * hb[o];
      eAfter += ha[o] * ha[o];
      cnt++;
    }
  }
  eBefore = Math.sqrt(eBefore / cnt);
  eAfter = Math.sqrt(eAfter / cnt);
  const mean = (arr, list) => { let t = 0; for (const i of list) t += arr[i]; return list.length ? t / list.length : 0; };
  const stepBefore = Math.abs(mean(reg, inIdx) - mean(reg, ringIdx));
  const stepAfter = Math.abs(mean(after, inIdx) - mean(after, ringIdx));
  return {
    before: nccOf(hb), after: nccOf(ha),
    eBefore, eAfter,
    ratio: eAfter / (eBefore + 1e-9),
    stepBefore, stepAfter, bg: mean(reg, ringIdx),
  };
}

/* Joint pass: size and position are coupled, so once we are close, search the
 * small neighbourhood in both at the same time. */
function polish(hp, W, H, cand) {
  let best = cand;
  for (let s = Math.max(8, cand.size - 3); s <= Math.min(160, cand.size + 3); s++) {
    const tz = template(cand.fam, s).tz;
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        const v = nccAt(hp, W, H, tz, s, cand.x + dx, cand.y + dy);
        if (v > best.score) best = { score: v, fam: cand.fam, size: s, x: cand.x + dx, y: cand.y + dy };
      }
    }
  }
  return best;
}

/* ---------- blend maths ---------- */

function rest(v, a, k) {
  if (a <= 0.002) return v;
  const ae = Math.min(0.92, a * k);
  return (v - ae * 255) / (1 - ae);
}

function readRegion(gray, W, H, s, x, y, pad) {
  const rw = s + pad * 2;
  const reg = new Float32Array(rw * rw);
  for (let j = 0; j < rw; j++) {
    const sy = y - pad + j;
    if (sy < 0 || sy >= H) continue;
    for (let i = 0; i < rw; i++) {
      const sx = x - pad + i;
      if (sx >= 0 && sx < W) reg[j * rw + i] = gray[sy * W + sx] * 255;
    }
  }
  return reg;
}

function alphaRegion(alpha, s, pad) {
  const rw = s + pad * 2;
  const am = new Float32Array(rw * rw);
  for (let j = 0; j < s; j++)
    for (let i = 0; i < s; i++) am[(j + pad) * rw + (i + pad)] = alpha[j * s + i];
  return am;
}

function estimateK(reg, am, rw) {
  const ams = boxBlur(am, rw, rw, 1);
  const idx = [], nx = [], ny = [], mg = [];
  for (let y = 1; y < rw - 1; y++) {
    for (let x = 1; x < rw - 1; x++) {
      const i = y * rw + x;
      const gx = (ams[i + 1] - ams[i - 1]) * 0.5;
      const gy = (ams[i + rw] - ams[i - rw]) * 0.5;
      const mag = Math.hypot(gx, gy);
      if (mag > 0.02) { idx.push(i); nx.push(gx / mag); ny.push(gy / mag); mg.push(mag); }
    }
  }
  if (idx.length < 30) return { k: 1, ok: false };
  // keep the strongest edges: they carry the blend estimate, and it caps the cost
  if (idx.length > 800) {
    const mags = [];
    for (let i = 0; i < idx.length; i++) mags.push([mg[i], i]);
    mags.sort((a, b) => b[0] - a[0]);
    const keep = mags.slice(0, 800);
    const si = [], sx2 = [], sy2 = [];
    for (const [, i] of keep) { si.push(idx[i]); sx2.push(nx[i]); sy2.push(ny[i]); }
    idx.length = 0; nx.length = 0; ny.length = 0;
    for (let i = 0; i < si.length; i++) { idx.push(si[i]); nx.push(sx2[i]); ny.push(sy2[i]); }
  }
  let bestK = 1, bestE = Infinity;
  for (let k = 0.35; k <= 1.451; k += 0.02) {
    let e = 0;
    for (let t = 0; t < idx.length; t++) {
      const i = idx[t];
      const ox = (rest(reg[i + 1], am[i + 1], k) - rest(reg[i - 1], am[i - 1], k)) * 0.5;
      const oy = (rest(reg[i + rw], am[i + rw], k) - rest(reg[i - rw], am[i - rw], k)) * 0.5;
      const p = ox * nx[t] + oy * ny[t];
      e += p * p;
    }
    e /= idx.length;
    if (e < bestE) { bestE = e; bestK = k; }
  }
  return { k: Math.round(bestK * 100) / 100, ok: true };
}

/* The sparkle profile is a flat top with a sharp edge, so the blend strength
 * can also be read straight off the picture: compare the plateau with the ring
 * of untouched pixels around it. */
function estimateKPlateau(reg, am, rw) {
  const inside = [], ring = [];
  let amax = 0;
  for (let i = 0; i < am.length; i++) if (am[i] > amax) amax = am[i];
  if (amax < 0.05) return null;
  for (let i = 0; i < am.length; i++) {
    if (am[i] >= amax * 0.92) inside.push(i);
    else if (am[i] === 0) ring.push(reg[i]);
  }
  if (inside.length < 25 || ring.length < 60) return null;
  ring.sort((a, b) => a - b);
  const bg = ring[Math.floor(ring.length / 2)];
  if (255 - bg < 12) return null;
  const obs = [];
  for (const i of inside) obs.push(Math.min(1, Math.max(-0.2, (reg[i] - bg) / (255 - bg))));
  obs.sort((a, b) => a - b);
  const med = obs[Math.floor(obs.length / 2)];
  const k = med / amax;
  if (!isFinite(k) || k <= 0.02) return null;
  return Math.round(k * 100) / 100;
}

function stepAfter(reg, am, k) {
  const inside = [], ring = [];
  let amax = 0;
  for (let i = 0; i < am.length; i++) if (am[i] > amax) amax = am[i];
  for (let i = 0; i < am.length; i++) {
    if (am[i] >= amax * 0.92) inside.push(rest(reg[i], am[i], k));
    else if (am[i] === 0) ring.push(reg[i]);
  }
  if (!inside.length || !ring.length) return 0;
  const mean = (a) => a.reduce((p, q) => p + q, 0) / a.length;
  return Math.abs(mean(inside) - mean(ring));
}

function luminanceScore(gray, W, H, s, x, y, alpha) {
  let tm = 0;
  for (let i = 0; i < alpha.length; i++) tm += alpha[i];
  tm /= alpha.length;
  let tss = 0;
  for (let i = 0; i < alpha.length; i++) { const d = alpha[i] - tm; tss += d * d; }
  if (tss < 1e-9) return 0;
  let sum = 0, sumsq = 0, dot = 0, n = 0;
  for (let j = 0; j < s; j++) {
    const sy = y + j;
    if (sy < 0 || sy >= H) continue;
    for (let i = 0; i < s; i++) {
      const sx = x + i;
      if (sx < 0 || sx >= W) continue;
      const v = gray[sy * W + sx];
      sum += v; sumsq += v * v; dot += v * (alpha[j * s + i] - tm); n++;
    }
  }
  if (n < s * s * 0.6) return 0;
  const vr = sumsq - sum * sum / n;
  if (vr <= 1e-9) return 0;
  return dot / Math.sqrt(vr * tss);
}

function guardScore(reg, am, rw, tz, s, pad, k) {
  const after = new Float32Array(reg.length);
  for (let i = 0; i < reg.length; i++) after[i] = rest(reg[i], am[i], k);
  const hb = highpass(reg, rw, rw, BLUR_R);
  const ha = highpass(after, rw, rw, BLUR_R);
  const nccOf = (h) => {
    let sum = 0, sumsq = 0, dot = 0;
    for (let j = 0; j < s; j++) {
      for (let i = 0; i < s; i++) {
        const o = (j + pad) * rw + (i + pad);
        const v = h[o];
        sum += v; sumsq += v * v; dot += v * tz[j * s + i];
      }
    }
    const n = s * s;
    const vr = sumsq - sum * sum / n;
    if (vr <= 1e-9) return 0;
    return dot / Math.sqrt(vr);
  };
  return { before: nccOf(hb), after: nccOf(ha) };
}

/* Pick the exact logo size and pixel offset by minimising what is left of the
 * sparkle after removal, rather than the match score alone. */
function settle(gray, W, H, cand) {
  const evalAt = (fam, s, x, y) => {
    if (x < 0 || y < 0 || x + s > W || y + s > H) return null;
    const t = template(fam, s);
    const rw = s + PAD * 2;
    const reg = readRegion(gray, W, H, s, x, y, PAD);
    const am = alphaRegion(t.alpha, s, PAD);
    const est = estimateK(reg, am, rw);
    if (!est.ok) return null;
    const alt = estimateKPlateau(reg, am, rw);
    const cands = [est.k];
    if (alt && Math.abs(alt - est.k) > 0.005) cands.push(alt);
    let best = null;
    for (const k of cands) {
      const g = assess(reg, am, rw, t.tz, s, PAD, k);
      const c = { fam, size: s, x, y, k, before: g.before, after: g.after, bg: g.bg,
                  stepBefore: g.stepBefore, stepAfter: g.stepAfter };
      if (!best || c.stepAfter < best.stepAfter - 1e-6) best = c;
    }
    return best;
  };
  const merit = (c) => {
    if (!c) return -Infinity;
    let m = c.before - Math.min(0.5, (2 * c.stepAfter) / 255);
    if (c.k < K_MIN || c.k > K_MAX) m -= 1.5;
    return m;
  };
  const bestAt = (s, x, y) => {
    let b = null;
    for (const fam of SHAPES) {
      const c = evalAt(fam, s, x, y);
      if (merit(c) > merit(b)) b = c;
    }
    return b;
  };
  let best = bestAt(cand.size, cand.x, cand.y);
  if (!best) return null;
  for (let round = 0; round < 2; round++) {
    const s0 = best.size, x0 = best.x, y0 = best.y;
    for (let s = Math.max(8, s0 - 5); s <= Math.min(160, s0 + 5); s++) {
      const c = bestAt(s, x0, y0);
      if (merit(c) > merit(best)) best = c;
    }
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        if (!dx && !dy) continue;
        const c = bestAt(best.size, x0 + dx, y0 + dy);
        if (merit(c) > merit(best)) best = c;
      }
    }
    if (best.size === s0 && best.x === x0 && best.y === y0) break;
  }
  return best;
}

/* ---------- second path: estimate the sparkle mask from the image ----------
 * Used when no calibrated profile fits (odd sizes, re-encodes, a profile we
 * have not captured). The shape is a four-point star, so we fit one and solve
 * for the blend, then insist that the star structure collapses afterwards.
 */

function starMask(size, cx, cy, R, n, ss) {
  const a = new Float32Array(size * size);
  const step = 1 / ss;
  const inv = 1 / n;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      let hit = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const dx = Math.abs(i + (sx + 0.5) * step - cx) / R;
          const dy = Math.abs(j + (sy + 0.5) * step - cy) / R;
          if (dx === 0 && dy === 0) { hit++; continue; }
          const v = Math.pow(dx, n) + Math.pow(dy, n);
          if (v <= 1) hit++;
        }
      }
      a[j * size + i] = hit / (ss * ss);
    }
  }
  return a;
}

function estimateShape(gray, W, H) {
  const win = searchWindow(W, H);
  const wx = Math.max(0, W - win), wy = Math.max(0, H - win);
  const ww = W - wx, wh = H - wy;
  const reg = new Float32Array(ww * wh);
  for (let y = 0; y < wh; y++)
    for (let x = 0; x < ww; x++) reg[y * ww + x] = gray[(wy + y) * W + wx + x];

  // coarse pass: where is the brightest excess over a wide local mean?
  const coarse = boxBlur(reg, ww, wh, Math.max(6, Math.round(Math.min(ww, wh) / 14)));
  let peak = -1, maxE = 0;
  for (let i = 0; i < reg.length; i++) {
    const e = reg[i] - coarse[i];
    if (e > maxE) { maxE = e; peak = i; }
  }
  if (peak < 0 || maxE < 0.10) return null;
  const px = peak % ww, py = (peak / ww) | 0;

  // background from a ring well clear of the sparkle, then re-threshold
  const blob = (thr) => {
    const seen = new Uint8Array(reg.length);
    const stack = [peak];
    seen[peak] = 1;
    let minX = ww, maxX = -1, minY = wh, maxY = -1, area = 0, sumX = 0, sumY = 0;
    while (stack.length) {
      const i = stack.pop();
      const x = i % ww, y = (i / ww) | 0;
      if (reg[i] < thr) continue;
      area++; sumX += x; sumY += y;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      const nb = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
      for (const [nx2, ny2] of nb) {
        if (nx2 < 0 || ny2 < 0 || nx2 >= ww || ny2 >= wh) continue;
        const j = ny2 * ww + nx2;
        if (!seen[j]) { seen[j] = 1; stack.push(j); }
      }
    }
    return { area, minX, maxX, minY, maxY, seen };
  };

  const b0 = blob(coarse[peak] + maxE * 0.5);
  if (b0.area < 40) return null;
  const R0 = Math.max(b0.maxX - b0.minX + 1, b0.maxY - b0.minY + 1) / 2;
  const cx0 = (b0.minX + b0.maxX + 1) / 2, cy0 = (b0.minY + b0.maxY + 1) / 2;
  const ringVals = [];
  for (let y = 0; y < wh; y++) {
    for (let x = 0; x < ww; x++) {
      const d = Math.hypot(x + 0.5 - cx0, y + 0.5 - cy0);
      if (d > R0 * 1.6) ringVals.push(reg[y * ww + x]);
    }
  }
  if (ringVals.length < 80) return null;
  ringVals.sort((a, b) => a - b);
  const bgv = ringVals[Math.floor(ringVals.length * 0.5)];
  if (255 * bgv > 250) return null;

  let peakEx = reg[peak] - bgv;
  if (peakEx < 0.10) return null;
  const b1 = blob(bgv + peakEx * 0.55);
  if (b1.area < 40) return null;
  if (b1.minX === 0 || b1.minY === 0) return null;
  const bw = b1.maxX - b1.minX + 1, bh = b1.maxY - b1.minY + 1;
  if (bw < 10 || bh < 10 || bw > SIZE_HI * 1.3 || bh > SIZE_HI * 1.3) return null;
  const aspect = bw / bh;
  if (aspect < 0.6 || aspect > 1.7) return null;

  const comp = new Uint8Array(ww * wh);
  for (let i = 0; i < reg.length; i++) if (b1.seen[i] && reg[i] >= bgv + peakEx * 0.55) comp[i] = 1;

  const Rc = Math.max(bw, bh) / 2;
  const cxc = (b1.minX + b1.maxX + 1) / 2, cyc = (b1.minY + b1.maxY + 1) / 2;
  const pad2 = 6;
  const bx0 = Math.max(0, b1.minX - pad2), bx1 = Math.min(ww - 1, b1.maxX + pad2);
  const by0 = Math.max(0, b1.minY - pad2), by1 = Math.min(wh - 1, b1.maxY + pad2);
  const iouOf = (cx, cy, R, n) => {
    let inter = 0, uni = 0;
    for (let y = by0; y <= by1; y++) {
      for (let x = bx0; x <= bx1; x++) {
        const dx = Math.abs(x + 0.5 - cx) / R, dy = Math.abs(y + 0.5 - cy) / R;
        const inModel = Math.pow(dx, n) + Math.pow(dy, n) <= 1;
        const inComp = comp[y * ww + x] === 1;
        if (inModel && inComp) inter++;
        if (inModel || inComp) uni++;
      }
    }
    return uni ? inter / uni : 0;
  };
  let best = { cx: cxc, cy: cyc, R: Rc, n: 0.72, iou: 0 };
  for (let n = 0.45; n <= 1.6; n += 0.05) {
    for (let R = Rc * 0.8; R <= Rc * 1.5; R += Math.max(1, Rc * 0.05)) {
      const iou = iouOf(cxc, cyc, R, n);
      if (iou > best.iou) best = { cx: cxc, cy: cyc, R, n, iou };
    }
  }
  for (let pass = 0; pass < 2; pass++) {
    const c = best;
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        for (const dr of [-2, -1, 0, 1, 2]) {
          const iou = iouOf(c.cx + dx, c.cy + dy, Math.max(6, c.R + dr), c.n);
          if (iou > best.iou) best = { cx: c.cx + dx, cy: c.cy + dy, R: Math.max(6, c.R + dr), n: c.n, iou };
        }
      }
    }
  }
  if (best.iou < 0.55) return null;

  const size = Math.ceil(best.R * 2) + 2;
  const alpha = starMask(size, size / 2, size / 2, best.R, best.n, 3);
  const x = Math.round(wx + best.cx - size / 2);
  const y = Math.round(wy + best.cy - size / 2);
  if (x < 0 || y < 0 || x + size > W || y + size > H) return null;

  // solve the blend amplitude from the plateau against the ring
  let num = 0, den = 0, inside = 0;
  const obs = [];
  const room = 255 - bgv * 255;
  if (room < 12) return null;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const a = alpha[j * size + i];
      if (a < 0.9) continue;
      const v = (gray[(y + j) * W + x + i] - bgv) / (1 - bgv);
      num += v * a; den += a * a; inside++;
      obs.push(v);
    }
  }
  if (inside < 40 || den <= 0) return null;
  const scale = num / den;
  if (scale < 0.04 || scale > 0.95) return null;
  obs.sort((p, q) => p - q);
  const q1 = obs[Math.floor(obs.length * 0.25)];
  const q3 = obs[Math.floor(obs.length * 0.75)];
  const med = obs[Math.floor(obs.length * 0.5)];
  if (med <= 0.02) return null;
  if ((q3 - q1) / med > 0.75) return null;

  return { size, x, y, alpha, k: scale, iou: best.iou, bg: bgv * 255, shape: { R: best.R, n: best.n } };
}

function normalizedHighpass(alpha, s) {
  const hp = highpass(alpha, s, s, BLUR_R);
  let m = 0;
  for (let i = 0; i < hp.length; i++) m += hp[i];
  m /= hp.length;
  let ss = 0;
  for (let i = 0; i < hp.length; i++) { const d = hp[i] - m; ss += d * d; }
  const inv = ss > 1e-9 ? 1 / Math.sqrt(ss) : 0;
  const tz = new Float32Array(hp.length);
  for (let i = 0; i < hp.length; i++) tz[i] = (hp[i] - m) * inv;
  return tz;
}

/* ---------- top level ---------- */

function detect(gray, W, H, opts) {
  const opt = opts || {};
  const useProfile = opt.profile !== false;
  const useShape = opt.shape !== false;
  const seeds = [];
  canonicalSeeds(gray, W, H, seeds);
  pyramidSeeds(gray, W, H, seeds);
  const hp = highpass(gray, W, H, BLUR_R);
  for (const s of seeds) {
    s.score = nccAt(hp, W, H, template(s.fam, s.size).tz, s.size, s.x, s.y);
  }
  seeds.sort((a, b) => b.score - a.score);
  const refined = [];
  const n = Math.min(12, seeds.length);
  for (let i = 0; i < n; i++) refined.push(refine(hp, W, H, seeds[i]));
  refined.sort((a, b) => b.score - a.score);
  let best = refined[0] || null;
  for (let i = 0; i < Math.min(4, refined.length); i++) {
    const p = polish(hp, W, H, refined[i]);
    if (p.score > best.score) best = p;
  }

  let res = null;
  if (best && useProfile) {
    const st = settle(gray, W, H, best);
    if (st) {
      const t = template(st.fam, st.size);
      const hpNcc = nccAt(hp, W, H, t.tz, st.size, st.x, st.y);
      const lum = luminanceScore(gray, W, H, st.size, st.x, st.y, t.alpha);
      const comb = 0.5 * Math.max(0, hpNcc) + 0.5 * Math.max(0, lum);
      const ratio = st.stepAfter / (st.stepBefore + 1e-9);
      const stepOk = st.stepAfter <= Math.max(2.5, 0.10 * st.stepBefore);

      res = {
        path: 'profile', fam: st.fam, size: st.size, x: st.x, y: st.y, k: st.k,
        alpha: t.alpha, score: comb, hp: hpNcc, lum: lum, bg: st.bg,
        before: st.before, after: st.after, residual: ratio, stepAfter: st.stepAfter,
        accepted: comb >= MIN_SCORE && stepOk && st.k >= K_MIN && st.k <= K_MAX,
      };
    }
  }

  if (useShape && (!res || !res.accepted)) {
    const sh = estimateShape(gray, W, H);
    if (sh) {
      // fit the mask, then settle its radius and centre the same way
      const build = (R, cx, cy, n) => {
        const size = Math.ceil(R * 2) + 2;
        const alpha = starMask(size, size / 2, size / 2, R, n, 3);
        const x = Math.round(cx - size / 2), y = Math.round(cy - size / 2);
        if (x < 0 || y < 0 || x + size > W || y + size > H) return null;
        const rw = size + PAD * 2;
        const reg = readRegion(gray, W, H, size, x, y, PAD);
        const am = alphaRegion(alpha, size, PAD);
        const k = estimateKPlateau(reg, am, rw);
        if (!k) return null;
        const tz = normalizedHighpass(alpha, size);
        const g = assess(reg, am, rw, tz, size, PAD, k);
        const lum = luminanceScore(gray, W, H, size, x, y, alpha);
        return { path: 'shape', fam: 'star', size, x, y, k, alpha,
                 score: 0.5 * Math.max(0, g.before) + 0.5 * Math.max(0, lum),
                 hp: g.before, lum, bg: g.bg, before: g.before, after: g.after,
                 stepBefore: g.stepBefore, stepAfter: g.stepAfter, cx, cy, R, n };
      };
      const merit = (c) => (c ? c.before - Math.min(0.5, (2 * c.stepAfter) / 255) : -Infinity);
      let best = build(sh.shape.R, sh.x + sh.size / 2, sh.y + sh.size / 2, sh.shape.n);
      if (best) {
        for (let R = sh.shape.R - 5; R <= sh.shape.R + 5; R += 1) {
          const c = build(R, best.cx, best.cy, sh.shape.n);
          if (merit(c) > merit(best)) best = c;
        }
        const cx0 = best.cx, cy0 = best.cy;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            const c = build(best.R, cx0 + dx, cy0 + dy, sh.shape.n);
            if (merit(c) > merit(best)) best = c;
          }
        }
      }
      if (best) {
        const ratio = best.stepAfter / (best.stepBefore + 1e-9);
        const stepOk = best.stepAfter <= Math.max(2.5, 0.10 * best.stepBefore);
        const ok = best.score >= MIN_SCORE && stepOk && best.before > 0.45 && best.k >= 0.04 && best.k <= 0.95;
        best.residual = ratio;
        best.accepted = ok;
        best.iou = sh.iou;
        if (ok || !res) res = best;
      }
    }
  }
  return res;
}

function applyRemoval(data, W, H, res) {
  const s = res.size, alpha = res.alpha, k = res.k;
  const bg = typeof res.bg === 'number' ? res.bg : null;
  const room = bg === null ? 0 : 255 - bg;
  for (let j = 0; j < s; j++) {
    const y = res.y + j;
    if (y < 0 || y >= H) continue;
    for (let i = 0; i < s; i++) {
      const x = res.x + i;
      if (x < 0 || x >= W) continue;
      let a = alpha[j * s + i] * k;
      if (a < 0.002) continue;
      const p = (y * W + x) * 4;
      if (room > 12) {
        // only undo as much as the picture actually gained here, so a pixel
        // the sparkle never covered is never pushed below its surroundings
        const lum = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
        const excess = Math.max(0, (lum - bg) / room) + 0.03;
        if (a > excess) a = excess;
        if (a < 0.002) continue;
      }
      const ae = Math.min(0.92, a);
      const inv = 1 - ae;
      data[p] = Math.max(0, Math.min(255, (data[p] - ae * 255) / inv));
      data[p + 1] = Math.max(0, Math.min(255, (data[p + 1] - ae * 255) / inv));
      data[p + 2] = Math.max(0, Math.min(255, (data[p + 2] - ae * 255) / inv));
    }
  }
}

const GWR = { detect, applyRemoval, setMasters, resample, highpass, template, estimateShape,
              SIZE_LO, SIZE_HI, MIN_SCORE, MAX_RATIO, K_MIN, K_MAX };
if (typeof module !== 'undefined' && module.exports) module.exports = GWR;

/* ---------- the page ---------- */

const state = { queue: [], busy: false };

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image failed to decode'));
    img.src = src;
  });
}

async function decodeMasters() {
  const out = {};
  for (const [key, url] of Object.entries(ALPHA_FILES)) {
    const img = await loadImage(url);
    const c = document.createElement('canvas');
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    const a = new Float32Array(c.width * c.height);
    for (let i = 0; i < a.length; i++) {
      const v = Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) / 255;
      a[i] = v < 0.03 ? 0 : v;
    }
    out[key.split('-')[0]] = a;
  }
  return out;
}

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

  const px = ctx.getImageData(0, 0, W, H);
  const gray = new Float32Array(W * H);
  const d = px.data;
  for (let i = 0, p = 0; i < gray.length; i++, p += 4) {
    gray[i] = (0.299 * d[p] + 0.587 * d[p + 1] + 0.114 * d[p + 2]) / 255;
  }

  // let the "checking" state paint before the sweep starts
  await new Promise((r) => setTimeout(r, 0));
  const found = detect(gray, W, H);

  const info = {
    width: W, height: H,
    accepted: !!(found && (found.accepted || force)),
    size: found ? found.size : 0,
    k: found ? found.k : 0,
    score: found ? Math.round(found.score * 1000) / 1000 : 0,
    residual: found ? Math.round(found.residual * 1000) / 1000 : 0,
    path: found ? found.path : '-',
  };
  if (!info.accepted) return { blob: null, info };

  applyRemoval(d, W, H, found);
  ctx.putImageData(px, 0, 0);

  const jpeg = document.querySelector('input[name="format"]:checked')?.value === 'jpeg';
  const blob = await new Promise((res) => canvas.toBlob(res, jpeg ? 'image/jpeg' : 'image/png', jpeg ? 0.95 : undefined));
  return { blob, info };
}

const $ = (sel) => document.querySelector(sel);

function baseName(name) { return name.replace(/\.[^.]+$/, ''); }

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
    `match ${info.score} · residual ${info.residual} · logo ${info.size}px · alpha ${info.k} · ${info.path === 'shape' ? 'shape fitted' : 'profile ' + info.path}`;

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
      try { await runOne(file, card, true); }
      catch (err) { setStatus(card, err.message || 'Failed', 'err'); }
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
    try { await runOne(file, card, false); }
    catch (err) { setStatus(card, err.message || 'Could not process this file', 'err'); }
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
  setMasters(await decodeMasters());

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

if (typeof document !== 'undefined') {
  init().catch((e) => {
    console.error(e);
    const d = $('#drop');
    if (d) d.textContent = 'Could not load watermark data: ' + e.message;
  });
}
