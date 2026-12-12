# Prompts for Vellum's art and stories

Repo: `woeman/vellum` (branch `main`). Each prompt says exactly where to save.

**Newer: [AI-GUIDE.md](../AI-GUIDE.md)** has the drop-in folders (pictures in any size and format, converted for you) and standing prompts that read `dropins/WANTED.md`. Use it for new work; the prompts below are the earlier batches.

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

---

## 4. ChatGPT bulk batch 1: constellation figures and myth region covers (25 images)

```
You are making artwork for my app "Vellum", an old-world almanac of myths and the stars (repo woeman/vellum). Make 25 images in ONE consistent style.

Style: grown-up, like a hand-coloured engraving from an old atlas or a fine illustrated book. Ink linework with cross-hatching, muted washes (ochre, umber, oxblood red, slate blue, gold), parchment-toned paper. No text, letters, captions, signatures or watermarks in any image. Dramatic, never gory. Square 1:1 (1024x1024) for all 25.

Part A: 13 constellation figures, each drawn as its classical figure on a deep navy night sky with the real bright stars marked as small gold points, like an old celestial atlas:
1. constellations/orion.png: Orion the hunter with club and lion pelt.
2. constellations/scorpius.png: the great scorpion, tail curled, red star Antares at its heart.
3. constellations/crux.png: the Southern Cross, four bright stars in a kite-shaped cross, with the dark Coalsack cloud beside it.
4. constellations/centaurus.png: Chiron the wise centaur, bearded, holding a staff.
5. constellations/taurus.png: a white bull swimming through the sea, with the Pleiades cluster on its shoulder.
6. constellations/gemini.png: the twins Castor and Pollux standing side by side, arms linked.
7. constellations/leo.png: the Nemean lion, mane forming a sickle shape.
8. constellations/sagittarius.png: a centaur archer drawing a bow.
9. constellations/lyra.png: the lyre of Orpheus with the bright star Vega.
10. constellations/aquila.png: a great eagle carrying a thunderbolt, bright star Altair.
11. constellations/cygnus.png: a swan with wings spread in flight along the Milky Way.
12. constellations/andromeda.png: Andromeda chained to a sea rock, robed, looking up.
13. constellations/ursamajor.png: the Great Bear with an unusually long tail.

Part B: 12 cover images, one per mythology, each an atmospheric scene of that world (landscape and symbols, no close-up faces of gods):
14. regions/greek.png: a marble temple on a cliff above the wine-dark Aegean, Olympus in cloud.
15. regions/roman.png: the she-wolf beneath a fig tree by the Tiber, Rome's seven hills behind.
16. regions/norse.png: the world tree Yggdrasil over a fjord, a squirrel on its trunk, northern lights.
17. regions/egyptian.png: the sun boat sailing the Nile at dusk past pyramids and palms.
18. regions/mesopotamian.png: a ziggurat over the reed marshes of Sumer, clay tablets in the foreground.
19. regions/persian.png: the giant Simurgh bird perched on a mountain peak above a Persian garden.
20. regions/indian.png: the churning of the ocean: a mountain used as a churn in a milky sea, a great serpent coiled around it.
21. regions/chinese.png: a dragon in mist over terraced mountains, a crescent moon.
22. regions/japanese.png: a torii gate at the sea's edge at sunrise, waves in woodblock style.
23. regions/celtic.png: four white swans on a misty Irish lake, standing stones on the shore.
24. regions/slavic.png: a hut on chicken legs in a birch forest at dusk, a glowing firebird feather on the ground.
25. regions/folk.png: an open book of tales by candlelight, a lamp, a ship and a fox in the margins.

Saving (do this, don't just show me the images):
- Repo: woeman/vellum, branch: chatgpt/art-batch-1 (create it from main)
- Folder: art/ (so files land at art/constellations/orion.png, art/regions/greek.png and so on, using exactly the names above)
- Then open a pull request into main titled "Art batch 1: constellations and myth regions".
If you can't write to GitHub, give me two zips with the same folder structure inside: vellum-art-1-constellations.zip (13 files) and vellum-art-1-regions.zip (12 files), as download links.
If you can't make all 25 in one go, do them in order in groups, and keep going until all 25 exist.
At the end, list all 25 file names and confirm each is saved and not empty.
```

---

## 5. Gemini bulk batch 1: sacred text headers and wing banners (14 images)

```
Make 14 images for my app "Vellum", an old-world almanac. Same style for all: like a page from a fine illuminated manuscript or an old engraved atlas, warm parchment, ink and faint gold leaf, grown-up and calm. Respectful still lifes of books and objects only: no people, no faces, no figures of God, gods, prophets or saints, and no readable words or letters in any script. No logos or watermarks.

Part A, 11 headers for the Sacred Texts pages, landscape 4:3:
1. "bible": an open illuminated medieval codex on a wooden lectern, candlelight.
2. "tanakh": a Torah scroll on its two wooden rollers, partly open, with a silver pointer beside it.
3. "quran": a closed, finely bound manuscript on a carved wooden book stand, its cover decorated with geometric and floral gold patterns.
4. "vedas": stacks of palm-leaf manuscripts tied with cord beside a small oil lamp and marigolds.
5. "gita": an ornate chariot wheel beside palm-leaf pages, dawn light over a wide plain.
6. "tipitaka": three woven baskets holding palm-leaf manuscripts, lotus flowers floating in a bowl nearby.
7. "taoteching": bound bamboo slips, a brush and ink stone, misty mountains through a window.
8. "confucian": a scholar's desk with bamboo slips, a brush, an ink stone and a hexagram carved in jade.
9. "granth": a large book resting on a raised platform under an embroidered canopy, wrapped in richly coloured cloths.
10. "avesta": a sacred fire burning in a tall brass vessel in a quiet stone temple.
11. "kojiki": a scroll beside a small Shinto shrine with a straw rope and paper streamers, cedar trees behind.

Part B, 3 wide banners for the app's three sections, 16:7 (very wide):
12. "wing-texts": a long shelf of ancient books and scrolls from many cultures.
13. "wing-myths": an old map border crowded with sea monsters, dragons, ships and heroes in silhouette.
14. "wing-heavens": a deep navy star chart with gold constellation lines and a brass astrolabe.

Saving: you can't save images straight to Drive, so put all 14 into ONE Google Doc named "Vellum art 1", one image per page, each with a small label line above it giving its name in quotes (e.g. "quran"). Save that Doc in my Google Drive in a folder named "Vellum" (create the folder if it doesn't exist). Then tell me the Doc's name and folder so I can find it.
```

## 6. Grok: world atlas retellings, set of four

Each one saves prose retellings for the atlas stories. Once the files land, the app shows a Read link for each story (set `md` on the story in js/data-myths.js).

### Grok 1: Yoruba, Fon of Dahomey (8 stories)

```
In my GitHub repo woeman/vellum, create a branch named grok/vellum-africa-1 from main. Add these 8 Markdown files to that branch, one file per commit, with the commit message "Vellum: <file name>". Use these exact paths, because the app reads them from there.

Yoruba:
- stories/yoruba/obatala-earth.md: Obatala and the Making of the Earth
- stories/yoruba/eshu-hat.md: Eshu and the Two-Coloured Hat
- stories/yoruba/oshun-rain.md: Oshun Brings Back the Rain
- stories/yoruba/shango.md: Shango, King of Oyo
- stories/yoruba/olokun-flood.md: Olokun's Flood
Fon of Dahomey:
- stories/fon/mawu-lisa.md: Mawu-Lisa and the Rainbow Serpent
- stories/fon/legba-sky.md: Legba and the Distant Sky
- stories/fon/dan.md: Dan, the Serpent of the Rainbow

Rules:
- Each file: a first line "# " plus the title, then one italic line naming where the story comes from (the people and the source, e.g. "*Akan, Ghana. Told by many tellers; collected by R. S. Rattray, 1930.*"), then 350 to 600 words in two to four sections, each starting "## ".
- Retell it the way the people who tell it would recognise: their names, places and details. Where tellings differ, follow the best-known one and mention the main variant in one sentence.
- Plain, warm storytelling English for an adult reader, Australian spelling. No modern slang, no jokes at the culture's expense, nothing gory.
- These are sacred stories of living religions (Yoruba religion and Fon Vodun) still practised today. Tell them with respect, as "in Yoruba tradition" or "the Fon tell", never as superstition. Don't invent prayers, rituals or praise names, and don't describe initiation secrets.

After each commit, open that file on GitHub on the branch and check its size. A full retelling is well over 1.5 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size.
```

### Grok 2: Akan (Anansi), Mande (the Sundiata epic), Ethiopian (10 stories)

```
In my GitHub repo woeman/vellum, create a branch named grok/vellum-africa-2 from main. Add these 10 Markdown files to that branch, one file per commit, with the commit message "Vellum: <file name>". Use these exact paths, because the app reads them from there.

Akan (Anansi):
- stories/akan/anansi-stories.md: How Anansi Bought the Sky God's Stories
- stories/akan/anansi-wisdom.md: Anansi and the Pot of Wisdom
- stories/akan/anansi-turtle.md: Anansi and Turtle's Dinner
- stories/akan/nyame-sky.md: Why the Sky Is So High
Mande (the Sundiata epic):
- stories/mande/sogolon.md: Sogolon, the Buffalo Woman
- stories/mande/sundiata.md: Sundiata, the Lion of Mali
- stories/mande/balafon.md: Balla Fasséké and the Sacred Balafon
Ethiopian:
- stories/ethiopian/makeda.md: Makeda, Queen of Sheba
- stories/ethiopian/lalibela.md: Lalibela's Churches
- stories/ethiopian/kaldi.md: Kaldi and the Dancing Goats

Rules:
- Each file: a first line "# " plus the title, then one italic line naming where the story comes from (the people and the source, e.g. "*Akan, Ghana. Told by many tellers; collected by R. S. Rattray, 1930.*"), then 350 to 600 words in two to four sections, each starting "## ".
- Retell it the way the people who tell it would recognise: their names, places and details. Where tellings differ, follow the best-known one and mention the main variant in one sentence.
- Plain, warm storytelling English for an adult reader, Australian spelling. No modern slang, no jokes at the culture's expense, nothing gory.
- Some of these come from living traditions. Tell them with respect, never as superstition or horror, and don't invent rituals.

After each commit, open that file on GitHub on the branch and check its size. A full retelling is well over 1.5 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size.
```

### Grok 3: Zulu, San (|xam), Spirits and creatures of Africa (12 stories)

```
In my GitHub repo woeman/vellum, create a branch named grok/vellum-africa-3 from main. Add these 12 Markdown files to that branch, one file per commit, with the commit message "Vellum: <file name>". Use these exact paths, because the app reads them from there.

Zulu:
- stories/zulu/unkulunkulu.md: Unkulunkulu and the Reeds
- stories/zulu/chameleon.md: The Chameleon and the Lizard
- stories/zulu/inkanyamba.md: Inkanyamba, the Storm Serpent
San (|xam):
- stories/san/kaggen-eland.md: |Kaggen Makes the Eland
- stories/san/milky-way.md: The Girl Who Made the Stars
- stories/san/kaggen-moon.md: How the Moon Was Made
Spirits and creatures of Africa:
- stories/african-creatures/mami-wata.md: Mami Wata
- stories/african-creatures/impundulu.md: Impundulu, the Lightning Bird
- stories/african-creatures/grootslang.md: The Grootslang
- stories/african-creatures/ninki-nanka.md: Ninki Nanka
- stories/african-creatures/tokoloshe.md: The Tokoloshe
- stories/african-creatures/adze.md: The Adze

Rules:
- Each file: a first line "# " plus the title, then one italic line naming where the story comes from (the people and the source, e.g. "*Akan, Ghana. Told by many tellers; collected by R. S. Rattray, 1930.*"), then 350 to 600 words in two to four sections, each starting "## ".
- Retell it the way the people who tell it would recognise: their names, places and details. Where tellings differ, follow the best-known one and mention the main variant in one sentence.
- Plain, warm storytelling English for an adult reader, Australian spelling. No modern slang, no jokes at the culture's expense, nothing gory.
- Some of these come from living traditions. Tell them with respect, never as superstition or horror, and don't invent rituals.

After each commit, open that file on GitHub on the branch and check its size. A full retelling is well over 1.5 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size.
```

### Grok 4: Haitian folk tales, Caribbean folklore, Gullah and the American South (10 stories)

```
In my GitHub repo woeman/vellum, create a branch named grok/vellum-atlantic from main. Add these 10 Markdown files to that branch, one file per commit, with the commit message "Vellum: <file name>". Use these exact paths, because the app reads them from there.

Haitian folk tales:
- stories/haitian-tales/bouki-malice.md: Bouki and Ti Malice
- stories/haitian-tales/orange-tree.md: The Magic Orange Tree
- stories/haitian-tales/krik-krak.md: Krik? Krak!
Caribbean folklore:
- stories/caribbean/anansi-jamaica.md: Bredda Anansi in Jamaica
- stories/caribbean/la-diablesse.md: La Diablesse
- stories/caribbean/soucouyant.md: The Soucouyant
- stories/caribbean/papa-bois.md: Papa Bois
- stories/caribbean/duppies.md: Duppies
Gullah and the American South:
- stories/gullah/brer-rabbit.md: Brer Rabbit and the Tar-Baby
- stories/gullah/flying-africans.md: The Flying Africans

Rules:
- Each file: a first line "# " plus the title, then one italic line naming where the story comes from (the people and the source, e.g. "*Akan, Ghana. Told by many tellers; collected by R. S. Rattray, 1930.*"), then 350 to 600 words in two to four sections, each starting "## ".
- Retell it the way the people who tell it would recognise: their names, places and details. Where tellings differ, follow the best-known one and mention the main variant in one sentence.
- Plain, warm storytelling English for an adult reader, Australian spelling. No modern slang, no jokes at the culture's expense, nothing gory.
- Some of these come from living traditions. Tell them with respect, never as superstition or horror, and don't invent rituals.

After each commit, open that file on GitHub on the branch and check its size. A full retelling is well over 1.5 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size.
```
