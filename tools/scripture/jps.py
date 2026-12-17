import sys, glob, json, yaml
sys.path.insert(0, "/home/claude/build")
from common import *
R = sys.argv[1]
books = {b["data"]["osis"]: b["data"] for b in yaml.safe_load(open(R + "/tanakh-02-books.yml"))}
G = [("Torah (Teaching)", "The Five Books of Moses", "Gen Exod Lev Num Deut"),
     ("Nevi'im (Prophets)", "Former Prophets", "Josh Judg 1Sam 2Sam 1Kgs 2Kgs"),
     ("Nevi'im (Prophets)", "Latter Prophets", "Isa Jer Ezek"),
     ("Nevi'im (Prophets)", "The Twelve", "Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal"),
     ("Ketuvim (Writings)", "Poetry & Wisdom", "Ps Prov Job"),
     ("Ketuvim (Writings)", "The Five Scrolls", "Song Ruth Lam Eccl Esth"),
     ("Ketuvim (Writings)", "History & Vision", "Dan Ezra Neh 1Chr 2Chr")]
files = {f.split("-verses-")[1].split("-", 1)[1][:-4]: f for f in glob.glob(R + "/tanakh-05-verses-*.yml")}
cat = []; total = 0
for shelf, g, osises in G:
    cat.append({"shelf": shelf, "name": g, "books": []})
    for o in osises.split():
        b = books[o]
        vs = [x["data"] for x in yaml.load(open(files[o], encoding="utf-8"), Loader=yaml.CSafeLoader)]
        chs = {}
        for v in vs:
            chs.setdefault(v["chapter"], []).append([v["verse"], clean(v["text"]), clean(v["original"])])
        out = []
        for c in sorted(chs):
            arr = sorted(chs[c], key=lambda x: x[0])
            assert [x[0] for x in arr] == list(range(1, len(arr) + 1)), (o, c)
            out.append({"n": c, "v": arr}); total += len(arr)
        assert len(out) == b["chapterCount"], o
        name = b["name"]
        if shelf.startswith("Torah"):
            name = f'{b["transliteratedName"]} / {name}'
        bid = slug(b["name"])
        write_book("tanakh", "jps1917", bid, out)
        cat[-1]["books"].append({"id": bid, "name": name, "he": b["hebrewName"], "ch": len(out), "vc": [len(c["v"]) for c in out]})
print("verses", total)
json.dump(cat, open("/home/claude/build/cat-jps.json", "w"), ensure_ascii=False)
