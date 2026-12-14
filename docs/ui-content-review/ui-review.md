# Vellum: usability review and overhaul plan

14 December 2026. Reviewed against `ea15ad24c3ba399cefb5a0e2bc4ac21747ea8d0c`, with the first clarity and loading changes in this maintenance branch.

## Recommendation

Keep Vellum's parchment, ink, engraved art and contrasting night-sky wing. Make the app a clear reading and discovery library: **find something, understand what is available, open it, and return to where you were**. Its strongest assets already provide character. The main obstacle is that the interface presents an overview, a one-sentence summary, a prose retelling and a completed comic as if they were similar forms of completion.

The current content is substantial but uneven: 12 sacred-text/tradition overviews, 92 readable myth retellings among 198 listings, 9 comparative Echoes themes and all 88 illustrated constellation charts. There are no source-scripture readers and no finished illustrated comics. The [inventory](content-inventory.md) records each missing item separately from this design proposal.

No source text, retelling, translation, artwork or other external content was imported in this work.

## What was inspected

- The live home page, Sacred Texts index, Christian Bible structure page and book list, Myths atlas, Greek region, Prometheus prose reader and Heavens gallery.
- The router, dynamic drop-in handling, all data files, installed content/art paths, CSS, navigation markup and loading behaviour.
- The scripture controls in the live DOM: the 66 Bible spines and their book labels do not link to a reader. The only Bible-page links beyond its parent are to Agora.
- The original gallery: all 88 drawing requests are eventually started. The installed payload totals 12,316,546 bytes; this is file size, not a mobile network benchmark.
- The [responsive preview](index.html) provides explicit 360/390/430-pixel browsing frames for repeatable layout review. A frame reproduces CSS viewport behaviour; it does not emulate a physical phone's CPU, radio, keyboard, touch or safe-area environment.

## Implemented in this pass

1. **Automatic constellation checks.** A read-only workflow runs geometry/self-tests and loading regression checks on relevant changes, and again after a successful main-branch Drop-ins conversion. Generated reports remain CI artifacts. See [workflow notes](../../tools/README-constellation-audit.md).
2. **Deferred gallery drawing requests.** Cards approaching the viewport load their drawing with a 320-pixel prefetch margin. Existing charts and links remain available. Hiding drawings pauses requests not yet started; leaving the gallery disconnects observation. Full-resolution detail views are unchanged. See [measurements](heavens-loading.md).
3. **Truthful scripture availability.** The index and detail pages clearly identify guides/overviews and say that full-text reading is unavailable. Vodou receives an oral-tradition explanation rather than an implied missing canonical book.
4. **Truthful myth availability.** Atlas and region counts distinguish readable retellings from summaries. Labels distinguish prose, comics and summaries; Echoes labels distinguish essays from comparison-only pages.
5. **Clear home navigation.** The former Tonight tab is Home. The masthead returns home. The discovery seal no longer promises a complete story when it may show an overview. The three wing descriptions expose useful content counts.
6. **Basic keyboard and touch improvements.** Skip-to-content works without changing the hash route. Main navigation exposes its current page. Decorative nav symbols are hidden from screen readers. Chips, back links and disclosure summaries have a 44-pixel minimum height, and focus indicators account for both parchment and night themes.
7. **Accurate metadata and README.** Removed obsolete claims about 57 myths, 12 regions and a finished illustrated Greek comic.
8. **Fixed observed phone overflow.** The preview exposed overflowing Bible shelf labels and oversized continent images. Shelf groups now wrap into readable two-column blocks on narrow screens, and continent art matches its horizontal margins. The preview frame uses a content-box width so its stated 360/390/430-pixel widths match the actual inner viewport.

This is a foundation and clarity pass, not the complete navigation or scripture-reader overhaul described below.

## Ten priorities, ranked

| Priority | Observed problem | Concrete change | Status |
|---|---|---|---|
| 1 | Scripture diagrams look like books/chapters to open, but no source reader exists. | Say what the page contains now. Later offer separate **Overview**, **Contents** and **Read** views only when source text is installed. | Honest labels implemented; reader is future work. |
| 2 | The Myths atlas counts all 198 entries as stories even when only a summary exists. The old copy blamed missing art. | Show readable and summary-only counts; treat text readiness and art readiness separately. | Counts and labels implemented. |
| 3 | No search across 198 story names, 34 traditions or 88 constellations. | Put search at the top of each collection, plus a home search. Match titles, alternate names and meanings; distinguish result types. | Proposed. |
| 4 | A very long geographic atlas and an animated globe sit between a reader and an available story. | Make **Read now** the default Myths view, with **Browse traditions** and **Echoes** as clear secondary modes. Keep the globe as an optional atlas view. | Proposed. |
| 5 | The daily wax seal hides the initial suggestion; its pool contains summaries and overviews as well as stories. | Give the home page an immediately visible, genuinely readable daily selection. Keep the wax seal as an optional discovery action. | Wording corrected; home redesign proposed. |
| 6 | Opening a story does not preserve a visible place in a library, expose reading time or offer a resume/bookmark action. | Add Continue reading, a bookmark action, reliable back-to-results context and progress per item. Reader actions should be consistent across prose and future source text. | Proposed. |
| 7 | Structure diagrams use tiny labels, hover titles and narrow decorative bars. These are difficult to explore on a phone. | Provide a readable text table/list as the main index; keep diagrams in a labelled **Structure at a glance** disclosure. Never make a 1-pixel bar the only way to choose a surah. | Overview explanation added; index redesign proposed. |
| 8 | Browse and reading pages share a 620-pixel outer limit on desktop; the atlas remains a long narrow column. | Use a wider collection layout with filters beside results. Keep prose itself at a comfortable reading width. On phones, use one column for text and two columns only where the illustrated cards remain legible. | Proposed. |
| 9 | Small muted metadata, inconsistent active/focus states and dense decorative type make controls less distinct than the artwork. | Keep display type for headings, use calmer highly legible text for controls, increase small-label contrast, and standardise tap/focus/selected states. | Touch and focus foundations implemented; typography system proposed. |
| 10 | Error recovery, page titles, route focus, history, cached reading and content status are not one coherent system. | Add page-specific titles, deliberate focus after navigation, retained scroll/results, visible retry actions and an explicit offline policy. Test the actual common journeys with keyboard and phone layouts. | Navigation semantics improved; broader reader shell proposed. |

## Proposed information architecture

Keep four main destinations. More bottom tabs would make the phone interface harder to scan.

| Main destination | First screen | Secondary modes |
|---|---|---|
| **Home** | Search; Continue reading when relevant; one available daily reading; the three wings with honest counts. | Saved items and recent reading as small links, not additional permanent tabs. |
| **Texts** | Search/filter the twelve current guides; distinguish an overview from an installed source edition. | Within a work: Overview, Contents, Read. Hide Read until the content exists. Oral traditions keep a different, appropriate guide structure. |
| **Myths** | Searchable Read now list, with tradition and length filters. | Browse traditions; Echoes; Illustrated stories only once completed comics exist. |
| **Heavens** | Search by constellation name or meaning; all 88 drawings; clear drawing/line/name controls. | Star signs, ancient and modern groups; observing notes and astronomy/astrology explainer. |

### Phone layout

Use a compact masthead, persistent four-item navigation and a clear heading with one short explanatory sentence. Put a collection's search and primary filter before its decorative map or art. Let the main action say exactly what happens: **Read story**, **Open guide**, **Explore chart** or **View comparison**.

Home order should be: search; Continue reading (only after the person has read something); one daily reading; the three wings; a small sky note. Avoid large empty decorative areas before the first useful choice. Preserve the wax seal as a smaller atmospheric discovery control.

In a reader, show Back to results, the title, author/source/translation information and a compact reading menu. Follow with the actual text. A book's structure chart belongs under About/Overview rather than above every reading session.

### Desktop layout

Let the library browse across a wider page, with a narrow left column for filters or the current work's contents. Keep the reading text to a limited measure inside that space. The Heavens gallery can use more columns without enlarging text beyond its comfortable size. The masthead, parchment/navy backgrounds and original artwork remain the visual anchors.

## A consistent availability model

The next broader implementation should represent availability explicitly instead of inferring it from one `ready` boolean or from the presence of art:

| Reader-facing state | What must actually exist | Appropriate action |
|---|---|---|
| Overview | Descriptive guide/metadata | Open guide |
| Summary only | Title and short summary, no long prose | View summary; no false Read button |
| Prose retelling | A reachable local prose file | Read story |
| Illustrated story | Script plus installed complete panel set | Read illustrated story |
| Source text | Named edition/translation, hierarchical contents and actual passages | Read text |
| Comparison | The comparative entries; a long essay is optional and separately identified | Explore comparison |
| Star chart | Coordinate data, chart and installed figure | Explore chart |

Art status should be tracked independently. The current atlas contains **42 summary-only stories that already have art** and **27 readable retellings without hero art**. Both combinations are legitimate, but they must not be described as the same kind of incompleteness.

## Religious texts: what is actually needed

The content has not been imported and is not hidden behind a broken reading link. The app has no chapter/verse reader or source-text dataset. Adding these requires both an ingestion plan and a usable reader.

Before importing, define the works and editions to include; record language, translator/editor, source and usable permissions; assign stable references to chapters/verses/hymns/suttas/angs; and implement a contents/reader route that respects each work's hierarchy. A single universal “book/chapter” schema will not fit all twelve current guides without variation.

Keep canonical source text distinct from a modern retelling, summary or explanatory note. Do not manufacture missing scripture from the overview data. The [per-tradition inventory](content-inventory.md#missing-reading-coverage-at-a-glance) names exactly what is absent in each entry. Vodou should retain contextual and oral-tradition material rather than a fabricated canonical volume.

## Suggested implementation sequence

### Batch 1 — Find and choose

Rebuild home hierarchy; add collection search; default Myths to available retellings; retain the geographic atlas as a secondary mode; add a clear status model; make filters and results keyboard accessible; preserve back-to-results state. This can use the content already installed.

Acceptance: someone can find and open a readable story in two deliberate choices from Home, locate any named constellation without a long scroll, and tell whether a Texts card is an overview before opening it.

### Batch 2 — Read comfortably

Build the shared reader shell with table of contents, sensible type controls, bookmarks, Continue reading, route-specific titles/focus, stable progress, retry/error handling and a defined offline policy. Finish phone and desktop reading layouts before making large additions to the library.

Acceptance: leave and return to a reading without losing place; use the reader with a keyboard; navigate between items without old network responses overwriting the current view; read comfortably at 360/390/430-pixel widths and on desktop.

### Batch 3 — Prepare source-text support, then choose imports

Implement edition metadata, hierarchical source references and source-reader navigation. Agree which works/translations should come first. Only then ingest verified text, validate completeness and connect the Read action. This audit does not begin that ingestion.

### Separate content production

After the functional priorities, choose batches from the inventory: 106 missing myth retellings, review of 41 short prose pieces, the missing Dragons Echoes essay, eight Prometheus panels, and missing header/tile art. The 75 missing constellation myth paintings are an optional enrichment layer; they are not missing chart drawings.

## Scope and limits

The inventory establishes installed-file and route availability, not historical accuracy of every existing sentence. Visual/interaction checks are distinct from full assistive-technology testing. Controlled lazy-loading results are not a claim of a particular real-phone speedup. Existing explicit drawing-off preferences are preserved. All 88 chart drawings remain installed and available.
