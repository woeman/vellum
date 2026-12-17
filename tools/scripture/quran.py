import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
src = open(sys.argv[1], encoding="utf-8", errors="replace").read().replace("\r", "")
src = src.split("*** START OF")[1].split("*** END OF")[0]
names = {int(m.group(1)): m.group(2).strip() for m in re.finditer(r"Chapter (\d+):\s*\n\s*\n\s*(.+?)\n", src)}
EXPECT = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6]
parts = re.split(r"\n(\d{1,3})\.(\d{1,3})\n", src)
sur = {}
for i in range(1, len(parts), 3):
    s, a, body = int(parts[i]), int(parts[i+1]), parts[i+2]
    # a few markers in the source are mistyped (e.g. 0.033 for 017.033): trust the running order
    if i > 1:
        ps, pa = prev
        if (s, a) != (ps, pa + 1) and (s, a) != (ps + 1, 1):
            if a == pa + 1: s = ps
            elif s == ps and str(pa + 1).startswith(str(a)): a = pa + 1   # 039.04 for 039.046
            elif a == 1: s = ps + 1
            else: raise SystemExit(f"bad marker {s}.{a} after {ps}.{pa}")
    prev = (s, a)
    m = re.search(r"\nP:(.*?)(?=\nS:|\nY:|\n-{5}|\Z)", "\n" + body, re.S)
    assert m, (s, a)
    sur.setdefault(s, []).append([a, clean(m.group(1))])
assert len(sur) == 114
books = []
for s in range(1, 115):
    vs = sur[s]
    assert [v[0] for v in vs] == list(range(1, len(vs)+1)), s
    assert len(vs) == EXPECT[s-1], (s, len(vs))
    nm = names[s]
    m = re.match(r"(.+?)\s*\((.+)\)$", nm)
    ar, en = (m.group(1), m.group(2)) if m else (nm, "")
    title = ar.title().replace("Al-", "Al-") + (f" ({en.title()})" if en else "")
    write_book("quran", "pickthall", str(s), [{"n": 1, "v": vs}])
    books.append({"id": str(s), "name": title, "ch": 1, "vc": [len(vs)]})
json.dump([{"shelf": "", "name": "", "books": books}], open("/home/claude/build/cat-quran.json", "w"))
print(sum(len(v) for v in sur.values()), books[0], books[1], books[111])
