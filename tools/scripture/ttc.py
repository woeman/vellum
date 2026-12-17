import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
t = open("/home/claude/src/216.txt", encoding="utf-8", errors="replace").read().replace("\r", "")
t = t[t.index("Ch. 1. 1."):]
e = t.find("End of the Project Gutenberg"); t = t[:e] if e > 0 else t
paras = [p for p in re.split(r"\n\s*\n", t) if p.strip()]
def fmt(p):
    lines = p.split("\n")
    if all(l.startswith("   ") or not l.strip() for l in lines):
        return "\n".join(l.strip() for l in lines if l.strip())
    return clean(p.replace("--", "—"))
chs = []; cur = None; pending = None
i = 0
while i < len(paras):
    p = paras[i].strip("\n"); s = p.strip()
    s2 = re.sub(r"^Ch\.\s*", "", s)
    m2 = re.match(r"^(\d+)\.\s+(\d+)\.\s*(.*)$", s2, re.S)
    m1 = re.match(r"^(\d+)\.\s*$", s2)
    mt = re.match(r"^(\d+)\.\s+(.*)$", s2, re.S)
    exp = len(chs) + 1
    if m2 and int(m2.group(1)) == exp and int(m2.group(2)) == 1:
        cur = {"n": exp, "v": []}; chs.append(cur)
        body = m2.group(3); vs = [1, fmt(body)] if body.strip() else [1, ""]
        cur["v"].append(vs)
    elif m1 and int(m1.group(1)) == exp and i+1 < len(paras) and re.match(r"^\s*1\.", paras[i+1]):
        cur = {"n": exp, "v": []}; chs.append(cur)
    elif m1 and cur and int(m1.group(1)) == (cur["v"][-1][0] + 1 if cur["v"] else 1):
        cur["v"].append([int(m1.group(1)), ""])
    elif m1 and int(m1.group(1)) == exp:
        cur = {"n": exp, "v": [[1, ""]]}; chs.append(cur)
    elif mt and cur and int(mt.group(1)) == (cur["v"][-1][0] + 1 if cur["v"] else 1):
        cur["v"].append([int(mt.group(1)), fmt(mt.group(2))])
    elif mt and int(mt.group(1)) == exp and cur and cur["v"]:
        # chapter with no numbered sections
        cur = {"n": exp, "v": [[1, fmt(mt.group(2))]]}; chs.append(cur)
    else:
        if s.upper() == s and len(s) < 60 and not re.search(r"[a-z]", s):
            pass
        elif cur and cur["v"]:
            add = fmt(p); v = cur["v"][-1]
            v[1] = (v[1] + ("\n" if "\n" in add or "\n" in v[1] or not v[1] else " ") + add).strip("\n") if v[1] else add
        else:
            print("ORPHAN", s[:80])
    i += 1
print(len(chs), [c["n"] for c in chs if not all(v[1] for v in c["v"])][:10])
print(chs[-1]["v"][-1][1][-200:])
write_book("taoteching", "legge", "tao-te-ching", chs)
json.dump([{"shelf":"","name":"","books":[{"id":"tao-te-ching","name":"Tao Te Ching","ch":len(chs),"vc":[len(c["v"]) for c in chs]}]}], open("/home/claude/build/cat-ttc.json","w"))
