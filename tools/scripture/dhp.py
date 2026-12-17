import sys, re, json
sys.path.insert(0, "/home/claude/build")
from common import *
t = open("/home/claude/src/2017.txt", encoding="utf-8", errors="replace").read().replace("\r", "")
t = t[t.index("Chapter I. The Twin-Verses"):]
end = t.find("End of the Project Gutenberg"); t = t[:end] if end > 0 else t
parts = re.split(r"\nChapter ([IVXL]+)\. (.+)\n", "\n" + t)
chs = []
for i in range(1, len(parts), 3):
    title = parts[i+1].strip().rstrip(".")
    body = parts[i+2]
    vs = []
    for para in re.split(r"\n\s*\n", body):
        para = clean(para.replace("--", "—"))
        if not para: continue
        m = re.match(r"^(\d+)((?:,\s*\d+)*)\.\s+(.*)", para)
        if m:
            ns = [int(m.group(1))] + [int(x) for x in re.findall(r"\d+", m.group(2))]
            vs.append([ns[0] if len(ns) == 1 else f"{ns[0]}–{ns[-1]}", m.group(3)])
        elif vs and not para.isupper(): vs[-1][1] += " " + para
    chs.append({"n": len(chs)+1, "t": title, "v": vs})
nums = []
for c in chs:
    for v in c["v"]:
        a, b = (int(x) for x in str(v[0]).split("–")) if "–" in str(v[0]) else (v[0], v[0])
        nums += list(range(a, b+1))
print(len(chs), len(nums), nums == list(range(1, 424)))
print(chs[-1]["v"][-1][1][-200:])
write_book("tipitaka", "dhammapada", "dhammapada", chs)
json.dump([{"shelf":"Sutta Pitaka · Khuddaka Nikaya","name":"","books":[{"id":"dhammapada","name":"Dhammapada","ch":26,"vc":[len(c["v"]) for c in chs]}]}], open("/home/claude/build/cat-dhp.json","w"))
