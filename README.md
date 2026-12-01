# ScoolVicGrah

Creating a Vector (SVG) from a Bitmap.

ScoolVicGrah turns a bitmap image (PNG, JPG, WebP, GIF, BMP) into scalable SVG. It runs entirely in the browser, so images never leave your device.

## Use it

Open `index.html` in a browser, or host the folder on any static host (for example GitHub Pages). There is no build step and no dependencies.

1. Drop, paste or open an image.
2. Pick a preset (Flat art, Balanced, Photo, Fine detail) and adjust the controls under the preview.
3. Compare the original and the vector with the split divider, the side-by-side view, zoom (5x steps, Ctrl or Cmd plus mouse wheel) and the hover magnifier.
4. Download the SVG, or copy it to the clipboard.

## How it works

1. Edge-preserving noise cleanup (bilateral filter).
2. Colour quantisation in Lab space (median cut refined by k-means).
3. Majority and speckle filtering of the colour map.
4. Boundary tracing on the pixel lattice, then smoothing and Douglas-Peucker simplification.
5. Output as quadratic curves, either stacked (overlapping layers, no seams) or cut out (each region once, hairline stroke to hide seams).

## Development

Everything lives in `index.html`: the tracing core is the block between `/*CORE_START*/` and `/*CORE_END*/`, and the interface is below it.

```
node tests/trace.test.js
```
