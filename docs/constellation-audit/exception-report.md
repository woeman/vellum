# Vellum constellation drawing audit

Source revision: `9c8e4483b4c40fee3c56b00613a14e0b78ac125c`. Input SHA-256 hashes and tool versions are in [audit.json](audit.json).

## Result

- **88/88 installed drawings decoded**, covering 767 figure stars.
- At the primary alpha threshold **16/255**: **767 star centres on the mask**, **0 near**, **0 misses**.
- Structural errors: **0**. Orientation review flags: **0**. Serpens separation flags: **0**.
- Identity ties with another orientation for **28** drawings at alpha 64; these are explicitly ambiguous, not proven oriented by alpha alone.

## What was measured

The roster is `CONSTELLATIONS` in `js/data-heavens.js`, cross-checked with all keys in `SKY` and `STAR_SIGNS`. The actual app resolver uses `c.sign` to select `art/vellum/zodiac/<id>.webp` or `art/vellum/constellations/<id>.webp`. These installed WebPs are the audit inputs; originals or pending incoming PNGs are not substituted. The generated manifest lists dynamic text slots, not these drawing URLs. WANTED's two drawing inventories are checked against files.

Only `SKY[id].s` figure stars are tested. Background stars in `f` and `sky/<id>.json` are intentionally excluded. The chart's full 0–100 coordinate square is mapped to the original image canvas using SVG `xMidYMid meet`, north up and east left. Nothing is cropped to alpha bounds, mirrored, rotated, resized in place or fitted to the figure before measuring. A square canvas uses `(x × width / 100, y × height / 100)`; rectangular canvases retain centred letterboxing. Native alpha samples use nearest pixel, with halves rounded up. That exact convention appears in every CSV record; browser filtering can differ by less than one native pixel.

**On** means the sampled centre alpha is at least 16/255. **Near** means it is below 16 but the nearest alpha≥16 native pixel centre is at most 1 chart unit away. **Miss** means that distance exceeds 1 unit, with >2 units marked severe. Near never becomes a centre-on-mask pass. One chart unit is 1% of the SVG width, or 10.24 pixels on a 1024-square canvas. Distances are computed on the native raster, then normalised to chart units. At thresholds 1, 16, 64 and 128, the output records exact sampled alpha and nearest-mask distance. Threshold 16 retains faint wash while excluding near-transparent residue; the stronger thresholds expose sensitivity. This is a geometric alpha test, not proof that a star lies on the correct anatomical feature.

Orientation is compared with the eight square symmetries at alpha 64. The identity should score at least as well as alternatives. A meaningful improvement by another transform is flagged for visual review, never applied automatically. Several transforms can cover the same sparse stars. Ties, figures with broad silhouettes, and named body-part placement still require the accompanying visual sheets. Transform names describe a hypothetical artwork transform; the computation samples the alpha mask through that transform's inverse map. The source data, published stars and contact-sheet coordinates remain unchanged.

## Threshold sensitivity

| Alpha threshold | Centres on mask | Near (≤1 unit) | Miss (>1 unit) |
|---|---:|---:|---:|
| 1/255 | 767 | 0 | 0 |
| 16/255 | 767 | 0 | 0 |
| 64/255 | 766 | 1 | 0 |
| 128/255 | 733 | 19 | 15 |

## Exceptions

No primary alpha-mask alignment exceptions: every sampled figure-star centre is on alpha≥16.

### Faint-wash sensitivity (alpha below 64)

These pass the primary threshold but deserve visual review; they are not hidden or automatically marked failures.

| Drawing | SKY.s index | Alpha | Nearest alpha≥64 (chart units) |
|---|---:|---:|---:|
| Pisces | 7 | 58 | 0.25221 |

[Pisces sensitivity detail](pisces-detail.png) highlights the alpha-64 result while retaining the original canvas.

### Orientation

No alternative transform meaningfully improves the identity. No orientation correction was applied.

Identity tied for best: Antlia, Apus, Aquila, Ara, Auriga, Cancer, Canes Venatici, Canis Minor, Cassiopeia, Chamaeleon, Circinus, Coma Berenices, Corona Australis, Corvus, Equuleus, Fornax, Leo Minor, Lepus, Lynx, Mensa, Microscopium, Musca, Phoenix, Pictor, Pyxis, Reticulum, Scutum, Telescopium.

## Serpens: separate figures

Figure-star graph groups: `[[0, 1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13]]`. Each is measured independently on the same original canvas. The alpha components use 8-neighbour connectivity; microscopic specks are counted separately from components occupying at least 0.1% of the canvas.

| Alpha | Components | Components ≥0.1% | Separate groups at star positions | Shared components |
|---|---:|---:|---|---|
| 16 | 2 | 2 | True | None |
| 64 | 2 | 2 | True | None |
| 128 | 2 | 2 | True | None |

[Serpens detail sheet](serpens-detail.png). The two groups remain independently identifiable at alpha 64. No connector is manufactured across the gap.

## Narrow instruments

These receive the same thresholds and full-canvas mapping as every other drawing. No dilation, silhouette filling or convex hull can hide a gap in an instrument. The numbered instrument sheet makes thin shafts, strings, legs and open frames reviewable.

| Drawing | Stars on/total | Minimum alpha | α≥64 centres | Max primary gap |
|---|---:|---:|---:|---:|
| Antlia | 3/3 | 156 | 3/3 | 0.0 |
| Caelum | 4/4 | 154 | 4/4 | 0.0 |
| Circinus | 3/3 | 162 | 3/3 | 0.0 |
| Fornax | 3/3 | 153 | 3/3 | 0.0 |
| Horologium | 6/6 | 155 | 6/6 | 0.0 |
| Microscopium | 5/5 | 153 | 5/5 | 0.0 |
| Norma | 4/4 | 154 | 4/4 | 0.0 |
| Octans | 3/3 | 156 | 3/3 | 0.0 |
| Pictor | 3/3 | 149 | 3/3 | 0.0 |
| Pyxis | 4/4 | 147 | 4/4 | 0.0 |
| Reticulum | 4/4 | 155 | 4/4 | 0.0 |
| Sculptor | 4/4 | 142 | 4/4 | 0.0 |
| Sextans | 4/4 | 158 | 4/4 | 0.0 |
| Telescopium | 3/3 | 157 | 3/3 | 0.0 |

[Instrument contact sheet](instruments.png).

## Every drawing

| Drawing | Canvas | Stars on/total | Near | Miss | Min alpha | Orientation at α64 |
|---|---|---:|---:|---:|---:|---|
| Andromeda | 1200×1200 | 17/17 | 0 | 0 | 138 | Identity best |
| Antlia | 1024×1024 | 3/3 | 0 | 0 | 156 | Identity tied |
| Apus | 1024×1024 | 4/4 | 0 | 0 | 147 | Identity tied |
| Aquarius | 1200×1200 | 15/15 | 0 | 0 | 109 | Identity best |
| Aquila | 1200×1200 | 8/8 | 0 | 0 | 139 | Identity tied |
| Ara | 1200×1200 | 7/7 | 0 | 0 | 163 | Identity tied |
| Aries | 1200×1200 | 4/4 | 0 | 0 | 109 | Identity best |
| Auriga | 1200×1200 | 9/9 | 0 | 0 | 137 | Identity tied |
| Boötes | 1200×1200 | 12/12 | 0 | 0 | 137 | Identity best |
| Caelum | 1024×1024 | 4/4 | 0 | 0 | 154 | Identity best |
| Camelopardalis | 1024×1024 | 8/8 | 0 | 0 | 141 | Identity best |
| Cancer | 1200×1200 | 5/5 | 0 | 0 | 112 | Identity tied |
| Canes Venatici | 1024×1024 | 2/2 | 0 | 0 | 143 | Identity tied |
| Canis Major | 1200×1200 | 11/11 | 0 | 0 | 138 | Identity best |
| Canis Minor | 1200×1200 | 2/2 | 0 | 0 | 143 | Identity tied |
| Capricornus | 1200×1200 | 10/10 | 0 | 0 | 82 | Identity best |
| Carina | 1200×1200 | 17/17 | 0 | 0 | 154 | Identity best |
| Cassiopeia | 1200×1200 | 5/5 | 0 | 0 | 136 | Identity tied |
| Centaurus | 1200×1200 | 16/16 | 0 | 0 | 141 | Identity best |
| Cepheus | 1200×1200 | 10/10 | 0 | 0 | 137 | Identity best |
| Cetus | 1200×1200 | 14/14 | 0 | 0 | 138 | Identity best |
| Chamaeleon | 1024×1024 | 5/5 | 0 | 0 | 147 | Identity tied |
| Circinus | 1024×1024 | 3/3 | 0 | 0 | 162 | Identity tied |
| Columba | 1024×1024 | 5/5 | 0 | 0 | 140 | Identity best |
| Coma Berenices | 1024×1024 | 3/3 | 0 | 0 | 145 | Identity tied |
| Corona Australis | 1200×1200 | 8/8 | 0 | 0 | 165 | Identity tied |
| Corona Borealis | 1200×1200 | 7/7 | 0 | 0 | 185 | Identity best |
| Corvus | 1200×1200 | 5/5 | 0 | 0 | 156 | Identity tied |
| Crater | 1200×1200 | 9/9 | 0 | 0 | 167 | Identity best |
| Crux | 1024×1024 | 4/4 | 0 | 0 | 164 | Identity best |
| Cygnus | 1200×1200 | 9/9 | 0 | 0 | 138 | Identity best |
| Delphinus | 1200×1200 | 5/5 | 0 | 0 | 156 | Identity best |
| Dorado | 1024×1024 | 6/6 | 0 | 0 | 147 | Identity best |
| Draco | 1200×1200 | 15/15 | 0 | 0 | 142 | Identity best |
| Equuleus | 1024×1024 | 3/3 | 0 | 0 | 142 | Identity tied |
| Eridanus | 1024×1024 | 27/27 | 0 | 0 | 153 | Identity best |
| Fornax | 1024×1024 | 3/3 | 0 | 0 | 153 | Identity tied |
| Gemini | 1200×1200 | 12/12 | 0 | 0 | 109 | Identity best |
| Grus | 1024×1024 | 9/9 | 0 | 0 | 139 | Identity best |
| Hercules | 1024×1024 | 17/17 | 0 | 0 | 138 | Identity best |
| Horologium | 1024×1024 | 6/6 | 0 | 0 | 155 | Identity best |
| Hydra | 1024×1024 | 18/18 | 0 | 0 | 154 | Identity best |
| Hydrus | 1024×1024 | 6/6 | 0 | 0 | 151 | Identity best |
| Indus | 1024×1024 | 5/5 | 0 | 0 | 140 | Identity best |
| Lacerta | 1024×1024 | 9/9 | 0 | 0 | 146 | Identity best |
| Leo | 1200×1200 | 9/9 | 0 | 0 | 113 | Identity best |
| Leo Minor | 1024×1024 | 5/5 | 0 | 0 | 141 | Identity tied |
| Lepus | 1024×1024 | 11/11 | 0 | 0 | 140 | Identity tied |
| Libra | 1200×1200 | 6/6 | 0 | 0 | 149 | Identity best |
| Lupus | 1024×1024 | 12/12 | 0 | 0 | 140 | Identity best |
| Lynx | 1024×1024 | 7/7 | 0 | 0 | 142 | Identity tied |
| Lyra | 1024×1024 | 6/6 | 0 | 0 | 157 | Identity best |
| Mensa | 1024×1024 | 4/4 | 0 | 0 | 146 | Identity tied |
| Microscopium | 1024×1024 | 5/5 | 0 | 0 | 153 | Identity tied |
| Monoceros | 1024×1024 | 9/9 | 0 | 0 | 139 | Identity best |
| Musca | 1024×1024 | 6/6 | 0 | 0 | 146 | Identity tied |
| Norma | 1024×1024 | 4/4 | 0 | 0 | 154 | Identity best |
| Octans | 1024×1024 | 3/3 | 0 | 0 | 156 | Identity best |
| Ophiuchus | 1024×1024 | 16/16 | 0 | 0 | 139 | Identity best |
| Orion | 1024×1024 | 23/23 | 0 | 0 | 138 | Identity best |
| Pavo | 1024×1024 | 10/10 | 0 | 0 | 144 | Identity best |
| Pegasus | 1024×1024 | 14/14 | 0 | 0 | 140 | Identity best |
| Perseus | 1024×1024 | 23/23 | 0 | 0 | 138 | Identity best |
| Phoenix | 1024×1024 | 6/6 | 0 | 0 | 141 | Identity tied |
| Pictor | 1024×1024 | 3/3 | 0 | 0 | 149 | Identity tied |
| Pisces | 1200×1200 | 22/22 | 0 | 0 | 58 | Identity best |
| Piscis Austrinus | 1024×1024 | 8/8 | 0 | 0 | 151 | Identity best |
| Puppis | 1024×1024 | 11/11 | 0 | 0 | 152 | Identity best |
| Pyxis | 1024×1024 | 4/4 | 0 | 0 | 147 | Identity tied |
| Reticulum | 1024×1024 | 4/4 | 0 | 0 | 155 | Identity tied |
| Sagitta | 1024×1024 | 4/4 | 0 | 0 | 169 | Identity best |
| Sagittarius | 1200×1200 | 25/25 | 0 | 0 | 103 | Identity best |
| Scorpius | 1200×1200 | 14/14 | 0 | 0 | 120 | Identity best |
| Sculptor | 1024×1024 | 4/4 | 0 | 0 | 142 | Identity best |
| Scutum | 1024×1024 | 4/4 | 0 | 0 | 147 | Identity tied |
| Serpens | 1024×1024 | 14/14 | 0 | 0 | 152 | Identity best |
| Sextans | 1024×1024 | 4/4 | 0 | 0 | 158 | Identity best |
| Taurus | 1200×1200 | 12/12 | 0 | 0 | 83 | Identity best |
| Telescopium | 1024×1024 | 3/3 | 0 | 0 | 157 | Identity tied |
| Triangulum | 1024×1024 | 3/3 | 0 | 0 | 165 | Identity best |
| Triangulum Australe | 1024×1024 | 3/3 | 0 | 0 | 158 | Identity best |
| Tucana | 1024×1024 | 6/6 | 0 | 0 | 145 | Identity best |
| Ursa Major | 1024×1024 | 20/20 | 0 | 0 | 139 | Identity best |
| Ursa Minor | 1024×1024 | 7/7 | 0 | 0 | 140 | Identity best |
| Vela | 1024×1024 | 8/8 | 0 | 0 | 150 | Identity best |
| Virgo | 1200×1200 | 13/13 | 0 | 0 | 114 | Identity best |
| Volans | 1024×1024 | 5/5 | 0 | 0 | 144 | Identity best |
| Vulpecula | 1024×1024 | 5/5 | 0 | 0 | 144 | Identity best |

## Files and reuse

- [All per-star measurements (CSV)](stars.csv)
- [Machine-readable report and source hashes](audit.json)
- [Contact sheet 1](contact-sheet-01.png)
- [Contact sheet 2](contact-sheet-02.png)
- [Contact sheet 3](contact-sheet-03.png)
- [Contact sheet 4](contact-sheet-04.png)
- [Contact sheet 5](contact-sheet-05.png)
- [Contact sheet 6](contact-sheet-06.png)

From the repository root:

```sh
python -m pip install -r tools/requirements-constellation-audit.txt
python tools/audit-constellation-drawings.py --self-test
python tools/audit-constellation-drawings.py --strict
```

Node.js must be available to read the app's JavaScript data in a sandboxed VM. The default output is `docs/constellation-audit/`; use `--output` for another directory and `--root` for another checkout. Ordinary mode returns nonzero for structural errors. `--strict` also returns nonzero if any star is near or misses the primary mask, if a meaningful orientation concern is found, or if Serpens's two groups fail separation at alpha 16/64. Faint-wash sensitivity and orientation ties remain visible findings, not automatic failures. The script does not alter astronomy, drawings or app code. Reruns overwrite only the named audit files.

The audit validates the checked-out assets and chart mapping. It does not itself claim an HTTP request succeeded, a browser decoded every URL, or GitHub Pages deployed this revision; those publication checks must be performed separately.
