# Scripture texts

These scripts made the files in `texts/` and the catalogue `js/data-scripture.js`. They were run once, by hand, on downloaded copies of the sources below; the downloads are not kept in the repo, and the paths at the top of each script point at the folder they were run in. To rebuild one text, fetch its source, fix those paths, run its script, then run `gen_catalogue.py`.

Every translation here is in the public domain (published before 1929, translator dead more than 70 years). Do not add a translation unless that is clear; when in doubt, leave it out.

| Text | Translation | Source | Script |
| --- | --- | --- | --- |
| Christian Bible | King James Version (1769 text) | Project Gutenberg #10 | `kjv.py` |
| Tanakh | JPS 1917, with the Westminster Leningrad Codex Hebrew | Sefaria / tanach.us | `jps.py` |
| Quran | Marmaduke Pickthall, 1930 | Project Gutenberg #16955 | `quran.py` |
| Rigveda | Ralph T. H. Griffith, 1896 | rvlinks (English only) | `rigveda.py` |
| Isha, Katha, Kena Upanishads | Swami Paramananda, 1919 | Project Gutenberg #3283 | `upan.py` |
| Bhagavad Gita | Swami Swarupananda, 1909 | sacred-texts.com | `gita.py` |
| Dhammapada | F. Max Müller, 1881 | Project Gutenberg #2017 | `dhp.py` |
| Tao Te Ching | James Legge, 1891 | Project Gutenberg #216 | `ttc.py` |
| Analects | James Legge, 1861 | Project Gutenberg #4094 | `analects.py` |
| Japji Sahib, Kirtan Sohila | Max Arthur Macauliffe, 1909 | sacred-texts.com | `granth.py` |
| Gathas (Yasna) | L. H. Mills, 1887 | sacred-texts.com | `avesta.py` |
| Kojiki | Basil Hall Chamberlain, 1882 | sacred-texts.com | `kojiki.py` |

Book file format: `{"c": [{"n": chapter label, "t": optional title, "v": [[verse label, English, original?], ...]}]}`. An empty verse label is an unnumbered line (a speaker, a heading, a closing line). A label like `27–28` covers two verses.
