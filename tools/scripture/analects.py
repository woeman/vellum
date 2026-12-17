import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
L = open("/home/claude/src/4094.txt", encoding="utf-8", errors="replace").read().replace("\r", "").split("\n")
L = L[432:]
cjk = re.compile(r"[\u3000-\u9fff\uff00-\uffef]")
eng = [l for l in L if not cjk.search(l)]
t = "\n".join(eng)
t = t[:t.find("End of this Project Gutenberg")]
books = re.split(r"\n?BOOK ([IVXL]+)\.\s+(.+)\n", "\n" + t)
roman = lambda s: sum({'I':1,'V':5,'X':10,'L':50}[c] * (-1 if i+1 < len(s) and {'I':1,'V':5,'X':10,'L':50}[c] < {'I':1,'V':5,'X':10,'L':50}[s[i+1]] else 1) for i, c in enumerate(s))
chs = []
for i in range(1, len(books), 3):
    title = books[i+1].strip().rstrip(".").title()
    body = clean(books[i+2].replace("--", "—"))
    parts = re.split(r"\s*CHAP(?:TER|\.)?\s+([IVXL]+)\.?\s+", " " + body)
    vs = []
    for j in range(1, len(parts), 2):
        n = roman(parts[j]); txt = parts[j+1].strip()
        if vs and n != vs[-1][0] + 1: print("fix", i, vs[-1][0], n); n = vs[-1][0] + 1
        txt = re.sub(r"(?<=[.'?!:;,)])\s+(\d{1,2})\.\s+", r"\n", txt)  # sub-sections become line breaks
        txt = re.sub(r"^1\.\s+", "", txt)
        vs.append([n, txt])
    assert [v[0] for v in vs] == list(range(1, len(vs)+1)), (i, [v[0] for v in vs])
    chs.append({"n": len(chs)+1, "t": title, "v": vs})
print(len(chs), sum(len(c["v"]) for c in chs))
print(chs[0]["v"][0], chs[19]["v"][-1][1][-150:])
write_book("confucian", "analects", "analects", chs)
json.dump([{"shelf":"The Four Books","name":"","books":[{"id":"analects","name":"Analects","ch":20,"vc":[len(c["v"]) for c in chs]}]}], open("/home/claude/build/cat-analects.json","w"))
