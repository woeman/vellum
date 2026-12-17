/* Vellum scripture reader: Contents and Read views for the sacred texts that have a public-domain translation.
   Plain script, loaded after js/data-scripture.js and js/reading.js, before js/app.js.
   Routes (all under the Texts tab):
     #/texts/<text>/contents                       the list of books, with the structure diagrams folded away
     #/texts/<text>/read                           carry on where you stopped, or start at the first suggestion
     #/texts/<text>/read/<work>/<book>             a book's chapters (or the text itself if it has one chapter)
     #/texts/<text>/read/<work>/<book>/<ch>[/<v>]  a chapter, scrolled to verse <v> if given
   Book files are fetched only when opened: texts/<text>/<work>/<book>.json = {"c": [{"n", "t"?, "v": [[n, en, orig?]]}]}. */
(function () {
  if (typeof SCRIPTURE === "undefined") return;
  const R = window.VellumReading;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = x => String(x).toLowerCase().replace(/[^a-z0-9\u0080-\uffff]+/g, "-").replace(/^-|-$/g, "");
  const LAST = "vellum-scripture-last", ORIG = "vellum-scripture-orig";
  const local = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const cache = new Map();
  let ticket = 0;

  const has = id => !!SCRIPTURE[id];
  const textOf = id => (typeof TEXTS !== "undefined" ? TEXTS.find(t => t.id === id) : null) || { id, name: id };
  const allBooks = id => SCRIPTURE[id].groups.flatMap(g => g.books);
  const findBook = (id, w, b) => allBooks(id).find(x => x.w === w && x.id === b);
  const labels = book => book.labels || Array.from({ length: book.ch }, (_, i) => String(i + 1));
  const base = id => "#/texts/" + id;
  const bookHref = (id, book) => `${base(id)}/read/${book.w}/${book.id}`;
  const chHref = (id, book, label) => book.ch === 1 ? bookHref(id, book) : `${bookHref(id, book)}/${slug(label)}`;
  const versesIn = book => book.vc.reduce((a, b) => a + b, 0);

  function refTitle(book, label) {
    if (book.ch === 1) return book.name;
    if (!/^\d+$/.test(String(label))) return `${book.name}: ${label}`;
    if (book.cu === "Yasna") return `Yasna ${label}`;
    if (book.cu === "Chapter" && book.vu === "Verse") return `${book.name} ${label}`;
    return `${book.name}, ${(book.cu || "Chapter").toLowerCase()} ${label}`;
  }
  function placeLabel(p) { return p && p.title ? p.title : ""; }

  function load(id, w, b) {
    const key = `${id}/${w}/${b}`;
    if (!cache.has(key)) {
      cache.set(key, fetch(`texts/${key}.json`).then(r => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).catch(e => { cache.delete(key); throw e; }));
    }
    return cache.get(key);
  }

  /* ---------- the tabs shared by Overview, Contents and Read ---------- */
  function tabs(id, on) {
    if (!has(id)) return "";
    const last = local.get(LAST, {})[id];
    const items = [["overview", "Overview", base(id)], ["contents", "Contents", base(id) + "/contents"], ["read", "Read", last ? last.href : base(id) + "/read"]];
    return `<nav class="text-tabs" aria-label="${esc(textOf(id).name)}">${items.map(([k, l, h]) =>
      `<a href="${h}"${k === on ? ' class="on" aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`;
  }

  function sourceLine(work) {
    return `<b>${esc(work.title)}</b>, ${esc(work.by)}, ${esc(work.year)}.`;
  }

  /* the note on an Overview page that says what can be read and where to start */
  function overviewNote(id) {
    const s = SCRIPTURE[id];
    if (!s) return "";
    const works = Object.values(s.works);
    const last = local.get(LAST, {})[id];
    const verses = s.groups.reduce((n, g) => n + g.books.reduce((m, b) => m + versesIn(b), 0), 0);
    return `<div class="availability-note readable"><strong>Read it here</strong>
        ${works.map(sourceLine).join(" ")} ${verses.toLocaleString("en-AU")} verses and passages, public domain. ${esc(s.missing)}
        <div class="read-actions">
          ${last ? `<a class="btn" href="${esc(last.href)}">Continue: ${esc(last.title)}</a>` : `<a class="btn" href="${base(id)}/read/${esc(s.start[0][1])}">Start reading</a>`}
          <a class="btn ghost" href="${base(id)}/contents">Contents</a>
        </div></div>`;
  }

  /* ---------- Contents ---------- */
  function contents($view, id, structureHTML) {
    document.body.classList.remove("night");
    const t = textOf(id), s = SCRIPTURE[id];
    const last = local.get(LAST, {})[id];
    const multi = Object.keys(s.works).length > 1;
    const row = b => {
      const n = b.ch === 1 ? `${versesIn(b)} ${b.vu ? (b.vu.toLowerCase() + (versesIn(b) === 1 ? "" : "s")) : "passages"}` : `${b.ch} ${(b.cu || "chapter").toLowerCase()}${b.ch === 1 ? "" : "s"}`;
      return `<a class="book-row" href="${bookHref(id, b)}"><span class="bk">${esc(b.name)}</span><span class="bn">${esc(n)}</span></a>`;
    };
    let shelf = null, html = "";
    s.groups.forEach(g => {
      if (g.shelf && g.shelf !== shelf) { shelf = g.shelf; html += `<h3 class="shelf-head">${esc(g.shelf)}</h3>`; }
      if (g.name) html += `<div class="book-group">${esc(g.name)}</div>`;
      html += `<div class="book-list">${g.books.map(row).join("")}</div>`;
    });
    $view.innerHTML = `
      ${R ? R.backLink(base(id), t.name) : `<a class="back" href="${base(id)}">‹ ${esc(t.name)}</a>`}
      <h2>${esc(t.name)}</h2>
      ${tabs(id, "contents")}
      <div class="start-here">
        ${last ? `<a class="chip on" href="${esc(last.href)}">Continue: ${esc(last.title)}</a>` : ""}
        ${s.start.map(([l, h]) => `<a class="chip" href="${base(id)}/read/${esc(h)}">${esc(l)}</a>`).join("")}
      </div>
      ${html}
      <details class="structure-glance"><summary>Structure at a glance</summary>
        <p class="small">The shape of the whole collection. Parts that can be read here are links.</p>
        ${structureHTML ? structureHTML(t, linker(id)) : ""}
      </details>
      <h3>About ${multi ? "these translations" : "this translation"}</h3>
      ${Object.values(s.works).map(w => `<p class="small">${sourceLine(w)} From <a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.src)}</a>. ${esc(w.pd)}</p>`).join("")}
      <p class="small">${esc(s.missing)}</p>`;
    if (R) R.listShown("Contents of " + t.name);
  }

  /* links from the diagrams: a shelf label, a bar (chapter i) or a grid dot (chapter i) */
  function linker(id) {
    const s = SCRIPTURE[id];
    if (!s) return null;
    const books = allBooks(id);
    const resolve = ref => {
      const [w, b, c] = ref.split("/");
      const book = books.find(x => x.w === w && x.id === b);
      return book ? (c ? chHref(id, book, c) : bookHref(id, book)) : null;
    };
    return {
      book: label => s.spines && s.spines[label] ? resolve(s.spines[label]) : null,
      chapter: i => {   // the i-th chapter (1-based) of a text with one main book, or the i-th book
        if (books.length === 1) return chHref(id, books[0], labels(books[0])[i - 1]);
        return books[i - 1] ? bookHref(id, books[i - 1]) : null;
      }
    };
  }

  /* ---------- a book: chapter list ---------- */
  function bookPage($view, id, book) {
    const t = textOf(id), ls = labels(book);
    $view.innerHTML = `<p class="loading small">Opening ${esc(book.name)}…</p>`;
    const titled = id === "kojiki" || id === "avesta" || id === "tipitaka" || id === "granth" || id === "vedas" && book.w === "paramananda" || id === "confucian";
    const draw = data => {
      const titles = data ? data.c.map(c => c.t || "") : [];
      $view.innerHTML = `
        ${R ? R.backLink(base(id) + "/contents", "Contents") : `<a class="back" href="${base(id)}/contents">‹ Contents</a>`}
        <div class="kicker">${esc(t.name)}</div>
        <h2>${esc(book.name)}</h2>
        ${tabs(id, "read")}
        <p class="small">${book.ch} ${(book.cu || "chapter").toLowerCase()}s · ${versesIn(book).toLocaleString("en-AU")} ${book.vu ? book.vu.toLowerCase() + "s" : "passages"}</p>
        ${titled && titles.some(Boolean) ? `<div class="book-list">${ls.map((l, i) => `<a class="book-row" href="${chHref(id, book, l)}"><span class="bk">${/^\d+$/.test(l) ? `<span class="cn">${esc(l)}</span> ` : ""}${esc(titles[i] || l)}</span><span class="bn">${book.vc[i]}</span></a>`).join("")}</div>`
          : `<div class="ch-grid">${ls.map(l => `<a href="${chHref(id, book, l)}">${esc(l)}</a>`).join("")}</div>`}`;
      if (R) R.listShown(book.name);
    };
    if (!titled) return draw(null);
    const my = ++ticket;
    load(id, book.w, book.id).then(d => { if (my === ticket) draw(d); }).catch(() => { if (my === ticket) draw(null); });
  }

  /* ---------- a chapter ---------- */
  function chapterPage($view, id, book, chSlug, vSlug) {
    const t = textOf(id), s = SCRIPTURE[id], work = s.works[book.w];
    const ls = labels(book);
    let ci = book.ch === 1 ? 0 : ls.findIndex(l => slug(l) === chSlug);
    if (ci < 0) ci = 0;
    const label = ls[ci], title = refTitle(book, label);
    const my = ++ticket;
    $view.innerHTML = `
      ${R ? R.backLink(book.ch === 1 ? base(id) + "/contents" : bookHref(id, book), book.ch === 1 ? "Contents" : book.name) : ""}
      <div class="kicker">${esc(t.name)}</div>
      <h2>${esc(title)}</h2>
      ${tabs(id, "read")}
      <div class="scripture-wrap"><p class="loading small" role="status">Opening ${esc(title)}…</p></div>`;
    load(id, book.w, book.id).then(data => {
      if (my !== ticket) return;
      const chap = data.c[ci];
      if (!chap) throw new Error("missing chapter");
      const item = { key: `scripture:${id}/${book.w}/${book.id}/${slug(label)}`, kind: "Scripture", title, sub: t.name,
        href: chHref(id, book, label), track: true };
      const origOn = !!work.orig && local.get(ORIG, false);
      const prev = neighbour(id, book, ci, -1), next = neighbour(id, book, ci, 1);
      const verse = v => {
        const n = v[0] === "" ? "" : String(v[0]);
        const anchor = n ? ` id="v-${esc(slug(n))}"` : "";
        const num = n && book.vu !== "" ? `<a class="vn" href="${chHref(id, book, label)}/${esc(slug(n))}" aria-label="${esc((book.vu || "Verse") + " " + n)}">${esc(n)}</a> ` : "";
        const orig = work.orig && v[2] ? `<span class="orig" lang="${work.orig.lang}" dir="${work.orig.dir || "ltr"}">${esc(v[2])}</span>` : "";
        return `<p class="vs${n ? "" : " plain"}"${anchor}>${num}<span class="en">${esc(v[1])}</span>${orig}</p>`;
      };
      const wrap = $view.querySelector(".scripture-wrap");
      wrap.innerHTML = `
        ${R ? R.bar(item) : ""}
        ${chap.t && book.ch !== 1 ? `<p class="ch-title">${esc(chap.t)}</p>` : ""}
        <div class="reader-tools">
          ${book.ch > 1 ? `<label class="sr-only" for="ch-jump">Go to ${esc((book.cu || "chapter").toLowerCase())}</label>
          <select id="ch-jump" class="rn-select">${ls.map((l, i) => `<option value="${esc(chHref(id, book, l))}"${i === ci ? " selected" : ""}>${esc(book.cu ? book.cu + " " : "")}${esc(l)}${data.c[i] && data.c[i].t && id !== "bible" ? " · " + esc(data.c[i].t) : ""}</option>`).join("")}</select>` : ""}
          ${work.orig ? `<button type="button" class="chip orig-toggle${origOn ? " on" : ""}" aria-pressed="${origOn}">${esc(work.orig.label)}</button>` : ""}
        </div>
        <div class="scripture${origOn ? " show-orig" : ""}" lang="en">${chap.v.map(verse).join("")}</div>
        <nav class="ch-nav" aria-label="Next and previous">
          ${prev ? `<a class="btn" href="${prev.href}" rel="prev">‹ ${esc(prev.title)}</a>` : "<span></span>"}
          ${next ? `<a class="btn" href="${next.href}" rel="next">${esc(next.title)} ›</a>` : "<span></span>"}
        </nav>
        <p class="source small">${sourceLine(work)} From <a href="${esc(work.url)}" target="_blank" rel="noopener">${esc(work.src)}</a>. ${esc(work.pd)}</p>`;
      const sel = wrap.querySelector("#ch-jump");
      if (sel) sel.addEventListener("change", () => { location.hash = sel.value; });
      const tog = wrap.querySelector(".orig-toggle");
      if (tog) tog.addEventListener("click", () => {
        const on = wrap.querySelector(".scripture").classList.toggle("show-orig");
        tog.classList.toggle("on", on); tog.setAttribute("aria-pressed", on); local.set(ORIG, on);
      });
      const last = local.get(LAST, {}); last[id] = { href: item.href, title }; local.set(LAST, last);
      if (R) R.attach(item, wrap.querySelector(".scripture"));
      if (vSlug) {
        const el = document.getElementById("v-" + vSlug);
        if (el) { el.classList.add("hl"); requestAnimationFrame(() => el.scrollIntoView({ block: "center" })); }
      }
    }).catch(() => {
      if (my !== ticket) return;
      const wrap = $view.querySelector(".scripture-wrap");
      wrap.innerHTML = `<div class="availability-note"><strong>Couldn't open this</strong>The text didn't load. Check your connection and try again.
        <div class="read-actions"><button type="button" class="btn retry">Try again</button></div></div>`;
      wrap.querySelector(".retry").addEventListener("click", () => chapterPage($view, id, book, chSlug, vSlug));
    });
  }

  function neighbour(id, book, ci, dir) {
    const ls = labels(book);
    if (ci + dir >= 0 && ci + dir < ls.length) return { href: chHref(id, book, ls[ci + dir]), title: refTitle(book, ls[ci + dir]) };
    const books = allBooks(id), bi = books.indexOf(book), nb = books[bi + dir];
    if (!nb) return null;
    const nl = labels(nb), l = dir > 0 ? nl[0] : nl[nl.length - 1];
    return { href: chHref(id, nb, l), title: refTitle(nb, l) };
  }

  /* ---------- router hook: parts = ["texts", id, view, work, book, ch, v] ---------- */
  function route($view, parts, structureHTML) {
    const [, id, view, w, b, c, v] = parts;
    if (!has(id)) return false;
    document.body.classList.remove("night");
    if (view === "contents") { contents($view, id, structureHTML); return true; }
    if (view !== "read") return false;
    const s = SCRIPTURE[id];
    if (!w) {
      const last = local.get(LAST, {})[id];
      location.replace(last ? last.href : base(id) + "/read/" + s.start[0][1]);
      return true;
    }
    const book = findBook(id, w, b);
    if (!book) { contents($view, id, structureHTML); return true; }
    if (book.ch === 1 || c) chapterPage($view, id, book, c, book.ch === 1 ? c : v);
    else bookPage($view, id, book);
    return true;
  }

  /* search entries for books, so "Psalms" or "Al-Fatiha" finds the text */
  function searchEntries() {
    const out = [];
    Object.keys(SCRIPTURE).forEach(id => allBooks(id).forEach(b => out.push({
      title: b.name, sub: textOf(id).name, href: bookHref(id, b), alt: SCRIPTURE[id].works[b.w].title })));
    return out;
  }

  /* "John 3:16", "Psalm 23", "Genesis 1 3", "Surah 112", "Gita 2:47", "Analects 2" → the passage */
  const ALIAS = { psalm: "psalms", song: "song of songs", "song of solomon": "song of songs", canticles: "song of songs", revelations: "revelation",
    gita: "the bhagavad gita", "bhagavad gita": "the bhagavad gita", "tao te ching": "tao te ching", daodejing: "tao te ching", "dao de jing": "tao te ching",
    japji: "japji sahib", sohila: "kirtan sohila", yasna: "the gathas (yasna 28–34, 43–51, 53)", gatha: "the gathas (yasna 28–34, 43–51, 53)" };
  const nrm = x => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  function lookup(q) {
    q = String(q).trim();
    const sm = q.match(/^(?:surah|sura|quran|koran)\s+(\d+)(?:\s*[:.]\s*(\d+))?$/i);
    if (sm) {
      const book = findBook("quran", "pickthall", sm[1]);
      return book ? [{ title: book.name.replace(/^\d+\.\s*/, "") + (sm[2] ? ", ayah " + sm[2] : ""), sub: "The Quran", href: bookHref("quran", book) + (sm[2] ? "/" + sm[2] : "") }] : [];
    }
    const rm = q.match(/^(?:rig ?veda|rv|mandala)\s*(\d+)\s*[:.\s]\s*(\d+)(?:\s*[:.]\s*(\d+))?$/i);
    if (rm) {
      const book = findBook("vedas", "rigveda", "mandala-" + rm[1]);
      if (!book || +rm[2] > book.ch) return [];
      return [{ title: `Rigveda ${rm[1]}.${rm[2]}` + (rm[3] ? "." + rm[3] : ""), sub: book.name, href: chHref("vedas", book, rm[2]) + (rm[3] ? "/" + rm[3] : "") }];
    }
    const m = q.match(/^(.*?)[\s.]*(\d+)(?:\s*[:.\s]\s*(\d+))?$/);
    if (!m || !m[1].trim()) return [];
    let name = nrm(m[1]); name = nrm(ALIAS[name] || name);
    const out = [];
    Object.keys(SCRIPTURE).forEach(id => allBooks(id).forEach(b => {
      const plain = b.name.replace(/^\d+\.\s*/, "");
      const bn = nrm(plain);
      const names = [bn, bn.replace(/ \(.*$/, ""), nrm(plain.replace(/ \(.*$/, "")), nrm(plain.split(" / ").pop())];
      if (!names.includes(name)) return;
      const ls = labels(b);
      if (b.ch === 1) {
        const n = +m[2]; if (n < 1 || n > b.vc[0]) return;
        out.push({ title: plain + " " + m[2], sub: textOf(id).name, href: bookHref(id, b) + "/" + m[2] });
        return;
      }
      const ci = ls.findIndex(l => l === m[2]);
      if (ci < 0) return;
      out.push({ title: refTitle(b, ls[ci]) + (m[3] ? ":" + m[3] : ""), sub: textOf(id).name, href: chHref(id, b, ls[ci]) + (m[3] ? "/" + m[3] : "") });
    }));
    return out.slice(0, 4);
  }

  window.VellumReader = { has, route, tabs, overviewNote, linker, searchEntries, refTitle, lookup };
})();
