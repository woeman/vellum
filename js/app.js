/* Vellum — an almanac of the old world. Plain JS, hash routing, no build step. */
(function () {
  const $view = document.getElementById("view");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const art = (src, cls = "") => `<img class="art ${cls}" src="${src}" alt="" loading="lazy" onerror="this.style.display='none'">`;
  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const readableStories = stories => stories.filter(s => s.ready || s.md).length;
  const storyCount = () => REGIONS.reduce((n, r) => n + r.stories.length, 0);
  const readableCount = () => REGIONS.reduce((n, r) => n + readableStories(r.stories), 0);
  const scrollBehaviour = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const R = window.VellumReading, S = window.VellumSearch;
  // a search box at the top of a list; it keeps its query when you come back from a result
  function collectionSearch(scope, opts) {
    const host = $view.querySelector(".collection-search");
    if (!host || !S) return null;
    const back = R ? R.returning(location.hash || "#/") : null;
    let q = back && back.state && back.state.q;
    if (!q && scope === "all") { try { q = JSON.parse(sessionStorage.getItem("vellum-q-all") || "null"); sessionStorage.removeItem("vellum-q-all"); } catch (e) {} }
    const box = S.mount(host, Object.assign({ scope, query: q || "", hide: [...$view.querySelectorAll(".collection-body, .modes")] }, opts));
    if (R) R.listShown(opts.listLabel, () => ({ label: box.label() || opts.listLabel, state: Object.assign({ q: box.query() }, opts.state ? opts.state() : {}) }));
    return box;
  }
  document.querySelector(".skip-link")?.addEventListener("click", event => {
    event.preventDefault();
    $view.focus();
  });

  /* ---------- daily story pool ---------- */
  function buildPool() {
    const pool = [];
    REGIONS.forEach(r => r.stories.forEach(s => pool.push({
      kind: r.name, title: s.title, text: s.summary,
      link: s.ready ? "#/read/" + s.id : s.md ? "#/tale/" + s.id : "#/myths/" + r.id, linkLabel: s.ready ? "Read the comic" : s.md ? "Read the story" : "More from " + r.name
    })));
    CONSTELLATIONS.filter(c => c.group !== "modern").forEach(c => pool.push({
      kind: "In the sky", title: c.name + ", " + c.meaning, text: c.myth,
      link: "#/heavens/" + c.id, linkLabel: "See the stars"
    }));
    TEXTS.forEach(t => pool.push({
      kind: "Sacred texts", title: t.name, text: t.oneLine,
      link: "#/texts/" + t.id, linkLabel: "See how it's built"
    }));
    return pool;
  }
  let POOL = buildPool();

  function todayKey(d = new Date()) {
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }
  function seeded(n) { // small deterministic shuffle index
    let x = n ^ 0x5bd1e995; x = Math.imul(x ^ (x >>> 15), 0x2c1b3c6d); x = Math.imul(x ^ (x >>> 12), 0x297a2d39);
    return ((x ^ (x >>> 15)) >>> 0);
  }
  function dailyIndex(offset) { return (seeded(todayKey()) + offset * 7919) % POOL.length; }

  function mmdd(d) { return String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function lookupRange(table, d) {
    const k = mmdd(d); let cur = table[table.length - 1][1];
    for (const [start, name] of table) { if (k >= start) cur = name; }
    return cur;
  }

  /* ---------- views ---------- */
  function viewToday() {
    document.body.classList.remove("night");
    const offset = Number(store.get("vellum-offset") || 0);
    const opened = store.get("vellum-opened") === String(todayKey());
    const d = new Date();
    const sunIn = lookupRange(SUN_CONSTELLATION, d);
    const sign = lookupRange(TROPICAL_SIGN, d);
    document.body.classList.add("is-cover");
    const wing = (href, img, sigil, title, line) => `
        <a class="wing" href="${href}">
          <span class="wing-pic" aria-hidden="true"><span class="wing-sigil">${sigil}</span>${art(img, "wing-img")}</span>
          <span class="wing-text"><span class="wing-title">${title}</span><span class="wing-line">${line}</span></span>
          <span class="wing-chev" aria-hidden="true">›</span>
        </a>`;
    // the Sun's real constellation against the astrologers' sign, both worked out from today's date
    const drifted = sunIn.slice(0, 4) !== sign.slice(0, 4);
    const skyQ = drifted
      ? `The Sun is in <b>${esc(sunIn)}</b>. Why does the zodiac say <b>${esc(sign)}</b>?`
      : `The Sun is in <b>${esc(sunIn)}</b>, and for now the zodiac agrees. Why do the two usually differ?`;
    const saved = R ? R.savedList().length : 0;
    $view.innerHTML = `
      <div class="collection-search home-search"></div>
      <div class="collection-body">
        ${R ? R.continueHTML() : ""}
        <div id="today-read"></div>
        <h2 class="cover-label">The three wings</h2>
        <nav class="wings" aria-label="The three wings">
          ${wing("#/texts", "art/wings/texts.webp", "¶", "Sacred Texts", TEXTS.length + " guides to texts and traditions")}
          ${wing("#/myths", "art/wings/myths.webp", "⚔︎", "Myths &amp; Folklore", readableCount() + " retellings to read")}
          ${wing("#/heavens", "art/wings/heavens.webp", "✶", "The Heavens", CONSTELLATIONS.length + " illustrated star charts")}
        </nav>
        <p class="home-links"><a href="#/saved">${saved ? "Saved (" + saved + ") and recent" : "Saved and recent"}</a></p>
        <div class="seal-wrap">
          <button class="seal" id="seal">Discover<small>a surprise</small></button>
          <p class="small seal-note">A random story, star or text from anywhere in Vellum.</p>
        </div>
        <div id="story"></div>
        <a class="sky-note" href="#/heavens/astro">
          <span class="sky-kicker">The sky today</span>
          <span class="sky-q">${skyQ}</span>
          <span class="sky-go">Find out →</span>
        </a>
      </div>`;
    // today's reading: always a story you can read now
    const showToday = off => {
      const pick = R && R.dailyPick(off);
      const host = document.getElementById("today-read");
      if (!pick || !host) return;
      host.innerHTML = `
        <div class="story-card today-card">
          <div class="kind">Today's reading · ${esc(pick.sub)}</div>
          <div class="title">${esc(pick.title)}</div>
          <p>${esc(pick.summary)}</p>
          <div class="actions">
            <a class="btn primary" href="${pick.href}">Read the story${pick.words ? " · " + R.timeLabel(pick.words) : ""}</a>
            <button class="btn" id="today-next">Another story</button>
          </div>
        </div>`;
      document.getElementById("today-next").onclick = () => {
        const n = Number(store.get("vellum-today") || 0) + 1;
        store.set("vellum-today", n); showToday(n);
      };
    };
    showToday(Number(store.get("vellum-today") || 0));
    const show = (off) => {
      const s = POOL[dailyIndex(off)];
      document.getElementById("story").innerHTML = `
        <div class="story-card">
          <div class="kind">${esc(s.kind)}</div>
          <div class="title">${esc(s.title)}</div>
          <p>${esc(s.text)}</p>
          <div class="actions">
            <a class="btn primary" href="${s.link}">${esc(s.linkLabel)}</a>
            <button class="btn" id="another">Another</button>
          </div>
        </div>`;
      document.getElementById("another").onclick = () => {
        const n = Number(store.get("vellum-offset") || 0) + 1;
        store.set("vellum-offset", n); show(n);
      };
    };
    document.getElementById("seal").onclick = () => {
      store.set("vellum-opened", String(todayKey()));
      show(Number(store.get("vellum-offset") || 0));
      document.getElementById("story").scrollIntoView({ behavior: scrollBehaviour(), block: "start" });
    };
    if (opened) show(offset);
    collectionSearch("all", { placeholder: "Search stories, traditions, stars, texts", label: "Search Vellum", listLabel: "Home" });
  }

  function viewTexts() {
    document.body.classList.remove("night");
    const min = -1600, max = 1800, span = max - min;
    const pct = y => ((y - min) / span * 100).toFixed(2);
    $view.innerHTML = `
      <h2>Sacred Texts</h2>
      <p class="lede">How the great scriptures are built: their parts, languages and ages. Described as each tradition and scholars describe them, without taking sides.</p>
      <div class="collection-search"></div>
      <div class="collection-body">
      <div class="availability-note"><strong>Guides and readers</strong>Eleven of these can be read here in a public-domain English translation, chapter by chapter. Each page says which translation it is and what is not here yet.</div>
      ${TEXTS.map(t => `
        <a class="card link" href="#/texts/${t.id}">
          <div class="sigil">${t.sigil}</div>
          <div class="title">${esc(t.name)}</div>
          <div class="meta">${esc(t.readers)}</div>
          <span class="availability-label">${window.VellumReader && VellumReader.has(t.id) ? "Guide and reader" : t.id === "vodou" ? "Tradition guide" : "Overview and structure"}</span>
          <div class="clear"></div>
        </a>`).join("")}
      <h3>When they took shape</h3>
      <p class="small">Very rough ranges. Many were spoken for centuries before they were written.</p>
      <div class="timeline">
        ${TEXT_TIMELINE.map(r => `
          <div class="tl-row"><a href="#/texts/${r.id}" style="text-decoration:none;color:inherit">${esc(r.label)}</a>
            <div class="tl-track"><div class="tl-bar" style="left:${pct(r.from)}%;width:${Math.max(1.2, (r.to - r.from) / span * 100).toFixed(2)}%"></div></div>
          </div>`).join("")}
        <div class="tl-axis"><div></div><div><span>1600 BCE</span><span>1 CE</span><span>1800</span></div></div>
      </div>
      </div>`;
    collectionSearch("texts", { placeholder: "Search the text guides", label: "Search sacred texts", listLabel: "All texts" });
  }

  // L (from VellumReader.linker) turns books, bars and dots that can be read into links
  function structureHTML(t, L) {
    L = L || (window.VellumReader && VellumReader.has(t.id) ? VellumReader.linker(t.id) : null);
    const bookLink = b => L && L.book(b);
    if (t.shape === "shelves") {
      return t.shelves.map(sh => {
        const total = sh.groups.reduce((a, g) => a + g.books.length, 0);
        return `<div class="shelf">
          <div class="shelf-name">${esc(sh.name)}</div>
          ${sh.note ? `<div class="shelf-note">${esc(sh.note)}</div>` : ""}
          <div class="shelf-row">
            ${sh.groups.map(g => `<div class="group" style="--n:${Math.max(g.books.length, 1.6)}">
              ${g.name ? `<div class="group-name">${esc(g.name)}</div>` : ""}
              <div class="spines">${g.books.map(b => bookLink(b) ? `<a class="spine" href="${bookLink(b)}" title="${esc(b)}" aria-label="Read ${esc(b)}"></a>` : `<span class="spine"></span>`).join("")}</div>
            </div>`).join("")}
          </div>
          <details class="booklist"><summary>${t.id === "bible" || t.id === "tanakh" ? "List the " + total + " books" : "What's inside"}</summary>
            <ul>${sh.groups.map(g => (g.name ? `<li class="gname">${esc(g.name)}</li>` : "") + g.books.map(b => `<li>${bookLink(b) ? `<a href="${bookLink(b)}">${esc(b)}</a>` : esc(b)}</li>`).join("")).join("")}</ul>
          </details>
        </div>`;
      }).join("");
    }
    if (t.shape === "groups") {
      return t.groups.map(g => `<div class="shelf">
          <div class="shelf-name">${esc(g.name)}</div>
          ${g.note ? `<div class="shelf-note">${esc(g.note)}</div>` : ""}
          <ul class="group-list">${g.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>`).join("") + `<p class="small">A few of the lwa in each nation. Houses differ in whom they serve and how.</p>`;
    }
    if (t.shape === "bars") {
      const mx = Math.max(...t.bars);
      return `<div class="bars" role="img" aria-label="${esc(t.barLabel)}">
          ${t.bars.map((v, i) => L && L.chapter(i + 1)
            ? `<a class="bar${t.barMarks[i + 1] ? " mark" : ""}" href="${L.chapter(i + 1)}" style="height:${(v / mx * 100).toFixed(1)}%" title="${i + 1}: ${v} verses" aria-label="Read ${i + 1}"></a>`
            : `<div class="bar${t.barMarks[i + 1] ? " mark" : ""}" style="height:${(v / mx * 100).toFixed(1)}%" title="${i + 1}: ${v} verses"></div>`).join("")}
        </div>
        <div class="bar-legend">${esc(t.barLabel)}</div>
        <ul class="bar-marks">${Object.entries(t.barMarks).map(([k, v]) => `<li>${L && L.chapter(+k) ? `<a href="${L.chapter(+k)}"><b>${k}</b> ${esc(v)}</a>` : `<b>${k}</b> ${esc(v)}`} (${t.bars[k - 1]} verses)</li>`).join("")}</ul>`;
    }
    if (t.shape === "grid") {
      const g = t.grid; let dots = "";
      for (let i = 1; i <= g.total; i++) dots += L && L.chapter(i) ? `<a class="dot${i > g.split ? " b" : ""}" href="${L.chapter(i)}" aria-label="Chapter ${i}">${i}</a>` : `<div class="dot${i > g.split ? " b" : ""}">${i}</div>`;
      return `<div class="dotgrid">${dots}</div>
        <div class="bar-legend"><span style="color:var(--ink-soft)">●</span> ${esc(g.a)} &nbsp; <span style="color:var(--oxblood)">●</span> ${esc(g.b)}</div>`;
    }
    return "";
  }

  // Agora (woeman.github.io/Agora) is the sister game of philosophers. Pages whose world
  // a champion comes from link to that champion's folio there.
  const AGORA_URL = "https://woeman.github.io/Agora/";
  const AGORA = {
    "texts/bible": [["augustine", "Augustine"], ["aquinas", "Thomas Aquinas"], ["ockham", "William of Ockham"]],
    "texts/quran": [["avicenna", "Avicenna"], ["averroes", "Averroes"]],
    "texts/tanakh": [["spinoza", "Baruch Spinoza"]],
    "texts/confucian": [["confucius", "Confucius"]],
    "texts/taoteching": [["laozi", "Laozi"], ["zhuangzi", "Zhuangzi"]],
    "texts/tipitaka": [["buddha", "The Buddha"], ["nagarjuna", "Nāgārjuna"]],
    "myths/greek": [["socrates", "Socrates"], ["plato", "Plato"], ["aristotle", "Aristotle"], ["heraclitus", "Heraclitus"], ["diogenes", "Diogenes"], ["epicurus", "Epicurus"], ["epictetus", "Epictetus"], ["pyrrho", "Pyrrho"]],
    "myths/roman": [["marcus", "Marcus Aurelius"], ["seneca", "Seneca"]]
  };
  function agoraHTML(key) {
    const list = AGORA[key];
    if (!list) return "";
    return `<h3>In Agora</h3>
      <p class="agora">Thinkers from this world fight their corner in Agora, the philosophers' game: ${list.map(([id, name]) =>
        `<a href="${AGORA_URL}#folio=${id}" target="_blank" rel="noopener">${esc(name)}</a>`).join(", ")}.</p>`;
  }

  function viewText(id) {
    document.body.classList.remove("night");
    const t = TEXTS.find(x => x.id === id);
    if (!t) return viewTexts();
    const item = { key: "text:" + t.id, kind: t.id === "vodou" ? "Tradition guide" : "Text guide", title: t.name, sub: "Sacred texts", href: "#/texts/" + t.id };
    const readable = !!(window.VellumReader && VellumReader.has(t.id));
    $view.innerHTML = `
      ${R ? R.backLink("#/texts", "All texts") : `<a class="back" href="#/texts">‹ All texts</a>`}
      ${art("art/texts/" + t.id + ".webp", "hero")}
      <h2>${esc(t.name)}</h2>
      ${readable ? VellumReader.tabs(t.id, "overview") : ""}
      ${R ? R.bar(item) : ""}
      <p class="lede">${esc(t.oneLine)}</p>
      ${readable ? VellumReader.overviewNote(t.id) : `<div class="availability-note"><strong>${t.id === "vodou" ? "Tradition guide" : "Overview only"}</strong>${t.id === "vodou" ? "Explore this living tradition below. It has no single canonical book; the groups and names are a guide, not a scripture index." : "Explore its background and structure below. Full-text reading is not yet available; the book and chapter labels describe the contents."}</div>`}
      <dl class="facts-dl">
        <dt>Read by</dt><dd>${esc(t.readers)}</dd>
        <dt>Language</dt><dd>${esc(t.language)}</dd>
        <dt>When</dt><dd>${esc(t.when)}</dd>
      </dl>
      <h3>How it is built</h3>
      ${readable ? `<p class="small">Tap a part to read it, or see the <a href="#/texts/${t.id}/contents">contents</a>.</p>` : ""}
      ${structureHTML(t)}
      <h3>Worth knowing</h3>
      <ul class="facts">${t.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      ${agoraHTML("texts/" + t.id)}`;
    if (R) R.attach(item, null);
  }

  // Myths has three ways in: Read now (the default), Traditions (the atlas, with an optional globe) and Echoes
  function mythsHead(mode) {
    const tab = (id, href, label) => `<a class="mode${id === mode ? " on" : ""}" href="${href}"${id === mode ? ' aria-current="page"' : ""}>${label}</a>`;
    return `
      <h2>Myths &amp; Folklore</h2>
      <p class="availability-count"><strong>${readableCount()} stories to read</strong> · ${storyCount() - readableCount()} summaries only · ${REGIONS.length} traditions</p>
      <div class="collection-search"></div>
      <nav class="modes" aria-label="Ways to browse myths">${tab("now", "#/myths", "Read now")}${tab("traditions", "#/traditions", "Traditions")}${tab("echoes", "#/echoes", "Echoes")}</nav>`;
  }

  function viewMyths() {
    document.body.classList.remove("night");
    $view.innerHTML = `${mythsHead("now")}
      <div class="collection-body">
        <p class="lede">Every retelling you can read today. Pick a tradition or a length, or search above.</p>
        <div id="readnow"></div>
      </div>`;
    const keep = R ? R.mountReadNow(document.getElementById("readnow")) : null;
    collectionSearch("myths", { placeholder: "Search myths, gods, heroes, places", label: "Search myths", listLabel: "Read now",
      state: () => (keep ? keep().state : {}) });
  }

  function viewTraditions() {
    document.body.classList.remove("night");
    let globeOn = false;
    try { globeOn = localStorage.getItem("vellum-globe") === "1"; } catch (e) {}
    $view.innerHTML = `${mythsHead("traditions")}
      <div class="collection-body">
      <p class="lede">A world atlas of myth, part of the world by part of the world. Open a tradition to read its retellings and see summaries of stories still to come.</p>
      <div class="chips atlas-chips">${CONTINENTS.map(c => `<button type="button" class="chip" data-c="${c.id}">${esc(c.name)}</button>`).join("")}
        <button type="button" class="chip globe-toggle" aria-pressed="${globeOn}">${globeOn ? "Hide the globe" : "Show the globe"}</button></div>
      <div class="globe${globeOn ? "" : " globe-off"}" id="globe"></div>
      ${Object.entries(COMICS).map(([id, c]) => `
        <a class="card link" href="${c.art === false ? "#/tale/" : "#/read/"}${id}"><div class="sigil">Α</div><div class="title">${esc(c.title)}<span class="tag">Read</span></div>
        <div class="meta">${c.art === false ? "Prose retelling · comic artwork not yet available" : c.panels.length + " panels"} · ${esc((REGIONS.find(r => r.id === c.region) || {}).name || "")}</div><div class="clear"></div></a>`).join("")}
      ${CONTINENTS.map(c => `<section class="continent" id="c-${c.id}">
        ${art("art/continents/" + c.id + ".webp", "wing")}
        <h3>${esc(c.name)}</h3><p class="small">${esc(c.blurb)}</p>
        ${c.regions.length ? `<div class="region-grid">${c.regions.map(id => REGIONS.find(r => r.id === id)).map(r => `<a class="region-tile" href="#/myths/${r.id}">${art("art/regions/" + r.id + ".webp", "tile")}
          <div class="mark">${r.mark}</div><div class="name">${esc(r.name)}</div>
          <div class="count">${readableStories(r.stories)} readable · ${r.stories.length} listed</div></a>`).join("")}</div>` : ""}
        ${c.coming.length ? `<p class="coming">Coming: ${c.coming.map(esc).join(", ")}.</p>` : ""}
      </section>`).join("")}
      </div>`;
    const globeEl = document.getElementById("globe");
    let mounted = false;
    const mountGlobe = () => { if (!mounted && window.Globe) { Globe.mount(globeEl, null); mounted = true; } };
    if (globeOn) mountGlobe();
    const tog = $view.querySelector(".globe-toggle");
    tog.onclick = () => {
      globeOn = !globeOn;
      try { localStorage.setItem("vellum-globe", globeOn ? "1" : "0"); } catch (e) {}
      globeEl.classList.toggle("globe-off", !globeOn);
      tog.setAttribute("aria-pressed", globeOn); tog.textContent = globeOn ? "Hide the globe" : "Show the globe";
      if (globeOn) mountGlobe();
    };
    // a chip turns the globe (when it's showing) to that part of the world, then opens its section
    $view.querySelectorAll(".chip[data-c]").forEach(b => b.onclick = () => {
      const el = document.getElementById("c-" + b.dataset.c);
      const turns = globeOn && window.Globe && Globe.places[b.dataset.c];
      $view.querySelectorAll(".chip[data-c]").forEach(x => x.classList.toggle("on", x === b));
      if (turns) Globe.turn(b.dataset.c);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: scrollBehaviour(), block: "start" }), turns ? 1300 : 0);
    });
    collectionSearch("myths", { placeholder: "Search myths, gods, heroes, places", label: "Search myths", listLabel: "Traditions" });
  }

  function viewEchoesList() {
    document.body.classList.remove("night");
    $view.innerHTML = `${mythsHead("echoes")}
      <div class="collection-body">
        <p class="lede">Same story, different world: the same shapes turn up all over the map.</p>
        ${ECHOES.map(e => `<a class="card link" href="#/echoes/${e.id}"><div class="sigil">${e.mark}</div><div class="title">${esc(e.title)}</div>
          <div class="meta">${e.items.length} worlds · ${e.md ? "Essay and comparisons" : "Comparisons only"}${e.md && R && R.wordsFor(e.md) ? " · " + R.timeLabel(R.wordsFor(e.md)) : ""}</div><div class="clear"></div></a>`).join("")}
      </div>`;
    collectionSearch("myths", { placeholder: "Search myths, gods, heroes, places", label: "Search myths", listLabel: "Echoes" });
  }

  // a prose retelling for a story with no comic yet (story.md set in data-myths.js)
  function viewTale(id) {
    document.body.classList.remove("night");
    const r = REGIONS.find(x => x.stories.some(st => st.id === id));
    const st = r && r.stories.find(x => x.id === id);
    if (!st || !st.md) return viewMyths();
    const item = { key: "tale:" + st.id, kind: "Retelling", title: st.title, sub: r.name, href: "#/tale/" + st.id, md: st.md,
      words: R ? R.wordsFor(st.md) : 0, track: true };
    $view.innerHTML = `${R ? R.backLink("#/myths/" + r.id, r.name) : `<a class="back" href="#/myths/${r.id}">‹ ${esc(r.name)}</a>`}${art("art/stories/" + st.id + ".webp", "hero")}
      ${R ? R.bar(item) : ""}<div class="prose">Unrolling…</div>
      <div class="reader-end"><a class="btn" href="#/myths/${r.id}">More ${esc(r.name)} myths</a> <a class="btn" href="#/myths">Read now</a></div>`;
    const here = location.hash;
    fetch(st.md).then(x => x.ok ? x.text() : Promise.reject()).then(t => {
      const el = $view.querySelector(".prose"); if (!el || location.hash !== here) return;
      el.innerHTML = md(t);
      if (R) R.attach(item, el);
    }).catch(() => { const el = $view.querySelector(".prose"); if (el) el.textContent = "This story couldn't be loaded."; });
  }

  function viewEchoes(id) {
    document.body.classList.remove("night");
    const e = ECHOES.find(x => x.id === id);
    if (!e) return viewEchoesList();
    const item = { key: "echo:" + e.id, kind: e.md ? "Comparison and essay" : "Comparison", title: e.title, sub: "Echoes", href: "#/echoes/" + e.id,
      md: e.md, words: e.md && R ? R.wordsFor(e.md) : 0, track: !!e.md };
    const regionName = rid => { const r = REGIONS.find(x => x.id === rid); return r ? r.name : (CONTINENTS.find(c => c.id === rid) || {}).name || ""; };
    $view.innerHTML = `
      ${R ? R.backLink("#/echoes", "Echoes") : `<a class="back" href="#/echoes">‹ Echoes</a>`}
      ${art("art/echoes/" + e.id + ".webp", "hero")}
      <h2>${esc(e.title)}</h2>
      ${R ? R.bar(item) : ""}
      <p class="lede">${esc(e.blurb)}</p>
      ${e.items.map(i => `<div class="story-row">
        <span class="t">${esc(i.name)}</span> ${REGIONS.some(r => r.id === i.region) ? `<a class="tag" href="#/myths/${i.region}">${esc(regionName(i.region))}</a>` : `<span class="tag soon">${esc(regionName(i.region))}</span>`}
        <p>${esc(i.text)}</p></div>`).join("")}
      ${e.md ? `<div class="prose">Unrolling…</div>` : ""}`;
    const here = location.hash;
    if (e.md) fetch(e.md).then(x => x.ok ? x.text() : Promise.reject()).then(t => {
      const el = $view.querySelector(".prose"); if (!el || location.hash !== here) return;
      el.innerHTML = md(t);
      if (R) R.attach(item, $view);
    }).catch(() => { const el = $view.querySelector(".prose"); if (el) el.remove(); if (R) R.attach(Object.assign(item, { track: false }), null); });
    else if (R) R.attach(item, null);
  }

  function viewRegion(id) {
    document.body.classList.remove("night");
    const r = REGIONS.find(x => x.id === id);
    if (!r) return viewMyths();
    $view.innerHTML = `
      ${R ? R.backLink("#/traditions", "Traditions") : `<a class="back" href="#/traditions">‹ Traditions</a>`}
      <div class="globe" id="globe"></div>
      ${art("art/regions/" + r.id + ".webp", "hero")}
      <h2>${esc(r.name)}</h2>
      <p class="lede">${esc(r.blurb)}</p>
      <p class="availability-count">${readableStories(r.stories)} readable · ${r.stories.length - readableStories(r.stories)} summaries only</p>
      ${r.stories.map(s => `<div class="story-row">
        ${art("art/stories/" + s.id + ".webp", "story-art")}
        ${s.ready ? `<a class="t" href="#/read/${s.id}">${esc(s.title)}</a><span class="tag">Read comic</span>` : s.md ? `<a class="t" href="#/tale/${s.id}">${esc(s.title)}</a><span class="tag">Read story${R && R.wordsFor(s.md) ? " · " + R.minutes(R.wordsFor(s.md)) + " min" : ""}</span>` : `<span class="t">${esc(s.title)}</span><span class="tag soon">Summary only</span>`}
        <p>${esc(s.summary)}</p></div>`).join("")}
      ${agoraHTML("myths/" + r.id)}`;
    if (window.Globe) Globe.mount(document.getElementById("globe"), r.id);
    if (R) R.listShown(r.name);
  }

  function panelPlaceholder(i, scene) {
    return `<div class="ph"><div><div class="num">${ROMAN[i] || i}</div><div class="scene">${esc(scene)}</div><div class="soon">Art to come</div></div></div>`;
  }

  function viewReader(id) {
    document.body.classList.remove("night");
    const c = COMICS[id];
    if (!c) return viewMyths();
    const item = { key: "read:" + id, kind: "Illustrated story", title: c.title, sub: (REGIONS.find(r => r.id === c.region) || {}).name || "", href: "#/read/" + id, track: true };
    $view.innerHTML = `
      ${R ? R.backLink("#/myths/" + c.region, "Back") : `<a class="back" href="#/myths/${c.region}">‹ Back</a>`}
      <div class="reader">
        <h2>${esc(c.title)}</h2>
        ${R ? R.bar(item) : ""}
        <div class="src">After ${esc(c.sources)}</div>
        ${c.panels.map((p, i) => `<div class="panel">
          <div class="panel-frame" data-i="${i + 1}" data-scene="${esc(p.scene)}">
            <img src="${p.art}" alt="${esc(p.scene)}" loading="lazy">
          </div>
          <div class="caption">${esc(p.caption)}</div>
        </div>`).join("")}
        <div class="reader-actions">
          ${c.md ? `<a class="btn" href="#/prose/${id}">Read it as a story</a>` : ""}
          <a class="btn" href="#/myths">More myths</a>
        </div>
      </div>`;
    $view.querySelectorAll(".panel-frame img").forEach(img => {
      const fail = () => { const f = img.parentElement; f.innerHTML = panelPlaceholder(Number(f.dataset.i), f.dataset.scene); };
      img.addEventListener("error", fail);
      if (img.complete && img.naturalWidth === 0) fail();
    });
    if (R) R.attach(item, $view.querySelector(".reader"));
  }

  function md(src) {
    const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<em>$1</em>");
    return src.split(/\n\s*\n/).map(block => {
      const b = block.trim();
      if (!b) return "";
      if (b.startsWith("# ")) return `<h1>${inline(b.slice(2))}</h1>`;
      if (b.startsWith("## ")) return `<h2>${inline(b.slice(3))}</h2>`;
      if (b.startsWith("> ")) return `<blockquote>${inline(b.replace(/^> ?/gm, ""))}</blockquote>`;
      return `<p>${inline(b.replace(/\n/g, " "))}</p>`;
    }).join("");
  }

  function viewProse(id) {
    document.body.classList.remove("night");
    const c = COMICS[id];
    if (!c || !c.md) return viewMyths();
    const item = { key: "tale:" + id, kind: "Retelling", title: c.title, sub: (REGIONS.find(r => r.id === c.region) || {}).name || "", href: "#/prose/" + id,
      md: c.md, words: R ? R.wordsFor(c.md) : 0, track: true };
    $view.innerHTML = `<a class="back" href="#/read/${id}">‹ Back to the panels</a>${R ? R.bar(item) : ""}<div class="prose">Unrolling…</div>`;
    const here = location.hash;
    fetch(c.md).then(r => r.ok ? r.text() : Promise.reject()).then(t => {
      const el = $view.querySelector(".prose"); if (!el || location.hash !== here) return;
      el.innerHTML = md(t);
      if (R) R.attach(item, el);
    }).catch(() => { const el = $view.querySelector(".prose"); if (el) el.textContent = "This story couldn't be loaded."; });
  }

  /* ---------- the heavens: real star charts on a night sky ---------- */
  const STAR_COL = ["#ffc58f", "#ffe6bd", "#fff6e4", "#dde7ff"];
  const starR = m => Math.max(.3, 2.55 - .4 * m);
  const drawingFor = c => (c.sign ? "art/vellum/zodiac/" : "art/vellum/constellations/") + c.id + ".webp";
  const byName = (a, b) => a.name.localeCompare(b.name);
  const SKY_GROUPS = [
    { id: "signs", title: "The twelve star signs", note: "The constellations the Sun passes through, in their order through the year.", list: () => STAR_SIGNS.map(id => CONSTELLATIONS.find(c => c.id === id)) },
    { id: "ancient", title: "Ptolemy's constellations", note: "The rest of the 48 that Ptolemy listed in Alexandria in the 2nd century, most of them Greek myths. His great ship Argo is now three.", list: () => CONSTELLATIONS.filter(c => c.group === "ancient").sort(byName) },
    { id: "modern", title: "Modern constellations", note: "Added from the 1500s on, many for the southern sky that Greek astronomers never saw.", list: () => CONSTELLATIONS.filter(c => c.group === "modern").sort(byName) }
  ];
  const prefs = { get(k, d) { try { const v = localStorage.getItem("vellum-sky-" + k); return v === null ? d : v === "1"; } catch (e) { return d; } },
                  set(k, v) { try { localStorage.setItem("vellum-sky-" + k, v ? "1" : "0"); } catch (e) {} } };

  function starSVG(c, opts = {}) {
    const k = SKY[c.id], gid = "sky-" + c.id + (opts.big ? "-big" : "");
    const f1 = n => n.toFixed(1), f2 = n => n.toFixed(2);
    const field = k.f.map(([x, y, m]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f2(starR(m) * .85)}" opacity="${f2(Math.max(.28, Math.min(.8, 1.05 - m * .13)))}"/>`).join("");
    const lines = k.l.map(([a, b]) => `<line x1="${k.s[a][0]}" y1="${k.s[a][1]}" x2="${k.s[b][0]}" y2="${k.s[b][1]}"/>`).join("");
    const stars = k.s.map(([x, y, m, col]) => (m < 1.6 ? `<circle class="glow" cx="${x}" cy="${y}" r="${f2(starR(m) * 2.6)}" fill="${STAR_COL[col]}"/>` : "") +
      `<circle cx="${x}" cy="${y}" r="${f2(starR(m))}" fill="${STAR_COL[col]}"/>`).join("");
    const names = opts.big ? k.n.map(([i, name, side, dy]) => {
      const [x, y] = k.s[i];
      return `<text x="${f1(x + side * 2.6)}" y="${f1(y + 1.1 + dy)}" text-anchor="${side < 0 ? "end" : "start"}">${esc(name)}</text>`;
    }).join("") : "";
    const drawing = opts.drawing ? `<image class="drawing" href="${opts.drawing}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid meet"/>` : "";
    return `<svg viewBox="0 0 100 100" class="sky ${opts.cls || ""}" role="img" aria-label="Star chart of ${esc(c.name)}">
      <defs><radialGradient id="${gid}" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="#1f2a46"/><stop offset=".55" stop-color="#131b2e"/><stop offset="1" stop-color="#090d17"/></radialGradient></defs>
      <rect width="100" height="100" fill="url(#${gid})"/>
      <g class="field">${field}</g>${drawing}
      <g class="lines">${lines}</g>
      <g class="stars">${stars}</g>
      <g class="names">${names}</g>
    </svg>`;
  }

  const conTile = c => `<a class="con-tile" data-id="${c.id}" href="#/heavens/${c.id}">${starSVG(c)}
    <div class="name">${c.sign ? `<span class="sym">${c.sign}&#xFE0E;</span> ` : ""}${esc(c.name)}</div><div class="meaning">${esc(c.meaning)}</div></a>`;

  let disposeHeavensDrawings = null;

  function createHeavensDrawingLoader(root) {
    const tiles = Array.from(root.querySelectorAll(".con-tile[data-id]"));
    const requested = new WeakSet(), pending = new Set();
    let active = true, visible = false, observer = null;
    const load = tile => {
      if (!active || !visible || !root.contains(tile) || requested.has(tile)) return;
      const c = CONSTELLATIONS.find(x => x.id === tile.dataset.id); if (!c) return;
      requested.add(tile);
      if (observer) observer.unobserve(tile);
      const src = drawingFor(c), probe = new Image();
      pending.add(probe);
      const finish = () => { pending.delete(probe); probe.onload = probe.onerror = null; };
      probe.onload = () => {
        finish();
        if (!active || !root.contains(tile)) return;
        const svg = tile.querySelector("svg.sky"), lines = svg && svg.querySelector(".lines");
        if (!lines || svg.querySelector(".drawing")) return;
        const im = document.createElementNS("http://www.w3.org/2000/svg", "image");
        im.setAttribute("class", "drawing"); im.setAttribute("href", src);
        im.setAttribute("x", "0"); im.setAttribute("y", "0"); im.setAttribute("width", "100"); im.setAttribute("height", "100");
        im.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svg.insertBefore(im, lines);
      };
      probe.onerror = finish;
      probe.src = src;
    };
    // Keep every star chart available; fetch the drawings shortly before their cards enter view.
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(entries => {
        if (!active || !visible) return;
        entries.forEach(entry => { if (entry.isIntersecting) load(entry.target); });
      }, { rootMargin: "320px 0px" });
    }
    return {
      setVisible(on) {
        if (!active) return;
        visible = !!on;
        if (observer) {
          observer.disconnect(); observer.takeRecords();
          if (visible) tiles.forEach(tile => { if (root.contains(tile) && !requested.has(tile)) observer.observe(tile); });
        } else if (visible) tiles.forEach(load);
      },
      dispose() {
        active = false; visible = false;
        if (observer) { observer.disconnect(); observer.takeRecords(); }
        pending.forEach(probe => { probe.onload = probe.onerror = null; });
        pending.clear();
      }
    };
  }

  function viewHeavens() {
    document.body.classList.add("night");
    $view.innerHTML = `
      <h2>The Heavens</h2>
      <div class="collection-search"></div>
      <div class="collection-body">
      <div class="chips sky-chips sky-all"><button class="chip" data-t="drawing" aria-pressed="false">Show all drawings</button></div>
      <p class="lede">Constellations and the stories hung on them, charted from real star positions, with notes on what you can see from Sydney.</p>
      <a class="card link" href="#/heavens/astro"><div class="title">Astronomy and astrology</div><div class="meta">One study for two thousand years, then two. The zodiac and its myths.</div></a>
      <p class="small">All 88 constellations astronomers use today to map the whole sky. Charts show real star positions with north at the top, as in a star atlas; from Sydney, the northern constellations appear upside down.</p>
      <div class="chips sky-jump">${SKY_GROUPS.map(g => `<a class="chip" href="#/heavens" data-jump="${g.id}">${esc(g.title.replace("The twelve ", ""))}</a>`).join("")}</div>
      ${SKY_GROUPS.map(g => { const list = g.list(); return `<section class="sky-group" id="sky-${g.id}">
        <h3>${esc(g.title)} <span class="count">${list.length}</span></h3><p class="small">${esc(g.note)}</p>
        <div class="con-grid">${list.map(conTile).join("")}</div></section>`; }).join("")}
      </div>`;
    $view.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault(); const s = document.getElementById("sky-" + a.dataset.jump); if (s) s.scrollIntoView({ behavior: scrollBehaviour() });
    }));
    // one button for every drawing at once; it shares the setting with each chart's own Drawing button
    const btn = $view.querySelector(".sky-all .chip"), root = $view;
    const drawings = createHeavensDrawingLoader(root);
    disposeHeavensDrawings = () => drawings.dispose();
    const setAll = on => {
      root.querySelectorAll(".con-grid").forEach(g => g.classList.toggle("no-drawing", !on));
      btn.setAttribute("aria-pressed", on); btn.classList.toggle("on", on);
      btn.textContent = on ? "Hide drawings" : "Show all drawings";
      drawings.setVisible(on);
    };
    setAll(prefs.get("drawing", true));
    btn.addEventListener("click", () => { const on = btn.getAttribute("aria-pressed") !== "true"; setAll(on); prefs.set("drawing", on); });
    collectionSearch("heavens", { placeholder: "Search 88 constellations by name or meaning", label: "Search constellations", listLabel: "All constellations" });
  }

  function viewConstellation(id) {
    if (id === "astro") return viewAstro();
    document.body.classList.add("night");
    const c = CONSTELLATIONS.find(x => x.id === id);
    if (!c) return viewHeavens();
    const draw = drawingFor(c);
    const group = SKY_GROUPS.find(g => g.id === (c.sign ? "signs" : c.group)).list(), gi = group.indexOf(c);
    const sib = n => group[(gi + n + group.length) % group.length];
    const lines = prefs.get("lines", true), names = prefs.get("names", true), wantDraw = prefs.get("drawing", true);
    const item = { key: "sky:" + c.id, kind: "Star chart", title: c.name, sub: c.meaning, href: "#/heavens/" + c.id };
    $view.innerHTML = `
      ${R ? R.backLink("#/heavens", "All constellations") : `<a class="back" href="#/heavens">‹ All constellations</a>`}
      <h2>${c.sign ? `<span class="sym">${c.sign}&#xFE0E;</span> ` : ""}${esc(c.name)}</h2>
      <p class="lede">${esc(c.meaning)}</p>
      ${R ? `<div class="reader-bar sky-bar">${R.saveButton(item)}</div>` : ""}
      <div class="chart${lines ? "" : " no-lines"}${names ? "" : " no-names"} no-drawing">${starSVG(c, { cls: "star-map", big: true, drawing: draw })}</div>
      <div class="chips sky-chips">
        <button class="chip" data-t="lines" aria-pressed="${lines}">Lines</button>
        <button class="chip" data-t="names" aria-pressed="${names}">Star names</button>
        <button class="chip" data-t="drawing" aria-pressed="false" disabled>Drawing</button>
      </div>
      <p class="small sky-soon">No drawing for ${esc(c.name)} yet.</p>
      <p class="small sky-size">About ${SKY[c.id].deg}° across the sky. Your fist held at arm's length covers about 10°.</p>
      ${art("art/constellations/" + c.id + ".webp", "hero")}
      <h3>The myth</h3><p>${esc(c.myth)}</p>
      <h3>From Sydney</h3><p>${esc(c.season)}</p>
      ${c.also ? `<h3>Also</h3><p>${esc(c.also)}</p>` : ""}
      <div class="sign-nav"><a href="#/heavens/${sib(-1).id}">‹ ${esc(sib(-1).name)}</a><a href="#/heavens/${sib(1).id}">${esc(sib(1).name)} ›</a></div>`;
    const chart = $view.querySelector(".chart");
    const set = (t, on) => {
      chart.classList.toggle("no-" + t, !on);
      const b = $view.querySelector(`.sky-chips [data-t="${t}"]`); if (b) { b.setAttribute("aria-pressed", on); b.classList.toggle("on", on); }
    };
    set("lines", lines); set("names", names);
    $view.querySelectorAll(".sky-chips .chip").forEach(b => b.addEventListener("click", () => {
      const on = b.getAttribute("aria-pressed") !== "true"; set(b.dataset.t, on); prefs.set(b.dataset.t, on);
    }));
    if (R) R.attach(item, null);
    // fainter background stars come in a small file of their own, so the list page stays light
    fetch("sky/" + c.id + ".json").then(r => r.ok ? r.json() : []).then(deep => {
      const g = chart.querySelector(".field"); if (!g || !chart.isConnected) return;
      g.insertAdjacentHTML("beforeend", deep.map(([x, y, m]) => `<circle cx="${x}" cy="${y}" r="${(starR(m) * .85).toFixed(2)}" opacity="${Math.max(.28, Math.min(.8, 1.05 - m * .13)).toFixed(2)}"/>`).join(""));
    }).catch(() => {});
    {
      // the drawing button wakes up only once the picture is really there
      const probe = new Image();
      probe.onload = () => {
        if (!chart.isConnected) return;
        const b = $view.querySelector('.sky-chips [data-t="drawing"]'); b.disabled = false;
        const soon = $view.querySelector(".sky-soon"); if (soon) soon.remove();
        set("drawing", wantDraw);
      };
      probe.src = draw;
    }
  }

  function viewAstro() {
    document.body.classList.add("night");
    const d = new Date();
    $view.innerHTML = `
      <a class="back" href="#/heavens">‹ The Heavens</a>
      <h2>Astronomy and astrology</h2>
      <p class="lede">Astronomy measures what is up there and how it moves. Astrology is a tradition that reads human life and character from the positions of the Sun, Moon and planets.</p>
      <p>For most of history they were one study. They split as astronomy became a science of measurement. Controlled studies have not found that astrology predicts personality or events, and today it lives on as culture, art and personal practice.</p>
      <h3>How they parted</h3>
      <div class="history">${SKY_HISTORY.map(h => `<div class="h"><div class="w">${esc(h.when)}</div><div>${esc(h.what)}</div></div>`).join("")}</div>
      <h3>Why the signs and stars disagree</h3>
      <p>The zodiac signs were fixed to the stars about two thousand years ago. Since then Earth's slow wobble, precession, has slid them nearly a whole sign along. The Sun also crosses a thirteenth constellation, Ophiuchus, the Serpent-Bearer, from about 29 November to 17 December.</p>
      <p class="card">Today the Sun stands in front of <b>${esc(lookupRange(SUN_CONSTELLATION, d))}</b>; the astrological sign is <b>${esc(lookupRange(TROPICAL_SIGN, d))}</b>.</p>
      <h3>The twelve signs and their myths</h3>
      <div class="zodiac">${ZODIAC.map((z, i) => `<a class="zrow" href="#/heavens/${STAR_SIGNS[i]}"><div class="sym">${z.sym}&#xFE0E;</div><div><b>${esc(z.sign)}</b> ${esc(z.myth)}</div></a>`).join("")}</div>`;
  }

  function viewSaved() {
    document.body.classList.remove("night");
    $view.innerHTML = R ? R.savedPageHTML() : "";
    if (R) R.listShown("Saved");
  }

  /* ---------- router ---------- */
  function route() {
    if (disposeHeavensDrawings) { disposeHeavensDrawings(); disposeHeavensDrawings = null; }
    if (typeof R !== "undefined" && R) R.dispose();
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    const tab = { "": "today", texts: "texts", myths: "myths", read: "myths", prose: "myths", echoes: "myths", tale: "myths", traditions: "myths", heavens: "heavens" }[a] || "today";
    document.querySelectorAll("nav.tabs a").forEach(el => {
      const active = el.dataset.tab === tab;
      el.classList.toggle("on", active);
      if (active) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    });
    if (window.Globe) Globe.mount(null);
    document.body.classList.remove("is-cover");
    const parts = h.split("/");
    if (a === "texts" && parts.length > 2 && typeof VellumReader !== "undefined" && VellumReader.route($view, parts, structureHTML)) {}
    else if (a === "texts") b ? viewText(b) : viewTexts();
    else if (a === "myths") b ? viewRegion(b) : viewMyths();
    else if (a === "read") viewReader(b);
    else if (a === "prose") viewProse(b);
    else if (a === "echoes") b ? viewEchoes(b) : viewEchoesList();
    else if (a === "traditions") viewTraditions();
    else if (a === "saved") viewSaved();
    else if (a === "tale") viewTale(b);
    else if (a === "heavens") b ? viewConstellation(b) : viewHeavens();
    else viewToday();
    $view.querySelectorAll("img.art").forEach(img => {
      const gone = () => img.remove();
      img.addEventListener("error", gone);
      if (img.complete && img.naturalWidth === 0) gone();
      // tall pictures and wide banners keep their own shape instead of a 4:3 crop
      const fit = () => { const r = img.naturalWidth / img.naturalHeight; if (r && (r < 1.15 || r > 1.6)) img.classList.add(r < 1.15 ? "tall" : "wide"); };
      if (img.complete && img.naturalWidth) fit(); else img.addEventListener("load", fit);
    });
    window.scrollTo(0, 0);
    document.querySelector('meta[name="theme-color"]').content = document.body.classList.contains("night") ? "#0d121d" : "#e6d4ad";
  }
  window.addEventListener("hashchange", route);
  route();

  // Drop-ins (AI-GUIDE.md): a retelling saved as dropins/stories/<story-id>.md makes that "Soon" story readable.
  if (window.DROPINS) DROPINS.ready.then(() => {
    let added = 0;
    DROPINS.list("story-text").forEach(it => REGIONS.forEach(r => r.stories.forEach(s => {
      if (s.id === it.name && !s.md && !s.ready) { s.md = DROPINS.url(it); added++; }
    })));
    // A fuller retelling saved as dropins/longer/<story-id>.md replaces that story's short built-in text.
    DROPINS.list("story-longer").forEach(it => REGIONS.forEach(r => r.stories.forEach(s => {
      if (s.id === it.name) { s.md = DROPINS.url(it); added++; }
    })));
    // An essay saved as dropins/echoes/<echo-id>.md fills an Echoes page that has none.
    DROPINS.list("echo-text").forEach(it => ECHOES.forEach(e => {
      if (e.id === it.name && !e.md) { e.md = DROPINS.url(it); added++; }
    }));
    // Comic panels saved through incoming/comic-art/ turn the Prometheus comic on once every panel is there.
    const panels = DROPINS.list("comic-panel");
    Object.keys(COMICS).forEach(id => {
      const c = COMICS[id];
      if (c.art !== false || !c.panels.every(p => panels.some(it => it.path === p.art))) return;
      c.panels.forEach(p => { p.art = DROPINS.url(p.art); });
      delete c.art;
      REGIONS.forEach(r => r.stories.forEach(s => { if (s.id === id) { s.ready = true; added++; } }));
    });
    if (added) {
      POOL = buildPool();
      if (/^#\/?$|^#\/?(?:myths(?:\/|$)|tale\/|traditions|saved|echoes\/|read\/)/.test(location.hash) || !location.hash) route();
    }
  });
})();
