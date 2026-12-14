# Vellum constellation audit: visual and publication review

## Outcome

All **88 published constellation drawings** were audited against the **767 figure stars** in `js/data-sky.js`. Every star centre passes the primary alpha-mask test. All 88 live WebPs returned HTTP 200, decoded successfully and matched the corresponding installed file by SHA-256. The published `data-sky.js` and `data-heavens.js` also matched the audited sources.

The artwork and astronomical coordinates were retained. The site change makes drawings visible by default on both the Heavens overview and individual charts. An explicitly saved preference to hide drawings is still respected.

Open the [audit viewer](index.html), [generated exception report](exception-report.md), [per-star CSV](stars.csv), [complete measurements](audit.json) or [publication evidence](publication.json).

## Scope and provenance

The starting repository revision was `9c8e4483b4c40fee3c56b00613a14e0b78ac125c`. The report records the source hashes of the working tree, including the visibility change, and each installed WebP. Its git revision identifies the starting checkout; the file hashes identify the exact measured inputs.

The audit uses the actual `drawingFor(c)` paths in `js/app.js`: 12 zodiac drawings and 76 other constellation drawings. The generated `dropins/WANTED.md` correctly reports zero missing drawings. `dropins/manifest.json` currently lists dynamic text, so it was not treated as the image resolver. The separate night-sky myth paintings in `art/constellations/` are outside this drawing audit.

All images have a genuine alpha channel and transparent canvas pixels. Fifty-seven canvases are 1024 × 1024; 31 are 1200 × 1200. Both square sizes map to the same chart coordinates under the renderer's full-canvas `xMidYMid meet` transform. Resizing the older files is unnecessary and could change their alignment.

## Visual review

All six alphabetical contact sheets were inspected. They show the installed artwork, the original figure lines, numbered figure-star centres and a north/east indicator. The numbers are zero-based indices into `SKY[id].s`; nearby labels use leader lines to keep dense groups legible. Background field stars are excluded from the measurements and the sheets.

The drawings follow the chart poses: Hercules and the bears may appear tilted or inverted relative to an upright illustration, which is consistent with their fixed star patterns. No arbitrary upright rotation was applied. The rotation/reflection comparison tests the eight square symmetries at alpha 64. No alternative improves the current alignment. Twenty-eight drawings tie with an alternative; these are explicitly listed in the exception report. Such ties are expected for sparse star patterns inside broad or symmetrical figures and cannot prove a unique anatomical orientation.

This audit verifies placement against Vellum's existing chart data. It does not independently rederive the star catalogue projection or certify every named star's historical anatomical assignment.

## Exceptions and special cases

### Pisces: lighter wash at one star

Pisces `s[7]`, at chart coordinates **(14.8, 71.5)**, samples alpha **58/255**. It lands on visible wash and passes the primary threshold of 16. At the stronger alpha-64 threshold, it is approximately **0.252 chart units** from the nearest qualifying pixel, about **3.03 native pixels** on its 1200-square canvas. The [Pisces detail sheet](pisces-detail.png) marks this sensitivity. No redraw is indicated by that result.

Across the entire atlas, alpha 64 gives 766 direct centre hits and one near result. At alpha 128, 733 centres qualify directly, 19 are near and 15 are more than one chart unit from that denser mask. Those stricter results are retained in the data. They describe sensitivity to translucent wash rather than 15 missing drawings or 15 failures of the primary test.

### Serpens: two separated figures

The installed Serpens WebP is **1024 × 1024**, with alpha values from **0 to 161**. The head/neck on the upper right and the tail across the lower left remain separate on the shared canvas.

The figure graph has two components: indices **0–7** and **8–13**. At alpha thresholds 16, 64 and 128, the artwork has exactly two connected components, and each graph group falls entirely on a different component. There is no shared painted bridge. The validator will flag a future bridge, fragmented grouping or unexpected substantial component instead of silently passing it.

The live Serpens detail page was also inspected: the two figures load visibly beneath their corresponding stars. See the [annotated component sheet](serpens-detail.png).

### Narrow instruments

The [instrument sheet](instruments.png) separately covers Antlia, Caelum, Circinus, Fornax, Horologium, Microscopium, Norma, Octans, Pictor, Pyxis, Reticulum, Sculptor, Sextans and Telescopium. Every figure-star centre passes, including at alpha 128. Thin shafts, open frames, legs and graticule lines were measured without filling their holes, broadening their outlines or substituting bounding boxes.

## Live publication checks

The separate HTTP verification fetched all 88 installed drawing URLs plus both chart data sources, using at most six concurrent requests, 20-second request timeouts and a maximum of two attempts per file. All 90 requests succeeded on the first attempt. The evidence file records the URL, response status, MIME type, byte count, image dimensions where applicable, remote and local SHA-256, response metadata and UTC check time for every file.

The live browser overview was also exercised using **Show all drawings**. After loading completed, it contained **88 chart tiles and 88 drawing image elements**, with no missing image insertions. The browser's image-probe success callbacks confirmed decoding before those images were inserted. The Serpens detail displayed its drawing at the intended CSS opacity of 0.88.

Those checks establish that the existing published pixels were the same pixels measured locally. The audit reports and default-visibility change are published as maintenance changes; the installed artwork is unchanged.

## Reuse and verification

```sh
python -m pip install -r tools/requirements-constellation-audit.txt
python tools/audit-constellation-drawings.py --self-test
python tools/audit-constellation-drawings.py --strict
```

The script supports a different checkout with `--root`, a different report directory with `--output`, and a quick numerical run with `--no-sheets`. It reads the data through Node's isolated VM and uses Pillow, NumPy and SciPy for native raster measurements. It does not modify artwork, chart coordinates or app code.

Synthetic checks exercise rectangular letterboxing, nearest-mask distance, deliberate mirroring, disconnected star groups, an empty mask, missing/corrupt artwork, opaque/no-alpha canvases and the near/miss boundary. The full strict audit passes. JavaScript syntax and whitespace checks also pass.

Normal mode fails on structural errors. Strict mode additionally fails on primary near/miss findings, meaningful alternative-orientation concerns or a Serpens separation concern. The report retains threshold sensitivity and orientation ambiguity even when the primary audit passes. The HTML viewer reads the latest generated `audit.json`; this authored review and the HTTP evidence remain a record of this audit run.
