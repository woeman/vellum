# Heavens gallery loading

Measured on 14 December 2026. The eager-loading baseline is the gallery in
`ea15ad2`; byte counts use the 88 installed WebPs referenced by
`js/data-heavens.js` and `drawingFor()` in `js/app.js`.

## Baseline and controlled comparison

The baseline schedules all 88 drawing URLs when drawings are enabled, even if
most cards are below the viewport. Their installed payload totals **12,316,546
bytes** (12.32 MB). This excludes scripts, fonts, other images and HTTP overhead.

The regression test supplies observer entries for the first six cards in the
actual gallery order, then measures their real installed files:

| Scenario | Drawing loads scheduled | Installed asset bytes |
|---|---:|---:|
| Eager gallery | 88 | 12,316,546 |
| Six cards approaching the viewport | 6 | 1,279,714 |
| Deferred until further scrolling | 82 | 11,036,832 |

This controlled case defers **89.61%** of the drawing payload. Six cards are a
test input, **not a measured phone viewport**. Actual initial loads depend on
viewport size, layout and scroll position. These are file-size and scheduling
measurements, not download timings, browser-memory measurements or guaranteed
network savings. Cache behaviour also affects transferred bytes. Scrolling
through the whole gallery still makes all 88 drawings available.

## Behaviour

The overview keeps every star chart and link in the page. An
`IntersectionObserver` requests drawings with a **320 px vertical prefetch
margin**. Explicitly saved hidden preferences remain respected; hiding drawings
pauses loads that have not started, while existing requests may finish. Loaded
drawings are reused when shown again.

Route changes disconnect observation and remove pending image callbacks. Stale
callbacks and detached cards cannot insert drawings into a previous view.
Drawing errors clear their callbacks without blocking other cards; the star
chart remains usable. An unsuccessful drawing is retried on a new gallery visit,
not repeatedly during the same visit.

The detailed constellation page still requests its original full-resolution
drawing immediately. Canvas placement, opacity, artwork and star coordinates
are unchanged. If `IntersectionObserver` is unavailable, the overview uses the
existing all-88 loading behaviour.

## Repeat the verification

From the repository root, using Node.js (no package installation required):

```sh
node tools/test-heavens-loading.mjs
node --check js/app.js
git diff --check
```

The seven focused checks cover approaching cards and duplicate prevention,
hide/show behaviour, all-88 access after scrolling, route cleanup and stale
callbacks, detached cards, individual image failures, and the unsupported-
observer fallback. They execute the actual loader and route code with controlled
DOM, image and observer substitutes, and retain the full-canvas SVG mapping.
The test prints current byte counts, so this comparison can be repeated after
artwork changes.

All seven checks, JavaScript syntax validation and whitespace validation passed
for this change. Live browser review remains a separate check; this note does
not claim a measured mobile cold load or publication to the live site.
