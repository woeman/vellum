import sys, re, json, html
sys.path.insert(0, "/home/claude/build")
from common import *
D = "/home/claude/src/mb/sacred_obsidian_vault/shi/kj/"
idx = open(D + "index.md").read()
secs = [(f, html.unescape(t)) for f, t in re.findall(r'href="(kj\d+)\.htm"[^>]*>([^<]+)', idx) if t.startswith("Section ")]
vols = [[], [], []]; v = 0
for f, t in secs:
    title = re.split(r"[—.-]\s*", t.split(" ", 1)[1], 1)[-1].strip() if "—" not in t else t.split("—", 1)[1].strip()
    if "Jim-mu" in title and v == 0 and "Emperor" in title: v = 1
    if "Nin-toku" in title and v == 1: v = 2
    paras = []
    for k, x in st_blocks(D + f + ".md", sep=""):
        if k == "h": continue
        x = re.sub(r"\s*\[\d+\]", "", x); x = re.sub(r"\s+([,.;:!?)])", r"\1", x)
        paras.append(x)
    assert paras, f
    vols[v].append({"n": len(sum(vols, [])) + 1, "t": title, "v": [[i+1, p] for i, p in enumerate(paras)]})
names = ["Volume I: The age of the gods", "Volume II: From Jimmu to Ōjin", "Volume III: From Nintoku to Suiko"]
ids = ["volume-1", "volume-2", "volume-3"]
cat = []
for i in range(3):
    print(ids[i], len(vols[i]), vols[i][0]["t"], "->", vols[i][-1]["t"])
    write_book("kojiki", "chamberlain", ids[i], vols[i])
    cat.append({"id": ids[i], "name": names[i], "ch": len(vols[i]), "labels": [str(c["n"]) for c in vols[i]], "vc": [len(c["v"]) for c in vols[i]]})
json.dump([{"shelf": "", "name": "", "books": cat}], open("/home/claude/build/cat-kojiki.json", "w"))
