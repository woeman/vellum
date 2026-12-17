import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
D = "/home/claude/src/mb/sacred_obsidian_vault/skh/tsr1/"
def body(f):
    out = []; infn = False
    for k, t in st_blocks(D + f, keep_br=True):
        if infn:
            if t.rstrip().endswith("]"): infn = False
            continue
        if t.startswith("["):
            if not t.rstrip().endswith("]"): infn = True
            continue
        if re.match(r"^\{(footnote )?p\. \d+\}", t):
            t = re.sub(r"^\{footnote p\. \d+\}.*", "", t)
            if not t: continue
        t = re.sub(r"\{p\. \d+\}", "", t)
        t = re.sub(r"\[\d+\]", "", t)
        t = re.sub(r"\s+([,.;:?!])", r"\1", t).replace("--", "—")
        t = "\n".join(clean(x) for x in t.split("\n") if clean(x))
        if t: out.append((k, t))
    return out
ROM = {'I':1,'V':5,'X':10,'L':50}
def r2i(r): return sum(ROM[c]*(-1 if i+1<len(r) and ROM[c]<ROM[r[i+1]] else 1) for i,c in enumerate(r))
# Japji
b = body("tsr121.md")
chs = []; cur = None; intro = []
for k, t in b:
    hh = re.sub(r"[\[\]\d.]", "", t).strip()
    if k == "h" and re.match(r"^[IVXL]+$", hh):
        cur = {"n": r2i(hh), "v": []}; chs.append(cur); continue
    if k == "h": continue
    if k == "p" and t.strip().upper() == "SLOK":
        cur = {"n": "Slok", "v": []}; chs.append(cur); continue
    if cur is None: intro.append(t)
    else: cur["v"].append(t)
for c in chs:
    c["v"] = [[i+1, x] for i, x in enumerate(c["v"])]
    if c["n"] == 26: c["t"] = "Macauliffe prints the close of pauri 27 here, under 26"
mul = {"n": "Mul Mantar", "v": [["", "There" + intro[0][5:]], ["", "Repeat His Name"], ["", intro[2] + "\n" + intro[3]]]}
japji = [mul] + chs
print("japji", [c["n"] for c in japji])
write_book("granth", "macauliffe", "japji", japji)
# Sohila
b = body("tsr124.md")
so = []; cur = None
for k, t in b:
    if k == "h": continue
    if re.match(r"^GURU [A-Z ]+, RAG [A-Z ]+$", t):
        cur = {"n": len(so)+1, "t": t.title().replace("Rag", "Rag"), "v": []}; so.append(cur); continue
    if cur: cur["v"].append(t)
for c in so: c["v"] = [[i+1, x] for i, x in enumerate(c["v"])]
print("sohila", [(c["n"], c["t"], len(c["v"])) for c in so])
write_book("granth", "macauliffe", "sohila", so)
json.dump([{"shelf":"Daily prayers (Nitnem)","name":"","books":[
  {"id":"japji","name":"Japji Sahib","ch":len(japji),"labels":[str(c["n"]) for c in japji],"vc":[len(c["v"]) for c in japji]},
  {"id":"sohila","name":"Kirtan Sohila","ch":len(so),"vc":[len(c["v"]) for c in so]}]}], open("/home/claude/build/cat-granth.json","w"))
