import re, sys, json
sys.path.insert(0, "/home/claude/build")
from common import *
GROUPS = [
 ("Old Testament", "Law (Pentateuch)", ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy"]),
 ("Old Testament", "History", ["Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther"]),
 ("Old Testament", "Wisdom & Poetry", ["Job","Psalms","Proverbs","Ecclesiastes","Song of Songs"]),
 ("Old Testament", "Major Prophets", ["Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel"]),
 ("Old Testament", "Minor Prophets", ["Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi"]),
 ("New Testament", "Gospels", ["Matthew","Mark","Luke","John"]),
 ("New Testament", "History", ["Acts"]),
 ("New Testament", "Letters of Paul", ["Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon"]),
 ("New Testament", "Other Letters", ["Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude"]),
 ("New Testament", "Apocalypse", ["Revelation"]),
]
names = [b for _, _, bs in GROUPS for b in bs]
src = open(sys.argv[1], encoding="utf-8").read().replace("\r", "")
src = src.split("*** START OF")[1].split("*** END OF")[0]
# every verse marker "C:V " at the start of a line or after whitespace
toks = re.split(r"(?:(?<=\s)|^)(\d{1,3}):(\d{1,3})\s+", src)
books, cur = [], None
pre = toks[0]
for i in range(1, len(toks), 3):
    c, v, body = int(toks[i]), int(toks[i+1]), toks[i+2]
    if c == 1 and v == 1:
        cur = {}; books.append(cur)
    # strip trailing book headings that precede the next book
    cur.setdefault(c, []).append([v, body])
assert len(books) == 66, len(books)
total = 0; out_books = []
for name, b in zip(names, books):
    chs = []
    for c in sorted(b):
        vs = b[c]
        for k, (v, t) in enumerate(vs):
            assert v == k + 1, (name, c, v)
        chs.append({"n": c, "v": [[v, t] for v, t in vs]})
    # remove heading text that leaked onto the final verse of the previous book
    out_books.append((name, chs))
# Clean: the text after the last verse of a book contains the next book's title
heads = re.compile(r"\s*(The (Old|New) Testament of the King James Version of the Bible|The (First|Second|Third|Fourth|Fifth) Book of Moses:.*|The (First|Second|Third|Fourth)? ?Book of .*|The Book of .*|The Gospel According to .*|The Acts of the Apostles|The (First |Second |Third )?(General )?Epistle.*|The Revelation of Saint John.*|Ecclesiastes|The Song of Solomon|The Lamentations of Jeremiah|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Ezra|Proverbs|Lamentations)\s*$", re.S)
for name, chs in out_books:
    for ch in chs:
        for vv in ch["v"]:
            t = vv[1]
            t = re.split(r"\n\s*\n\s*\n", t)[0]   # 3+ blank lines = end of the book
            t = re.split(r"\*\*\* END|End of the Project Gutenberg", t)[0]
            vv[1] = clean(t)
            total += 1
print("verses", total)
cat_groups = []
for shelf, g, bs in GROUPS:
    cat_groups.append({"shelf": shelf, "name": g, "books": []})
    for bn in bs:
        chs = dict(out_books)[bn]
        bid = slug(bn)
        size = write_book("bible", "kjv", bid, chs)
        cat_groups[-1]["books"].append({"id": bid, "name": bn, "ch": len(chs), "vc": [len(c["v"]) for c in chs]})
json.dump(cat_groups, open("/home/claude/build/cat-kjv.json", "w"))
