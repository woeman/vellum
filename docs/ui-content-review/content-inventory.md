# Vellum: content inventory and reader-access audit

Audit date: 14 December 2026. Baseline commit: `ea15ad24c3ba399cefb5a0e2bc4ac21747ea8d0c`.

The route/label observations below describe that baseline. This implementation pass may clarify overview labels and availability counts; such wording changes do not add source text, retellings or artwork and do not alter the content totals in this report.

## What this report establishes

This is an inventory of the checked-out app, its declared routes and installed files. It separates **an overview, a summary, a readable prose file, a comic panel and an illustration**. Those are different completion states. The exact per-item evidence and source hashes are in [content-inventory.json](content-inventory.json). No scripture, story, image or external source was imported. Historical/religious claims in the existing copy have not been independently fact-checked in this inventory.

Counts are of items declared in the app, not claims that a faith or culture has only this many texts or stories. A file is counted as present only at the path the renderer uses; unused art does not make an undeclared section available. Public HTTP/deployment checks are separate.

## Overall inventory

| Section / asset type | Available | Missing or inaccessible |
|---|---|---|
| Sacred Texts overview pages | 12 / 12 | No overview missing |
| Sacred primary-source readers | 0 | No chapter, verse, hymn, sutta or ang reading system for any listed tradition |
| Sacred Texts header images | 11 / 12 | Vodou |
| Myth listings / summaries | 198 / 198 across 34 regions | 106 have no prose or comic reader |
| Linked prose retellings | 92 / 198 | 106 summary-only; all 92 linked files exist |
| Prose length | 51 files at least 350 words | 41 existing files below the incoming-retelling minimum of 350 words |
| Story hero images | 107 / 198 | 91 missing |
| Complete readable comics | 0 | Prometheus has an 8-panel script and 0 installed panel images |
| Region tiles | 33 / 34 | Spirits and creatures of Africa |
| Continent tiles | 7 / 8 | Told everywhere |
| Echoes overview / comparison entries | 9 themes / 52 comparison items | No overview missing |
| Echoes long essays and images | 8 / 9 of each | Dragons and Serpents missing both |
| Heavens charts, drawings and deep-star files | 88 / 88 of each | None |
| Separate constellation myth paintings | 13 / 88 | 75 missing; these are not the 88 transparent chart drawings |
| Cover wing images / globe artwork | 3 / 3 wing images; 2 / 2 globe images | No declared asset missing |

## Sacred Texts: why the books cannot be opened

The current wing was implemented as a **guide to the structure of scriptures**, not a source-text reader. [js/data-texts.js](../../js/data-texts.js) contains descriptive metadata, counts and labels. [The app](../../js/app.js) renders it through `viewTexts()`, `viewText()` and `structureHTML()`. There is no source-text fetch, edition record, translation payload, book/chapter/verse endpoint or text-reader route. The only handled text routes are `#/texts` and `#/texts/<id>`; adding extra path segments does not introduce a deeper reader because the router consumes only the first two segments.

The apparent books and chapters are not currently navigation controls:

- Shelf spines are empty decorative `<span class="spine">` elements. Opening a `<details>` section reveals ordinary text `<li>` labels, not links.
- Quran and Gita bars are `<div>` elements. They have numeric `title` tooltips and a few named legend entries, but no click target, keyboard operation or reading destination.
- Tao Te Ching blocks are numbered `<div>` elements, not chapter links.
- Vodou group names and lwa are ordinary headings/list entries.
- The 12 timeline rows link to the same 12 overview pages, not to source readings.
- “See its own card”, “See the Japanese myths” and “See the Haitian Vodou myths” in facts are escaped plain text, not contextual links. Agora links lead to a different app, not to religious-source text.

All twelve overview entries exist, but **none has an installed primary-source reader**. Small quotations in facts and short myth retellings elsewhere do not change that count.

### Tradition-by-tradition status

| Overview | Present structure | Header | Readable source text |
|---|---|---|---|
| The Christian Bible | 66 display nodes (shelves) | Yes | None |
| The Tanakh (Hebrew Bible) | 24 display nodes (shelves) | Yes | None |
| The Quran | 114 display nodes (bars) | Yes | None |
| The Vedas & Hindu texts | 11 display nodes (shelves) | Yes | None |
| The Bhagavad Gita | 18 display nodes (bars) | Yes | None |
| The Pali Canon (Tipitaka) | 14 display nodes (shelves) | Yes | None |
| The Tao Te Ching | 81 display nodes (grid) | Yes | None |
| The Confucian Classics | 9 display nodes (shelves) | Yes | None |
| Guru Granth Sahib | 7 display nodes (shelves) | Yes | None |
| The Avesta | 5 display nodes (shelves) | Yes | None |
| Kojiki & Nihon Shoki | 3 display nodes (shelves) | Yes | None |
| Haitian Vodou | 11 display nodes (groups) | Missing | None |

“Display nodes” means exactly what the current diagram renders. In the Vedas, Pali Canon and Guru Granth Sahib, several nodes are descriptions or aggregates; their totals must not be presented as numbers of actual canonical books.

### Missing reading coverage at a glance

| Current overview | Missing source-reading coverage |
|---|---|
| Christian Bible | All text for the 66 listed books; no book→chapter→verse reader or alternate canon structure. |
| Tanakh | All text for the 24 listed books; no chapter/verse reader or portion index. |
| Quran | All 114 surahs / 6,236 verses; full surah names, Arabic, translations and juz navigation absent. |
| Vedas & Hindu texts | All primary text; named Vedas and broad families are summaries without mandala/hymn or work indexes. |
| Bhagavad Gita | All 18 chapters / 700 verses; Sanskrit, translation and verse navigation absent. |
| Pali Canon | All source text; no sutta catalogue, detailed Vinaya/Abhidhamma hierarchy or text for the other named canons. |
| Tao Te Ching | All 81 chapter texts; numbered grid only. |
| Confucian Classics | All text for the 4 Books + 5 Classics; section/translation records absent. |
| Guru Granth Sahib | All source text; 31-raga and 1,430-ang indexes not built. |
| Avesta | All text for five named divisions; no 72-chapter Yasna or 17-hymn Gatha reader. |
| Kojiki & Nihon Shoki | All source text; 3 Kojiki volume labels exist, no Nihon Shoki structure. |
| Haitian Vodou | No deeper linked contextual/primary material; missing header. Its oral tradition should not be recast as a missing canonical scripture. |

### The Christian Bible (`bible`)

Current route: `#/texts/bible`. 66 rendered structure nodes; header present. All source text for the 66 listed books; no chapter/verse hierarchy, editions or translations. The visual shelf is explicitly the 39+27 Protestant arrangement; Catholic/Orthodox canons are mentioned in prose but not enumerated as alternate structures.

- **Old Testament / Law (Pentateuch):** Genesis; Exodus; Leviticus; Numbers; Deuteronomy.
- **Old Testament / History:** Joshua; Judges; Ruth; 1 Samuel; 2 Samuel; 1 Kings; 2 Kings; 1 Chronicles; 2 Chronicles; Ezra; Nehemiah; Esther.
- **Old Testament / Wisdom & Poetry:** Job; Psalms; Proverbs; Ecclesiastes; Song of Songs.
- **Old Testament / Major Prophets:** Isaiah; Jeremiah; Lamentations; Ezekiel; Daniel.
- **Old Testament / Minor Prophets:** Hosea; Joel; Amos; Obadiah; Jonah; Micah; Nahum; Habakkuk; Zephaniah; Haggai; Zechariah; Malachi.
- **New Testament / Gospels:** Matthew; Mark; Luke; John.
- **New Testament / History:** Acts.
- **New Testament / Letters of Paul:** Romans; 1 Corinthians; 2 Corinthians; Galatians; Ephesians; Philippians; Colossians; 1 Thessalonians; 2 Thessalonians; 1 Timothy; 2 Timothy; Titus; Philemon.
- **New Testament / Other Letters:** Hebrews; James; 1 Peter; 2 Peter; 1 John; 2 John; 3 John; Jude.
- **New Testament / Apocalypse:** Revelation.

### The Tanakh (Hebrew Bible) (`tanakh`)

Current route: `#/texts/tanakh`. 24 rendered structure nodes; header present. All source text for the 24 listed books; no chapter/verse hierarchy or weekly-portion index. The Twelve and combined books remain single labels. Oral Torah, Mishnah and Talmud occur only in a fact, with no dedicated structure or reader.

- **Torah (Teaching) / The Five Books of Moses:** Bereshit / Genesis; Shemot / Exodus; Vayikra / Leviticus; Bamidbar / Numbers; Devarim / Deuteronomy.
- **Nevi'im (Prophets) / Former Prophets:** Joshua; Judges; Samuel; Kings.
- **Nevi'im (Prophets) / Latter Prophets:** Isaiah; Jeremiah; Ezekiel; The Twelve.
- **Ketuvim (Writings) / Poetry & Wisdom:** Psalms; Proverbs; Job.
- **Ketuvim (Writings) / The Five Scrolls:** Song of Songs; Ruth; Lamentations; Ecclesiastes; Esther.
- **Ketuvim (Writings) / History & Vision:** Daniel; Ezra–Nehemiah; Chronicles.

### The Quran (`quran`)

Current route: `#/texts/quran`. 114 rendered structure nodes; header present. All 114 surah texts and all 6,236 verses represented by counts. Only five surahs have named legend marks; remaining bars have number/count hover titles. No full surah-name list, Arabic/translation payload, juz index or recitation.

Current verse-count sum: **6236**. Named marks: 1: Al-Fatiha (The Opening); 2: Al-Baqarah (The Cow), the longest; 36: Ya-Sin; 112: Al-Ikhlas; 114: An-Nas, the last.

### The Vedas & Hindu texts (`vedas`)

Current route: `#/texts/vedas`. 11 rendered structure nodes; header present. All primary text. The four Vedas and broad Shruti/Smriti groupings are present, but the 11 leaves mix counts, descriptions and titles; they are not 11 actual books. No mandala/hymn hierarchy, enumerated Upanishads, epic books, Purana list or reading endpoints.

- **Shruti — the four Vedas / Rigveda:** 1,028 hymns; 10 books (mandalas).
- **Shruti — the four Vedas / Samaveda:** Melodies for chanting.
- **Shruti — the four Vedas / Yajurveda:** Ritual formulas.
- **Shruti — the four Vedas / Atharvaveda:** Charms, spells, everyday life.
- **Shruti — the four Vedas / Upanishads:** Philosophy of Brahman and Atman; about 108 traditional, 13 principal.
- **Smriti / Itihasa (epics):** Mahabharata; Ramayana.
- **Smriti / Puranas:** 18 great Puranas, e.g. Bhagavata, Vishnu.
- **Smriti / Dharmashastras:** Law and duty, e.g. Manusmriti.

### The Bhagavad Gita (`gita`)

Current route: `#/texts/gita`. 18 rendered structure nodes; header present. All 18 chapter texts and 700 verses represented by counts. Four chapters have descriptive legend marks, but there is no full chapter-title list, verse navigation, Sanskrit or translation payload.

Current verse-count sum: **700**. Named marks: 1: Arjuna's despair; 2: Knowledge of the self; 11: The cosmic vision; 18: Liberation through renunciation.

### The Pali Canon (Tipitaka) (`tipitaka`)

Current route: `#/texts/tipitaka`. 14 rendered structure nodes; header present. All primary text. Three baskets, five Nikaya names and selected other canons are described; there is no sutta catalogue, Vinaya hierarchy, named seven-book Abhidhamma index or linked text. The Dhammapada count is a fact, not a 26-chapter reader.

- **Tipitaka — three baskets / Vinaya Pitaka:** Monastic discipline; Rules and their origin stories.
- **Tipitaka — three baskets / Sutta Pitaka:** Digha Nikaya (long); Majjhima Nikaya (middle); Samyutta Nikaya (connected); Anguttara Nikaya (numbered); Khuddaka Nikaya (minor, incl. Dhammapada).
- **Tipitaka — three baskets / Abhidhamma Pitaka:** Seven books of analysis of mind and matter.
- **Other Buddhist canons / Mahayana sutras:** Lotus Sutra; Heart Sutra; Diamond Sutra.
- **Other Buddhist canons / Chinese canon:** Dazangjing.
- **Other Buddhist canons / Tibetan canon:** Kangyur (words of the Buddha); Tengyur (commentaries).

### The Tao Te Ching (`taoteching`)

Current route: `#/texts/taoteching`. 81 rendered structure nodes; header present. All 81 chapter texts. Numbered blocks and the 37/44 split are present; there is no chapter content, chapter route, translation choice or edition record. The opening sentence quoted in a fact does not constitute a reader.

### The Confucian Classics (`confucian`)

Current route: `#/texts/confucian`. 9 rendered structure nodes; header present. All text for the Four Books and Five Classics. Nine titles are listed; no book/chapter sections, translation payload, commentary or 64-hexagram navigation is implemented.

- **Four Books / listed works:** Analects (sayings of Confucius); Mencius; Great Learning; Doctrine of the Mean.
- **Five Classics / listed works:** Book of Songs; Book of Documents; Book of Rites; Book of Changes (I Ching); Spring and Autumn Annals.

### Guru Granth Sahib (`granth`)

Current route: `#/texts/granth`. 7 rendered structure nodes; header present. All source text. Seven descriptive leaves summarise opening, ragas and closing; the 31 raga names and 1,430 ang pages are not enumerated or navigable. No hymn text, Gurmukhi payload, translation or recitation.

- **Order of the book / Opening:** Mul Mantar; Japji Sahib; Daily prayers.
- **Order of the book / The 31 ragas:** Hymns grouped by musical mode; then by author.
- **Order of the book / Closing:** Further verses; Raagmala.

### The Avesta (`avesta`)

Current route: `#/texts/avesta`. 5 rendered structure nodes; header present. All primary text for the five named surviving divisions. The 72 Yasna chapters and 17 Gathas are mentioned only in prose; no nested chapter/hymn index, edition or translation payload.

- **Surviving parts / listed works:** Yasna (72 chapters, holds the Gathas); Visperad; Vendidad (purity laws); Yashts (hymns to divine beings); Khordeh Avesta (daily prayers).

### Kojiki & Nihon Shoki (`kojiki`)

Current route: `#/texts/kojiki`. 3 rendered structure nodes; header present. All primary text. Three Kojiki volume labels are present. The title names Nihon Shoki but there is no Nihon Shoki volume/chapter structure or reader; the Japanese myth pointers are plain sentences, not links.

- **Kojiki, three volumes / listed works:** Age of the gods; Early emperors; Later emperors to Suiko.

### Haitian Vodou (`vodou`)

Current route: `#/texts/vodou`. 11 rendered structure nodes; header missing. The page deliberately describes an oral/practice-based faith with no single scripture; do not invent a missing canonical book or count. It has 11 lwa names in three illustrative groups, but no deeper entity profiles, linked contextual reading or primary-source collection. Header image is missing.

- **Rada:** Papa Legba, Damballah, Erzulie Freda, Agwe, Ogou.
- **Petwo:** Erzulie Dantor, Marinette, Ti Jean Petwo.
- **Gede:** Baron Samedi, Maman Brigitte, Gede Nibo.

### What must exist before a real text reader can be offered

The missing work includes selecting editions/translations and documenting provenance/permissions; storing hierarchical works, sections and stable references; building the reader route and navigation; and importing verified content only after that scope is approved. These are requirements for a proposed feature, not imports made in this audit. Until then, label this wing and its cards **“Structure overview”**, keep diagrams visibly informational, and avoid presenting decorative spines as unreadable buttons. Vodou should retain an oral-tradition model rather than an invented book hierarchy.

## Myths & Folklore

Every listed story has a title and short summary. Exactly **92** have linked local Markdown prose; **106** have only the summary. There are **0** stories with `ready: true`. Of the 92 prose stories, **65** have a hero image; of the 106 summary-only stories, **42** already have an image. Artwork presence and readability therefore cannot substitute for one another.

The region UI uses the same “Read” badge for prose and ready comics, and a noninteractive “Soon” title for missing prose. The atlas copy says the remaining stories are waiting for art, which is inaccurate: many are waiting for text, and some have art already. Region tiles count all listings as “stories”, without saying how many can be read.

### Continent groups

| Group | Regions | Listings | Readable prose | Summary-only | Story images | Group image |
|---|---|---|---|---|---|---|
| Africa | 9 | 37 | 6 | 31 | 27 | Yes |
| Across the Atlantic | 7 | 28 | 1 | 27 | 12 | Yes |
| The Middle East | 3 | 15 | 11 | 4 | 3 | Yes |
| Europe and the North | 5 | 43 | 22 | 21 | 16 | Yes |
| Asia | 5 | 50 | 40 | 10 | 29 | Yes |
| The Americas | 2 | 12 | 10 | 2 | 12 | Yes |
| Oceania | 2 | 10 | 2 | 8 | 8 | Yes |
| Told everywhere | 1 | 3 | 0 | 3 | 0 | Missing |

### Region completeness

| Tradition / region | Listings | Prose | Summary-only | Story images | Region tile | Prose under 350 words |
|---|---|---|---|---|---|---|
| Greek | 10 | 2 | 8 | 0 | Yes | 1 |
| Roman | 5 | 0 | 5 | 0 | Yes | 0 |
| Norse | 7 | 1 | 6 | 0 | Yes | 0 |
| Egyptian | 4 | 0 | 4 | 0 | Yes | 0 |
| Mesopotamian | 4 | 1 | 3 | 0 | Yes | 1 |
| Persian | 5 | 4 | 1 | 1 | Yes | 4 |
| Indian | 6 | 1 | 5 | 0 | Yes | 1 |
| Chinese | 5 | 0 | 5 | 1 | Yes | 0 |
| Japanese | 11 | 11 | 0 | 11 | Yes | 1 |
| Celtic | 10 | 9 | 1 | 9 | Yes | 0 |
| Slavic | 11 | 10 | 1 | 7 | Yes | 8 |
| Folk tales | 3 | 0 | 3 | 0 | Yes | 0 |
| Yoruba | 5 | 1 | 4 | 5 | Yes | 0 |
| Akan and Anansi | 4 | 2 | 2 | 2 | Yes | 0 |
| Fon of Dahomey | 3 | 1 | 2 | 3 | Yes | 1 |
| Zulu | 3 | 2 | 1 | 2 | Yes | 0 |
| Ethiopian | 4 | 0 | 4 | 3 | Yes | 0 |
| Mande and Mali | 3 | 0 | 3 | 3 | Yes | 0 |
| San | 4 | 0 | 4 | 2 | Yes | 0 |
| Haitian Vodou | 4 | 0 | 4 | 1 | Yes | 0 |
| Haitian folk tales | 3 | 1 | 2 | 1 | Yes | 0 |
| Santería (Lucumí) | 4 | 0 | 4 | 0 | Yes | 0 |
| Candomblé | 3 | 0 | 3 | 0 | Yes | 0 |
| Louisiana Voodoo | 4 | 0 | 4 | 0 | Yes | 0 |
| Spirits and creatures of Africa | 7 | 0 | 7 | 7 | Missing | 0 |
| Caribbean folklore | 8 | 0 | 8 | 8 | Yes | 0 |
| Gullah and the American South | 2 | 0 | 2 | 2 | Yes | 0 |
| Aztec (Mexica) | 6 | 6 | 0 | 6 | Yes | 4 |
| Maya | 6 | 4 | 2 | 6 | Yes | 4 |
| Māori | 5 | 2 | 3 | 4 | Yes | 0 |
| Polynesian | 5 | 0 | 5 | 4 | Yes | 0 |
| Korean | 10 | 10 | 0 | 8 | Yes | 10 |
| Southeast Asia | 18 | 18 | 0 | 9 | Yes | 0 |
| Arabian Nights | 6 | 6 | 0 | 2 | Yes | 6 |

### Exact story inventory

“Summary only” means no reader route is offered. “Prose” means the linked file exists, not that it meets an editorial-quality or scholarly-completeness standard. Word counts use the same whitespace split as `tools/dropins.mjs`, including title and source line.

#### Greek (`greek`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Prometheus and the Stolen Fire | `prometheus` | Prose | 560 | Missing |
| Persephone and Demeter | `persephone` | Summary only | — | Missing |
| Perseus and Medusa | `perseus` | Summary only | — | Missing |
| The Twelve Labours of Heracles | `heracles` | Summary only | — | Missing |
| Theseus and the Minotaur | `theseus` | Summary only | — | Missing |
| Jason and the Argonauts | `argonauts` | Summary only | — | Missing |
| Orpheus and Eurydice | `orpheus` | Summary only | — | Missing |
| The Fall of Troy | `troy` | Summary only | — | Missing |
| Daedalus and Icarus | `icarus` | Summary only | — | Missing |
| Ladon and the Golden Apples | `ladon` | Prose | 303 | Missing |

#### Roman (`roman`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Aeneas, from Troy to Italy | `aeneas` | Summary only | — | Missing |
| Romulus and Remus | `romulus` | Summary only | — | Missing |
| Janus of the Doorways | `janus` | Summary only | — | Missing |
| Pyramus and Thisbe | `pyramus` | Summary only | — | Missing |
| Numa and the Nymph Egeria | `numa` | Summary only | — | Missing |

#### Norse (`norse`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| The Body of Ymir | `ymir` | Summary only | — | Missing |
| Yggdrasil and the Nine Worlds | `yggdrasil` | Summary only | — | Missing |
| Odin Wins the Runes | `odin-runes` | Summary only | — | Missing |
| Thor in Utgard | `utgard` | Summary only | — | Missing |
| The Death of Baldr | `baldr` | Summary only | — | Missing |
| Ragnarök | `ragnarok` | Summary only | — | Missing |
| Fafnir and Sigurd | `fafnir` | Prose | 383 | Missing |

#### Egyptian (`egyptian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Creation from the Waters of Nun | `nun` | Summary only | — | Missing |
| Osiris, Isis and Set | `osiris` | Summary only | — | Missing |
| The Night Voyage of Ra | `ra-night` | Summary only | — | Missing |
| The Weighing of the Heart | `weighing` | Summary only | — | Missing |

#### Mesopotamian (`mesopotamian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| The Epic of Gilgamesh | `gilgamesh` | Summary only | — | Missing |
| Enuma Elish | `enuma` | Prose | 276 | Missing |
| Inanna's Descent | `inanna` | Summary only | — | Missing |
| Atrahasis and the Flood | `atrahasis` | Summary only | — | Missing |

#### Persian (`persian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Zal and the Simurgh | `simurgh` | Prose | 145 | Missing |
| Rostam and Sohrab | `rostam` | Prose | 83 | Yes |
| Jamshid's Golden Age | `jamshid` | Summary only | — | Missing |
| Rostam and Rakhsh | `rostam-rakhsh` | Prose | 72 | Missing |
| Kaveh the Blacksmith | `kaveh` | Prose | 71 | Missing |

#### Indian (`indian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Indra and Vritra | `vritra` | Prose | 271 | Missing |
| The Churning of the Ocean | `churning` | Summary only | — | Missing |
| The Ramayana | `rama` | Summary only | — | Missing |
| The Descent of the Ganga | `ganga` | Summary only | — | Missing |
| Savitri and Satyavan | `savitri` | Summary only | — | Missing |
| How Ganesha Got His Head | `ganesha` | Summary only | — | Missing |

#### Chinese (`chinese`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Pangu Separates Heaven and Earth | `pangu` | Summary only | — | Missing |
| Nüwa Mends the Sky | `nuwa` | Summary only | — | Missing |
| Houyi and Chang'e | `change` | Summary only | — | Missing |
| The Cowherd and the Weaver Girl | `cowherd` | Summary only | — | Yes |
| Journey to the West | `journey` | Summary only | — | Missing |

#### Japanese (`japanese`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Izanagi and Izanami | `izanagi` | Prose | 679 | Yes |
| Amaterasu in the Cave | `amaterasu` | Prose | 701 | Yes |
| Susanoo and the Eight-Headed Serpent | `orochi` | Prose | 269 | Yes |
| Urashima Tarō | `urashima` | Prose | 748 | Yes |
| Momotarō, the Peach Boy | `momotaro` | Prose | 555 | Yes |
| Kaguya-hime, the Bamboo Princess | `kaguya-hime` | Prose | 609 | Yes |
| The Crane Wife | `crane-wife` | Prose | 593 | Yes |
| Issun-bōshi, the One-Inch Boy | `issun-boshi` | Prose | 665 | Yes |
| Yuki-onna, the Snow Woman | `yuki-onna` | Prose | 838 | Yes |
| Bunbuku Chagama, the Lucky Teakettle | `tanuki-teakettle` | Prose | 754 | Yes |
| Kintarō, the Golden Boy | `kintaro` | Prose | 557 | Yes |

#### Celtic (`celtic`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| The Children of Lir | `lir` | Prose | 651 | Yes |
| Fionn and the Salmon of Knowledge | `fionn` | Prose | 792 | Yes |
| Cú Chulainn and the Táin | `cuchulainn` | Prose | 660 | Yes |
| Oisín in Tír na nÓg | `oisin` | Prose | 556 | Yes |
| Branwen, from the Mabinogion | `mabinogi` | Summary only | — | Yes |
| How Cú Chulainn Got His Name | `cuchulainn-name` | Prose | 471 | Missing |
| Pwyll and Rhiannon | `pwyll-rhiannon` | Prose | 914 | Yes |
| Taliesin | `taliesin` | Prose | 721 | Yes |
| Deirdre of the Sorrows | `deirdre` | Prose | 774 | Yes |
| The Selkie Bride | `selkie` | Prose | 704 | Yes |

#### Slavic (`slavic`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Vasilisa and Baba Yaga | `babayaga` | Prose | 615 | Yes |
| Koschei the Deathless | `koschei` | Prose | 220 | Yes |
| The Firebird | `firebird` | Prose | 476 | Yes |
| Perun and Veles | `perun` | Summary only | — | Missing |
| The Frog Princess | `frog-princess` | Prose | 172 | Missing |
| Dobrynya and the Dragon | `dobrynya` | Prose | 167 | Yes |
| The Dragon and the Prince | `dragon-prince` | Prose | 146 | Missing |
| The Leshy | `leshy` | Prose | 207 | Yes |
| The Domovoi | `domovoi` | Prose | 210 | Yes |
| The Rusalka | `rusalka` | Prose | 224 | Yes |
| The Twelve Months | `twelve-months` | Prose | 138 | Missing |

#### Folk tales (`folk`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Scheherazade | `scheherazade` | Summary only | — | Missing |
| Aesop's Fables | `aesop` | Summary only | — | Missing |
| The Voyages of Sinbad | `sinbad` | Summary only | — | Missing |

#### Yoruba (`yoruba`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Obatala and the Making of the Earth | `obatala-earth` | Prose | 461 | Yes |
| Eshu and the Two-Coloured Hat | `eshu-hat` | Summary only | — | Yes |
| Oshun Brings Back the Rain | `oshun-rain` | Summary only | — | Yes |
| Shango, King of Oyo | `shango` | Summary only | — | Yes |
| Olokun's Flood | `olokun-flood` | Summary only | — | Yes |

#### Akan and Anansi (`akan`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| How Anansi Bought the Sky God's Stories | `anansi-stories` | Prose | 480 | Yes |
| Anansi and the Pot of Wisdom | `anansi-wisdom` | Prose | 473 | Yes |
| Anansi and Turtle's Dinner | `anansi-turtle` | Summary only | — | Missing |
| Why the Sky Is So High | `nyame-sky` | Summary only | — | Missing |

#### Fon of Dahomey (`fon`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Mawu-Lisa and the Rainbow Serpent | `mawu-lisa` | Prose | 307 | Yes |
| Legba and the Distant Sky | `legba-sky` | Summary only | — | Yes |
| Dan, the Serpent of the Rainbow | `dan` | Summary only | — | Yes |

#### Zulu (`zulu`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Unkulunkulu and the Reeds | `unkulunkulu` | Prose | 467 | Yes |
| The Chameleon and the Lizard | `chameleon` | Prose | 446 | Yes |
| Inkanyamba, the Storm Serpent | `inkanyamba` | Summary only | — | Missing |

#### Ethiopian (`ethiopian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Makeda, Queen of Sheba | `makeda` | Summary only | — | Yes |
| Lalibela's Churches | `lalibela` | Summary only | — | Yes |
| Saint Yared and the Three Birds | `yared` | Summary only | — | Yes |
| Kaldi and the Dancing Goats | `kaldi` | Summary only | — | Missing |

#### Mande and Mali (`mande`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Sogolon, the Buffalo Woman | `sogolon` | Summary only | — | Yes |
| Sundiata, the Lion of Mali | `sundiata` | Summary only | — | Yes |
| Balla Fasséké and the Sacred Balafon | `balafon` | Summary only | — | Yes |

#### San (`san`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| \|Kaggen Makes the Eland | `kaggen-eland` | Summary only | — | Yes |
| The Healing Dance | `healing-dance` | Summary only | — | Yes |
| The Girl Who Made the Stars | `milky-way` | Summary only | — | Missing |
| How the Moon Was Made | `kaggen-moon` | Summary only | — | Missing |

#### Haitian Vodou (`haitian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Papa Legba Opens the Gate | `legba-gate` | Summary only | — | Yes |
| Erzulie Freda and Erzulie Dantor | `erzulie` | Summary only | — | Missing |
| Baron Samedi and the Gede | `gede` | Summary only | — | Missing |
| The Ceremony at Bois Caïman | `bois-caiman` | Summary only | — | Missing |

#### Haitian folk tales (`haitian-tales`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Bouki and Ti Malice | `bouki-malice` | Prose | 389 | Yes |
| The Magic Orange Tree | `orange-tree` | Summary only | — | Missing |
| Krik? Krak! | `krik-krak` | Summary only | — | Missing |

#### Santería (Lucumí) (`santeria`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Elegguá Opens the Way | `ellegua` | Summary only | — | Missing |
| Yemayá, Mother of the Sea | `yemaya` | Summary only | — | Missing |
| Changó and Oyá | `chango-oya` | Summary only | — | Missing |
| The Orishas and the Saints | `saints` | Summary only | — | Missing |

#### Candomblé (`candomble`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Iemanjá on the Second of February | `iemanja` | Summary only | — | Missing |
| Oxóssi, the Hunter with One Arrow | `oxossi` | Summary only | — | Missing |
| The Washing of Bonfim | `bonfim` | Summary only | — | Missing |

#### Louisiana Voodoo (`louisiana`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Marie Laveau, Voodoo Queen | `laveau` | Summary only | — | Missing |
| Sundays in Congo Square | `congo-square` | Summary only | — | Missing |
| St John's Eve on the Bayou | `st-john` | Summary only | — | Missing |
| Li Grand Zombi, the Serpent | `grand-zombi` | Summary only | — | Missing |

#### Spirits and creatures of Africa (`african-creatures`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Mami Wata | `mami-wata` | Summary only | — | Yes |
| Impundulu, the Lightning Bird | `impundulu` | Summary only | — | Yes |
| The Grootslang | `grootslang` | Summary only | — | Yes |
| Ninki Nanka | `ninki-nanka` | Summary only | — | Yes |
| Mokele-Mbembe | `mokele-mbembe` | Summary only | — | Yes |
| The Tokoloshe | `tokoloshe` | Summary only | — | Yes |
| The Adze | `adze` | Summary only | — | Yes |

#### Caribbean folklore (`caribbean`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Bredda Anansi in Jamaica | `anansi-jamaica` | Summary only | — | Yes |
| La Diablesse | `la-diablesse` | Summary only | — | Yes |
| The Soucouyant | `soucouyant` | Summary only | — | Yes |
| Papa Bois | `papa-bois` | Summary only | — | Yes |
| Duppies | `duppies` | Summary only | — | Yes |
| Mama Dlo | `mama-dlo` | Summary only | — | Yes |
| The Douens | `douen` | Summary only | — | Yes |
| The Silk Cotton Tree | `silk-cotton` | Summary only | — | Yes |

#### Gullah and the American South (`gullah`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Brer Rabbit and the Tar-Baby | `brer-rabbit` | Summary only | — | Yes |
| The Flying Africans | `flying-africans` | Summary only | — | Yes |

#### Aztec (Mexica) (`aztec`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| The Five Suns | `five-suns` | Prose | 472 | Yes |
| Quetzalcoatl in Mictlan | `quetzalcoatl-mictlan` | Prose | 360 | Yes |
| Coyolxauhqui and the Birth of Huitzilopochtli | `coyolxauhqui` | Prose | 290 | Yes |
| The Eagle on the Cactus | `tenochtitlan` | Prose | 284 | Yes |
| Tezcatlipoca and the Fall of Tollan | `tollan` | Prose | 206 | Yes |
| The Origin of the Calendar | `calendar` | Prose | 246 | Yes |

#### Maya (`maya`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| The Hero Twins in Xibalba | `hero-twins` | Prose | 268 | Yes |
| The People of Maize | `maize-people` | Prose | 241 | Yes |
| The World Tree | `world-tree` | Summary only | — | Yes |
| The Rabbit in the Moon | `rabbit-moon` | Summary only | — | Yes |
| The Creation of the World | `popol-creation` | Prose | 228 | Yes |
| Ix Chel, Goddess of the Moon and Medicine | `ixchel` | Prose | 221 | Yes |

#### Māori (`maori`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Rangi and Papa | `rangi-papa` | Prose | 438 | Yes |
| Māui Fishes Up the North Island | `maui-fish` | Prose | 407 | Yes |
| Māui Slows the Sun | `maui-sun` | Summary only | — | Yes |
| Māui and the Fire Goddess | `mahuika` | Summary only | — | Missing |
| Māui and Hine-nui-te-pō | `hine-nui` | Summary only | — | Yes |

#### Polynesian (`polynesian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Pele, Goddess of the Volcano | `pele` | Summary only | — | Yes |
| Hiʻiaka's Journey | `hiiaka` | Summary only | — | Yes |
| Hina Goes to the Moon | `hina-moon` | Summary only | — | Yes |
| Tagaloa Makes the Islands | `tagaloa` | Summary only | — | Yes |
| Finding the Way by the Stars | `wayfinding` | Summary only | — | Missing |

#### Korean (`korean`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Dangun and the Founding of Gojoseon | `dangun` | Prose | 217 | Yes |
| The Brother and Sister Who Became the Sun and Moon | `sun-moon` | Prose | 179 | Yes |
| Heungbu and Nolbu | `heungbu-nolbu` | Prose | 131 | Yes |
| Kongjwi and Patjwi | `kongjwi-patjwi` | Prose | 114 | Yes |
| The Woodcutter and the Fairy | `woodcutter-fairy` | Prose | 81 | Yes |
| Princess Bari | `princess-bari` | Prose | 97 | Yes |
| Jumong, Founder of Goguryeo | `jumong` | Prose | 93 | Yes |
| Cheoyong | `cheoyong` | Prose | 83 | Missing |
| The Tiger and the Persimmon | `tiger-persimmon` | Prose | 68 | Yes |
| The Green Frog | `green-frog` | Prose | 82 | Missing |

#### Southeast Asia (`southeast-asia`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Malakas and Maganda | `malakas-maganda` | Prose | 772 | Missing |
| Maria Makiling | `mariang-makiling` | Prose | 676 | Missing |
| Daragang Magayon | `daragang-magayon` | Prose | 674 | Yes |
| Bernardo Carpio | `bernardo-carpio` | Prose | 670 | Missing |
| Timun Mas | `timun-mas` | Prose | 700 | Yes |
| Dewi Sri | `dewi-sri` | Prose | 705 | Yes |
| Malin Kundang | `malin-kundang` | Prose | 592 | Missing |
| Puteri Gunung Ledang | `puteri-gunung-ledang` | Prose | 482 | Missing |
| Lạc Long Quân and Âu Cơ | `lac-long-quan-au-co` | Prose | 852 | Missing |
| The Returned Sword | `returned-sword` | Prose | 712 | Yes |
| Thạch Sanh | `thach-sanh` | Prose | 758 | Yes |
| Sơn Tinh and Thủy Tinh | `son-tinh-thuy-tinh` | Prose | 702 | Missing |
| Preah Thong and Neang Neak | `preah-thong-neang-neak` | Prose | 529 | Missing |
| Manohra | `manohra` | Prose | 483 | Missing |
| The Mahagiri Nats of Mount Popa | `mahagiri-nats` | Prose | 443 | Yes |
| The Widow of Mount Kinabalu | `kinabalu` | Prose | 701 | Yes |
| Nang Noppamas and the First Krathong | `nang-noppamas` | Prose | 716 | Yes |
| The Founding of the Shwedagon | `shwedagon` | Prose | 655 | Yes |

#### Arabian Nights (`arabian`)

| Story | ID | Reading state | Prose words | Image |
|---|---|---|---|---|
| Scheherazade's Frame Tale | `nights-frame` | Prose | 95 | Missing |
| Sinbad's Whale Island | `sinbad-whale` | Prose | 77 | Missing |
| Sinbad and the Roc | `sinbad-roc` | Prose | 90 | Yes |
| Ali Baba and the Forty Thieves | `ali-baba` | Prose | 93 | Missing |
| The City of Brass | `city-of-brass` | Prose | 76 | Missing |
| Hatim Tai and His Generosity | `hatim-tai` | Prose | 77 | Yes |

### Existing short prose: a hidden completeness gap

The generated wanted list marks a story done if it has an `md` path or `ready` flag. It does not measure the existing built-in prose. **41 of 92 files are under 350 words**; the shortest has **68** whitespace-delimited words. All of these remain accessible, but most should be described as short retellings or synopses until editorial review establishes the intended depth. This is not a claim that every short literary text is inadequate; it is a mismatch with the repository’s current incoming-retelling minimum.

Exact short files: `ladon` (303), `enuma` (276), `simurgh` (145), `rostam` (83), `rostam-rakhsh` (72), `kaveh` (71), `vritra` (271), `orochi` (269), `koschei` (220), `frog-princess` (172), `dobrynya` (167), `dragon-prince` (146), `leshy` (207), `domovoi` (210), `rusalka` (224), `twelve-months` (138), `mawu-lisa` (307), `coyolxauhqui` (290), `tenochtitlan` (284), `tollan` (206), `calendar` (246), `hero-twins` (268), `maize-people` (241), `popol-creation` (228), `ixchel` (221), `dangun` (217), `sun-moon` (179), `heungbu-nolbu` (131), `kongjwi-patjwi` (114), `woodcutter-fairy` (81), `princess-bari` (97), `jumong` (93), `cheoyong` (83), `tiger-persimmon` (68), `green-frog` (82), `nights-frame` (95), `sinbad-whale` (77), `sinbad-roc` (90), `ali-baba` (93), `city-of-brass` (76), `hatim-tai` (77).

### Comic reader status

There is only one `COMICS` entry: **Prometheus and the Stolen Fire**. Its eight scenes/captions and prose file exist. `art: false` sends its featured card to the prose route, and no story is marked ready. A manually entered `#/read/prometheus` route still creates eight image requests and falls back to “Art to come” frames because all panel files are absent.

Missing panel files:

- `art/myths/prometheus/panel-01.png`
- `art/myths/prometheus/panel-02.png`
- `art/myths/prometheus/panel-03.png`
- `art/myths/prometheus/panel-04.png`
- `art/myths/prometheus/panel-05.png`
- `art/myths/prometheus/panel-06.png`
- `art/myths/prometheus/panel-07.png`
- `art/myths/prometheus/panel-08.png`

There is no declared comic script for the other 197 myth listings; they should not be described as 197 incomplete comics, because that production scope has not been declared. The present comic commitment is one script with eight missing panels.

### Planned region names and unreferenced artwork

The following are plain “Coming” labels, not implemented region catalogues. Their future story counts cannot be established from the current app.

- **Africa:** Kongo; Maasai; Malagasy; Amazigh.
- **Across the Atlantic:** Puerto Rican and Cuban folk tales.
- **The Middle East:** Canaanite.
- **Europe and the North:** Finnish Kalevala; Welsh Mabinogion; Scottish kelpies and selkies.
- **The Americas:** Inca; Amazonian; Northwest Coast.
- **Oceania:** the sky stories of Aboriginal Australia, from sources communities share.

Nine region WebPs exist without matching `REGIONS` entries and therefore are not rendered as region tiles: `aboriginal.webp`, `amazonian.webp`, `burmese.webp`, `finnish.webp`, `inca.webp`, `indonesian.webp`, `northwest-coast.webp`, `scottish.webp`, `welsh.webp`. Some correspond to the above future labels; Burmese and Indonesian art also exists while those stories are presently grouped under Southeast Asia. No catalogue or route is automatically created from such files.

## Echoes

All nine themes have descriptions and a combined **52 comparison snippets**. Eight have linked essays, and all eight essay files exist. **Dragons and Serpents** has its eight snippets but no long essay or image. WANTED tracks the missing image, not the missing essay.

| Theme | Comparison snippets | Essay | Essay words | Image |
|---|---|---|---|---|
| The Journey to the Underworld | 5 | Yes | 673 | Yes |
| The Stolen Fire | 5 | Yes | 756 | Yes |
| The Great Flood | 6 | Yes | 422 | Yes |
| The Trickster | 8 | Yes | 336 | Yes |
| The World Tree | 6 | Yes | 363 | Yes |
| The First People | 5 | Yes | 358 | Yes |
| The Hero and the Monster | 5 | Yes | 334 | Yes |
| Dragons and Serpents | 8 | Missing | — | Missing |
| The End of the World | 4 | Yes | 352 | Yes |

Comparison titles are not direct story links. Existing region badges link to regional indexes; five badges are nonclickable because their `region` is a continent ID rather than a `REGIONS` ID:

| Theme | Comparison | Stored region ID | Actual current behaviour |
|---|---|---|---|
| The Stolen Fire | Grandmother Spider | americas | Plain “soon” region label |
| The Trickster | Raven and Coyote | americas | Plain “soon” region label |
| The First People | Adam from the dust | middle-east | Plain “soon” region label |
| The Hero and the Monster | Beowulf | europe | Plain “soon” region label |
| The End of the World | Revelation | middle-east | Plain “soon” region label |

Four additional images have no matching `ECHOES` entry: `chaos.webp`, `cosmic-egg.webp`, `sky-ladder.webp`, `twins.webp`. They are unreferenced art, not four available comparison essays.

## The Heavens

All **88** constellation records have a chart, transparent installed drawing and local deep-star JSON file. Each has a meaning, myth and Sydney visibility note. The separate [constellation audit](../constellation-audit/index.html) covers alignment and publication evidence. There is no missing transparent constellation artwork.

The optional scenic myth painting is a different asset at `art/constellations/<id>.webp`: **13 present, 75 missing**. Missing hero images are silently removed by the generic image-error handler, so the chart and prose still remain usable.

| ID / name | Group | Chart + drawing + deep data | Separate myth painting |
|---|---|---|---|
| orion — Orion | ancient | Complete | Yes |
| scorpius — Scorpius | signs | Complete | Yes |
| crux — Crux | modern | Complete | Yes |
| centaurus — Centaurus | ancient | Complete | Yes |
| taurus — Taurus | signs | Complete | Yes |
| gemini — Gemini | signs | Complete | Yes |
| leo — Leo | signs | Complete | Yes |
| sagittarius — Sagittarius | signs | Complete | Yes |
| lyra — Lyra | ancient | Complete | Yes |
| aquila — Aquila | ancient | Complete | Yes |
| cygnus — Cygnus | ancient | Complete | Yes |
| andromeda — Andromeda | ancient | Complete | Yes |
| ursamajor — Ursa Major | ancient | Complete | Yes |
| aries — Aries | signs | Complete | Missing |
| cancer — Cancer | signs | Complete | Missing |
| virgo — Virgo | signs | Complete | Missing |
| libra — Libra | signs | Complete | Missing |
| capricornus — Capricornus | signs | Complete | Missing |
| aquarius — Aquarius | signs | Complete | Missing |
| pisces — Pisces | signs | Complete | Missing |
| ara — Ara | ancient | Complete | Missing |
| auriga — Auriga | ancient | Complete | Missing |
| bootes — Boötes | ancient | Complete | Missing |
| canismajor — Canis Major | ancient | Complete | Missing |
| canisminor — Canis Minor | ancient | Complete | Missing |
| carina — Carina | ancient | Complete | Missing |
| cassiopeia — Cassiopeia | ancient | Complete | Missing |
| cepheus — Cepheus | ancient | Complete | Missing |
| cetus — Cetus | ancient | Complete | Missing |
| coronaaustralis — Corona Australis | ancient | Complete | Missing |
| coronaborealis — Corona Borealis | ancient | Complete | Missing |
| corvus — Corvus | ancient | Complete | Missing |
| crater — Crater | ancient | Complete | Missing |
| delphinus — Delphinus | ancient | Complete | Missing |
| draco — Draco | ancient | Complete | Missing |
| equuleus — Equuleus | ancient | Complete | Missing |
| eridanus — Eridanus | ancient | Complete | Missing |
| hercules — Hercules | ancient | Complete | Missing |
| hydra — Hydra | ancient | Complete | Missing |
| lepus — Lepus | ancient | Complete | Missing |
| lupus — Lupus | ancient | Complete | Missing |
| ophiuchus — Ophiuchus | ancient | Complete | Missing |
| pegasus — Pegasus | ancient | Complete | Missing |
| perseus — Perseus | ancient | Complete | Missing |
| piscisaustrinus — Piscis Austrinus | ancient | Complete | Missing |
| puppis — Puppis | ancient | Complete | Missing |
| sagitta — Sagitta | ancient | Complete | Missing |
| serpens — Serpens | ancient | Complete | Missing |
| triangulum — Triangulum | ancient | Complete | Missing |
| ursaminor — Ursa Minor | ancient | Complete | Missing |
| vela — Vela | ancient | Complete | Missing |
| antlia — Antlia | modern | Complete | Missing |
| apus — Apus | modern | Complete | Missing |
| caelum — Caelum | modern | Complete | Missing |
| camelopardalis — Camelopardalis | modern | Complete | Missing |
| canesvenatici — Canes Venatici | modern | Complete | Missing |
| chamaeleon — Chamaeleon | modern | Complete | Missing |
| circinus — Circinus | modern | Complete | Missing |
| columba — Columba | modern | Complete | Missing |
| comaberenices — Coma Berenices | modern | Complete | Missing |
| dorado — Dorado | modern | Complete | Missing |
| fornax — Fornax | modern | Complete | Missing |
| grus — Grus | modern | Complete | Missing |
| horologium — Horologium | modern | Complete | Missing |
| hydrus — Hydrus | modern | Complete | Missing |
| indus — Indus | modern | Complete | Missing |
| lacerta — Lacerta | modern | Complete | Missing |
| leominor — Leo Minor | modern | Complete | Missing |
| lynx — Lynx | modern | Complete | Missing |
| mensa — Mensa | modern | Complete | Missing |
| microscopium — Microscopium | modern | Complete | Missing |
| monoceros — Monoceros | modern | Complete | Missing |
| musca — Musca | modern | Complete | Missing |
| norma — Norma | modern | Complete | Missing |
| octans — Octans | modern | Complete | Missing |
| pavo — Pavo | modern | Complete | Missing |
| phoenix — Phoenix | modern | Complete | Missing |
| pictor — Pictor | modern | Complete | Missing |
| pyxis — Pyxis | modern | Complete | Missing |
| reticulum — Reticulum | modern | Complete | Missing |
| sculptor — Sculptor | modern | Complete | Missing |
| scutum — Scutum | modern | Complete | Missing |
| sextans — Sextans | modern | Complete | Missing |
| telescopium — Telescopium | modern | Complete | Missing |
| triangulumaustrale — Triangulum Australe | modern | Complete | Missing |
| tucana — Tucana | modern | Complete | Missing |
| volans — Volans | modern | Complete | Missing |
| vulpecula — Vulpecula | modern | Complete | Missing |

The astronomy/astrology explainer is present, with **9 historical entries** and **12 zodiac descriptions**. Sun-constellation and tropical-sign labels are calculated from fixed month/day lookup tables, not a live ephemeris or location-aware sky calculation. This is an implementation description, not a newly verified astronomical prediction.

## Tonight, navigation and supporting assets

The daily pool has **260** entries: **198 myth summaries**, **50 nonmodern constellation descriptions**, and **12 sacred-text overview summaries**. It does not promise that every selection is a readable long story: 106 myth picks lead to a region page because no reader exists, and sacred entries lead to structure overviews. Modern constellations and Echoes are absent from the daily pool by code design.

The daily seed uses the browser’s local date. The “Another” offset and opened state are stored in sessionStorage; there is no saved reading history, personal library, bookmark/progress store or search index. Those are missing product capabilities if the goal becomes a daily reading hub, not missing content files.

All three cover wing images, both optional globe pictures, the three local D3/TopoJSON scripts and world geometry file are present. `art/backdrops/` contains no image files, but current CSS generates the parchment texture inline and does not require a backdrop image. No backdrop should be counted as missing merely because that directory is empty.

The existing Agora links describe a philosophers’ game and use `#folio=<id>`. This audit establishes those strings exist but does not verify the current destination app or its fragment compatibility. Validate that integration separately before treating those links as reliable further reading.

## Gaps the manifest does not reveal

The current `dropins/WANTED.md` counts agree with the installed-file inventory for the declared drop-in slots. Its scope is narrower than the product:

| Tracked slot | Missing | Total |
|---|---|---|
| Story pictures | 91 | 198 |
| Story retellings | 106 | 198 |
| Region tiles | 1 | 34 |
| Echoes pictures | 1 | 9 |
| Continent tiles | 1 | 8 |
| Sacred text headers | 1 | 12 |
| Constellation pictures | 75 | 88 |
| Star chart drawings (not star signs) | 0 | 76 |
| Star sign drawings | 0 | 12 |

It does **not** cover primary religious texts, scripture-reader infrastructure, all chapter/book labels, comic panel images, long Echoes essays, short built-in prose quality, future region catalogues, unreferenced artwork or broken contextual reading expectations. `dropins/manifest.json` currently contains only an empty `story-text` list; the 92 built-in retellings are declared directly in `js/data-myths.js`.

## Readiness claims that should change

1. **Religious pages:** present them as 12 structure overviews until a real reader is built. Keep diagrams educational and make any unavailable reading state explicit.
2. **Myth atlas introduction:** replace “the rest are waiting for their art” with availability based on prose, comic panels and hero images separately.
3. **Region tiles:** say “N stories · M readable” instead of a single count that mixes summaries with finished readings.
4. **Myth badges:** distinguish “Read prose”, “Read comic” and “Summary”; a missing full story can still open its summary page, rather than presenting a dead title.
5. **Featured comic:** Prometheus is readable prose with an eight-panel comic awaiting all its art. It is not a finished graphic-novel reader.
6. **README and page metadata:** the README still says 57 myths across 12 regions, while the actual data contains 198 across 34. Its first Sacred Texts list omits Vodou; index metadata says readers can read Greek myths as an illustrated comic despite zero installed panels.
7. **WANTED:** explain that its completeness claims apply to configured upload slots. “Nothing missing” for transparent constellation drawings does not mean every religious text, myth or image in the site is complete.
8. **Plain cross-references:** connect “See its own card” and related-myth mentions to existing routes; source reading links should only appear once corresponding text actually exists.

## Recommended content sequence — proposed only

First fix expectation-setting and navigation around what already exists. Next define the religious-reader data model and choose an initial, clearly scoped collection with edition and translation records. Then approve/import that collection and verify its chapter coverage. In parallel, prioritise the 106 summary-only myths, the 41 very short prose entries needing an editorial decision, the eight Prometheus panel images and the Dragons Echoes essay. Additional art can follow without blocking access to existing prose.

No content has been imported and no app code, artwork, data or workflow was modified by this inventory. All linked prose paths exist; no orphan prose files were found. Exact per-item presence, paths and counts remain available in [the JSON inventory](content-inventory.json).
