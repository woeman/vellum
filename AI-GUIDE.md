# Vellum: guide for ChatGPT, Gemini and Grok

Vellum is an almanac of the old world: sacred texts, myths from every region, and the stars. It is a phone-first
web app (plain HTML and JavaScript) published from `main` at https://woeman.github.io/vellum/.

**You add pictures and words. The app picks them up by itself.** You never edit code or data. Every file you
save goes in one of the drop-in folders below, under an exact name. A GitHub check tests each file when you
save it and says exactly what to fix. After Will merges, GitHub converts pictures to the app's own size and
format and publishes them a few minutes later.

- This guide: https://raw.githubusercontent.com/woeman/vellum/main/AI-GUIDE.md
- What is missing right now, by exact name: https://raw.githubusercontent.com/woeman/vellum/main/dropins/WANTED.md
- The stories' titles and one-line summaries: https://raw.githubusercontent.com/woeman/vellum/main/js/data-myths.js

---

## Push your work, and never merge without Will's word

These apply every time, whether or not the prompt repeats them.

1. **Use your own branch, never `main`**, for example `grok/<short-name>` or `gemini/<short-name>`.
2. **Commit and push that branch to GitHub at every checkpoint**, and always before you stop or ask Will a question. Work that is only on the computer can't be checked.
3. **Confirm the push landed:** run `git ls-remote origin <your-branch>` and check that it shows the same commit as `git rev-parse HEAD`.
4. **Then tell Will** the branch name, what changed and what is left to do.
5. **Never merge into `main`, push to `main` or publish without Will's word.** If his prompt already gives it for a named branch, that counts, for that branch only.
6. **Never force-push**, and leave every other branch alone.
7. **If a push fails**, show Will the exact error. Don't say it is done.

## 1. The rules

1. **Save only into the drop-in folders** in the table below. Never change code (`js/`, `css/`, `index.html`),
   data, other art folders, `dropins/slots.json`, `dropins/manifest.json`, `dropins/WANTED.md`, `tools/` or
   `.github/`. The check fails a branch from `chatgpt/`, `grok/` or `gemini/` that touches anything else.
2. **Name every file with an id from WANTED.md**: lowercase letters, numbers and hyphens, plus the file type,
   for example `incoming/story-art/persephone.png` or `dropins/stories/persephone.md`. A name the app doesn't
   know fails the check. If a pull request for the same names is still open, take names further down the list.
3. **Branch**: create a new branch from `main` named for you and the batch:
   `chatgpt/<what>-<yyyy-mm-dd>`, `grok/<what>-<yyyy-mm-dd>` or `gemini/<what>-<yyyy-mm-dd>`,
   for example `chatgpt/story-art-2026-12-14`. One batch per branch.
4. **Pull request**: open one pull request from your branch into `main`, titled for the batch
   ("Story pictures: 6 Greek myths"). List the files in its description. Don't merge it; Will does.
5. **Check it**: after saving, open each file on the branch and make sure it isn't empty. If the "Drop-ins"
   check fails, it leaves a comment on the pull request saying what to fix. Fix it on the same branch.
6. **Can't save to GitHub?** Give Will the files as downloads with the exact names, or a zip. He can upload them
   on github.com (Add file, Upload files) into the same folder on a new branch.
7. Australian spelling. No real living person's likeness. No words, letters, signatures or watermarks inside
   pictures. Sacred stories of living religions are told with respect, never as superstition.

## 2. Where everything goes

Pictures go in `incoming/`. Save PNG, JPEG or WebP at the shape shown (any size from 60% of it upwards; bigger is
fine). After the merge GitHub crops and resizes it, converts it to WebP and moves it into the app's folder.

| What | Save to | Shape and size | Who |
|---|---|---|---|
| Story pictures | `incoming/story-art/<story-id>.png` | 1200×675 landscape (16:9) | ChatGPT, Gemini |
| Region tiles | `incoming/region-art/<region-id>.png` | 1024×1024 square | ChatGPT, Gemini |
| Echoes pictures | `incoming/echo-art/<echo-id>.png` | 1200×675 landscape | ChatGPT, Gemini |
| Continent tiles | `incoming/continent-art/<continent-id>.png` | 1024×1024 square | ChatGPT, Gemini |
| Sacred text headers | `incoming/text-art/<text-id>.png` | 1200×900 (4:3) | ChatGPT, Gemini |
| Prometheus comic panels | `incoming/comic-art/prometheus-<01 to 08>.png` | 1200×900 (4:3), no words or speech bubbles | ChatGPT, Gemini |
| Constellation pictures | `incoming/constellation-art/<constellation-id>.png` | 1024×1024 square | ChatGPT, Gemini |
| Star chart drawings | `incoming/constellation-drawing/<constellation-id>.png` | 1024×1024, **transparent background, PNG** | ChatGPT |
| Star sign drawings | `incoming/zodiac-drawing/<sign-id>.png` | 1024×1024, **transparent background, PNG** | ChatGPT |
| Story retellings | `dropins/stories/<story-id>.md` | Markdown, 350 to 3,000 words | Grok |
| Longer retellings (replace a short one) | `dropins/longer/<story-id>.md` | Markdown, 500 to 3,000 words | Grok |
| Echoes essays | `dropins/echoes/<echo-id>.md` | Markdown, 450 to 800 words | Grok |

A retelling saved as `dropins/stories/<story-id>.md` turns that story's "Soon" label into a "Read" link the
moment it is merged. A story that already has text keeps its own.

A story whose text is short (the names under "Longer retellings" in WANTED.md) can be replaced: save the fuller
retelling as `dropins/longer/<story-id>.md` and the app reads it instead of the short one. An Echoes page with no
essay (names under "Echoes essays") takes one from `dropins/echoes/<echo-id>.md`, written like a retelling: the
shared story told across cultures, one culture after another, with what they share and where they differ.

The full set of ready prompts for the current gaps is in `docs/prompts/fill-2026-12-17.md`.

Files up to 12 MB for pictures and 60 KB for a retelling.

### Picture style

- **Myth pictures (stories, regions, echoes, continents):** painted, grown-up, like a plate from an old atlas
  or a museum book: warm ink linework, muted colour washes (ochre, umber, oxblood, slate blue, gold), parchment
  tones. Draw from the culture's own art and dress. One clear scene that reads on a phone. Dramatic but not
  gory.
- **Sacred text headers:** a respectful still life: the book or scroll, its script, the place it is read. No
  faces of holy figures (never draw the Prophet Muhammad).
- **Constellation pictures:** the constellation's myth as a night-sky painting, deep blue and gold.
- **Star chart drawings and star sign drawings:** the figure alone in fine sepia line-and-wash, like an
  engraving in an old star atlas, centred, on a fully transparent background, no stars, no frame.

### Retellings (Markdown)

```markdown
# Persephone and Demeter

*Greek. Retold from the Homeric Hymn to Demeter and Ovid, Metamorphoses 5.*

The first paragraph starts here...

## A section heading

More paragraphs...
```

- Line 1: `# ` and the story's title from `js/data-myths.js`. Line 2 blank. Line 3: one italic line naming the
  people and the sources. Then paragraphs, with two to six `## ` section headings.
- 350 to 900 words is right for most; an epic may run to 3,000. Plain, warm storytelling English for an adult
  reader. The reader shows headings, paragraphs, `> ` quotes, **bold** and *italics* only: no lists, tables,
  links, HTML or emoji.
- Stay faithful to the real sources and tellings. Where they differ, follow the best known and mention the main
  variant in one sentence. Don't invent episodes, prayers or rituals. Keep violence brief and not graphic.

## 3. What happens next

1. You save to a branch and open a pull request. The **Drop-ins** check runs within a minute or two.
2. Red: the comment on the pull request lists each problem and ends with a message to paste back to you.
3. Green: Will merges when he is ready.
4. After the merge, GitHub converts the pictures, rebuilds `dropins/manifest.json` and `dropins/WANTED.md`,
   commits them to `main` and publishes. The new pictures and stories are live a few minutes later.

---

## 4. Ready-made prompts (for Will to paste)

Each prompt says exactly where to save. Grok prompts come in a set of four; paste them one after another in the
same Grok chat, waiting for each to finish.

### ChatGPT: six story pictures

```text
You are adding art to my app Vellum (GitHub repo woeman/vellum). First read the guide at https://raw.githubusercontent.com/woeman/vellum/main/AI-GUIDE.md and follow it exactly.
Then open https://raw.githubusercontent.com/woeman/vellum/main/dropins/WANTED.md and take the first 6 names under "Story pictures". For each, find its title and summary in https://raw.githubusercontent.com/woeman/vellum/main/js/data-myths.js and paint one landscape picture (1536x864 or 1200x675), in the guide's myth picture style, showing the story's most famous moment.
Save them to the repo: branch chatgpt/story-art-<today's date as yyyy-mm-dd> (create it from main), files incoming/story-art/<name>.png using the exact names. Open a pull request into main titled "Story pictures: <the 6 names>". Don't touch any other file.
If you can't save to GitHub, give me all 6 as one zip with the same file names.
At the end, list each file with its size and confirm none is empty.
```

Swap "Story pictures" and `incoming/story-art/` for any other row of the table to do another kind, for example
"Constellation pictures" and `incoming/constellation-art/`, square 1024x1024.

### ChatGPT: six star chart drawings

```text
Read https://raw.githubusercontent.com/woeman/vellum/main/AI-GUIDE.md and follow it exactly. Open https://raw.githubusercontent.com/woeman/vellum/main/dropins/WANTED.md and take the first 6 names under "Star chart drawings". For each constellation (its figure and myth are in https://raw.githubusercontent.com/woeman/vellum/main/js/data-heavens.js), draw the figure alone in fine sepia line-and-wash like an engraving in an old star atlas, centred, 1024x1024 PNG with a fully transparent background, no stars, no frame, no words.
Save to branch chatgpt/star-drawings-<yyyy-mm-dd> (from main) as incoming/constellation-drawing/<name>.png, and open a pull request into main titled "Star chart drawings: <the 6 names>". Don't touch any other file. Check each PNG really has a transparent background before saving.
If you can't save to GitHub, give me one zip with the same file names.
```

### Gemini: story pictures into Drive

Gemini can't save to GitHub, and it can't save PNGs to Drive, so it puts the pictures in one Google Doc.

```text
Make 6 pictures for my app Vellum, an almanac of old-world myths. Style for all 6: painted, grown-up, like a plate from an old atlas or a museum book: warm ink linework, muted colour washes (ochre, umber, oxblood, slate blue, gold), parchment tones. Landscape 16:9. One clear scene each, dramatic but not gory. No words, letters, signatures or watermarks.
The 6 stories (file name: what to show):
1. <name>: <title and one-line summary from WANTED.md and data-myths.js>
2. ...
Save all 6 in ONE Google Doc in my Drive, in a folder named "Vellum drop-ins", titled "Vellum story pictures <today's date>". One picture per page, and above each picture a small label line with its exact file name, for example "persephone.png".
```

Afterwards Will (or ChatGPT, given the Doc) saves each picture under its label's name into
`incoming/story-art/` on a `gemini/story-art-<date>` branch.

### Grok: four retellings prompts (a set of four)

Paste these one at a time in the same Grok chat.

```text
Prompt 1 of 4. You are writing story retellings for my app Vellum (GitHub repo woeman/vellum). Read the guide at https://raw.githubusercontent.com/woeman/vellum/main/AI-GUIDE.md, section "Retellings", and follow it exactly.
Open https://raw.githubusercontent.com/woeman/vellum/main/dropins/WANTED.md and take names 1 to 4 under "Story retellings". For each, find its title, region and summary in https://raw.githubusercontent.com/woeman/vellum/main/js/data-myths.js, then write the retelling.
Save each to branch grok/retellings-<today's date yyyy-mm-dd>-a (create it from main) as dropins/stories/<name>.md, one file per commit. Don't touch any other file. Then open a pull request into main titled "Retellings: <the 4 names>".
If you can't save to GitHub, give me each file in its own code block with its path above it.
At the end, list each path with its word count.
```

```text
Prompt 2 of 4. Same rules as prompt 1. Take names 5 to 8 under "Story retellings" in WANTED.md. Save to branch grok/retellings-<today's date>-b (from main) as dropins/stories/<name>.md and open its own pull request.
```

```text
Prompt 3 of 4. Same rules as prompt 1. Take names 9 to 12 under "Story retellings" in WANTED.md. Save to branch grok/retellings-<today's date>-c (from main) as dropins/stories/<name>.md and open its own pull request.
```

```text
Prompt 4 of 4. Same rules as prompt 1. Take names 13 to 16 under "Story retellings" in WANTED.md. Save to branch grok/retellings-<today's date>-d (from main) as dropins/stories/<name>.md and open its own pull request.
```

### Auditing (any AI)

```text
Audit my app Vellum (GitHub repo woeman/vellum, live at https://woeman.github.io/vellum/). Read https://raw.githubusercontent.com/woeman/vellum/main/AI-GUIDE.md and https://raw.githubusercontent.com/woeman/vellum/main/dropins/WANTED.md. Tell me: what is still missing, which kinds matter most for a reader, and the next three batches to ask for, each as a ready prompt that follows the guide. Don't change any files.
```

---

## 5. For Claude (code changes)

The folders, sizes and id lists live in `dropins/slots.json`; the check, the conversion and the wanted list are
`tools/dropins.mjs`; the app reads `dropins/manifest.json` through `dropins/dropins.js`; GitHub runs it all from
`.github/workflows/dropins.yml`. To add a new kind of drop-in, add a slot there and, if the app doesn't already
read the folder by id, wire it in the app.
