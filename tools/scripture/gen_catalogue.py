import json, re, os
B = "/home/claude/build/"
L = lambda f: json.load(open(B + f))
def qname(n):
    m = re.match(r"^(.*?) \((.*)\)$", n)
    if not m: return n
    a, b = m.group(1), m.group(2).split(",")[0].strip().rstrip("(").strip()
    b = re.sub(r"\s*\(God\)\s*", "", b)
    b = " ".join(w if i == 0 else (w.lower() if w in ("Of", "The", "In", "To", "Is", "A", "And", "That", "Who") else w) for i, w in enumerate(b.split()))
    return a if b.lower() == a.lower() else f"{a} ({b})"
def books(cat, w, cu, vu, rename=None):
    out = []
    for g in cat:
        bs = []
        for b in g["books"]:
            x = {"w": w, "id": b["id"], "name": rename(b["name"]) if rename else b["name"], "ch": b["ch"], "vc": b["vc"]}
            if b.get("labels"): x["labels"] = b["labels"]
            if cu: x["cu"] = cu
            if vu is not None: x["vu"] = vu
            bs.append(x)
        out.append({"shelf": g.get("shelf", ""), "name": g.get("name", ""), "books": bs})
    return out
GUT = "https://www.gutenberg.org/ebooks/"
ST = "https://sacred-texts.com/"
PD = "Public domain: first published before 1929, and the translator died more than 70 years ago."
S = {}
S["bible"] = {
  "works": {"kjv": {"title": "King James Version", "by": "Translated by order of King James I", "year": "1611 (standard 1769 text)", "src": "Project Gutenberg eBook 10", "url": GUT + "10", "pd": "Public domain in Australia, the US and most countries. (In the UK the Crown still controls printing of this version.)"}},
  "groups": books(L("cat-kjv.json"), "kjv", "Chapter", "Verse"),
  "missing": "The seven deuterocanonical books of Catholic Bibles (such as Tobit and 1–2 Maccabees) and the further books of Orthodox Bibles are not here yet.",
  "start": [["Genesis 1", "kjv/genesis/1"], ["Psalm 23", "kjv/psalms/23"], ["John 1", "kjv/john/1"]]}
jps = L("cat-jps.json")
S["tanakh"] = {
  "works": {"jps1917": {"title": "The Holy Scriptures (JPS 1917)", "by": "Jewish Publication Society of America", "year": "1917", "src": "Sefaria, by way of the realm-tanakh data on GitHub; Hebrew from tanach.us (Westminster Leningrad Codex)", "url": "https://www.sefaria.org/texts/Tanakh", "pd": "Public domain: the JPS 1917 English was published in 1917, and the Leningrad Codex transcription is public domain.", "orig": {"lang": "he", "dir": "rtl", "label": "Hebrew"}}},
  "groups": books(jps, "jps1917", "Chapter", "Verse"),
  "missing": "Verse numbers follow the Hebrew Bible, so in Psalms a heading often counts as verse 1, one ahead of most English Bibles.",
  "start": [["Bereshit (Genesis) 1", "jps1917/genesis/1"], ["Psalm 23", "jps1917/psalms/23"], ["Ruth 1", "jps1917/ruth/1"]]}
q = L("cat-quran.json")
S["quran"] = {
  "works": {"pickthall": {"title": "The Meaning of the Glorious Koran", "by": "Marmaduke Pickthall", "year": "1930", "src": "Project Gutenberg eBook 16955 (Three Translations of the Koran)", "url": GUT + "16955", "pd": "Public domain: Pickthall died in 1936, and the translation came out of US copyright in 2026."}},
  "groups": [{"shelf": "", "name": "The 114 surahs", "books": [dict(x, name=f"{i+1}. {x['name']}") for i, x in enumerate(books(q, "pickthall", "Surah", "Ayah", qname)[0]["books"])]}],
  "missing": "Pickthall gives the meaning in English; Muslims hold that only the Arabic is the Quran itself. The Arabic text is not here yet.",
  "start": [["Al-Fatiha (The Opening)", "pickthall/1"], ["Al-Ikhlas (Sincerity)", "pickthall/112"], ["Maryam (Mary)", "pickthall/19"]]}
for b in S["quran"]["groups"][0]["books"]: b["id"] = b["id"]
rv = books(L("cat-rv.json"), "rigveda", "Hymn", "Verse")
up = books(L("cat-upan.json"), "paramananda", "Part", "Verse")
for b in up[0]["books"]:
    if b["ch"] == 1: b.pop("cu", None)
S["vedas"] = {
  "works": {"rigveda": {"title": "The Hymns of the Rigveda", "by": "Ralph T. H. Griffith", "year": "1896 (second edition)", "src": "rvlinks, a GitHub copy of Griffith's text kept by the Cologne Sanskrit Lexicon project", "url": "https://sanskrit-lexicon.github.io/rvlinks/", "pd": PD},
            "paramananda": {"title": "The Upanishads", "by": "Swami Paramananda", "year": "1919", "src": "Project Gutenberg eBook 3283", "url": GUT + "3283", "pd": PD + " Paramananda's commentary is left out here."}},
  "groups": [{"shelf": "Rigveda", "name": "", "books": rv[0]["books"]}, {"shelf": "Upanishads", "name": "", "books": up[0]["books"]}],
  "missing": "The Samaveda, Yajurveda and Atharvaveda, and all but three Upanishads, are not here yet. The Sanskrit text is left out because the only digital copy found has an unclear licence.",
  "start": [["Rigveda 1.1, to Agni", "rigveda/mandala-1/1"], ["Rigveda 10.129, the Creation Hymn", "rigveda/mandala-10/129"], ["Isha Upanishad", "paramananda/isa"]]}
S["gita"] = {
  "works": {"swarupananda": {"title": "Srimad-Bhagavad-Gita", "by": "Swami Swarupananda", "year": "1909", "src": "sacred-texts.com", "url": ST + "hin/sbg/index.htm", "pd": PD}},
  "groups": books(L("cat-gita.json"), "swarupananda", "Chapter", "Verse"),
  "missing": "Swarupananda sometimes translates two or three verses together, so a few verse numbers come as a range (such as 4–6).",
  "start": [["Chapter 2", "swarupananda/gita/2"], ["Chapter 11, the cosmic vision", "swarupananda/gita/11"], ["Chapter 12, devotion", "swarupananda/gita/12"]]}
S["tipitaka"] = {
  "works": {"dhammapada": {"title": "The Dhammapada", "by": "F. Max Müller", "year": "1881 (Sacred Books of the East, vol. 10)", "src": "Project Gutenberg eBook 2017", "url": GUT + "2017", "pd": PD}},
  "groups": books(L("cat-dhp.json"), "dhammapada", "Chapter", "Verse"),
  "missing": "Only the Dhammapada is here. The rest of the Pali Canon, and the Mahayana sutras, are not yet. In this copy verse 128 is missing and verse 127 holds its words.",
  "start": [["The Twin-Verses", "dhammapada/dhammapada/1"], ["Happiness", "dhammapada/dhammapada/15"], ["The Way", "dhammapada/dhammapada/20"]]}
S["taoteching"] = {
  "works": {"legge": {"title": "The Tao Teh King", "by": "James Legge", "year": "1891 (Sacred Books of the East, vol. 39)", "src": "Project Gutenberg eBook 216", "url": GUT + "216", "pd": PD}},
  "groups": books(L("cat-ttc.json"), "legge", "Chapter", "Section"),
  "missing": "Legge adds words in brackets to make the sense plain; they are his, not the Chinese.",
  "start": [["Chapter 1", "legge/tao-te-ching/1"], ["Chapter 11, the use of emptiness", "legge/tao-te-ching/11"], ["Chapter 76, the soft and the hard", "legge/tao-te-ching/76"]]}
an = books(L("cat-analects.json"), "analects", "Book", "Chapter")
S["confucian"] = {
  "works": {"analects": {"title": "Confucian Analects", "by": "James Legge", "year": "1861 (The Chinese Classics, vol. 1)", "src": "Project Gutenberg eBook 4094", "url": GUT + "4094", "pd": PD}},
  "groups": an,
  "missing": "Only the Analects is here. Mencius, the Great Learning, the Doctrine of the Mean and the Five Classics are not yet.",
  "start": [["Book 1", "analects/analects/1"], ["Book 2", "analects/analects/2"], ["Book 15", "analects/analects/15"]]}
gr = books(L("cat-granth.json"), "macauliffe", "Pauri", "")
gr[0]["books"][1]["cu"] = "Hymn"
S["granth"] = {
  "works": {"macauliffe": {"title": "The Sikh Religion, vol. 1", "by": "Max Arthur Macauliffe", "year": "1909", "src": "sacred-texts.com", "url": ST + "skh/tsr1/index.htm", "pd": PD}},
  "groups": gr,
  "missing": "Only Japji Sahib and Kirtan Sohila are here, not the full 1,430 angs. Macauliffe's copy has no separate heading for pauri 27; its last lines come under pauri 26.",
  "start": [["Mul Mantar", "macauliffe/japji/mul-mantar"], ["Japji, pauri 1", "macauliffe/japji/1"], ["Kirtan Sohila", "macauliffe/sohila/1"]]}
S["avesta"] = {
  "works": {"mills": {"title": "The Zend-Avesta, part 3: the Yasna", "by": "L. H. Mills", "year": "1887 (Sacred Books of the East, vol. 31)", "src": "sacred-texts.com", "url": ST + "zor/sbe31/index.htm", "pd": PD}},
  "groups": books(L("cat-avesta.json"), "mills", "Yasna", "Verse"),
  "missing": "Only the 17 Gathas are here. The rest of the Yasna, the Visperad, Vendidad, Yashts and daily prayers are not yet. Mills adds many words in brackets; they are his.",
  "start": [["Yasna 28, the first Gatha", "mills/gathas/28"], ["Yasna 30, the two spirits", "mills/gathas/30"], ["Yasna 44, 'This I ask Thee'", "mills/gathas/44"]]}
S["kojiki"] = {
  "works": {"chamberlain": {"title": "Ko-ji-ki, or Records of Ancient Matters", "by": "Basil Hall Chamberlain", "year": "1882 (1919 reprint)", "src": "sacred-texts.com", "url": ST + "shi/kj/index.htm", "pd": PD}},
  "groups": books(L("cat-kojiki.json"), "chamberlain", "Section", "Paragraph"),
  "missing": "The Nihon Shoki is not here yet. Chamberlain put a few passages into Latin, as was usual in his day.",
  "start": [["The beginning of heaven and earth", "chamberlain/volume-1/1"], ["The Land of Hades", "chamberlain/volume-1/9"], ["The Eight-Forked Serpent", "chamberlain/volume-1/18"]]}
# links from the structure diagrams in data-texts.js to the matching book
spines = {
  "bible": {}, "tanakh": {"Samuel": "jps1917/1-samuel", "Kings": "jps1917/1-kings", "The Twelve": "jps1917/hosea", "Ezra–Nehemiah": "jps1917/ezra", "Chronicles": "jps1917/1-chronicles"},
  "vedas": {"1,028 hymns": "rigveda/mandala-1", "10 books (mandalas)": "rigveda/mandala-1", "Philosophy of Brahman and Atman": "paramananda/isa", "about 108 traditional, 13 principal": "paramananda/isa"},
  "tipitaka": {"Khuddaka Nikaya (minor, incl. Dhammapada)": "dhammapada/dhammapada"},
  "confucian": {"Analects (sayings of Confucius)": "analects/analects"},
  "granth": {"Japji Sahib": "macauliffe/japji", "Mul Mantar": "macauliffe/japji/mul-mantar", "Daily prayers": "macauliffe/sohila"},
  "avesta": {"Yasna (72 chapters, holds the Gathas)": "mills/gathas"},
  "kojiki": {"Age of the gods": "chamberlain/volume-1", "Early emperors": "chamberlain/volume-2", "Later emperors to Suiko": "chamberlain/volume-3"}}
for tid in ("bible", "tanakh"):
    for g in S[tid]["groups"]:
        for b in g["books"]:
            spines[tid].setdefault(b["name"], b["w"] + "/" + b["id"])
for k, v in spines.items(): S[k]["spines"] = v
# verse counts from the files: a range like "27–28" counts as two, unnumbered lines (speakers, colophons) as none
def count(vs):
    n = 0
    for v in vs:
        m = re.match(r"^(\d+)\s*[–-]\s*(\d+)$", str(v[0]))
        n += (int(m.group(2)) - int(m.group(1)) + 1) if m else (1 if str(v[0]) != "" else 0)
    return n or len(vs)
for tid, s in S.items():
    for g in s["groups"]:
        for b in g["books"]:
            d = json.load(open(f"/home/claude/vellum/texts/{tid}/{b['w']}/{b['id']}.json"))
            b["vc"] = [count(c["v"]) for c in d["c"]]
            b["ch"] = len(d["c"])
# sanity: every start/spine target exists
for tid, s in S.items():
    ids = {(b["w"], b["id"]) for g in s["groups"] for b in g["books"]}
    for _, ref in s["start"] + [(k, v) for k, v in s.get("spines", {}).items()]:
        w, bid = ref.split("/")[:2]
        assert (w, bid) in ids, (tid, ref)
        assert os.path.exists(f"/home/claude/vellum/texts/{tid}/{w}/{bid}.json"), (tid, ref)
hdr = """/* Sacred Texts readers: what can be read, in which public-domain translation, and how each is divided.
   Generated by tools/scripture/gen_catalogue.py from the files in texts/<text>/<translation>/<book>.json.
   Each book file is {"c": [{"n": chapter label, "t": optional title, "v": [[verse label, English, original?], ...]}]}.
   Only translations that are public domain go here; each work records its translator, year and source. */
"""
open("/home/claude/vellum/js/data-scripture.js", "w").write(hdr + "const SCRIPTURE = " + json.dumps(S, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(os.path.getsize("/home/claude/vellum/js/data-scripture.js"))
