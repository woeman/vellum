/* Vellum reading library: reading times, bookmarks, Continue reading, the Read now list and back-to-results.
   Plain script, loaded before js/app.js. Everything is kept on this device in localStorage ("vellum-library-v1");
   where you came from is kept for the tab in sessionStorage.

   Any reader can reuse the same actions. Give it an item and call two things:
     const item = { key: "scripture:bible/genesis/1", kind: "Scripture", title: "Genesis 1",
                    sub: "The Bible", href: "#/scripture/bible/genesis/1", track: true, words: 797 };
     html += VellumReading.backLink("#/texts/bible", "The Bible");   // goes back to search results or a list if you came from one
     html += VellumReading.bar(item);                                // reading time + Save button
     VellumReading.attach(item, contentElement);                     // after the text is on the page: Save button,
                                                                     // place tracking, and resume from Continue reading
   key must be stable and unique; track: true puts it in Continue reading; words gives the reading time
   (leave it out and attach() counts the words in contentElement). Lists call VellumReading.listShown(label)
   after rendering, so a reader can link back to them and the list returns to the same place. */
(function () {
  const KEY = "vellum-library-v1", WPM = 200;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const local = {
    get() { try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  };
  const ses = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  function lib() {
    const v = local.get();
    v.saved = v.saved && typeof v.saved === "object" ? v.saved : {};
    v.places = v.places && typeof v.places === "object" ? v.places : {};
    v.words = v.words && typeof v.words === "object" ? v.words : {};
    return v;
  }
  const brief = it => ({ key: it.key, kind: it.kind || "", title: it.title || "", sub: it.sub || "", href: it.href, track: !!it.track });

  /* ---------- reading time ---------- */
  function wordsFor(path) {
    if (!path) return 0;
    const rel = String(path).replace(/^https?:\/\/[^#?]*?\/vellum\//, "").replace(/^\.?\//, "");
    if (typeof READING_WORDS === "object" && READING_WORDS[rel]) return READING_WORDS[rel];
    return lib().words[rel] || 0;
  }
  function rememberWords(path, n) {
    if (!path || !n) return;
    const v = lib(), rel = String(path).replace(/^https?:\/\/[^#?]*?\/vellum\//, "");
    if (v.words[rel] === n) return;
    v.words[rel] = n; local.set(v);
  }
  const countWords = text => (String(text).match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
  const minutes = w => Math.max(1, Math.round(w / WPM));
  const timeLabel = w => w ? minutes(w) + " min read" : "";

  /* ---------- the readable stories, for Read now and the daily pick ---------- */
  function readable() {
    const out = [];
    if (typeof REGIONS === "undefined") return out;
    REGIONS.forEach(r => r.stories.forEach(s => {
      if (!s.ready && !s.md) return;
      const comic = !!s.ready;
      out.push({ key: (comic ? "read:" : "tale:") + s.id, id: s.id, kind: comic ? "Illustrated story" : "Retelling",
        title: s.title, sub: r.name, region: r.id, summary: s.summary, href: (comic ? "#/read/" : "#/tale/") + s.id,
        md: s.md, words: wordsFor(s.md), track: true });
    }));
    return out;
  }
  function dayKey(d = new Date()) { return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function hash(n) { let x = n ^ 0x7f4a7c15; x = Math.imul(x ^ (x >>> 16), 0x85ebca6b); x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35); return (x ^ (x >>> 16)) >>> 0; }
  function dailyPick(offset = 0) {
    const list = readable();
    if (!list.length) return null;
    return list[(hash(dayKey()) + offset * 7919) % list.length];
  }

  /* ---------- bookmarks and places ---------- */
  function isSaved(key) { return !!lib().saved[key]; }
  function toggleSaved(item) {
    const v = lib();
    if (v.saved[item.key]) delete v.saved[item.key];
    else v.saved[item.key] = Object.assign(brief(item), { at: Date.now() });
    local.set(v);
    return !!v.saved[item.key];
  }
  function savedList() { return Object.values(lib().saved).sort((a, b) => b.at - a.at); }
  function notePlace(item, pct, y) {
    const v = lib(), old = v.places[item.key] || {};
    v.places[item.key] = Object.assign(brief(item), { at: Date.now(), pct: Math.max(0, Math.min(1, pct)), y: Math.max(0, Math.round(y)),
      done: old.done || pct >= .97, words: item.words || old.words || 0 });
    // keep the 40 most recent places
    const keys = Object.keys(v.places).sort((a, b) => v.places[b].at - v.places[a].at);
    keys.slice(40).forEach(k => delete v.places[k]);
    local.set(v);
  }
  function placeOf(key) { return lib().places[key] || null; }
  // Continue reading: tracked items you scrolled into and haven't finished
  function continueList(n = 3) {
    return Object.values(lib().places).filter(p => p.track && !p.done && p.y > 240 && p.pct < .97)
      .sort((a, b) => b.at - a.at).slice(0, n);
  }
  function recentList(n = 12) { return Object.values(lib().places).sort((a, b) => b.at - a.at).slice(0, n); }
  function forget(key) { const v = lib(); delete v.places[key]; local.set(v); }

  /* ---------- where you came from ---------- */
  let current = location.hash || "#/", previous = null, listNow = null;
  window.addEventListener("hashchange", () => { previous = current; current = location.hash || "#/"; });
  // a list says what it is called once it has rendered; links followed from it can then return to it
  function listShown(label, extra) {
    listNow = { href: location.hash || "#/", label, extra: extra || null };
    const ret = ses.get("vellum-return");
    const restoring = ret && ret.href === listNow.href && (ses.get("vellum-restore") === ret.href || previous === ret.target);
    ses.del("vellum-restore");
    if (restoring) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, ret.y || 0)));
    return restoring ? ret : null;
  }
  // the state a list asked to keep (a search query, a filter), only when coming back to it
  function returning(href) {
    const ret = ses.get("vellum-return");
    if (!ret || ret.href !== href) return null;
    return (ses.get("vellum-restore") === href || previous === ret.target) ? ret : null;
  }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (!a || !listNow || listNow.href !== (location.hash || "#/")) return;
    if (a.classList.contains("back")) return;
    const target = a.getAttribute("href");
    if (target === listNow.href) return;
    const extra = typeof listNow.extra === "function" ? listNow.extra() : listNow.extra;
    ses.set("vellum-return", { href: listNow.href, label: (extra && extra.label) || listNow.label, target, y: window.scrollY, at: Date.now(), state: extra && extra.state });
    if (a.dataset.resume) ses.set("vellum-resume", a.dataset.resume);
  }, true);
  function backLink(defHref, defLabel) {
    const ret = ses.get("vellum-return"), here = location.hash;
    const use = ret && ret.target === here && Date.now() - ret.at < 6 * 3600e3;
    const href = use ? ret.href : defHref, label = use ? ret.label : defLabel;
    return `<a class="back" href="${esc(href)}"${use ? ' data-return="1"' : ""}>‹ ${esc(label)}</a>`;
  }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.back[data-return]");
    if (a) ses.set("vellum-restore", a.getAttribute("href"));
  }, true);

  /* ---------- the reader bar ---------- */
  function bar(item) {
    const t = item.words ? timeLabel(item.words) : "";
    return `<div class="reader-bar" data-key="${esc(item.key)}">
      <span class="reader-meta">${[item.kind, t].filter(Boolean).map(esc).join(" · ")}</span>
      ${saveButton(item)}
    </div>`;
  }
  function saveButton(item) {
    const on = isSaved(item.key);
    return `<button type="button" class="save-btn${on ? " on" : ""}" aria-pressed="${on}" data-save="${esc(item.key)}">${on ? "★ Saved" : "☆ Save"}</button>`;
  }
  function wireSave(root, item) {
    root.querySelectorAll(`[data-save="${CSS.escape(item.key)}"]`).forEach(b => b.addEventListener("click", () => {
      const on = toggleSaved(item);
      root.querySelectorAll(`[data-save="${CSS.escape(item.key)}"]`).forEach(x => {
        x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); x.textContent = on ? "★ Saved" : "☆ Save";
      });
    }));
  }
  let detach = null;
  function attach(item, content) {
    dispose();
    const root = document.getElementById("view") || document;
    if (!item.words && content && item.track) {
      item.words = countWords(content.textContent || "");
      if (item.md) rememberWords(item.md, item.words);
      const meta = root.querySelector(".reader-bar .reader-meta");
      if (meta && item.words) meta.textContent = [item.kind, timeLabel(item.words)].filter(Boolean).join(" · ");
    }
    wireSave(root, item);
    if (!item.track) { notePlace(Object.assign({}, item), 0, 0); return; }
    const el = content || root;
    const measure = () => {
      const r = el.getBoundingClientRect(), top = r.top + window.scrollY, h = Math.max(1, r.height);
      return { pct: (window.scrollY + window.innerHeight - top) / h, y: window.scrollY };
    };
    let last = 0, raf = 0, alive = true;
    const save = () => { if (!alive) return; const m = measure(); notePlace(item, m.pct, m.y); last = Date.now(); };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; if (Date.now() - last > 700) save(); });
    };
    // resume where you left off when you came from Continue reading
    const resume = ses.get("vellum-resume");
    ses.del("vellum-resume");
    const place = placeOf(item.key);
    if (resume === item.key && place && place.y > 0) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const r = el.getBoundingClientRect(), top = r.top + window.scrollY;
        // place by share of the text, so a different screen width still lands near the same paragraph
        const y = place.pct && r.height > 0 ? Math.max(0, top + place.pct * r.height - window.innerHeight) : place.y;
        window.scrollTo(0, Math.min(y, document.documentElement.scrollHeight));
        save();
      }));
    } else if (!place || place.done) {
      notePlace(Object.assign({}, item, { }), 0, 0);
      if (place && place.done) { const v = lib(); if (v.places[item.key]) { v.places[item.key].done = false; local.set(v); } }
    } else {
      const v = lib(); if (v.places[item.key]) { v.places[item.key].at = Date.now(); local.set(v); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", save);
    detach = () => { save(); alive = false; window.removeEventListener("scroll", onScroll); window.removeEventListener("pagehide", save); if (raf) cancelAnimationFrame(raf); };
  }
  function dispose() { if (detach) { const d = detach; detach = null; d(); } }

  /* ---------- small lists ---------- */
  function rowHTML(p, opts = {}) {
    const href = esc(p.href);
    const pct = p.track && !p.done && p.pct ? Math.round(Math.min(.99, p.pct) * 100) : 0;
    const time = p.words ? timeLabel(p.words) : (wordsFor(p.md) ? timeLabel(wordsFor(p.md)) : "");
    return `<a class="lib-row" href="${href}"${opts.resume ? ` data-resume="${esc(p.key)}"` : ""}>
      <span class="lib-title">${esc(p.title)}</span>
      <span class="lib-meta">${[p.kind, p.sub, opts.resume && pct ? pct + "% read" : time].filter(Boolean).map(esc).join(" · ")}</span>
      ${opts.resume && pct ? `<span class="lib-progress" aria-hidden="true"><span style="width:${pct}%"></span></span>` : ""}
    </a>`;
  }
  function continueHTML() {
    const list = continueList(3);
    if (!list.length) return "";
    return `<section class="continue" aria-label="Continue reading"><h2 class="cover-label">Continue reading</h2>
      ${list.map(p => rowHTML(p, { resume: true })).join("")}</section>`;
  }

  /* ---------- Read now ---------- */
  const LENGTHS = [
    { id: "", label: "Any length" },
    { id: "short", label: "Up to 2 min", test: w => minutes(w) <= 2 },
    { id: "long", label: "3 min or more", test: w => minutes(w) >= 3 }
  ];
  function readNowHTML(state) {
    const all = readable();
    const regions = REGIONS.filter(r => all.some(x => x.region === r.id));
    const f = Object.assign({ region: "", length: "" }, state || {});
    const len = LENGTHS.find(l => l.id === f.length) || LENGTHS[0];
    const list = all.filter(x => (!f.region || x.region === f.region) && (!len.test || (x.words && len.test(x.words))));
    return `<div class="readnow-filters">
        <label class="sr-only" for="rn-region">Tradition</label>
        <select id="rn-region" class="rn-select">
          <option value="">All traditions (${all.length})</option>
          ${regions.map(r => `<option value="${r.id}"${r.id === f.region ? " selected" : ""}>${esc(r.name)} (${all.filter(x => x.region === r.id).length})</option>`).join("")}
        </select>
        <div class="chips rn-length" role="group" aria-label="Length">${LENGTHS.map(l => `<button type="button" class="chip${l.id === len.id ? " on" : ""}" aria-pressed="${l.id === len.id}" data-len="${l.id}">${esc(l.label)}</button>`).join("")}</div>
      </div>
      <p class="availability-count" aria-live="polite">${list.length} ${list.length === 1 ? "story" : "stories"} to read</p>
      <div class="readnow-list">${list.map(x => `<a class="card link rn-card" href="${x.href}">
          <div class="title">${esc(x.title)}${isSaved(x.key) ? ' <span class="saved-mark" title="Saved">★</span>' : ""}</div>
          <div class="meta">${esc(x.sub)} · ${esc(x.kind)}${x.words ? " · " + timeLabel(x.words) : ""}</div>
          <p class="rn-sum">${esc(x.summary)}</p></a>`).join("") || `<p class="small">No stories match. Try another tradition or length.</p>`}</div>`;
  }
  function mountReadNow(host) {
    const KEYS = "vellum-readnow";
    const back = returning(location.hash || "#/myths");
    let state = (back && back.state) || ses.get(KEYS) || { region: "", length: "" };
    const render = () => {
      host.innerHTML = readNowHTML(state);
      host.querySelector("#rn-region").addEventListener("change", e => { state.region = e.target.value; ses.set(KEYS, state); render(); });
      host.querySelectorAll("[data-len]").forEach(b => b.addEventListener("click", () => { state.length = b.dataset.len; ses.set(KEYS, state); render(); }));
    };
    render();
    return () => ({ state });
  }

  /* ---------- the Saved page ---------- */
  function savedPageHTML() {
    const saved = savedList(), recent = recentList(12), cont = continueList(3);
    return `<h2>Saved and recent</h2>
      <p class="lede">Kept on this device only.</p>
      ${cont.length ? `<h3>Continue reading</h3>${cont.map(p => rowHTML(p, { resume: true })).join("")}` : ""}
      <h3>Saved</h3>
      ${saved.length ? saved.map(p => rowHTML(p)).join("") : `<p class="small">Nothing saved yet. Tap ☆ Save on a story, guide or chart to keep it here.</p>`}
      <h3>Recently opened</h3>
      ${recent.length ? recent.map(p => rowHTML(p)).join("") : `<p class="small">Stories you open will be listed here.</p>`}`;
  }

  window.VellumReading = { readable, dailyPick, wordsFor, minutes, timeLabel, bar, saveButton, attach, dispose, backLink,
    listShown, returning, isSaved, toggleSaved, savedList, continueList, recentList, continueHTML, rowHTML,
    mountReadNow, savedPageHTML, forget, countWords };
})();
