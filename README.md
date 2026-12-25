# Gemini Watermark Remover

A free, static web tool that removes the visible Gemini sparkle from images by reversing the alpha blend that put it there. Everything runs in the visitor's browser: no upload, no server, no account, no limits, and no watermark of our own on the output.

Live: https://frances09f-lgtm.github.io/gemini-watermark-remover/

## What it does

- Drop one image or a whole batch, PNG, JPG or WebP.
- The tool finds the sparkle, works out how strongly it was blended, and solves for the original pixels.
- You get a before/after view and a full resolution download (PNG by default, JPEG optional).
- If no watermark is found, the image is left byte-for-byte alone and the page says so.

## The maths

Gemini draws a white sparkle over the generated image with a per-pixel transparency `α`:

```
watermarked = α · logo + (1 − α) · original
```

The logo colour is white (255), and `α` comes from a stored map of the watermark, so the original can be solved for directly:

```
original = (watermarked − α · 255) / (1 − α)
```

This is exact when the image has not been resized or re-compressed since Gemini drew the mark. Pixels where `α` is negligible are left untouched, and `α` is clamped just below 1 so the division never blows up.

### Where the alpha maps come from

The maps are calibrated captures of the watermark drawn on a black background. On black, the blend collapses to `pixel = α · 255`, so the capture itself is the alpha profile scaled by 255. Four captures ship with the site, embedded as base64 PNG in `app.js` (the same files are in `alpha/` as source assets):

| Map | Size | Used for |
| --- | --- | --- |
| `legacy-96` | 96×96 | pre-3.5 Gemini, 2k/4k outputs |
| `legacy-48` | 48×48 | pre-3.5 Gemini, 1k and smaller outputs |
| `v2-96` | 96×96 | current profile, 2k/4k outputs |
| `v2-36` | 36×36 | current profile, 1024-class outputs |

Other logo sizes are produced by resampling the 96 px master (bilinear when scaling up, box when scaling down), which is what the browser's canvas does in `templateAlpha()`.

### Finding the watermark

Gemini always draws the sparkle in the bottom-right corner, with a margin and a logo size that depend on the output tier. The tool tries a small set of plausible combinations (logo 36–96 px, margin/size ratio 0.667, 1.85, 2.0 or 2.67) and, for each one, slides the alpha map over a ±4 px window around the geometric position, scoring normalised cross-correlation of the high-pass filtered image and template. The best few candidates are refined at 1 px steps on both size and position.

A candidate is only used when:

1. the combined score (high-pass NCC and plain luminance NCC) is at least 0.42,
2. the estimated blend strength `k` lands between 0.45 and 1.35, and
3. after removal the residual structure matching the sparkle drops below 40% of what it was.

Anything else is reported as "no watermark found" and the image is not modified. This matters because a false positive would paint a sparkle-shaped hole into a clean photo.

### Blend strength

The alpha profiles change between Gemini versions and image resizes, so the tool estimates a multiplier `k` per image instead of trusting the stored map at face value. It scans `k` from 0.35 to 1.45 and keeps the value that minimises the brightness step across the sparkle's silhouette: at the right strength the outline of the logo disappears, under-corrected it stays bright, over-corrected it turns dark.

## Running locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step. `index.html`, `style.css` and `app.js` are the whole site.

## Limits

- It removes the **visible** sparkle only. Invisible provenance marks (SynthID) and C2PA metadata are untouched, and the page says so.
- Images that were resized, re-encoded or screenshotted after Gemini drew the mark can leave a faint outline, because the blend is no longer pixel-exact. The tool never inpaints or invents pixels, so it will not smear the area to hide that.
- HEIC files need a browser that can decode them (Safari). Other browsers show a clear error instead of failing silently.
- An image with no watermark is reported and left alone. There is a "Remove anyway" button for the rare case where a very faint mark scores under the threshold.

## Credits

The reverse alpha blending method and the calibrated 96/48 px mask captures come from Allen Kuo's [GeminiWatermarkTool](https://github.com/allenk/GeminiWatermarkTool) (MIT). The newer 96 px profile capture and the tier/geometry notes come from [journey-ad/gemini-watermark-remover](https://github.com/journey-ad/gemini-watermark-remover) (MIT), which in turn credits AllenK. [ishara-madu/gemini-watermark-remover](https://github.com/ishara-madu/gemini-watermark-remover) (MIT) documents the same formula for the browser case. See `NOTICE` for the full attribution.

This project is MIT licensed.
