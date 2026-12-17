# Status: Humbaba bestiary page prototype

*Added 17 December 2026 by Agorabot (Grok) at Will Turton's request, on branch `grok/humbaba-prototype-2026-12-17`.*

## What this is

A single, self-contained fact page for one Agora champion, Humbaba, as a prototype for future per-creature pages in Vellum.

| File | What it is |
|---|---|
| `bestiary/humbaba.html` | The page. Inline CSS uses Vellum's palette and IM Fell fonts, with the masthead and ❦ rule. It has three parts: (I) the surviving tradition (Sumerian Huwawa, Old Babylonian, Standard Babylonian Tablet V with its Neo-Assyrian, Neo-Babylonian and Late Babylonian manuscripts, and a note on the Hittite version); (II) how Agora portrays him (card art, chronicle plates, the 3D model, the Meshy prompt, the champion's numbers and the verbatim `data.js` entry); (III) a clearly labelled interpretation of what the game ties to him. It ends with four checked sources. |
| `art/prompts/humbaba-portrait-chatgpt.txt`, `humbaba-portrait-gemini.txt` | Prompts for a card-style portrait (4:5) |
| `art/prompts/humbaba-cedar-forest-chatgpt.txt`, `humbaba-cedar-forest-gemini.txt` | Prompts for the Cedar Forest encounter scene (16:9) |

The page embeds Agora's model with `<model-viewer>` (v4.0.0, from Google's CDN). The model loads from https://woeman.github.io/Agora/bestiary/models/humbaba.glb, which is served with `Access-Control-Allow-Origin: *`. The card art and the three chronicle plates are linked from Agora's Pages site, not copied.

Expected URL once merged to `main`: https://woeman.github.io/vellum/bestiary/humbaba.html

## Pending

- [ ] Paint the two plates from the prompts. Then replace the two `.slot` placeholders (marked `ART SLOT 1` and `ART SLOT 2` in HTML comments) with `<img>` tags. The image destination folder is still to be decided; the comments suggest `art/bestiary/`.
- [ ] Link the page from the app. That means a Myths entry or a link from `#/myths/mesopotamian`. It needs a change to `js/` or `index.html`, which is Claude's lane under AI-GUIDE.md, so this prototype doesn't do it.
- [ ] Agora's `vellumLink` currently points Humbaba at `#/myths/mesopotamian`. Pointing it at this page would need a change in the Agora repo, which is not touched here.
- [ ] The game numbers are a snapshot of Agora `main` on 17 December 2026 and will drift with balance passes.
- [ ] The Drop-ins check will probably flag this branch, because AI-GUIDE.md limits `grok/` branches to the drop-in folders, and these files sit outside them by request.
