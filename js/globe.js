/* Vellum: an antique globe that turns to the part of the world a myth comes from.
   Draws on a canvas with d3-geo (vendor/), loaded only when a globe is first shown.
   Globe.mount(el, key) shows the globe turned to a region or continent key;
   Globe.mount(el, null) shows it slowly turning. Globe.turn(key) turns the mounted globe. */
(function () {
  // c: [longitude, latitude] to turn to; iso: ISO 3166-1 numeric country codes to light up;
  // dots: [longitude, latitude, radius in degrees] for places too small for a whole country.
  const PLACES = {
    yoruba: { c: [5, 8], iso: [566, 204], where: "Nigeria and Benin" },
    akan: { c: [-1.5, 7], iso: [288], where: "Ghana" },
    fon: { c: [2.3, 8.5], iso: [204], where: "Benin, once the kingdom of Dahomey" },
    egyptian: { c: [30, 26], iso: [818], where: "Egypt and the Nile" },
    zulu: { c: [29, -28.5], iso: [710], dots: [[30.6, -28.8, 2.4]], where: "KwaZulu-Natal, South Africa" },
    ethiopian: { c: [39, 10], iso: [231, 232], where: "Ethiopia and Eritrea" },
    mande: { c: [-7, 13], iso: [466, 324, 686, 270], where: "Mali, Guinea, Senegal and the Gambia" },
    san: { c: [21, -24], iso: [72, 516], dots: [[21, -30, 2.6]], where: "The Kalahari and the Northern Cape" },
    "african-creatures": { c: [18, 2], iso: [566, 710, 270, 686, 426, 288, 768], where: "Across the continent" },
    haitian: { c: [-72.5, 19], iso: [332], dots: [[-72.6, 19, 1.4]], where: "Haiti" },
    "haitian-tales": { c: [-72.5, 19], iso: [332], dots: [[-72.6, 19, 1.4]], where: "Haiti" },
    santeria: { c: [-79, 21.5], iso: [192], where: "Cuba" },
    candomble: { c: [-42, -12], iso: [76], dots: [[-38.5, -13, 2.4]], where: "Brazil, strongest in Bahia" },
    louisiana: { c: [-90, 30], dots: [[-90.07, 29.95, 2.2]], where: "New Orleans, Louisiana" },
    caribbean: { c: [-70, 15], iso: [388, 780], dots: [[-77.3, 18.1, 1.6], [-61.3, 10.5, 1.4]], where: "Jamaica, Trinidad and the islands" },
    gullah: { c: [-80.5, 32.2], dots: [[-80.8, 32.1, 2]], where: "The Sea Islands of Georgia and South Carolina" },
    mesopotamian: { c: [44, 33], iso: [368], where: "Between the Tigris and Euphrates, now Iraq" },
    persian: { c: [53, 32], iso: [364], where: "Iran" },
    greek: { c: [22, 39], iso: [300], where: "Greece and the Aegean" },
    roman: { c: [12.5, 42], iso: [380], where: "Italy" },
    norse: { c: [10, 62], iso: [578, 752, 208, 352], where: "Norway, Sweden, Denmark and Iceland" },
    celtic: { c: [-6, 54], iso: [372, 826], where: "Ireland, Wales and Scotland" },
    slavic: { c: [32, 54], iso: [616, 804, 112, 643, 203, 688], where: "Eastern Europe and Russia" },
    indian: { c: [79, 21], iso: [356], where: "India" },
    chinese: { c: [104, 34], iso: [156], where: "China" },
    japanese: { c: [138, 37], iso: [392], where: "Japan" },
    korean: { c: [127.5, 37.5], iso: [410, 408], where: "Korea" },
    "southeast-asia": { c: [110, 8], iso: [608, 360, 458, 704, 116, 764, 104], where: "The Philippines, Indonesia, Malaysia, Vietnam, Cambodia, Thailand and Myanmar" },
    arabian: { c: [44, 26], iso: [682, 368], where: "Arabia and Baghdad" },
    folk: { c: [30, 38], iso: [276, 250, 300, 356, 368], where: "Many lands, from Grimm's Germany to Baghdad and India" },
    aztec: { c: [-99.1, 19.4], iso: [484], dots: [[-99.13, 19.43, 1.8]], where: "Central Mexico, around Mexico City" },
    maya: { c: [-89.5, 17.5], iso: [320, 84], dots: [[-89.6, 20.6, 2.4]], where: "Guatemala, Belize and the Yucatán" },
    maori: { c: [173, -41], iso: [554], where: "Aotearoa New Zealand" },
    polynesian: { c: [-150, -14], dots: [[-155.5, 19.6, 2.6], [-149.4, -17.6, 2], [-172.1, -13.8, 1.8], [-175.2, -21.2, 1.8], [-109.4, -27.1, 1.6]], where: "Hawaiʻi, Tahiti, Samoa, Tonga and Rapa Nui" },
    // continents, for the chips on the atlas page
    africa: { c: [18, 4], where: "Africa" },
    atlantic: { c: [-50, 12], where: "Africa, the Caribbean and the Americas" },
    "middle-east": { c: [48, 32], where: "The Middle East" },
    europe: { c: [15, 50], where: "Europe and the North" },
    asia: { c: [100, 30], where: "Asia" },
    americas: { c: [-92, 18], where: "Mexico and Central America" },
    oceania: { c: [-175, -15], where: "Aotearoa and the islands of the Pacific" },
    everywhere: { c: [30, 38], where: "Told everywhere" }
  };
  // a continent lights up every country of its regions
  if (typeof CONTINENTS !== "undefined") CONTINENTS.forEach(k => {
    const p = PLACES[k.id]; if (!p || p.iso) return;
    const iso = new Set(), dots = [];
    k.regions.forEach(r => { const q = PLACES[r]; if (q) { (q.iso || []).forEach(i => iso.add(i)); (q.dots || []).forEach(d => dots.push(d)); } });
    p.iso = [...iso]; p.dots = dots;
  });

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ready = null, world = null, countries = null, graticule = null, equator = null;
  let frame = null, seaTex = null;   // ChatGPT's brass stand and painted ocean; the globe draws its own if they don't load
  let rot = [-20, -15, -12];   // remembered between pages, so the globe turns from where it was
  let cur = null;              // the mounted globe

  function load(src) {
    return new Promise((ok, bad) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  }
  // an optional picture: resolves to the image, or to null if it doesn't load
  function picture(src) {
    return new Promise(ok => { try { const i = new Image(); i.onload = () => ok(i.naturalWidth ? i : null); i.onerror = () => ok(null); i.src = src; } catch (e) { ok(null); } });
  }
  function boot() {
    if (!ready) ready = load("vendor/d3-array.min.js").then(() => load("vendor/d3-geo.min.js")).then(() => load("vendor/topojson-client.min.js"))
      .then(() => fetch("vendor/countries-110m.json")).then(r => r.json()).then(t => {
        world = t;
        countries = topojson.feature(t, t.objects.countries).features.map(f => ({ id: +f.id, f }));
        graticule = d3.geoGraticule().step([15, 15])();
        equator = { type: "LineString", coordinates: [[-180, 0], [-90, 0], [0, 0], [90, 0], [180, 0]] };
      }).then(() => Promise.all([picture("art/globe/globe-frame.webp"), picture("art/globe/globe-sea.webp")])).then(([f, s]) => {
        frame = f;
        try { if (s) { const c = document.createElement("canvas"); c.width = s.naturalWidth; c.height = s.naturalHeight; const x = c.getContext("2d"); x.drawImage(s, 0, 0); seaTex = { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data }; } } catch (e) { seaTex = null; }
      });
    return ready;
  }

  function mount(el, key) {
    if (cur) cur.stop();
    if (!el) return;
    el.innerHTML = `<canvas width="1" height="1" aria-hidden="true"></canvas><div class="globe-where"></div>`;
    const canvas = el.querySelector("canvas"), whereEl = el.querySelector(".globe-where");
    if (!canvas || !canvas.getContext || !whereEl || !window.fetch) { el.classList.add("globe-off"); return; }
    const g = { el, canvas, whereEl, key: null, anim: null, spin: !key, raf: 0, dead: false, lit: new Set(), dots: [] };
    g.stop = () => { g.dead = true; cancelAnimationFrame(g.raf); };
    cur = g;
    boot().then(() => {
      if (g.dead) return;
      size(g);
      if (key) turn(key, true); else { setWhere(g, null); loop(g); }
      bindDrag(g);
    }).catch(() => { el.classList.add("globe-off"); });
  }

  // where the globe sits inside the brass stand, as fractions of the stand's width
  const STAND = { cx: .4916, cy: .4991, r: .3546, h: 1.1538 };

  function size(g) {
    const css = Math.min(g.el.clientWidth || 240, 260), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const h = frame ? Math.round(css * STAND.h) : css;
    g.css = css; g.h = h; g.dpr = dpr;
    g.canvas.width = Math.round(css * dpr); g.canvas.height = Math.round(h * dpr);
    g.canvas.style.width = css + "px"; g.canvas.style.height = h + "px";
    g.ctx = g.canvas.getContext("2d");
    if (frame) { g.cx = css * STAND.cx; g.cy = css * STAND.cy; g.R = css * STAND.r + 1; g.ring = null; }
    else { g.cx = g.cy = css / 2; g.R = css / 2 - 16; g.ring = ringLayer(css, dpr, g.R); }
    g.proj = d3.geoOrthographic().scale(g.R).translate([g.cx, g.cy]).clipAngle(90).precision(0.6);
    g.path = d3.geoPath(g.proj, g.ctx);
    if (seaTex) {
      // the painted ocean is mapped onto the ball at a modest size, then scaled up
      const n = Math.min(Math.round(2 * g.R * dpr), 200);
      g.sea = document.createElement("canvas"); g.sea.width = g.sea.height = n;
      g.seaX = g.sea.getContext("2d"); g.seaImg = g.seaX.createImageData(n, n);
    } else g.sea = null;
  }

  // paint the ocean texture onto the visible half of the ball for the current turn
  function paintSea(g) {
    const n = g.sea.width, out = g.seaImg.data, t = seaTex, inv = d3.geoRotation(rot).invert, D = 180 / Math.PI;
    for (let j = 0; j < n; j++) {
      const y = (j + .5) / n * 2 - 1;
      for (let i = 0; i < n; i++) {
        const x = (i + .5) / n * 2 - 1, q = x * x + y * y, o = (j * n + i) * 4;
        if (q > 1) { out[o + 3] = 0; continue; }
        const z = Math.sqrt(1 - q);
        const ll = inv([Math.atan2(x, z) * D, Math.asin(-y) * D]);
        let u = Math.floor((ll[0] + 180) / 360 * t.w) % t.w; if (u < 0) u += t.w;
        const v = Math.min(t.h - 1, Math.max(0, Math.floor((90 - ll[1]) / 180 * t.h)));
        const k = (v * t.w + u) * 4;
        out[o] = t.d[k]; out[o + 1] = t.d[k + 1]; out[o + 2] = t.d[k + 2]; out[o + 3] = 255;
      }
    }
    g.seaX.putImageData(g.seaImg, 0, 0);
  }

  function setWhere(g, key) {
    const p = key && PLACES[key];
    let name = "";
    if (key && typeof REGIONS !== "undefined") { const r = REGIONS.find(x => x.id === key); if (r) name = r.name; }
    g.whereEl.innerHTML = p ? (name ? `<b>${name}</b> · ${p.where}` : `<b>${p.where}</b>`) : "Turn the globe, or pick a part of the world";
  }

  function turn(key, first) {
    const g = cur, p = PLACES[key];
    if (!g || !p || !world) return;
    g.key = key; g.spin = false;
    g.lit = new Set(p.iso || []);
    g.pin = typeof REGIONS !== "undefined" && REGIONS.some(r => r.id === key) ? p.c : null;
    g.dots = (p.dots || []).map(d => d3.geoCircle().center([d[0], d[1]]).radius(d[2])());
    setWhere(g, key);
    const to = [-p.c[0], -Math.max(-50, Math.min(50, p.c[1])) * 0.85, -12];
    if (reduce) { rot = to; draw(g, 1); return; }
    const from = rot.slice();
    // turn the short way round
    let d = to[0] - from[0]; d = ((d + 540) % 360) - 180;
    const dist = Math.hypot(d, to[1] - from[1]);
    const ms = first && dist < 1 ? 0 : Math.max(700, Math.min(1600, dist * 9));
    g.anim = { from, to: [from[0] + d, to[1], to[2]], t0: performance.now(), ms };
    loop(g);
  }

  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function loop(g) {
    cancelAnimationFrame(g.raf);
    let last = performance.now();
    const step = now => {
      if (g.dead) return;
      let glow = 1, more = false;
      if (g.anim) {
        const a = g.anim, t = a.ms ? Math.min(1, (now - a.t0) / a.ms) : 1, e = ease(t);
        rot = [a.from[0] + (a.to[0] - a.from[0]) * e, a.from[1] + (a.to[1] - a.from[1]) * e, a.to[2]];
        glow = t < 1 ? Math.max(0, (t - .55) / .45) : 1;
        if (t < 1) more = true; else g.anim = null;
      } else if (g.spin && !g.dragging && !reduce) {
        rot = [rot[0] + (now - last) * 0.006, rot[1], rot[2]];
        more = true;
      }
      last = now;
      draw(g, glow);
      if (more) g.raf = requestAnimationFrame(step);
    };
    g.raf = requestAnimationFrame(step);
  }

  function bindDrag(g) {
    let sx, sy, r0;
    g.canvas.addEventListener("pointerdown", e => {
      g.dragging = true; g.anim = null; sx = e.clientX; sy = e.clientY; r0 = rot.slice();
      g.canvas.setPointerCapture(e.pointerId);
    });
    g.canvas.addEventListener("pointermove", e => {
      if (!g.dragging) return;
      const k = 90 / g.R;
      rot = [r0[0] + (e.clientX - sx) * k, Math.max(-60, Math.min(60, r0[1] - (e.clientY - sy) * k)), r0[2]];
      draw(g, 1);
    });
    const up = () => { if (!g.dragging) return; g.dragging = false; if (g.spin) loop(g); };
    g.canvas.addEventListener("pointerup", up);
    g.canvas.addEventListener("pointercancel", up);
    g.canvas.addEventListener("dblclick", () => { if (g.key) turn(g.key); });
  }

  // the brass meridian ring, drawn once per size
  function ringLayer(css, dpr, R) {
    const c = document.createElement("canvas");
    c.width = Math.round(css * dpr); c.height = c.width;
    const x = c.getContext("2d"); x.scale(dpr, dpr);
    const m = css / 2, outer = R + 12, inner = R + 3;
    const brass = x.createLinearGradient(m - outer, m - outer, m + outer, m + outer);
    brass.addColorStop(0, "#f3dc98"); brass.addColorStop(.25, "#b98a3a"); brass.addColorStop(.5, "#e9c977");
    brass.addColorStop(.75, "#7d5620"); brass.addColorStop(1, "#c9a253");
    x.beginPath(); x.arc(m, m, outer, 0, 2 * Math.PI); x.arc(m, m, inner, 0, 2 * Math.PI, true);
    x.fillStyle = brass; x.shadowColor = "rgba(40,25,5,.45)"; x.shadowBlur = 8; x.fill(); x.shadowBlur = 0;
    x.lineWidth = .8; x.strokeStyle = "rgba(60,38,10,.8)";
    x.beginPath(); x.arc(m, m, outer, 0, 2 * Math.PI); x.stroke();
    x.beginPath(); x.arc(m, m, inner, 0, 2 * Math.PI); x.stroke();
    // engraved degree marks
    for (let i = 0; i < 72; i++) {
      const a = i / 72 * 2 * Math.PI, l = i % 6 === 0 ? 6 : 3;
      x.beginPath();
      x.moveTo(m + Math.cos(a) * (outer - 1), m + Math.sin(a) * (outer - 1));
      x.lineTo(m + Math.cos(a) * (outer - 1 - l), m + Math.sin(a) * (outer - 1 - l));
      x.strokeStyle = "rgba(70,45,12,.7)"; x.lineWidth = i % 6 === 0 ? .9 : .5; x.stroke();
    }
    // a little brass boss at the north pole of the ring
    x.beginPath(); x.arc(m, m - outer + 4.5, 3.4, 0, 2 * Math.PI);
    x.fillStyle = "#e7c56d"; x.fill(); x.strokeStyle = "rgba(60,38,10,.9)"; x.lineWidth = .7; x.stroke();
    return c;
  }

  function draw(g, glow) {
    const x = g.ctx, css = g.css, cx = g.cx, cy = g.cy, R = g.R;
    x.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
    x.clearRect(0, 0, css, g.h);
    g.proj.rotate(rot);

    // sea: ChatGPT's painted ocean if it loaded, or aged parchment
    if (g.sea) {
      paintSea(g);
      x.drawImage(g.sea, cx - R, cy - R, 2 * R, 2 * R);
    } else {
      const sea = x.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
      sea.addColorStop(0, "#f2e4c0"); sea.addColorStop(.7, "#dcc391"); sea.addColorStop(1, "#a9824a");
      x.beginPath(); g.path({ type: "Sphere" }); x.fillStyle = sea; x.fill();
    }

    // engraved lines of latitude and longitude, and the equator
    x.beginPath(); g.path(graticule); x.strokeStyle = "rgba(95,62,28,.22)"; x.lineWidth = .5; x.stroke();
    x.beginPath(); g.path(equator); x.strokeStyle = "rgba(120,40,25,.45)"; x.lineWidth = .8; x.setLineDash([3, 2]); x.stroke(); x.setLineDash([]);

    // land in sepia ink
    x.beginPath(); countries.forEach(c => g.path(c.f));
    x.fillStyle = "#c8a46a"; x.fill();
    x.strokeStyle = "rgba(80,52,22,.55)"; x.lineWidth = .45; x.stroke();

    // the myth's homeland, in oxblood and gold
    if (g.lit.size || g.dots.length) {
      x.save();
      x.globalAlpha = .35 + .6 * glow;
      x.beginPath();
      countries.forEach(c => { if (g.lit.has(c.id)) g.path(c.f); });
      g.dots.forEach(d => g.path(d));
      x.shadowColor = "rgba(240,200,110," + (.9 * glow) + ")"; x.shadowBlur = 10 * glow;
      x.fillStyle = "#8c2a1a"; x.fill();
      x.shadowBlur = 0; x.strokeStyle = "#f0cf78"; x.lineWidth = 1.1; x.stroke();
      x.restore();
    }

    // a gold pin ring on a region's heart, so small lands still show
    if (g.pin && glow > 0) {
      const v = d3.geoDistance(g.pin, [-rot[0], -rot[1]]) < Math.PI / 2 - .05 && g.proj(g.pin);
      if (v) {
        x.save(); x.globalAlpha = glow;
        x.beginPath(); x.arc(v[0], v[1], 7, 0, 2 * Math.PI); x.strokeStyle = "rgba(240,207,120,.95)"; x.lineWidth = 1.6; x.stroke();
        x.beginPath(); x.arc(v[0], v[1], 10.5, 0, 2 * Math.PI); x.strokeStyle = "rgba(140,42,26,.55)"; x.lineWidth = .8; x.stroke();
        x.restore();
      }
    }

    // light and shade, so it reads as a ball
    const shade = x.createRadialGradient(cx - R * .45, cy - R * .5, R * .05, cx, cy, R * 1.02);
    shade.addColorStop(0, "rgba(255,250,230,.45)"); shade.addColorStop(.35, "rgba(255,250,230,0)");
    shade.addColorStop(.8, "rgba(60,35,10,.12)"); shade.addColorStop(1, "rgba(40,22,5,.5)");
    x.beginPath(); g.path({ type: "Sphere" }); x.fillStyle = shade; x.fill();
    x.lineWidth = 1; x.strokeStyle = "rgba(60,38,12,.7)"; x.stroke();

    if (frame) x.drawImage(frame, 0, 0, css, g.h);
    else { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(g.ring, 0, 0); }
  }

  window.Globe = { mount, turn, places: PLACES };
})();
