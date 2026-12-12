# Prompts for Vellum's art and stories

Repo: `woeman/vellum` (branch `main`). Each prompt says exactly where to save.

---

## 1. ChatGPT: the Prometheus comic panels

```
You are illustrating a graphic-novel retelling of the Greek myth of Prometheus for my app "Vellum", an old-world almanac. Make 8 panels, one image each, in ONE consistent style across all 8:

Style: grown-up graphic novel in the manner of an old engraving brought to life. Warm ink linework with cross-hatching, muted colour washes (ochre, umber, oxblood red, slate blue, firelight gold), parchment-toned paper texture. Dramatic but not gory. No text, captions, speech bubbles, signatures or watermarks in the images. Landscape 4:3 (e.g. 1536x1152). Keep Prometheus the same in every panel: tall, bearded Titan, dark curly hair with grey at the temples, bare-chested with a rust-red cloak, sun-browned skin. Zeus: white-bearded, stern, crowned with light, holding a thunderbolt. 

Panels:
1. panel-01.png: Prometheus kneeling by a riverbank, shaping small human figures from wet clay; misty dawn.
2. panel-02.png: The feast at Mekone: Prometheus presents two portions to Zeus, one a pile of bones wrapped in gleaming white fat, the other plain-looking ox stomach; gods and mortals watching.
3. panel-03.png: Zeus enthroned in storm clouds, angry, his hand closing over a flame; below, mortals in darkness.
4. panel-04.png: Prometheus at the great hearth of the gods on Olympus, slipping a glowing ember into a hollow stalk of giant fennel.
5. panel-05.png: Early humans gathered around a new hearth at night: cooking, a smith at a bronze furnace, faces lit gold.
6. panel-06.png: Pandora, beautifully dressed, lifting the lid of a large clay storage jar (a pithos, NOT a box); dark winged shapes of sorrows escaping; Epimetheus behind her; one small light still inside the jar.
7. panel-07.png: Prometheus chained to a crag in the Caucasus mountains; a huge eagle descending; stormy sky. Show the punishment without blood or gore.
8. panel-08.png: Heracles with lion-skin and bow, the eagle falling from the sky, Prometheus's broken chains; sunrise.

Saving (do this, don't just show me the images):
- Repo: woeman/vellum, branch: chatgpt/prometheus-panels (create it from main)
- Folder: art/myths/prometheus/
- File names exactly: panel-01.png ... panel-08.png
- Then open a pull request into main titled "Prometheus comic panels".
If you can't write to GitHub, put all 8 PNGs in one zip named prometheus-panels.zip with the same file names and give me the download link.
At the end, list each file name and confirm it is saved and not empty.
```

---

## 2. Gemini: parchment and map backdrops

```
Make 6 images for my app "Vellum", an old-world almanac of sacred texts, myths and the stars. Same style throughout: aged parchment and vellum, sepia and iron-gall ink, faint gold leaf, grown-up and elegant, like a page from a medieval or Renaissance atlas. No readable words or letters, no logos, no watermarks.

1. "parchment-plain": a blank sheet of warm aged parchment, soft edges darkened, subtle stains. Tall phone shape 9:16.
2. "map-old-world": an antique map of the Mediterranean, Near East, Persia and India with sea monsters, compass rose and ships, no legible place names. 16:9.
3. "map-far-east": antique-style map of China, Korea and Japan with clouds, dragons and junks, no legible place names. 16:9.
4. "star-chart": a celestial planisphere of the southern sky with constellation figures (Orion, Scorpius, the Southern Cross, the Centaur) drawn in gold on deep navy, engraving style. 1:1.
5. "scriptorium": a quiet scriptorium desk with open illuminated books, scrolls, an inkwell and a candle. 16:9.
6. "myth-border": an ornamental border frame of laurel, vines and small mythical creatures, empty centre. 3:4.

Saving: you can't save images straight to Drive, so put all 6 into ONE Google Doc named "Vellum backdrops", one image per page, each with a small label line above it giving its name in quotes (e.g. "map-old-world"). Save that Doc in my Google Drive in a folder named "Vellum" (create the folder if it doesn't exist). Then tell me the Doc's name and folder so I can find it.
```

---

## 3. Grok: Greek myth retellings in Markdown

```
Write 8 retellings of Greek myths for my app "Vellum" as Markdown files. The sample already in the repo, stories/greek/prometheus.md, opens like this, and yours should match its voice and shape:

"# Prometheus and the Stolen Fire

*Retold from Hesiod's Theogony and Works and Days, and Aeschylus's Prometheus Bound.*

In the time after the war of gods and Titans, when Zeus had taken the sky and shut his enemies under the earth, one Titan stayed free. His name was Prometheus, which means Forethought, and he had chosen the winning side in time.

## The trick at Mekone
..."

Rules for each story:
- 600–900 words, plain modern English, calm storyteller's voice, for an adult reader at bedtime.
- Line 1: "# Title". Line 3: an italic line naming the ancient sources, e.g. "*Retold from Ovid, Metamorphoses, Book 10.*"
- Use "## " headings for 4–7 short sections. No other formatting: no lists, no tables, no HTML, no emoji.
- Stay faithful to the ancient sources (Homer, Hesiod, the Homeric Hymns, Apollodorus, Ovid, Apollonius, the tragedians). Where sources disagree, say so in one sentence. Don't invent episodes.
- Keep violence and sexual content brief and non-graphic.

Also write, for each story, a panel script with exactly 8 panels for a graphic-novel version:
- File named <id>.panels.md, with 8 numbered lines, each: "N. Scene: <4–8 word scene title> | Caption: <one or two sentences, under 45 words>".

The 8 stories and their ids:
persephone (Persephone and Demeter), perseus (Perseus and Medusa), heracles (The Twelve Labours of Heracles), theseus (Theseus and the Minotaur), argonauts (Jason and the Argonauts), orpheus (Orpheus and Eurydice), troy (The Fall of Troy), icarus (Daedalus and Icarus).

Saving (do this, don't just paste the text):
- Repo: woeman/vellum, branch: grok/greek-myths (create it from main)
- Folder: stories/greek/
- 16 files: <id>.md and <id>.panels.md for each id above, e.g. stories/greek/persephone.md and stories/greek/persephone.panels.md
- Before finishing, check every file you saved is there and not empty, and list each file with its word count.
If you can't write to GitHub, give me all 16 files in one zip named vellum-greek-myths.zip with the same names, or as downloadable files.
```
