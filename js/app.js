/* Vellum — an almanac of the old world. Plain JS, hash routing, no build step. */
(function () {
  const $view = document.getElementById("view");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const art = (src, cls = "") => `<img class="art ${cls}" src="${src}" alt="" loading="lazy">`;
  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

  /* ---------- daily story pool ---------- */
  function buildPool() {
    const pool = [];
    REGIONS.forEach(r => r.stories.forEach(s => pool.push({
      kind: r.name + " myth", title: s.title, text: s.summary,
      link: s.ready ? "#/read/" + s.id : "#/myths/" + r.id, linkLabel: s.ready ? "Read the comic" : "More " + r.name + " myths"
    })));
    CONSTELLATIONS.forEach(c => pool.push({
      kind: "In the sky", title: c.name + ", " + c.meaning, text: c.myth,
      link: "#/heavens/" + c.id, linkLabel: "See the stars"
    }));
    TEXTS.forEach(t => pool.push({
      kind: "Sacred texts", title: t.name, text: t.oneLine,
      link: "#/texts/" + t.id, linkLabel: "See how it's built"
    }));
    return pool;
  }
  const POOL = buildPool();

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
    let html = `
      <div class="seal-wrap">
        <button class="seal" id="seal">One story<small>for tonight</small></button>
      </div>
      <div id="story"></div>
      <div class="card sky-note"><span class="small">The sky today</span><br>
        The Sun is in front of <b>${esc(sunIn)}</b>. Western astrology's calendar says <b>${esc(sign)}</b>.
        ${sunIn.slice(0, 4) !== sign.slice(0, 4) ? `The two have drifted apart over two thousand years. <a href="#/heavens/astro">Why?</a>` : ""}
      </div>
      <h2>The three wings</h2>
      <div class="wings">
        <a class="card link" href="#/texts">${art("art/wings/texts.webp","wing")}<div class="sigil">¶</div><div class="title">Sacred Texts</div><div class="meta">How the Bible, Torah, Quran, Vedas and others are put together</div><div class="clear"></div></a>
        <a class="card link" href="#/myths">${art("art/wings/myths.webp","wing")}<div class="sigil">⚔︎</div><div class="title">Myths &amp; Folklore</div><div class="meta">Greek, Roman, Norse, Egyptian, Eastern and more, told in panels</div><div class="clear"></div></a>
        <a class="card link" href="#/heavens">${art("art/wings/heavens.webp","wing")}<div class="sigil">✶</div><div class="title">The Heavens</div><div class="meta">The constellations, their myths, and how astronomy parted from astrology</div><div class="clear"></div></a>
      </div>`;
    $view.innerHTML = html;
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
      document.getElementById("story").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (opened) show(offset);
  }

  function viewTexts() {
    document.body.classList.remove("night");
    const min = -1600, max = 1800, span = max - min;
    const pct = y => ((y - min) / span * 100).toFixed(2);
    $view.innerHTML = `
      <h2>Sacred Texts</h2>
      <p class="lede">How the great scriptures are built: their parts, languages and ages. Described as each tradition and scholars describe them, without taking sides.</p>
      ${TEXTS.map(t => `
        <a class="card link" href="#/texts/${t.id}">
          <div class="sigil">${t.sigil}</div>
          <div class="title">${esc(t.name)}</div>
          <div class="meta">${esc(t.readers)}</div>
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
      </div>`;
  }

  function structureHTML(t) {
    if (t.shape === "shelves") {
      return t.shelves.map(sh => {
        const total = sh.groups.reduce((a, g) => a + g.books.length, 0);
        return `<div class="shelf">
          <div class="shelf-name">${esc(sh.name)}</div>
          ${sh.note ? `<div class="shelf-note">${esc(sh.note)}</div>` : ""}
          <div class="shelf-row">
            ${sh.groups.map(g => `<div class="group" style="--n:${Math.max(g.books.length, 1.6)}">
              ${g.name ? `<div class="group-name">${esc(g.name)}</div>` : ""}
              <div class="spines">${g.books.map(() => `<span class="spine"></span>`).join("")}</div>
            </div>`).join("")}
          </div>
          <details class="booklist"><summary>${t.id === "bible" || t.id === "tanakh" ? "List the " + total + " books" : "What's inside"}</summary>
            <ul>${sh.groups.map(g => (g.name ? `<li class="gname">${esc(g.name)}</li>` : "") + g.books.map(b => `<li>${esc(b)}</li>`).join("")).join("")}</ul>
          </details>
        </div>`;
      }).join("");
    }
    if (t.shape === "bars") {
      const mx = Math.max(...t.bars);
      return `<div class="bars" role="img" aria-label="${esc(t.barLabel)}">
          ${t.bars.map((v, i) => `<div class="bar${t.barMarks[i + 1] ? " mark" : ""}" style="height:${(v / mx * 100).toFixed(1)}%" title="${i + 1}: ${v} verses"></div>`).join("")}
        </div>
        <div class="bar-legend">${esc(t.barLabel)}</div>
        <ul class="bar-marks">${Object.entries(t.barMarks).map(([k, v]) => `<li><b>${k}</b> ${esc(v)} (${t.bars[k - 1]} verses)</li>`).join("")}</ul>`;
    }
    if (t.shape === "grid") {
      const g = t.grid; let dots = "";
      for (let i = 1; i <= g.total; i++) dots += `<div class="dot${i > g.split ? " b" : ""}">${i}</div>`;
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
    $view.innerHTML = `
      <a class="back" href="#/texts">‹ All texts</a>
      ${art("art/texts/" + t.id + ".webp", "hero")}
      <h2>${esc(t.name)}</h2>
      <p class="lede">${esc(t.oneLine)}</p>
      <dl class="facts-dl">
        <dt>Read by</dt><dd>${esc(t.readers)}</dd>
        <dt>Language</dt><dd>${esc(t.language)}</dd>
        <dt>When</dt><dd>${esc(t.when)}</dd>
      </dl>
      <h3>How it is built</h3>
      ${structureHTML(t)}
      <h3>Worth knowing</h3>
      <ul class="facts">${t.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      ${agoraHTML("texts/" + t.id)}`;
  }

  function viewMyths() {
    document.body.classList.remove("night");
    $view.innerHTML = `
      <h2>Myths &amp; Folklore</h2>
      <p class="lede">The old stories, region by region. Ready ones open as an illustrated reader; the rest are waiting for their art.</p>
      ${Object.entries(COMICS).map(([id, c]) => `
        <a class="card link" href="#/read/${id}"><div class="sigil">Α</div><div class="title">${esc(c.title)}<span class="tag">Read</span></div>
        <div class="meta">${c.panels.length} panels · Greek</div><div class="clear"></div></a>`).join("")}
      <div class="region-grid">
        ${REGIONS.map(r => `<a class="region-tile" href="#/myths/${r.id}">${art("art/regions/" + r.id + ".png", "tile")}
          <div class="mark">${r.mark}</div><div class="name">${esc(r.name)}</div>
          <div class="count">${r.stories.length} stories</div></a>`).join("")}
      </div>`;
  }

  function viewRegion(id) {
    document.body.classList.remove("night");
    const r = REGIONS.find(x => x.id === id);
    if (!r) return viewMyths();
    $view.innerHTML = `
      <a class="back" href="#/myths">‹ All regions</a>
      ${art("art/regions/" + r.id + ".png", "hero")}
      <h2>${esc(r.name)} myths</h2>
      <p class="lede">${esc(r.blurb)}</p>
      ${r.stories.map(s => `<div class="story-row">
        ${s.ready ? `<a class="t" href="#/read/${s.id}">${esc(s.title)}</a><span class="tag">Read</span>` : `<span class="t">${esc(s.title)}</span><span class="tag soon">Soon</span>`}
        <p>${esc(s.summary)}</p></div>`).join("")}
      ${agoraHTML("myths/" + r.id)}`;
  }

  function panelPlaceholder(i, scene) {
    return `<div class="ph"><div><div class="num">${ROMAN[i] || i}</div><div class="scene">${esc(scene)}</div><div class="soon">Art to come</div></div></div>`;
  }

  function viewReader(id) {
    document.body.classList.remove("night");
    const c = COMICS[id];
    if (!c) return viewMyths();
    $view.innerHTML = `
      <a class="back" href="#/myths/${c.region}">‹ Back</a>
      <div class="reader">
        <h2>${esc(c.title)}</h2>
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
    $view.innerHTML = `<a class="back" href="#/read/${id}">‹ Back to the panels</a><div class="prose">Unrolling…</div>`;
    fetch(c.md).then(r => r.ok ? r.text() : Promise.reject()).then(t => {
      $view.querySelector(".prose").innerHTML = md(t);
    }).catch(() => { $view.querySelector(".prose").textContent = "This story couldn't be loaded."; });
  }

  function starSVG(c, opts = {}) {
    const field = [];
    let s = c.id.split("").reduce((a, ch) => a + ch.charCodeAt(0), 0);
    for (let i = 0; i < 28; i++) { s = (s * 9301 + 49297) % 233280; const x = s / 233280 * 100; s = (s * 9301 + 49297) % 233280; const y = s / 233280 * 100; field.push(`<circle class="f" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".35"/>`); }
    return `<svg viewBox="0 0 100 100" class="${opts.cls || ""}" role="img" aria-label="Star pattern of ${esc(c.name)}">
      <rect class="bg" width="100" height="100" fill="#121826"/>
      ${field.join("")}
      ${c.lines.map(([a, b]) => `<line x1="${c.stars[a][0]}" y1="${c.stars[a][1]}" x2="${c.stars[b][0]}" y2="${c.stars[b][1]}" stroke="#b99a5a" stroke-width=".5" opacity=".75"/>`).join("")}
      ${c.stars.map(([x, y, m]) => `<circle class="s" cx="${x}" cy="${y}" r="${(0.8 + m * 0.7).toFixed(2)}" fill="#fff6d8"/>`).join("")}
    </svg>`;
  }

  function viewHeavens() {
    document.body.classList.add("night");
    $view.innerHTML = `
      <h2>The Heavens</h2>
      <p class="lede">Constellations and the stories hung on them, with notes on what you can see from Sydney.</p>
      <a class="card link" href="#/heavens/astro"><div class="title">Astronomy and astrology</div><div class="meta">One study for two thousand years, then two. The zodiac and its myths.</div></a>
      <div class="con-grid">
        ${CONSTELLATIONS.map(c => `<a class="con-tile" href="#/heavens/${c.id}">${starSVG(c)}
          <div class="name">${esc(c.name)}</div><div class="meaning">${esc(c.meaning)}</div></a>`).join("")}
      </div>
      <p class="small" style="margin-top:12px">Star patterns are stylised, north up, not to scale.</p>`;
  }

  function viewConstellation(id) {
    if (id === "astro") return viewAstro();
    document.body.classList.add("night");
    const c = CONSTELLATIONS.find(x => x.id === id);
    if (!c) return viewHeavens();
    $view.innerHTML = `
      <a class="back" href="#/heavens">‹ All constellations</a>
      <h2>${esc(c.name)}</h2>
      <p class="lede">${esc(c.meaning)}</p>
      ${starSVG(c, { cls: "star-map" })}
      ${art("art/constellations/" + c.id + ".png", "hero")}
      <h3>The myth</h3><p>${esc(c.myth)}</p>
      <h3>From Sydney</h3><p>${esc(c.season)}</p>
      <h3>Also</h3><p>${esc(c.also)}</p>`;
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
      <div class="zodiac">${ZODIAC.map(z => `<div class="zrow"><div class="sym">${z.sym}&#xFE0E;</div><div><b>${esc(z.sign)}</b> ${esc(z.myth)}</div></div>`).join("")}</div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    const tab = { "": "today", texts: "texts", myths: "myths", read: "myths", prose: "myths", heavens: "heavens" }[a] || "today";
    document.querySelectorAll("nav.tabs a").forEach(el => el.classList.toggle("on", el.dataset.tab === tab));
    if (a === "texts") b ? viewText(b) : viewTexts();
    else if (a === "myths") b ? viewRegion(b) : viewMyths();
    else if (a === "read") viewReader(b);
    else if (a === "prose") viewProse(b);
    else if (a === "heavens") b ? viewConstellation(b) : viewHeavens();
    else viewToday();
    $view.querySelectorAll("img.art").forEach(img => {
      const gone = () => img.remove();
      img.addEventListener("error", gone);
      if (img.complete && img.naturalWidth === 0) gone();
    });
    window.scrollTo(0, 0);
    document.querySelector('meta[name="theme-color"]').content = document.body.classList.contains("night") ? "#0d121d" : "#e6d4ad";
  }
  window.addEventListener("hashchange", route);
  route();
})();
