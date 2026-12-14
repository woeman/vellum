# Vellum

*An almanac of the old world.* A phone-first web app with three wings:

- **Sacred Texts**: guides to the Bible, Tanakh, Quran, Vedas, Gita, Pali Canon, Tao Te Ching, Confucian Classics, Guru Granth Sahib, Avesta, Kojiki and Haitian Vodou. Structure maps and a timeline are available; full scripture readers are not yet installed.
- **Myths & Folklore**: a regional atlas with readable prose retellings and summaries of planned stories. Availability counts distinguish those states. The comic reader exists, but the first comic's panel artwork is not yet installed.
- **The Heavens**: all 88 constellations, grouped as the twelve star signs, Ptolemy's constellations and the modern ones, charted from real star positions on a night sky, with their myths and notes for the Sydney sky, plus how astronomy and astrology parted ways.

The **Home** tab has a wax-seal discovery button, choosing from myth summaries, constellation descriptions and sacred-text overviews, with "Another" if you want more.

Plain HTML, CSS and JavaScript. No build step.

## Run it

Open `index.html` through any static server (e.g. `npx http-server .`), or turn on GitHub Pages.

## Turn on GitHub Pages

1. The repo starts private. To use free GitHub Pages, go to **Settings → General → Danger Zone → Change visibility → Public**.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, / (root) → Save.**
3. After a minute it is live at `https://woeman.github.io/vellum/`.

## Where things go

| What | Where |
|---|---|
| Comic panel art | `art/myths/<story-id>/panel-01.png` … (missing art shows a placeholder frame) |
| Prose retellings | `stories/<region>/<story-id>.md` |
| Panel scripts | `stories/<region>/<story-id>.panels.md` |
| Backdrops | `art/backdrops/` |
| Star sign drawings (shown over the star chart with the Drawing button) | `art/vellum/zodiac/<id>.webp`, square with a transparent background, e.g. `aries.webp`; the app reads the WebP, so convert a new PNG drop (keep the PNG beside it as the original) |
| Other constellation drawings | `art/vellum/constellations/<id>.webp`, same format; ids are in `js/data-heavens.js`, e.g. `canismajor.webp`, `ursaminor.webp` |
| Star chart data (real positions) | `js/data-sky.js`, with fainter stars per chart in `sky/<id>.json` |
| Texts / myths / stars data | `js/data-texts.js`, `js/data-myths.js`, `js/data-heavens.js` |

To make a new comic readable, add an entry to `COMICS` in `js/data-myths.js` and set `ready: true` on its story.

Prompts for ChatGPT, Gemini and Grok are in `docs/prompts.md`. New pictures and retellings go in the drop-in folders described in [AI-GUIDE.md](AI-GUIDE.md); GitHub checks, converts and publishes them, and `dropins/WANTED.md` lists what is still missing.

## Constellation drawing validation

The [constellation audit](docs/constellation-audit/index.html) includes annotated contact sheets for all 88 installed drawings, an [exception report](docs/constellation-audit/exception-report.md), per-star measurements and publication evidence. Drawings are visible by default in the Heavens wing; readers can hide them with the shared Drawing control.

To repeat the alpha-mask alignment audit, install `tools/requirements-constellation-audit.txt`, then run `python tools/audit-constellation-drawings.py --self-test` and `python tools/audit-constellation-drawings.py --strict`. Python 3.10+ and Node.js are required. The validator preserves the full canvas, checks all figure-star centres, and separately examines orientation, Serpens and narrow instruments. It writes only audit outputs.

The read-only [automatic audit](tools/README-constellation-audit.md) also checks relevant changes in GitHub Actions and audits converted drawings after Drop-ins completes. Gallery drawings load as their cards approach the viewport; individual charts retain their full-resolution artwork.

## Interface and content review

The [interface review and responsive preview](docs/ui-content-review/index.html), [overhaul plan](docs/ui-content-review/ui-review.md) and [complete content inventory](docs/ui-content-review/content-inventory.md) distinguish readable source material from summaries, illustrations and planned content. The review does not import any new texts or artwork.
