import sys, re, json, glob, html
sys.path.insert(0, "/home/claude/build")
from common import *
D = sys.argv[1]
books = {}; missing = []
for f in sorted(glob.glob(D + "/rv*.html")):
    src = open(f, encoding="utf-8").read()
    m = re.match(r".*/rv(\d\d)\.(\d\d\d)\.html", f); b, h = int(m.group(1)), int(m.group(2))
    verses = []
    for blk in re.split(r"<a id='rv\d\d\.\d\d\d\.(\d\d)'/>", src)[1:]:
        pass
    segs = re.split(r"<a id='rv\d\d\.\d\d\d\.(\d+)'/>", src)
    for i in range(1, len(segs), 2):
        n, body = int(segs[i]), segs[i+1]
        en = re.search(r'<p class="en">(.*?)</p>', body, re.S)
        hn = re.search(r'<p class="hn">(.*?)</p>', body, re.S)
        e = "\n".join(clean(x) for x in html.unescape(re.sub(r"<[^>]+>", " ", en.group(1))).split("\n") if x.strip()) if en else ""
        t = re.sub(r"<br\s*/?>", " / ", hn.group(1)) if hn else ""
        t = clean(html.unescape(re.sub(r"<[^>]+>", " ", t))).replace(" / ", "\n").strip(" /|")
        t = re.sub(r"\s*\|\|?\s*$", "", t.replace(" |\n", "\n").replace(" ||", "")).strip()
        if not e:
            missing.append(f"{b}.{h}.{n}"); e = "(Griffith gives no English for this verse.)"
        if e[:4].isupper(): e = e[0] + e[1:].split(" ", 1)[0].lower() + (" " + e.split(" ", 1)[1] if " " in e else "")
        verses.append([n, e, t])
    assert [v[0] for v in verses] == list(range(1, len(verses)+1)), f
    books.setdefault(b, []).append({"n": h, "v": verses})
total = 0; cat = []
for b in range(1, 11):
    chs = sorted(books[b], key=lambda c: c["n"])
    assert [c["n"] for c in chs] == list(range(1, len(chs)+1))
    total += sum(len(c["v"]) for c in chs)
    write_book("vedas", "rigveda", f"mandala-{b}", chs)
    cat.append({"id": f"mandala-{b}", "name": f"Mandala {b}", "ch": len(chs), "vc": [len(c["v"]) for c in chs]})
print("hymns", sum(len(v) for v in books.values()), "verses", total, "no english", len(missing), missing[:20])
json.dump([{"shelf": "", "name": "", "books": cat}], open("/home/claude/build/cat-rv.json", "w"))
