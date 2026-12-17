import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
D = sys.argv[1]
NAMES = ["The Grief of Arjuna","The Way of Knowledge","The Way of Action","Knowledge and Renunciation of Action","The Way of Renunciation","The Way of Meditation","Knowledge and Realisation","The Imperishable Brahman","The Royal Secret","Divine Glories","The Vision of the Universal Form","The Way of Devotion","The Field and its Knower","The Three Gunas","The Supreme Person","The Divine and the Demoniac","The Three Kinds of Faith","Liberation through Renunciation"]
chs = []; tot = 0
for k in range(18):
    bl = st_blocks(f"{D}/sbg{k+6:02d}.md")
    vs = []; started = False
    for kind, t in bl:
        if kind == "h":
            if re.search(r"CHAPTER", t): started = True
            continue
        if not started: continue
        if re.match(r"^Next:", t): break
        m = re.match(r"^(\d+)(?:\s*[-–]\s*(\d+))?\.\s+(.*)", t)
        if m:
            a, b = int(m.group(1)), int(m.group(2) or m.group(1))
            vs.append([f"{a}–{b}" if b != a else a, m.group(3)]); tot += b - a + 1
        elif re.search(r"said:$", t) or not vs or not isinstance(vs[-1][0], (int,)) and vs[-1][0] == "":
            vs.append(["", t])
        else:
            vs[-1][1] += " " + t
    if k == 0:
        for v in vs:
            if v[0] == 27: v[0] = "27–28"
    last = vs[-1]
    m = re.search(r"\s*(Thus in the Srimad.*|The end of .*|Here the Bhagavad.*)$", last[1])
    if m:
        last[1] = last[1][:m.start()].rstrip(); vs.append(["", m.group(1).replace(" .", ".").strip()])
    nums = []
    for v in vs:
        if v[0] != "":
            a = int(str(v[0]).split("–")[0]); nums.append(a)
    assert nums[0] == 1 and nums == sorted(nums), (k, nums[:5])
    chs.append({"n": k+1, "t": NAMES[k], "v": vs})
print("verses", tot)
write_book("gita", "swarupananda", "gita", chs)
json.dump([{"shelf":"","name":"","books":[{"id":"gita","name":"The Bhagavad Gita","ch":18,"vc":[sum(1 for v in c["v"] if v[0]!="") for c in chs]}]}], open("/home/claude/build/cat-gita.json","w"))
for c in chs: print(c["n"], len(c["v"]), c["v"][-1][1][-90:])
