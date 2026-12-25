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

The logo colour is white (255), and `α` comes from the shape of the watermark, so the original can be solved for directly:

```
original = (watermarked − α · 255) / (1 − α)
```

This is exact when the image has not been resized or re-compressed since Gemini drew the mark. Pixels where `α` is negligible are left untouched, and `α` is clamped just below 1 so the division never blows up.

### Where the alpha maps come from

The maps are calibrated captures of the watermark drawn on a black background. On black, the blend collapses to `pixel = α · 255`, so the capture itself is the alpha profile scaled by 255. Two captures ship with the site, embedded as base64 PNG in `app.js` (the same files are in `alpha/` as source assets):

| Map | Size | Shape |
| --- | --- | --- |
| `legacy-96` | 96×96 | pre-3.5 Gemini; flat top at α ≈ 0.51 |
| `v2-96` | 96×96 | current profile; flat top at α ≈ 0.36 |

Every other logo size is produced by resampling the 96 px master (bilinear when scaling up, area-average when scaling down) in plain JavaScript, so the template is the same in every browser instead of depending on `canvas.drawImage`.

### Finding the watermark

Gemini draws the sparkle in the bottom-right corner. The logo size and the margin from the edge change with the output tier and with any later resize, so the tool no longer assumes a fixed list of geometries:

- **Logo sizes** are swept from 20 px to 120 px.
- **Margins** are swept from touching the edge out to 15% of the shorter side, at a step proportional to the logo size, plus the margin ratios Gemini actually uses (0.667, 1.0, 1.85, 2.0, 2.67 × the logo size).
- The sweep runs twice: a fast pyramid pass on a 1/4-scale copy of the corner (so odd sizes and odd margins are still found), and a full-resolution pass over the canonical geometries, which stays exact on known tiers and on very large images.
- Each candidate is refined at 1 px steps on size and position, then polished with a joint size/position search, because the two are coupled.
- Scoring is normalised cross-correlation of the high-pass filtered image against the template, combined 50/50 with a plain luminance correlation.

A candidate is only used when all of these hold:

1. the combined score is at least **0.50**,
2. the blend strength `k` lands between **0.45 and 1.35**,
3. after removal the brightness step between the sparkle's plateau and the ring of untouched pixels around it collapses to **at most 2.5 levels, or 10% of the step that was there** (this is the number the page reports as "residual").

Anything else is reported as "no watermark found" and the image is not modified. A wider sweep means more chances for a false positive, so the step check matters: it rejects a candidate whose removal does not actually flatten the sparkle.

### When no stored profile fits

A resize, a re-encode or a profile we have never captured can leave an image where neither calibrated map matches. For those there is a second path that measures the mark instead of matching it:

1. Find the brightest excess over the local background in the corner, and take the connected blob around it.
2. Re-estimate the background from a ring well clear of the blob, and re-threshold against it, so the blob is the star and not its halo.
3. Fit a four-point star: a superellipse `|x/R|^n + |y/R|^n ≤ 1` with a fitted radius `R`, exponent `n` and centre, matched to the blob by IoU (a real sparkle fits at 0.9+, a random bright shape does not).
4. Solve the blend amplitude from the plateau against the ring, and refuse if the implied alpha is not flat (spread over the middle half of more than 75% of the median).
5. Settle the radius and centre by the same step check, and only accept if the residual step collapses.

This path never invents pixels: it fits a mask and reverses the same blend. A bright spot that is not a four-point star (a highlight, a square, a five-point star) fails the fit or the residual check and the image is left alone.

### Blend strength

The alpha profiles change between Gemini versions and image resizes, so the tool estimates a multiplier `k` per image instead of trusting the stored map at face value. Two estimators run and the one that leaves the flatter result wins:

- the gradient of the silhouette: the `k` that makes the brightness step across the sparkle's outline vanish,
- the plateau: the sparkle is a flat top, so `(pixel − background) / (255 − background)` over the plateau divided by the profile height is `k` directly.

### Not painting over it

The removal only undoes as much as the picture actually gained: a pixel is never pushed below the background the sparkle sat on. That keeps a pixel the sparkle only partly covered from turning into a dark ghost, and it is why the output can still show a faint one-pixel rim where the original was JPEG-compressed after the mark was drawn.

## Testing

`test.js` builds a fixture set from the shipped alpha maps (all the canonical geometries, both profiles, sizes from 20 to 120 px, margins from touching the edge to 2.67 × the logo, JPEG re-encodes and a resize after the mark), plus negatives that must stay untouched (flat, gradient, noise, a wood texture, a corner highlight, a white square, a five-point star). It runs the same `app.js` the browser runs, in node:

```
node test.js
```

It prints one line per case with the geometry found, the match score and the residual, and exits non-zero if a watermark is missed or a clean image is touched.

## Running locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step. `index.html`, `style.css` and `app.js` are the whole site.

## Limits

- It removes the **visible** sparkle only. Invisible provenance marks (SynthID) and C2PA metadata are untouched, and the page says so.
- Images that were resized, re-encoded or screenshotted after Gemini drew the mark can leave a faint rim on the sparkle's outline, because the blend is no longer pixel-exact. The tool never inpaints or invents pixels, so it will not smear the area to hide that.
- A sparkle on a busy or bright background is harder: the step check needs the mark to stand out from what is around it.
- HEIC files need a browser that can decode them (Safari). Other browsers show a clear error instead of failing silently.
- An image with no watermark is reported and left alone. There is a "Remove anyway" button for the rare case where a very faint mark scores under the threshold.

## Credits

The reverse alpha blending method and the calibrated mask captures come from Allen Kuo's [GeminiWatermarkTool](https://github.com/allenk/GeminiWatermarkTool) (MIT). The newer 96 px profile capture and the tier/geometry notes come from [journey-ad/gemini-watermark-remover](https://github.com/journey-ad/gemini-watermark-remover) (MIT), which in turn credits AllenK. [ishara-madu/gemini-watermark-remover](https://github.com/ishara-madu/gemini-watermark-remover) (MIT) documents the same formula for the browser case. See `NOTICE` for the full attribution.

This project is MIT licensed.
