# Wayfarer — Field Notes, Vol. 04

A responsive, editorial-style photo gallery with a hand-built lightbox and native lazy loading. No framework, no build step — plain HTML, CSS and JavaScript.

## Run it

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
python -m http.server 4173 --bind 127.0.0.1
# then visit http://127.0.0.1:4173/
```

A local server is recommended so the browser can negotiate AVIF/WebP sources and load the self-hosted fonts consistently.

## What's inside

- **Responsive `<picture>` markup** for every photo. Each card offers AVIF and WebP `<source>` elements plus a JPG `<img>` fallback, each with a `480w / 960w / 1800w` `srcset` and matching `sizes` hint.
- **Native lazy loading.** Gallery images use `loading="lazy"`, `decoding="async"`, intrinsic `width`/`height` (no layout shift) and descriptive `alt` text.
- **Lightbox overlay.** Clicking any photo opens a full-screen viewer with:
  - counter, category, title, caption, location and frame metadata
  - prev/next buttons, a thumbnail filmstrip, `Esc` / `←` / `→` keys, a Tab focus trap and touch/mouse swipe
  - a blurred 480px placeholder while the high-resolution image loads, with neighbours preloaded in the background
  - background `inert` + `aria-hidden`, body scroll lock and focus restored to the card that opened it
  - a stacked, scrollable layout on tablets and phones that adapts its stage height to landscape vs. portrait frames
- **Functional category filters.** All / Mountains / Forests / Coast / Desert with live counts and a status message. The lightbox respects the active filter.
- **CSS masonry gallery.** Three columns on desktop, two on tablet, one on mobile, finished with an outro tile that keeps the columns balanced.
- **Accessibility & motion.** Skip link, visible focus styles, live region announcements, `prefers-reduced-motion` support, and zero axe-core violations on the landing page and open lightbox at desktop and mobile sizes.

## Project structure

```
index.html                  Page markup, 12 generated photo cards, lightbox overlay
assets/
  css/styles.css            All styling, animations and responsive breakpoints
  js/main.js                Photo data, filtering, lightbox logic, keyboard/swipe/preload handling
  images/                   108 generated images: <slug>-<480|960|1800>.<avif|webp|jpg>
  fonts/                    Self-hosted Instrument Serif + Manrope (woff2)
  favicon.svg               Orange star mark
```

## The 12 frames

| # | Title | Category | Orientation |
|---|-------|----------|-------------|
| 01 | Above the Sea of Clouds | Mountains | Landscape |
| 02 | The Green Cathedral | Forests | Portrait |
| 03 | First Light, Emerald Coast | Coast | Landscape |
| 04 | Where the Valley Opens | Mountains | Landscape |
| 05 | Sea of Sand | Desert | Landscape |
| 06 | Afterglow | Coast | Landscape |
| 07 | Salt & Starlight | Coast | Portrait |
| 08 | Skywalk | Forests | Landscape |
| 09 | Written in Starlight | Mountains | Landscape |
| 10 | Where the Light Lands | Forests | Landscape |
| 11 | Valley of the Giants | Desert | Landscape |
| 12 | Red Silence | Desert | Landscape |

Photo metadata lives in the `PHOTOS` array at the top of `assets/js/main.js`. Card markup in `index.html` mirrors that array; update both if you add or reorder a frame.

## Credits

- Photographs via [Unsplash](https://unsplash.com). Captions, titles and location labels are editorial copy written for this demo.
- Typefaces: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [Manrope](https://fonts.google.com/specimen/Manrope), self-hosted under the SIL Open Font License.
