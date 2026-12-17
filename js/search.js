/* Vellum search: one index over the myths, traditions, Echoes, the 88 constellations and the sacred text guides.
   Plain script, loaded before js/app.js.
     VellumSearch.find(query, scope)        ranked results; scope "all", "myths", "texts" or "heavens"
     VellumSearch.mount(host, opts)        a search box with live results; opts = { scope, placeholder, label,
                                           hide (element to hide while searching), query (to start with) }
   The index is rebuilt when a search runs, so drop-in retellings that arrive later are found too. */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[ʻʼ’'`|]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

  function build() {
    const out = [];
    const add = (scope, type, title, sub, href, alt, body, extra) => out.push(Object.assign({ scope, type, title, sub, href,
      nt: norm(title), na: norm(alt), nb: norm(body), nm: "" }, extra || {}));
    if (typeof REGIONS !== "undefined") {
      const continentOf = id => (typeof CONTINENTS !== "undefined" ? CONTINENTS.find(c => c.regions.includes(id)) : null) || { name: "" };
      REGIONS.forEach(r => {
        const readable = r.stories.filter(s => s.ready || s.md).length;
        const cont = continentOf(r.id).name;
        add("myths", "Tradition", r.name, `${readable} to read · ${r.stories.length} stories`, "#/myths/" + r.id,
          r.name + " " + cont, r.blurb, { rank: 1 });
        r.stories.forEach(s => {
          const type = s.ready ? "Illustrated story" : s.md ? "Retelling" : "Summary";
          const href = s.ready ? "#/read/" + s.id : s.md ? "#/tale/" + s.id : "#/myths/" + r.id;
          add("myths", type, s.title, r.name, href, r.name + " " + cont, s.summary,
            { rank: s.md || s.ready ? 0 : 2, key: (s.ready ? "read:" : "tale:") + s.id, md: s.md, summary: s.summary });
        });
      });
    }
    if (typeof ECHOES !== "undefined") ECHOES.forEach(e => add("myths", "Comparison", e.title, e.items.length + " worlds" + (e.md ? " · essay" : ""),
      "#/echoes/" + e.id, e.items.map(i => i.name).join(" "), e.blurb + " " + e.items.map(i => i.text).join(" "), { rank: 1, md: e.md }));
    if (typeof CONSTELLATIONS !== "undefined") CONSTELLATIONS.forEach(c => add("heavens", "Constellation", c.name, c.meaning,
      "#/heavens/" + c.id, (c.sign ? "star sign zodiac " : "") + (c.group || ""), (c.myth || "") + " " + (c.also || ""), { rank: 1, nm: norm(c.meaning) }));
    if (typeof TEXTS !== "undefined") TEXTS.forEach(t => add("texts", t.id === "vodou" ? "Tradition guide" : "Text guide", t.name, t.readers,
      "#/texts/" + t.id, t.readers + " " + t.language, t.oneLine + " " + (t.facts || []).join(" "), { rank: 0 }));
    // books, surahs and chapters that can be read in the scripture reader (js/reader.js)
    if (window.VellumReader) VellumReader.searchEntries().forEach(e => add("texts", "Scripture", e.title, e.sub, e.href, e.alt, "", { rank: 1 }));
    return out;
  }

  function score(e, q, words) {
    let s = 0;
    for (const w of words) {
      const re = new RegExp("(^| )" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      let best = 0;
      if (re.test(e.nt)) best = 40; else if (e.nm && re.test(e.nm)) best = 36; else if (e.nt.includes(w)) best = 22;
      else if (re.test(e.na)) best = 14; else if (w.length > 2 && re.test(e.nb)) best = 4;
      else if (w.length > 3 && e.nb.includes(w)) best = 2;
      if (!best) return 0;
      s += best;
    }
    if (e.nt === q) s += 120; else if (e.nt.startsWith(q)) s += 60; else if (e.nt.includes(q)) s += 25;
    else if (e.nm && e.nm.replace(/^the /, "") === q.replace(/^the /, "")) s += 70;
    return s - (e.rank || 0) * 3;
  }
  function find(query, scope = "all") {
    const q = norm(query);
    if (!q) return [];
    const words = q.split(" ").filter(Boolean);
    // a reference such as "John 3:16" or "Surah 112" goes straight to the passage
    const refs = window.VellumReader && (scope === "all" || scope === "texts") ? VellumReader.lookup(query)
      .map(r => ({ type: "Scripture", title: r.title, sub: r.sub, href: r.href })) : [];
    return refs.concat(build().filter(e => scope === "all" || e.scope === scope)
      .map(e => ({ e, s: score(e, q, words) })).filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s || a.e.title.localeCompare(b.e.title)).map(x => x.e)
      .filter(e => !refs.some(r => r.href === e.href)));
  }

  function resultHTML(e) {
    const words = e.md && window.VellumReading ? VellumReading.wordsFor(e.md) : 0;
    const time = words && e.type !== "Summary" ? " · " + VellumReading.timeLabel(words) : "";
    return `<a class="sr-row" href="${e.href}">
      <span class="sr-type sr-${norm(e.type).replace(/ /g, "-")}">${esc(e.type)}</span>
      <span class="sr-title">${esc(e.title)}</span>
      <span class="sr-sub">${esc(e.sub || "")}${esc(time)}${e.type === "Summary" ? " · no retelling yet" : ""}</span>
      ${e.type === "Summary" && e.summary ? `<span class="sr-sum">${esc(e.summary)}</span>` : ""}
    </a>`;
  }

  let uid = 0;
  function mount(host, opts = {}) {
    const id = "q" + (++uid), scope = opts.scope || "all";
    host.innerHTML = `<form class="search" role="search" aria-label="${esc(opts.label || "Search")}">
        <label class="sr-only" for="${id}">${esc(opts.label || "Search")}</label>
        <input id="${id}" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="${esc(opts.placeholder || "Search")}">
        <button type="button" class="search-clear" aria-label="Clear search" hidden>×</button>
      </form>
      <div class="search-results" aria-live="polite"></div>`;
    const input = host.querySelector("input"), clear = host.querySelector(".search-clear"), out = host.querySelector(".search-results");
    let limit = 25;
    const run = () => {
      const q = input.value.trim();
      clear.hidden = !q;
      [].concat(opts.hide || []).forEach(el => { if (el) el.hidden = !!q; });
      if (!q) { out.innerHTML = ""; return; }
      const list = find(q, scope);
      out.innerHTML = list.length
        ? `<p class="sr-count">${list.length} ${list.length === 1 ? "result" : "results"} for “${esc(q)}”</p>${list.slice(0, limit).map(resultHTML).join("")}
           ${list.length > limit ? `<button type="button" class="btn sr-more">Show all ${list.length}</button>` : ""}`
        : `<p class="sr-count">Nothing found for “${esc(q)}”.${scope !== "all" ? ` <a href="#/" class="sr-all">Search everything</a>` : ""}</p>`;
      const more = out.querySelector(".sr-more");
      if (more) more.addEventListener("click", () => { limit = 1e9; run(); });
      const all = out.querySelector(".sr-all");
      if (all) all.addEventListener("click", ev => { ev.preventDefault(); try { sessionStorage.setItem("vellum-q-all", JSON.stringify(q)); } catch (e) {} location.hash = "#/"; });
    };
    let t = 0;
    input.addEventListener("input", () => { clearTimeout(t); limit = 25; t = setTimeout(run, 90); });
    host.querySelector("form").addEventListener("submit", ev => { ev.preventDefault(); clearTimeout(t); run(); input.blur(); });
    clear.addEventListener("click", () => { input.value = ""; run(); input.focus(); });
    if (opts.query) { input.value = opts.query; run(); }
    return {
      query: () => input.value.trim(),
      label: () => input.value.trim() ? "Results for “" + input.value.trim() + "”" : null
    };
  }

  window.VellumSearch = { find, mount, norm };
})();
