import sys, re, json, html
sys.path.insert(0, "/home/claude/build")
from common import *
D = "/home/claude/src/mb/sacred_obsidian_vault/zor/sbe31/"
idx = open(D + "index.md").read()
files = [(f, html.unescape(t)) for f, t in re.findall(r'href="(sbe31\d+)\.htm"[^>]*>([^<]+)', idx) if t.startswith("Yasna ")]
ROM = {'I':1,'V':5,'X':10,'L':50}
def r2i(r): return sum(ROM[c]*(-1 if i+1<len(r) and ROM[c]<ROM[r[i+1]] else 1) for i,c in enumerate(r))
GATHA = {28,29,30,31,32,33,34,43,44,45,46,47,48,49,50,51,53}
chs = {}
for f, title in files:
    m = re.match(r"Yasna ([IVXL]+)\.?\s*(.*)", title); n = r2i(m.group(1))
    if f == "sbe31069": n = 64   # index mislabels Yasna LXIV as LXIX
    b = st_blocks(D + f + ".md", keep_br=True, sep="")
    if n in GATHA:
        k = next((i for i, x in enumerate(b) if x[1].strip().rstrip(".") == "Translation"), None)
        assert k is not None, f
        b = b[k+1:]
    if n not in GATHA: continue
    paras = []
    for kind, t in b:
        if kind == "h": continue
        t = "\n".join(clean(x) for x in t.split("\n") if clean(x))
        paras.append(t)
    full = "\n\n".join(paras)
    pos = 0; cuts = []; exp = 1
    while True:
        m3 = re.compile(r"(?:^|(?<=[\s)\]]))1?%s\s?[.,]\s+(?=[A-Z(\[‘'\"])" % "".join("[1Il]" if ch == "1" else ch for ch in str(exp))).search(full, pos)
        if not m3: break
        cuts.append((m3.start(), m3.end(), exp)); pos = m3.end(); exp += 1
    vs = []; pre = []
    if cuts and full[:cuts[0][0]].strip(): pre.append(clean(full[:cuts[0][0]]))
    if n == 50 and pre:
        chs[49]["v"].append([12, re.sub(r"^Y\. XLIX, 12 ?\.\s*", "", pre[0])]); pre = []
    for j, (st, en, k) in enumerate(cuts):
        stop = cuts[j+1][0] if j+1 < len(cuts) else len(full)
        vs.append([k, re.sub(r"\n\n+", " ", full[en:stop]).strip()])
    if pre: vs = [["", " ".join(pre)]] + vs
    if not vs: print("EMPTY", f, title); continue
    chs[n] = {"n": n, "t": m.group(2).strip().rstrip(".").title() if m.group(2) else ("A Gatha" if n in GATHA else ""), "v": vs}
miss = [i for i in sorted(GATHA) if i not in chs]; print("missing", miss)
out = [chs[i] for i in sorted(chs)]
for c in out:
    if not c["t"]: del c["t"]
print(sum(len(c["v"]) for c in out))
for n in (32, 47, 50): print(n, chs.get(n, {}).get("v", [])[:2])
GN = {28:"Ahunavaiti",29:"Ahunavaiti",30:"Ahunavaiti",31:"Ahunavaiti",32:"Ahunavaiti",33:"Ahunavaiti",34:"Ahunavaiti",43:"Ushtavaiti",44:"Ushtavaiti",45:"Ushtavaiti",46:"Ushtavaiti",47:"Spenta Mainyu",48:"Spenta Mainyu",49:"Spenta Mainyu",50:"Spenta Mainyu",51:"Vohu Khshathra",52:"",53:"Vahishto Ishti"}
for c in out:
    c["t"] = GN[c["n"]] + " Gatha"
    for v in c["v"]:
        v[1] = re.sub(r"\s*Y\. L,$", "", v[1])
        v[1] = re.sub(r"\s+([,.;:!?)])", r"\1", v[1]); v[1] = re.sub(r"\(\s+", "(", v[1])
for c in out:
    print(c["n"], [v[0] for v in c["v"]][-1], len(c["v"]))
write_book("avesta", "mills", "gathas", out)
json.dump([{"shelf":"","name":"","books":[{"id":"gathas","name":"The Gathas (Yasna 28–34, 43–51, 53)","ch":len(out),"labels":[str(c["n"]) for c in out],"vc":[len(c["v"]) for c in out]}]}], open("/home/claude/build/cat-avesta.json","w"))
