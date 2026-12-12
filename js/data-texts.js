/* Sacred Texts wing.
   Descriptive only: how each collection is put together, who reads it, and roughly when it took shape.
   Dates marked "tradition" are what the community itself holds; others are the broad scholarly range. */

const QURAN_VERSES = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const GITA_VERSES = [47,72,43,42,29,47,30,28,34,42,55,20,34,27,20,24,28,78];

const TEXTS = [
  {
    id: "bible",
    name: "The Christian Bible",
    sigil: "✠",
    readers: "Christians",
    language: "Hebrew and some Aramaic (Old Testament); Koine Greek (New Testament)",
    when: "Written over roughly a thousand years; the New Testament in the 1st century CE",
    oneLine: "A library rather than a book: 66 books in most Protestant Bibles, 73 in Catholic ones, more in Orthodox ones.",
    shape: "shelves",
    shelves: [
      { name: "Old Testament", note: "39 books (Protestant count)", groups: [
        { name: "Law (Pentateuch)", books: ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy"] },
        { name: "History", books: ["Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther"] },
        { name: "Wisdom & Poetry", books: ["Job","Psalms","Proverbs","Ecclesiastes","Song of Songs"] },
        { name: "Major Prophets", books: ["Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel"] },
        { name: "Minor Prophets", books: ["Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi"] }
      ]},
      { name: "New Testament", note: "27 books, shared by nearly all churches", groups: [
        { name: "Gospels", books: ["Matthew","Mark","Luke","John"] },
        { name: "History", books: ["Acts"] },
        { name: "Letters of Paul", books: ["Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon"] },
        { name: "Other Letters", books: ["Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude"] },
        { name: "Apocalypse", books: ["Revelation"] }
      ]}
    ],
    facts: [
      "Catholic Bibles add seven books (such as Tobit, Judith and 1–2 Maccabees), called the Deuterocanonical books; Protestants call them the Apocrypha.",
      "Chapter divisions were added in the 13th century (Stephen Langton) and verse numbers in the 16th (Robert Estienne).",
      "The Old Testament holds the same core books as the Hebrew Bible, in a different order."
    ]
  },
  {
    id: "tanakh",
    name: "The Tanakh (Hebrew Bible)",
    sigil: "✡",
    readers: "Jews",
    language: "Hebrew, with some Aramaic",
    when: "Took shape over many centuries; the canon was broadly settled by the early centuries CE",
    oneLine: "Its name is an acronym of its three parts: Torah, Nevi'im and Ketuvim. Counted traditionally as 24 books.",
    shape: "shelves",
    shelves: [
      { name: "Torah (Teaching)", note: "5 books, read in synagogue through the year", groups: [
        { name: "The Five Books of Moses", books: ["Bereshit / Genesis","Shemot / Exodus","Vayikra / Leviticus","Bamidbar / Numbers","Devarim / Deuteronomy"] }
      ]},
      { name: "Nevi'im (Prophets)", note: "8 books", groups: [
        { name: "Former Prophets", books: ["Joshua","Judges","Samuel","Kings"] },
        { name: "Latter Prophets", books: ["Isaiah","Jeremiah","Ezekiel","The Twelve"] }
      ]},
      { name: "Ketuvim (Writings)", note: "11 books", groups: [
        { name: "Poetry & Wisdom", books: ["Psalms","Proverbs","Job"] },
        { name: "The Five Scrolls", books: ["Song of Songs","Ruth","Lamentations","Ecclesiastes","Esther"] },
        { name: "History & Vision", books: ["Daniel","Ezra–Nehemiah","Chronicles"] }
      ]}
    ],
    facts: [
      "Samuel, Kings, Chronicles and Ezra–Nehemiah each count as one book here, and the twelve minor prophets as one: that is how 39 becomes 24.",
      "Beside the written Torah stands the Oral Torah, later written down as the Mishnah (6 orders, 63 tractates) and discussed in the Talmud.",
      "The Torah is divided into 54 weekly portions (parashot), so the whole is read aloud each year."
    ]
  },
  {
    id: "quran",
    name: "The Quran",
    sigil: "☪",
    readers: "Muslims",
    language: "Classical Arabic",
    when: "Tradition: revealed to Muhammad over about 23 years (c. 610–632 CE); gathered into one written copy under Caliph Uthman (c. 650 CE)",
    oneLine: "114 surahs (chapters) and 6,236 verses in the standard count, arranged roughly from longest to shortest after the short opening surah.",
    shape: "bars",
    bars: QURAN_VERSES,
    barLabel: "Each bar is one surah, in order. Height is its number of verses.",
    barMarks: { 1: "Al-Fatiha (The Opening)", 2: "Al-Baqarah (The Cow), the longest", 36: "Ya-Sin", 112: "Al-Ikhlas", 114: "An-Nas, the last" },
    facts: [
      "Surahs are traditionally sorted as Meccan (86, usually shorter, earlier) or Medinan (28).",
      "For recitation the text is split into 30 equal parts (juz'), so it can be read in a month, often during Ramadan.",
      "All surahs but one (At-Tawbah) open with the Bismillah: 'In the name of God, the Most Gracious, the Most Merciful.'",
      "The Hadith, collected reports of the Prophet's sayings and deeds, are a separate body of texts (such as Sahih al-Bukhari)."
    ]
  },
  {
    id: "vedas",
    name: "The Vedas & Hindu texts",
    sigil: "ॐ",
    readers: "Hindus",
    language: "Sanskrit (Vedic and Classical)",
    when: "The Rigveda roughly 1500–1200 BCE, passed down orally long before it was written",
    oneLine: "Two great families: Shruti ('what was heard', the Vedas) and Smriti ('what is remembered': epics, Puranas, law books).",
    shape: "shelves",
    shelves: [
      { name: "Shruti — the four Vedas", note: "each has four layers: hymns, rituals, forest texts, Upanishads", groups: [
        { name: "Rigveda", books: ["1,028 hymns","10 books (mandalas)"] },
        { name: "Samaveda", books: ["Melodies for chanting"] },
        { name: "Yajurveda", books: ["Ritual formulas"] },
        { name: "Atharvaveda", books: ["Charms, spells, everyday life"] },
        { name: "Upanishads", books: ["Philosophy of Brahman and Atman","about 108 traditional, 13 principal"] }
      ]},
      { name: "Smriti", note: "remembered tradition", groups: [
        { name: "Itihasa (epics)", books: ["Mahabharata","Ramayana"] },
        { name: "Puranas", books: ["18 great Puranas, e.g. Bhagavata, Vishnu"] },
        { name: "Dharmashastras", books: ["Law and duty, e.g. Manusmriti"] }
      ]}
    ],
    facts: [
      "The Mahabharata is around 100,000 couplets, one of the longest poems ever composed.",
      "The Bhagavad Gita, a dialogue between Arjuna and Krishna before battle, sits inside the Mahabharata. See its own card."
    ]
  },
  {
    id: "gita",
    name: "The Bhagavad Gita",
    sigil: "☸",
    readers: "Hindus, and widely read beyond",
    language: "Sanskrit",
    when: "Roughly the last centuries BCE",
    oneLine: "18 chapters and about 700 verses: the prince Arjuna hesitates before battle and his charioteer Krishna answers.",
    shape: "bars",
    bars: GITA_VERSES,
    barLabel: "Each bar is one chapter. Height is its number of verses.",
    barMarks: { 1: "Arjuna's despair", 2: "Knowledge of the self", 11: "The cosmic vision", 18: "Liberation through renunciation" },
    facts: [
      "It forms chapters 23–40 of the Bhishma Parva, the sixth book of the Mahabharata.",
      "Its 18 chapters are often grouped in three sixes: action, devotion and knowledge.",
      "Some editions count 35 verses in chapter 13, giving 701."
    ]
  },
  {
    id: "tipitaka",
    name: "The Pali Canon (Tipitaka)",
    sigil: "☸",
    readers: "Theravada Buddhists",
    language: "Pali",
    when: "Taught orally for centuries; written down in Sri Lanka in the 1st century BCE",
    oneLine: "'Three baskets': rules for monks and nuns, the Buddha's discourses, and systematic philosophy.",
    shape: "shelves",
    shelves: [
      { name: "Tipitaka — three baskets", note: "", groups: [
        { name: "Vinaya Pitaka", books: ["Monastic discipline","Rules and their origin stories"] },
        { name: "Sutta Pitaka", books: ["Digha Nikaya (long)","Majjhima Nikaya (middle)","Samyutta Nikaya (connected)","Anguttara Nikaya (numbered)","Khuddaka Nikaya (minor, incl. Dhammapada)"] },
        { name: "Abhidhamma Pitaka", books: ["Seven books of analysis of mind and matter"] }
      ]},
      { name: "Other Buddhist canons", note: "", groups: [
        { name: "Mahayana sutras", books: ["Lotus Sutra","Heart Sutra","Diamond Sutra"] },
        { name: "Chinese canon", books: ["Dazangjing"] },
        { name: "Tibetan canon", books: ["Kangyur (words of the Buddha)","Tengyur (commentaries)"] }
      ]}
    ],
    facts: [
      "The Dhammapada, the best-known short text, has 423 verses in 26 chapters.",
      "Mahayana traditions accept many sutras beyond the Pali Canon, mostly preserved in Chinese and Tibetan."
    ]
  },
  {
    id: "taoteching",
    name: "The Tao Te Ching",
    sigil: "☯",
    readers: "Daoists, and widely read in philosophy",
    language: "Classical Chinese",
    when: "Traditionally attributed to Laozi (6th century BCE); probably compiled 4th–3rd century BCE",
    oneLine: "About 5,000 characters in 81 short chapters, in two parts: the Way (Dao) and its Virtue or Power (De).",
    shape: "grid",
    grid: { total: 81, split: 37, a: "Dao Jing, chapters 1–37", b: "De Jing, chapters 38–81" },
    facts: [
      "It opens: 'The Dao that can be spoken of is not the constant Dao.'",
      "The Mawangdui silk manuscripts (found 1973) put the De part first.",
      "The wider Daoist canon (Daozang) holds around 1,400 texts, including the Zhuangzi."
    ]
  },
  {
    id: "confucian",
    name: "The Confucian Classics",
    sigil: "文",
    readers: "Studied across China, Korea, Japan and Vietnam for two thousand years",
    language: "Classical Chinese",
    when: "Five Classics before and around Confucius (551–479 BCE); Four Books grouped by Zhu Xi in the 12th century",
    oneLine: "Not scripture in the sense of revelation: the curriculum of the imperial exams for centuries.",
    shape: "shelves",
    shelves: [
      { name: "Four Books", note: "", groups: [ { name: "", books: ["Analects (sayings of Confucius)","Mencius","Great Learning","Doctrine of the Mean"] } ]},
      { name: "Five Classics", note: "", groups: [ { name: "", books: ["Book of Songs","Book of Documents","Book of Rites","Book of Changes (I Ching)","Spring and Autumn Annals"] } ]}
    ],
    facts: [ "The I Ching is built from 64 hexagrams, each six lines broken or unbroken." ]
  },
  {
    id: "granth",
    name: "Guru Granth Sahib",
    sigil: "☬",
    readers: "Sikhs",
    language: "Gurmukhi script; several languages including Punjabi and Braj",
    when: "First compiled by Guru Arjan in 1604; given its final form under Guru Gobind Singh",
    oneLine: "1,430 pages (angs) in the standard edition, arranged by 31 ragas, the musical measures in which it is sung.",
    shape: "shelves",
    shelves: [
      { name: "Order of the book", note: "", groups: [
        { name: "Opening", books: ["Mul Mantar","Japji Sahib","Daily prayers"] },
        { name: "The 31 ragas", books: ["Hymns grouped by musical mode","then by author"] },
        { name: "Closing", books: ["Further verses","Raagmala"] }
      ]}
    ],
    facts: [ "Sikhs regard it as the living Guru, the last and eternal successor to the ten human Gurus.", "It includes hymns by Hindu and Muslim saints such as Kabir and Sheikh Farid." ]
  },
  {
    id: "avesta",
    name: "The Avesta",
    sigil: "✦",
    readers: "Zoroastrians (Parsis and Iranis)",
    language: "Avestan, an ancient Iranian language",
    when: "The Gathas perhaps around 1500–1000 BCE; much of the rest is later",
    oneLine: "What survives is mostly liturgy; at its heart are the Gathas, 17 hymns attributed to Zarathustra himself.",
    shape: "shelves",
    shelves: [
      { name: "Surviving parts", note: "", groups: [ { name: "", books: ["Yasna (72 chapters, holds the Gathas)","Visperad","Vendidad (purity laws)","Yashts (hymns to divine beings)","Khordeh Avesta (daily prayers)"] } ]}
    ],
    facts: [ "Tradition says much of a far larger Avesta was lost over the centuries." ]
  },
  {
    id: "kojiki",
    name: "Kojiki & Nihon Shoki",
    sigil: "⛩",
    readers: "Important to Shinto, which has no single scripture",
    language: "Classical Chinese characters used for Japanese",
    when: "712 CE (Kojiki) and 720 CE (Nihon Shoki)",
    oneLine: "Japan's oldest chronicles: the age of the gods, the making of the islands, and the line of emperors.",
    shape: "shelves",
    shelves: [
      { name: "Kojiki, three volumes", note: "", groups: [ { name: "", books: ["Age of the gods","Early emperors","Later emperors to Suiko"] } ]}
    ],
    facts: [ "The stories of Izanagi and Izanami and of Amaterasu in the cave come from here. See the Japanese myths." ]  },
  {
    id: "vodou",
    name: "Haitian Vodou",
    sigil: "✢",
    readers: "A living faith with no single book, served in Haiti and its diaspora",
    language: "Haitian Creole, with Fon, Yoruba and Kongo words kept in its songs",
    when: "Took shape in 18th-century Saint-Domingue, among enslaved West and Central Africans",
    oneLine: "A religion kept in songs, prayers, drumming and the practice of its temples, not in a scripture. Its spirits, the lwa, are grouped into nations, nanchon.",
    shape: "groups",
    groups: [
      { name: "Rada", note: "Cool and calm, with roots in Dahomey (the Fon)", items: ["Papa Legba", "Damballah", "Erzulie Freda", "Agwe", "Ogou"] },
      { name: "Petwo", note: "Hot and fast, born in Haiti with Kongo roots", items: ["Erzulie Dantor", "Marinette", "Ti Jean Petwo"] },
      { name: "Gede", note: "Spirits of death, and of life and laughter", items: ["Baron Samedi", "Maman Brigitte", "Gede Nibo"] }
    ],
    facts: [
      "Bondye, the good god, is the creator, but far away. People serve the lwa, who take a direct part in daily life.",
      "Ceremonies are led by an oungan (priest) or manbo (priestess) in a temple called an ounfò, around a centre post, the poto mitan.",
      "Each lwa has a vèvè, a sacred design traced on the ground in cornmeal to call it.",
      "When a lwa takes part in a ceremony it is said to mount a servitor, like a rider on a horse.",
      "Many who serve the lwa are also Catholic, and several lwa are pictured as saints.",
      "Haiti recognised Vodou as an official religion in 2003.",
      "The pin-stuck \"voodoo doll\" and the walking-dead zombie come mostly from Hollywood and European folk magic, not from Vodou practice. See the Haitian Vodou myths."
    ]
  }
];

/* Rough timeline, centuries. Negative = BCE. Broad ranges only. */
const TEXT_TIMELINE = [
  { id: "vedas", label: "Rigveda", from: -1500, to: -1200 },
  { id: "avesta", label: "Gathas", from: -1500, to: -1000 },
  { id: "tanakh", label: "Hebrew Bible", from: -1000, to: -150 },
  { id: "taoteching", label: "Tao Te Ching", from: -400, to: -250 },
  { id: "confucian", label: "Five Classics", from: -1000, to: -200 },
  { id: "tipitaka", label: "Pali Canon written", from: -100, to: -20 },
  { id: "gita", label: "Gita", from: -400, to: -100 },
  { id: "bible", label: "New Testament", from: 50, to: 120 },
  { id: "quran", label: "Quran", from: 610, to: 650 },
  { id: "kojiki", label: "Kojiki", from: 712, to: 720 },
  { id: "granth", label: "Adi Granth", from: 1604, to: 1708 },
  { id: "vodou", label: "Haitian Vodou", from: 1700, to: 1800 }
];
