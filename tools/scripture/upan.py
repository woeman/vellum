import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
L = open("/home/claude/src/3283.txt", encoding="utf-8", errors="replace").read().replace("\r", "").split("\n")
ROM = {'I':1,'V':5,'X':10,'L':50}
def r2i(r): return sum(ROM[c]*(-1 if i+1<len(r) and ROM[c]<ROM[r[i+1]] else 1) for i,c in enumerate(r))
regions = [("isa", "Isha Upanishad", 309, 580), ("katha", "Katha Upanishad", 657, 2098), ("kena", "Kena Upanishad", 2105, 2590)]
cat = []
def short(p): return max(len(l) for l in p) <= 67
for bid, name, a, b in regions:
    seg = L[a:b-1]
    parts = []; cur = None; verse = None; mode = None
    paras = []; buf = []
    for l in seg + [""]:
        if l.strip(): buf.append(l.rstrip())
        elif buf: paras.append(buf); buf = []
    for p in paras:
        s = " ".join(x.strip() for x in p)
        if len(p) == 1 and re.match(r"^Part \w+$", s):
            if cur is not None and cur.get("auto") and all(v[0] == "" for v in cur["v"]):
                cur.pop("auto"); continue
            cur = {"n": len(parts)+1, "v": []}; parts.append(cur); continue
        if cur is None:
            cur = {"n": 1, "v": [], "auto": 1}; parts.append(cur)
        if len(p) == 1 and re.match(r"^[IVXL]+$", s):
            verse = [r2i(s), ""]; cur["v"].append(verse); mode = "v"; continue
        if s.upper() == "PEACE CHANT" or s.endswith("Upanishad"):
            verse = ["", ""]; cur["v"].append(verse); mode = "v"; continue
        if not short(p): mode = "c"; continue
        if mode == "v" and verse is not None and (not verse[1] or verse[0] == "" or re.match(r"^OM!", s)):
            verse[1] = (verse[1] + "\n" + clean(" ".join(p))).strip() if verse[1] else clean(" ".join(p))
    for c in parts:
        c.pop("auto", None)
        c["v"] = [v for v in c["v"] if v[1]]
    if len(parts) == 1: parts[0]["t"] = name
    else:
        for c in parts: c["t"] = ["Part One","Part Two","Part Three","Part Four","Part Five","Part Six"][c["n"]-1]
    print(bid, [(c["n"], len(c["v"]), [v[0] for v in c["v"]][-1]) for c in parts])
    write_book("vedas", "paramananda", bid, parts)
    cat.append({"id": bid, "name": name, "ch": len(parts), "vc": [len(c["v"]) for c in parts]})
json.dump([{"shelf":"","name":"","books":cat}], open("/home/claude/build/cat-upan.json","w"))
