import json, os, re, unicodedata
OUT = "/home/claude/vellum/texts"
CAT = {}   # text id -> {"works": [...], "notes": ...}

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def clean(s):
    s = s.replace("\r", "")
    s = re.sub(r"[ \t]*\n[ \t]*", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s

def write_book(text_id, work_id, book_id, chapters):
    """chapters: list of {"n": label, "t": optional title, "v": [[label, text, (orig)]]}"""
    d = os.path.join(OUT, text_id, work_id)
    os.makedirs(d, exist_ok=True)
    for c in chapters:
        assert c["v"], (text_id, book_id, c.get("n"))
        for v in c["v"]:
            assert v[1].strip(), (text_id, book_id, c.get("n"), v)
    p = os.path.join(d, book_id + ".json")
    with open(p, "w", encoding="utf-8") as f:
        json.dump({"c": chapters}, f, ensure_ascii=False, separators=(",", ":"))
    return os.path.getsize(p)

from bs4 import BeautifulSoup, NavigableString
def st_blocks(path, keep_br=False, sep=" "):
    """Main body of a sacred-texts.com page as [(kind, text)], kind in h/p. Drops page numbers,
    footnote markers and footnotes, and joins '[paragraph continues]' paragraphs to the one before."""
    raw = open(path, encoding="utf-8", errors="replace").read()
    raw = re.split(r'<h3[^>]*>\s*Footnotes\s*</h3>', raw, flags=re.I)[0]
    soup = BeautifulSoup(raw, "lxml")
    for a in soup.find_all("a"):
        nm = a.get("name", "") or ""; hr = a.get("href", "") or ""
        if nm.startswith("page_") or nm.startswith("fr_") or hr.startswith("#fn_"):
            a.decompose()
    for f in soup.find_all("font", attrs={"color": re.compile("green", re.I)}):
        f.decompose()
    for x in soup.select("div.filenav, hr, img"):
        x.decompose()
    if keep_br:
        for br in soup.find_all("br"): br.replace_with("\u23ce")
    out = []
    for el in soup.find_all(["h1", "h2", "h3", "h4", "h5", "p", "blockquote"]):
        if el.find_parent(["p", "blockquote"]) is not None and el.name == "p": continue
        cont = el.find("span", class_="contnote")
        if cont: cont.decompose()
        txt = el.get_text(sep)
        txt = re.sub(r"\[paragraph continues\]", "", txt)
        txt = clean(txt.replace("\xa0", " "))
        if keep_br: txt = re.sub(r"\s*\u23ce\s*", "\n", txt).strip()
        if not txt: continue
        kind = "h" if el.name[0] == "h" else "p"
        if cont is not None and out and out[-1][0] == "p":
            out[-1] = ("p", out[-1][1] + " " + txt); continue
        out.append((kind, txt))
    return out
