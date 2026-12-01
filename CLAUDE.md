# ScoolVicGrah

Browser-only bitmap to SVG tracer. One static file, no build step, no dependencies. Plain HTML, CSS and JavaScript (ES5-style `var`/`function`).

## Layout of index.html

- `<style>`: design tokens in `:root` (light), then `prefers-color-scheme: dark` and `[data-theme]` overrides. Style through the tokens, never hard-coded colours.
- Markup: an empty-state drop zone (`#start`), then `#workspace` (preview panes, trace controls, collapsible result panel).
- `/*CORE_START*/ ... /*CORE_END*/`: pure tracing code with no DOM access. Entry point is `buildSvg(rgba, w, h, natW, natH, options)`. Keep it DOM-free so it can be tested in Node.
- The IIFE after the core: interface code (loading, presets, zoom/pan, split divider, hover magnifier, downloads).

## Testing

```
node tests/trace.test.js
```

The test extracts the core block from `index.html`, so edit the core in place. After changing the tracing, also check visually: render the SVG (for example with `rsvg-convert`) next to the source image.

## Things to know

- The page originally ran as a hosted artifact, where file downloads go through `window.claude.use('downloads')`. On a normal site that is absent, and the code falls back to an `<a download>` link.
- Stacked layering repeats each boundary in every layer beneath it, so SVG size grows quickly with colour count. Cut-out layering (used by Auto above 12 colours) draws each region once with a hairline stroke.
- Tracing runs on the main thread. Moving it to a Web Worker would keep the UI responsive on large images.
- Avoid em dashes in user-facing text.
