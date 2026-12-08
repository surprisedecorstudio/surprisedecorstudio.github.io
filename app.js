/* Surprise Decor Studio — copy-5 v2 "app": Home · Ideas · Packages · Book
   Uses PACKAGES, GALLERY, AREAS, ADDONS, REELS, SEASONS from data.js.
   Links: #home  #ideas  #ideas/<photo>  #packages  #package/<slug>  #book  #book/<slug>  #reel/<id> */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const T = (k, fb) => (window.I18N ? window.I18N.t(k, fb) : fb);
  const lang = () => (window.I18N ? window.I18N.lang : "en");
  const refresh = (el) => window.I18N && window.I18N.refresh(el);
  const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const PAGE_TITLE = document.title; // each real page keeps its own title (in its own language)
  const START_EVENT = (document.documentElement.dataset.start || "").split("/")[1] || "";
  const ROOT = document.documentElement.dataset.root || ""; // "../" or "../../" on /hi/, /birthday/, /gu/birthday/ …
  const full = (src) => ROOT + src;
  const thumb = (src) => ROOT + src.replace("images/", "images/thumbs/");
  const photoId = (src) => src.split("/").pop().replace(/\.\w+$/, "");
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const track = (name, params) => { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); if (window.gtag) window.gtag("event", name, params || {}); } catch (e) { /* optional */ } };
  const buzz = () => { try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) { /* not supported */ } };
  const BASE_URL = new URL(ROOT || "./", location.href).href; // the home page address, for share links
  const GENERAL = "Hi Surprise Decor Studio! I'd like to book a decoration. Please share details.";

  PACKAGES.forEach((p) => { p.slug = slug(p.name); });
  const bySlug = (s) => PACKAGES.find((p) => p.slug === s);
  const photoFor = (p) => p.image || (GALLERY.find((g) => g.cat === p.category) || {}).src || "images/birthday-126.webp";
  const priceHTML = (p) => (p.price ? `<small>Starting from</small> ${rupees(p.price)}` : T("On request", "On request"));
  const minIn = (cat) => { const ps = PACKAGES.filter((p) => p.category === cat && p.price).map((p) => p.price); return ps.length ? Math.min(...ps) : null; };

  const OCC = [
    { id: "all", name: "Everything", icon: "✨", cover: "images/birthday-055.webp" },
    { id: "birthday", name: "Birthday", icon: "🎂", cover: "images/birthday-066.webp" },
    { id: "anniversary", name: "Anniversary", icon: "💞", cover: "images/anniversary-019.webp" },
    { id: "couples", name: "Bride & room", icon: "💍", cover: "images/couples-103.webp" },
    { id: "baby", name: "Baby", icon: "👶", cover: "images/baby-106.webp" },
    { id: "haldi", name: "Haldi & mehndi", icon: "💛", cover: "images/haldi-010.webp" },
    { id: "pooja", name: "Festivals", icon: "🪔", cover: "images/pooja-213.webp" },
  ];
  /* One page per occasion (laptop menu, event tiles, shared links) */
  const EVENTS = [
    { id: "birthday", name: "Birthday", icon: "🎂", cover: "images/birthday-066.webp", line: "Balloons, neon names, kids themes and milestone birthdays", col: "#ff3d8b", dark: "#b3205f" },
    { id: "anniversary", name: "Anniversary", icon: "💞", cover: "images/anniversary-019.webp", line: "Balloon rings, hearts and couple name boards", col: "#d7263d", dark: "#9c1a2c" },
    { id: "couples", name: "Proposal & room", icon: "💍", cover: "images/couples-103.webp", line: "Marry-me setups, romantic rooms and bride-to-be nights", col: "#b8336a", dark: "#8a2650" },
    { id: "baby", name: "Baby shower & naming", icon: "👶", cover: "images/baby-106.webp", line: "Baby shower, welcome home and naming ceremony", col: "#2f8fe0", dark: "#1d5f99" },
    { id: "haldi", name: "Haldi & mehndi", icon: "💛", cover: "images/haldi-010.webp", line: "Marigold backdrops, umbrellas, seating and swings", col: "#c98a00", dark: "#835a00" },
    { id: "pooja", name: "Navratri & Ganpati", icon: "🪔", cover: "images/pooja-213.webp", line: "Mata ki chowki, mandap and floral darbar", col: "#e8590c", dark: "#a33c06" },
    { id: "custom", name: "Office & corporate", icon: "🏢", cover: "images/birthday-126.webp", line: "Your company name and colours, at your office or banquet", col: "#10343b", dark: "#10343b" },
  ];
  const EV_PATH = { birthday: "birthday", anniversary: "anniversary", couples: "proposal-room", baby: "baby-naming", haldi: "haldi-mehndi", pooja: "navratri-ganpati", custom: "office" };
  const langDir = () => { const l = document.documentElement.dataset.lang; return l === "hi" || l === "gu" ? l + "/" : ""; };
  // on the real pages (built for Google) each occasion has its own address; elsewhere fall back to #event/…
  const evHref = (id) => (document.documentElement.dataset.start !== undefined ? ROOT + langDir() + EV_PATH[id] + "/" : "#event/" + id);
  const homeHref = () => (document.documentElement.dataset.start !== undefined ? ROOT + langDir() : "#home");
  const isDesk = () => window.matchMedia("(min-width: 1024px)").matches;
  const pcount = (n) => (n === 1 && lang() === "en" ? "1 package" : T("pkg.count", "{n} packages").replace("{n}", n));
  const catName = (c) => (OCC.find((o) => o.id === c) || OCC[0]).name;

  if (window.SDS_NAMES && window.I18N) { Object.assign(window.I18N.DICT.hi, window.SDS_NAMES.hi); Object.assign(window.I18N.DICT.gu, window.SDS_NAMES.gu); }

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Share ---------- */
  async function share(title, url) {
    const text = `${title} – Surprise Decor Studio, Ahmedabad`;
    try {
      if (navigator.share) { await navigator.share({ title: text, url }); return; }
      if (navigator.clipboard) { await navigator.clipboard.writeText(url); toast(T("share.copied", "Link copied")); return; }
    } catch (err) { if (err && err.name === "AbortError") return; }
    window.open(wa(text + " " + url), "_blank", "noopener");
  }

  /* ---------- Saved looks + recently viewed ---------- */
  let saved = store.get("sds5-saved", []).filter((s) => GALLERY.some((g) => g.src === s));
  const isSaved = (src) => saved.includes(src);
  function toggleSave(src) {
    saved = isSaved(src) ? saved.filter((s) => s !== src) : saved.concat(src);
    store.set("sds5-saved", saved);
    if (isSaved(src)) buzz();
    toast(isSaved(src) ? T("save.added", "Saved — it will go with your booking") : T("save.removed", "Removed from saved looks"));
    $$(`.save[data-src="${src}"]`).forEach((b) => { b.setAttribute("aria-pressed", String(isSaved(src))); b.querySelector("span").textContent = isSaved(src) ? "♥" : "♡"; });
    drawSaved(); drawSummary();
    track(isSaved(src) ? "look_save" : "look_unsave", { id: photoId(src) });
  }
  let recent = store.get("sds5-recent", []).filter((s) => bySlug(s));
  function addRecent(s) { recent = [s].concat(recent.filter((x) => x !== s)).slice(0, 6); store.set("sds5-recent", recent); drawRecent(); }

  /* ---------- Tabs + routing ---------- */
  const TABS = ["home", "event", "ideas", "packages", "book"];
  let current = "";
  function show(tab) {
    if (!TABS.includes(tab)) tab = "home";
    if (tab === current) return;
    TABS.forEach((t) => { $("#tab-" + t).hidden = t !== tab; });
    $$(".tabbar a, .top-nav a").forEach((a) => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.body.dataset.tab = tab;
    if (tab !== "event") document.title = PAGE_TITLE;
    current = tab;
    window.scrollTo(0, 0);
    if (tab === "ideas") ensureFeed();
    track("tab_view", { tab });
  }
  // links from the old single-page main site (#gallery, #faq …) open the closest page here
  const ALIAS = { gallery: "ideas", contact: "book", services: "home", how: "home", why: "home", faq: "home", reels: "home", areas: "home", testimonials: "home", addons: "packages" };
  function route() {
    let [base, arg, arg2] = (location.hash || "#" + (document.documentElement.dataset.start || "home")).slice(1).split("/");
    if (ALIAS[base]) base = ALIAS[base];
    if (base === "package" || base === "reel") {
      if (!current) show(base === "package" ? "packages" : "home");
      if (base === "package") openPackage(arg); else openReel(arg);
      return;
    }
    if (!sheet.hidden) hideSheet();
    $("#occMenuWrap").open = false;
    // phones: an occasion opens the full-screen reel feed for that occasion (the Instagram feel the client likes);
    // the address stays the occasion's own page, so Google still sees /birthday/, /gu/birthday/ …
    if (base === "event" && !isDesk() && GALLERY.some((g) => g.cat === arg)) {
      if (feedCat !== arg) { feedCat = arg; feedBuilt = false; }
      base = "ideas"; arg = undefined;
    }
    if (base === "event") { if (!renderEvent(arg)) { history.replaceState(null, "", "#home"); return route(); } current = ""; }
    show(base);
    if (base === "ideas" && !arg) ensureFeed();
    if (base === "packages" && arg && PCATS.some((c) => c[0] === arg)) { pcat = arg; syncPkgChips(); drawPackages(); }
    if (base === "ideas" && arg) focusPhoto(arg);
    if (base === "book" && (arg === "look" || arg === "reel") && arg2) { setLook(arg, arg2); }
    else if (base === "book" && arg) { const p = bySlug(arg); if (p) { $("#pkgSelect").value = p.name; saveDraft(); drawSummary(); } }
  }
  window.addEventListener("hashchange", route);
  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

  /* ---------- Season banner (dates from data.js) ---------- */
  const SEASON_TEXT = {
    "season.xmas": "🎄 Christmas & New Year surprise setups",
    "season.valentine": "💝 Valentine's room & proposal surprises",
  };
  (function season() {
    const d = new Date(); const md = (d.getMonth() + 1) * 100 + d.getDate();
    const on = SEASONS.find((s) => {
      const a = s.from[0] * 100 + s.from[1], b = s.to[0] * 100 + s.to[1];
      return a <= b ? md >= a && md <= b : md >= a || md <= b;
    });
    const el = $("#season"); el.hidden = true;
    if (!on || !SEASON_TEXT[on.key]) return;
    el.innerHTML = `<span>${SEASON_TEXT[on.key]}</span> <a href="#book">Book your date early</a>`;
    el.hidden = false;
  })();

  /* ---------- Home ---------- */
  // story circles: "Everything" opens the photo feed, each occasion opens its own page (photos + packages + book)
  $("#stories").innerHTML = OCC.map((o) => `<li><a href="${o.id === "all" ? "#ideas" : evHref(o.id)}" class="story" data-cat="${o.id}">
      <span class="ring"><img src="${ROOT}images/stories/${o.cover.split("/").pop()}" alt="" width="64" height="64" /></span>
      <span class="story-name">${esc(o.name)}</span></a></li>`).join("");
  $("#stories").addEventListener("click", (e) => { const a = e.target.closest(".story"); if (a) { feedCat = a.dataset.cat; feedBuilt = false; } });
  const evMeta = (cat) => { const n = PACKAGES.filter((p) => p.category === cat).length, f = minIn(cat); return `<span class="ev-count">${pcount(n)}</span>` + (f ? ` · ${T("from", "from")} ${rupees(f)}` : ` · ${T("Price on request", "Price on request")}`); };
  function drawTiles() {
    $("#occTiles").innerHTML = EVENTS.map((e) => `<li style="--occ: ${e.col}; --occ-dark: ${e.dark}"><a class="occ-tile" href="${evHref(e.id)}">
        <img src="${thumb(e.cover)}" alt="" loading="lazy" width="440" height="550" />
        <span class="occ-info"><span class="occ-name">${e.icon} ${esc(e.name)}</span><span class="occ-line">${esc(e.line)}</span><span class="occ-meta">${evMeta(e.id)}</span></span></a></li>`).join("");
    $("#occMenu").innerHTML = EVENTS.map((e) => `<li><a href="${evHref(e.id)}" style="--occ: ${e.col}"><span aria-hidden="true">${e.icon}</span> ${esc(e.name)}</a></li>`).join("");
    refresh($("#occTiles")); refresh($("#occMenu"));
  }
  const NP_PRESET = { birthday: "Happy Birthday", anniversary: "Happy Anniversary", couples: "Will You Marry Me?", baby: "Welcome Baby" };
  /* Questions & prices for one occasion: shown on the laptop event page and folded at the end of the phone feed */
  const FAQ_Q = { birthday: "How much does birthday decoration cost in Ahmedabad?", anniversary: "How much does anniversary decoration cost in Ahmedabad?",
    couples: "How much does proposal and romantic room decoration cost in Ahmedabad?", baby: "How much does baby shower and naming ceremony decoration cost in Ahmedabad?",
    haldi: "How much does haldi and mehndi decoration cost in Ahmedabad?", pooja: "How much does Navratri and Ganpati decoration cost in Ahmedabad?",
    custom: "How much does office celebration decoration cost in Ahmedabad?" };
  function faqItems(cat) {
    const pk = PACKAGES.filter((p) => p.category === cat);
    const night = ["birthday", "anniversary", "couples"].includes(cat);
    return `<details><summary>${FAQ_Q[cat]}</summary><ul class="faq-prices">${pk.map((p) => `<li><span>${esc(p.name)}</span> <b>${priceHTML(p)}</b></li>`).join("")}</ul>
      <p>Only the date is needed. Add whatever else you know, and we'll reply on WhatsApp with the design and final price.</p></details>
      <details><summary>Where do you set up the decoration?</summary><p>At your home, hotel room, banquet hall or office, anywhere in Ahmedabad and Gandhinagar.</p></details>
      ${night ? `<details><summary>Can you do a midnight surprise?</summary><p>Yes. Choose the 12 – 2 am slot when you book. Our team works 24 hours.</p></details>` : ""}
      <details><summary>Which areas do you cover?</summary><p class="faq-areas">${esc(AREAS.join(", "))}</p></details>
      <details><summary>How do I book?</summary><p>Tap Book this look on any photo or pick a package, choose your date and time, and send the details on WhatsApp.</p></details>`;
  }
  function renderEvent(cat) {
    const e = EVENTS.find((x) => x.id === cat);
    if (!e) return false;
    const pk = PACKAGES.filter((p) => p.category === cat);
    const photos = GALLERY.filter((g) => g.cat === cat);
    const pics = [e.cover].concat(photos.map((g) => g.src).filter((s) => s !== e.cover)).slice(0, 3);
    const ask = `Hi Surprise Decor Studio! I'm planning a ${e.name} decoration. Please share ideas and prices.`;
    $("#eventBody").innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${homeHref()}">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(e.name)}</span></nav>
      <div class="ev-banner" style="--occ: ${e.col}; --occ-dark: ${e.dark}">
        <div class="ev-text">
          <p class="ev-icon" aria-hidden="true">${e.icon}</p>
          <h1 id="evH">${esc(e.name)}</h1>
          <p class="ev-line">${esc(e.line)}</p>
          <p class="ev-meta">${evMeta(cat)}</p>
          <div class="ev-btns">
            <button type="button" class="btn btn-ink" id="evToPk">See packages</button>
            <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(ask)}">Ask on WhatsApp</a>
            ${NP_PRESET[cat] ? `<button type="button" class="btn btn-glass" data-open="name" data-msg="${NP_PRESET[cat]}">💡 See your name in lights</button>` : ""}
          </div>
        </div>
        <div class="ev-pics" aria-hidden="true">${pics.map((s, i) => `<img src="${i ? thumb(s) : full(s)}" alt="" ${i ? 'loading="lazy"' : ""} />`).join("")}</div>
      </div>
      <h2 class="ev-h" id="evPk">Packages</h2>
      <ul class="ev-cards">${pk.map((p) => `<li><a class="ev-card" href="#package/${p.slug}">
        <span class="ev-card-pic"><img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</span>
        <span class="ev-card-body"><span class="prow-kind">${esc(p.label)}</span><span class="prow-name">${esc(p.name)}</span>
        <span class="ev-items">${p.items.slice(0, 3).map((i) => `<span>${esc(i)}</span>`).join("")}</span>
        <span class="prow-price">${priceHTML(p)}</span><span class="ev-view">View &amp; book</span></span></a></li>`).join("")}</ul>
      ${photos.length ? `<h2 class="ev-h">Real setups by our team</h2>
      <ul class="ev-photos">${photos.slice(0, 12).map((g) => `<li><a href="#ideas/${photoId(g.src)}"><img src="${thumb(g.src)}" alt="${esc(g.title)}" loading="lazy" width="440" height="550" /></a></li>`).join("")}</ul>
      ${photos.length > 12 ? `<p class="center"><button type="button" class="btn btn-line" id="evAll">${T("See all {n} photos", "See all {n} photos").replace("{n}", photos.length)}</button></p>` : ""}` : ""}
      <h2 class="ev-h">Questions &amp; prices</h2>
      <div class="faq ev-faq">${faqItems(cat)}</div>
      <h2 class="ev-h">Other occasions</h2>
      <ul class="ev-others">${EVENTS.filter((x) => x.id !== cat).map((x) => `<li style="--occ: ${x.col}"><a href="${evHref(x.id)}"><span aria-hidden="true">${x.icon}</span> ${esc(x.name)}</a></li>`).join("")}</ul>`;
    $("#evToPk").addEventListener("click", () => $("#evPk").scrollIntoView({ behavior: "smooth", block: "start" }));
    const all = $("#evAll"); if (all) all.addEventListener("click", () => { feedCat = cat; feedBuilt = false; go("#ideas"); });
    refresh($("#eventBody"));
    document.title = cat === START_EVENT ? PAGE_TITLE : T(e.name, e.name) + " | Surprise Decor Studio Ahmedabad";
    track("event_view", { cat });
    return true;
  }
  const mini = (p) => `<li><a class="mini" href="#package/${p.slug}">
      <img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
      <span class="mini-name">${esc(p.name)}</span><span class="mini-price">${p.price ? rupees(p.price) : T("On request", "On request")}</span></a></li>`;
  $("#budgetRow").innerHTML = PACKAGES.filter((p) => p.price && p.price <= 2500).map(mini).join("");
  function drawRecent() {
    $("#recentWrap").hidden = !recent.length;
    $("#recentRow").innerHTML = recent.map((s) => mini(bySlug(s))).join("");
    refresh($("#recentRow"));
  }
  const REEL_COVERS = Object.fromEntries(REELS.map((id) => [id, `${ROOT}images/reels/${id}.webp`])); // covers saved from the studio's own Instagram reels
  $("#reelRow").innerHTML = REELS.map((id, i) => `<li><a class="reel" href="#reel/${id}" aria-label="Watch reel ${i + 1}">
      ${REEL_COVERS[id] ? `<img src="${REEL_COVERS[id]}" alt="" loading="lazy" width="320" height="568" />` : ""}
      <span class="reel-play" aria-hidden="true">▶</span></a></li>`).join("");
  $$("[data-wa=general]").forEach((a) => (a.href = wa(GENERAL)));
  $$("[data-wa=idea]").forEach((a) => (a.href = wa("Hi Surprise Decor Studio! I have my own decoration idea. Here are the details:")));
  $("#year").textContent = new Date().getFullYear();
  $("#areaLine").textContent = "· " + AREAS.join(", ");

  /* ---------- Ideas feed ---------- */
  const feed = $("#feed");
  let feedCat = "all", feedBuilt = false, feedItems = [], feedShown = 0;
  const BATCH = 12;
  $("#feedChips").innerHTML = `<button type="button" class="fchip colour-toggle" aria-expanded="false" aria-controls="colourChips">🎨 <span>Colours</span></button>` +
    OCC.map((o) => `<button type="button" class="fchip" data-cat="${o.id}">${o.icon} ${esc(o.name)}</button>`).join("");
  $("#feedChips").addEventListener("click", (e) => {
    const b = e.target.closest(".fchip"); if (!b) return;
    if (b.classList.contains("colour-toggle")) { // phones: the colour row opens under the chips
      const open = document.body.classList.toggle("colours-open"); b.setAttribute("aria-expanded", String(open)); return;
    }
    feedCat = b.dataset.cat; feedBuilt = false; ensureFeed();
  });
  function ideaHTML(g, i) {
    const from = minIn(g.cat);
    return `<article class="idea" id="photo-${photoId(g.src)}" aria-label="${esc(g.title)}">
      <img src="${full(g.src)}" alt="${esc(g.title)}" ${i < 2 ? "" : 'loading="lazy"'} />
      <div class="idea-shade"></div>
      <div class="idea-info">
        <span class="idea-cat">${esc(catName(g.cat))}</span>
        <h2 class="idea-title">${esc(g.title)}</h2>
        <div class="idea-btns">
          <a class="btn btn-wa btn-small" href="#book/look/${photoId(g.src)}">Book this look</a>
          ${from ? `<button type="button" class="btn btn-glass btn-small idea-pk" data-cat="${g.cat}"><span>Packages from</span> ${rupees(from)}</button>` : ""}
        </div>
      </div>
      <div class="idea-acts">
        <button type="button" class="act save" data-src="${g.src}" aria-pressed="${isSaved(g.src)}" aria-label="Save this look"><span aria-hidden="true">${isSaved(g.src) ? "♥" : "♡"}</span><small>Save</small></button>
        <button type="button" class="act share" data-id="${photoId(g.src)}" data-title="${esc(g.title)}" aria-label="Share this look"><span aria-hidden="true">↗</span><small>Share</small></button>
      </div>
    </article>`;
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); more(); } }, { root: feed, rootMargin: "200% 0px" }) : null;
  function more() {
    const next = feedItems.slice(feedShown, feedShown + BATCH);
    const old = $(".feed-end", feed); if (old) old.remove();
    feed.insertAdjacentHTML("beforeend", next.map((g, i) => ideaHTML(g, feedShown + i)).join(""));
    feedShown += next.length;
    feed.insertAdjacentHTML("beforeend", feedShown < feedItems.length
      ? `<div class="feed-end" aria-hidden="true"></div>`
      : `<div class="feed-done"><p>${feedItems.length ? "That's all for now." : "No photos in this colour yet. Try another colour."}</p><a class="btn btn-wa" target="_blank" rel="noopener" href="https://www.instagram.com/surprise_decor_studio_amd/">See more on Instagram</a>${feedCat !== "all" && FAQ_Q[feedCat] ? `<details class="feed-faq"><summary>Questions &amp; prices</summary><div class="faq">${faqItems(feedCat)}</div></details>` : ""}</div>`);
    refresh(feed);
    const end = $(".feed-end", feed);
    if (end && io) io.observe(end);
  }
  function ensureFeed() {
    $$("#feedChips .fchip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === feedCat)));
    if (!feedBuilt) {
      feedItems = GALLERY.filter((g) => (feedCat === "all" || g.cat === feedCat) && matchesColour(g));
      feedShown = 0; feed.innerHTML = ""; feed.scrollTop = 0;
      if (io) io.disconnect();
      more();
      if (!io) while (feedShown < feedItems.length) more();
      feedBuilt = true;
      const chip = $(`#feedChips .fchip[data-cat="${feedCat}"]`); if (chip) chip.scrollIntoView({ inline: "center", block: "nearest" });
    }
    if (!store.get("sds5-hint", false)) { $("#swipeHint").hidden = false; }
  }
  function visibleIdea() {
    const items = $$(".idea", feed); let best = null, d = 1e9;
    items.forEach((el) => { const x = Math.abs(el.offsetTop - feed.scrollTop); if (x < d) { d = x; best = el; } });
    return best ? best.id.replace(/^photo-/, "") : null;
  }
  function focusPhoto(id) {
    const g = GALLERY.find((x) => photoId(x.src) === id);
    if (!g) return;
    if (feedCat !== "all" && feedCat !== g.cat) { feedCat = g.cat; feedBuilt = false; }
    ensureFeed();
    const idx = feedItems.indexOf(g);
    while (feedShown <= idx) more();
    const el = $("#photo-" + id);
    if (!el) return;
    if (feed.scrollHeight > feed.clientHeight + 4) feed.scrollTop = el.offsetTop; // phone: swipe feed
    else setTimeout(() => el.scrollIntoView({ block: "center" }), 50); // laptop: photo grid
  }
  feed.addEventListener("scroll", () => { if (feed.scrollTop > 40 && !$("#swipeHint").hidden) { $("#swipeHint").hidden = true; store.set("sds5-hint", true); } }, { passive: true });
  feed.addEventListener("click", (e) => {
    const s = e.target.closest(".save"); if (s) return toggleSave(s.dataset.src);
    const sh = e.target.closest(".share"); if (sh) return share(sh.dataset.title, BASE_URL + "#ideas/" + sh.dataset.id);
    const pk = e.target.closest(".idea-pk"); if (pk) { pcat = pk.dataset.cat; syncPkgChips(); drawPackages(); go("#packages"); }
  });
  let lastTap = 0; // double-tap a photo to save it
  feed.addEventListener("click", (e) => {
    const hit = e.target.closest(".idea img, .idea-shade"); if (!hit) return;
    const now = Date.now();
    if (now - lastTap < 350) {
      const card = hit.closest(".idea"); const btn = $(".save", card);
      if (btn && !isSaved(btn.dataset.src)) toggleSave(btn.dataset.src);
      card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
    }
    lastTap = now;
  });
  feed.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    feed.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * feed.clientHeight, behavior: "smooth" });
  });

  /* ---------- Packages ---------- */
  const PCATS = [["all", "Everything"], ["birthday", "Birthday"], ["anniversary", "Anniversary"], ["couples", "Couples"], ["baby", "Baby"], ["haldi", "Haldi & mehndi"], ["pooja", "Festivals"], ["custom", "Office"]];
  const BUDGETS = [["any", "Any budget", 0, 1e9], ["u2", "Under ₹2,000", 0, 1999], ["2to4", "₹2,000 – ₹4,000", 2000, 4000], ["4plus", "Above ₹4,000", 4001, 1e9]];
  let pcat = "all", budget = "any", query = "", sort = "rec";
  $("#pkgChips").innerHTML = PCATS.map((c) => `<button type="button" class="fchip light" data-cat="${c[0]}">${c[1]}</button>`).join("");
  $("#budgetChips").innerHTML = BUDGETS.map((b) => `<button type="button" class="fchip light small" data-b="${b[0]}">${b[1]}</button>`).join("");
  function syncPkgChips() {
    $$("#pkgChips .fchip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === pcat)));
    $$("#budgetChips .fchip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.b === budget)));
  }
  $("#pkgChips").addEventListener("click", (e) => { const b = e.target.closest(".fchip"); if (!b) return; pcat = b.dataset.cat; syncPkgChips(); drawPackages(); });
  $("#budgetChips").addEventListener("click", (e) => { const b = e.target.closest(".fchip"); if (!b) return; budget = b.dataset.b; syncPkgChips(); drawPackages(); });
  $("#pkgSearch").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); drawPackages(); });
  $("#pkgSort").addEventListener("change", (e) => { sort = e.target.value; drawPackages(); });
  function drawPackages() {
    const b = BUDGETS.find((x) => x[0] === budget);
    let list = PACKAGES.filter((p) => (pcat === "all" || p.category === pcat)
      && (budget === "any" || (p.price && p.price >= b[2] && p.price <= b[3]))
      && (!query || (p.name + " " + T(p.name, p.name) + " " + p.label + " " + p.items.join(" ") + " " + catName(p.category)).toLowerCase().includes(query)));
    if (sort !== "rec") list = list.slice().sort((a, c) => (!a.price) - (!c.price) || (a.price - c.price) * (sort === "low" ? 1 : -1)); // "on request" always last
    $("#plist").innerHTML = list.length ? list.map((p) => `<li><a class="prow" href="#package/${p.slug}">
      <img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
      <span class="prow-body"><span class="prow-kind">${esc(p.label)}${p.badge ? ` <span class="tag">${esc(p.badge)}</span>` : ""}</span><span class="prow-name">${esc(p.name)}</span>
      <span class="prow-price">${priceHTML(p)}</span></span>
      <span class="chev" aria-hidden="true">›</span></a></li>`).join("")
      : `<li class="none">No package matches. Try another filter, or send us your idea on WhatsApp.</li>`;
    const n = list.length;
    $("#pkgCount").textContent = n === 1 && lang() === "en" ? "1 package" : T("pkg.count", "{n} packages").replace("{n}", n);
    refresh($("#plist"));
  }

  /* ---------- Sheet (package / reel / install help) ---------- */
  const sheet = $("#sheet"), bg = $("#sheetBg");
  let sheetOpener = null, sheetKey = "";
  function showSheet(html, key) {
    if (sheet.hidden) sheetOpener = document.activeElement;
    sheetKey = key;
    sheet.dataset.kind = key.split(":")[0];
    $("#sheetBody").innerHTML = html;
    refresh($("#sheetBody"));
    sheet.scrollTop = 0;
    sheet.hidden = false; bg.hidden = false;
    requestAnimationFrame(() => { sheet.classList.add("open"); bg.classList.add("open"); });
    document.body.classList.add("locked");
    $("#sheetClose").focus({ preventScroll: true });
  }
  function hideSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove("open"); bg.classList.remove("open");
    document.body.classList.remove("locked");
    sheetKey = "";
    $("#sheetBody").querySelectorAll("iframe").forEach((f) => f.remove());
    setTimeout(() => { if (!sheet.classList.contains("open")) { sheet.hidden = true; bg.hidden = true; } }, 220);
    if (sheetOpener && document.contains(sheetOpener)) sheetOpener.focus({ preventScroll: true });
  }
  function closeSheet() {
    const h = location.hash;
    if (/^#(package|reel)\//.test(h)) {
      if (history.state && history.state.sds) history.back();
      else { history.replaceState(null, "", "#" + (current || "home")); hideSheet(); }
    } else hideSheet();
  }
  // mark entries we create so "close" can step back instead of piling up history
  window.addEventListener("hashchange", () => { if (/^#(package|reel)\//.test(location.hash) && !(history.state && history.state.sds)) history.replaceState({ sds: 1 }, ""); });
  $("#sheetClose").addEventListener("click", closeSheet);
  bg.addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => {
    if (sheet.hidden) return;
    if (e.key === "Escape") closeSheet();
    if (e.key === "Tab") {
      const f = $$("button, a[href], iframe", sheet).filter((x) => x.offsetParent !== null); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sy = null; // swipe the sheet down to close
  sheet.addEventListener("touchstart", (e) => { sy = sheet.scrollTop <= 0 && !e.target.closest(".carousel") ? e.touches[0].clientY : null; }, { passive: true });
  sheet.addEventListener("touchend", (e) => { if (sy !== null && e.changedTouches[0].clientY - sy > 90) closeSheet(); sy = null; });

  function openPackage(s) {
    const p = bySlug(s);
    if (!p) { history.replaceState(null, "", "#packages"); route(); return; }
    if (sheetKey === "pkg:" + s) return;
    const pics = [{ src: photoFor(p), title: p.name }].concat(GALLERY.filter((g) => g.cat === p.category && g.src !== p.image).slice(0, 5));
    let similar = PACKAGES.filter((x) => x !== p && x.category === p.category);
    if (similar.length < 3) similar = similar.concat(PACKAGES.filter((x) => x !== p && x.category !== p.category && x.price).sort((a, b) => Math.abs(a.price - (p.price || 3000)) - Math.abs(b.price - (p.price || 3000)))).slice(0, 4);
    const msg = p.price
      ? `Hi Surprise Decor Studio! I'm interested in the "${p.name}" package (starting ${rupees(p.price)}). Please share details & availability.`
      : `Hi Surprise Decor Studio! I'd like a quote for "${p.name}". Please share details.`;
    showSheet(`
      <div class="carousel" tabindex="0" aria-label="Photos">
        ${pics.map((g, i) => `<img src="${i ? thumb(g.src) : full(g.src)}" alt="${esc(g.title)}" ${i ? 'loading="lazy"' : ""} />`).join("")}
      </div>
      <p class="car-count" aria-hidden="true"><span id="carNow">1</span> / ${pics.length}</p>
      <p class="prow-kind">${esc(p.label)}${p.badge ? ` <span class="tag">${esc(p.badge)}</span>` : ""}</p>
      <h2 id="sheetTitle">${esc(p.name)}</h2>
      <p class="sheet-price">${priceHTML(p)}</p>
      <h3 class="sh-h">What's included</h3>
      <ul class="incl">${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <p class="muted small">Colours, theme and name can be changed. Setup and cleanup by our team.</p>
      ${pics.length > 1 ? `<p class="muted small">Photo 1 is this package. The others are more setups like it by our team.</p>` : ""}
      <h3 class="sh-h">Add-ons</h3>
      <p class="addon-line">${ADDONS.map((a) => `<span>${a}</span>`).join("")}</p>
      <div class="sheet-acts">
        <a class="btn btn-ink" href="#book/${p.slug}" id="sheetBook">Book with date &amp; area</a>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msg)}">Ask on WhatsApp</a>
        <button type="button" class="btn btn-line" id="sheetShare">Share</button>
      </div>
      <h3 class="sh-h">Similar packages</h3>
      <ul class="hscroll in-sheet">${similar.map(mini).join("")}</ul>`, "pkg:" + s);
    const car = $(".carousel", sheet);
    car.addEventListener("scroll", () => { $("#carNow").textContent = Math.round(car.scrollLeft / car.clientWidth) + 1; }, { passive: true });
    $("#sheetBook").addEventListener("click", (e) => { e.preventDefault(); history.replaceState(null, "", "#book/" + p.slug); route(); });
    $$(".in-sheet a", sheet).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); history.replaceState({ sds: 1 }, "", a.getAttribute("href")); route(); }));
    $("#sheetShare").addEventListener("click", () => share(p.name, BASE_URL + "#package/" + p.slug));
    addRecent(p.slug);
    track("package_open", { name: p.name });
  }
  function openReel(id) {
    if (!REELS.includes(id)) { history.replaceState(null, "", "#home"); route(); return; }
    showSheet(`<h2 id="sheetTitle" class="sr-only">Instagram reel</h2>
      <div class="reel-frame"><iframe src="https://www.instagram.com/reel/${id}/embed" title="Instagram reel from Surprise Decor Studio" allowtransparency="true" allow="autoplay; encrypted-media"></iframe></div>
      <div class="sheet-acts two-acts">
        <a class="btn btn-wa" href="#book/reel/${id}">Book a setup like this</a>
        <a class="btn btn-line" target="_blank" rel="noopener" href="https://www.instagram.com/reel/${id}/">Open in Instagram</a>
      </div>`, "reel:" + id);
    track("reel_open", { id });
  }

  /* ---------- Book ---------- */
  const form = $("#bookForm");
  const SLOTS = [["morning", "Morning", "7 am – 12 pm"], ["afternoon", "Afternoon", "12 – 4 pm"], ["evening", "Evening", "4 – 8 pm"], ["night", "Night", "8 pm – 12 am"], ["midnight", "🎂 Midnight surprise", "12 – 2 am"]];
  const VENUES = [["Home", "🏠 Home"], ["Hotel room", "🏨 Hotel room"], ["Café / restaurant", "☕ Café / restaurant"], ["Office", "🏢 Office"], ["Banquet hall", "🏛️ Banquet hall"], ["Society / outdoor", "🌳 Society / outdoor"]];
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const addDays = (n) => { const d = new Date(today); d.setDate(d.getDate() + n); return d; };
  function buildPkgSelect() {
    const sel = $("#pkgSelect"), keep = sel.value;
    sel.innerHTML = `<option value="">${T("Select occasion", "Select occasion")}</option>` +
      OCC.slice(1).map((o) => `<optgroup label="${esc(T(o.name, o.name))}">${PACKAGES.filter((p) => p.category === o.id).map((p) => `<option value="${esc(p.name)}">${esc(T(p.name, p.name))}${p.price ? " – " + rupees(p.price) : ""}</option>`).join("")}</optgroup>`).join("") +
      `<optgroup label="${T("Other", "Other")}"><option value="Office & Corporate Celebration">${esc(T("Office & Corporate Celebration", "Office & Corporate Celebration"))}</option><option value="Something else">${T("Something else / my own idea", "Something else / my own idea")}</option></optgroup>`;
    sel.value = keep;
  }
  function buildDateChips() {
    const days = [[0, "Today"], [1, "Tomorrow"]];
    for (let i = 2; i < 9 && days.length < 4; i++) { const d = addDays(i).getDay(); if (d === 6 || d === 0) days.push([i, null]); }
    const loc = { hi: "hi-IN", gu: "gu-IN" }[lang()] || "en-IN";
    $("#dateChips").innerHTML = days.map(([n, label]) => {
      const d = addDays(n);
      const txt = label ? T(label, label) : d.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" });
      return `<button type="button" class="chip" data-date="${iso(d)}" aria-pressed="false">${esc(txt)}</button>`;
    }).join("");
    syncDateChips();
  }
  function syncDateChips() { $$("#dateChips .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.date === $("#dateIn").value))); }
  $("#dateChips").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (!c) return; $("#dateIn").value = c.dataset.date; syncDateChips(); saveDraft(); drawSummary(); });
  $("#slotChips").innerHTML = SLOTS.map((s) => `<label class="chip-r"><input type="radio" name="slot" value="${s[0]}" /><span><b>${s[1]}</b><small>${s[2]}</small></span></label>`).join("");
  $("#venueChips").innerHTML = VENUES.map((v) => `<label class="chip-r"><input type="radio" name="venue" value="${v[0]}" /><span>${v[1]}</span></label>`).join("");
  $("#addonChips").innerHTML = ADDONS.map((a) => { const ic = a.split(" ")[0], v = a.replace(/^\S+\s/, ""); return `<label class="hl"><input type="checkbox" name="addons" value="${v}" /><span class="hl-ring" aria-hidden="true"><span class="hl-ic">${ic}</span></span><span class="hl-name">${v}</span></label>`; }).join("");
  $("#areaSelect").innerHTML = `<option value="">Select area</option>` + AREAS.map((a) => `<option value="${a}">${a}</option>`).join("") + `<option value="Other area">Other area</option>`;
  $("#dateIn").min = iso(today);

  // the look the customer picked with "Book this look" (a photo) or "Book a setup like this" (a reel)
  let chosen = store.get("sds5-look", null);
  const lookUrl = (id) => BASE_URL + "look/" + id + "/"; // a small page per photo, so WhatsApp shows the photo itself
  function chosenInfo() {
    if (!chosen) return null;
    if (chosen.type === "reel" && REELS.includes(chosen.id)) return { kind: "Instagram reel", title: T("Instagram reel", "Instagram reel"), img: REEL_COVERS[chosen.id], link: `https://www.instagram.com/reel/${chosen.id}/`, change: "#home" };
    const g = GALLERY.find((x) => photoId(x.src) === chosen.id);
    return g ? { kind: "photo", title: g.title, img: thumb(g.src), link: lookUrl(chosen.id), change: "#ideas/" + chosen.id, cat: g.cat } : null;
  }
  function drawLook() {
    const box = $("#lookPick"), c = chosenInfo();
    box.hidden = !c;
    $("#pkgLabel").hidden = !!c; // the photo already says what they want
    if (!c) { box.innerHTML = ""; return; }
    box.innerHTML = `<img src="${c.img}" alt="" width="72" height="90" />
      <div class="lp-body"><p class="lp-k">${c.kind === "photo" ? "The look you chose" : "The reel you chose"}</p><p class="lp-t">${esc(c.title)}</p>
      <a class="lp-change" href="${c.change}">${c.kind === "photo" ? "Choose another look" : "See more"}</a></div>
      <button type="button" class="lp-x" id="lpRemove" aria-label="${T("Remove this look", "Remove this look")}">✕</button>`;
    $("#lpRemove").addEventListener("click", () => { chosen = null; store.set("sds5-look", null); drawLook(); drawSummary(); });
    refresh(box);
  }
  function setLook(type, id) {
    chosen = { type, id }; store.set("sds5-look", chosen);
    const c = chosenInfo();
    if (c && c.cat && !$("#pkgSelect").value) { /* leave the package empty: the photo says what they want */ }
    $("#sentPanel").hidden = true; form.hidden = false;
    drawLook(); drawSummary();
    track("book_look", { type, id });
  }

  function readForm() {
    const f = form.elements;
    return {
      pkg: f.pkg.value, date: f.date.value, time: f.time.value, slot: (form.querySelector("[name=slot]:checked") || {}).value || "",
      area: f.area.value, venue: (form.querySelector("[name=venue]:checked") || {}).value || "",
      backdrop: f.backdrop.value, addons: $$("[name=addons]:checked", form).map((x) => x.value),
      name: f.name.value, phone: f.phone.value, notes: f.notes.value,
    };
  }
  function saveDraft() { store.set("sds5-draft", readForm()); }
  function loadDraft() {
    const d = store.get("sds5-draft", null); if (!d) return;
    const f = form.elements;
    if (d.pkg) f.pkg.value = d.pkg;
    if (d.date && d.date >= iso(today)) f.date.value = d.date;
    ["area", "backdrop", "name", "phone", "notes", "time"].forEach((k) => { if (d[k]) f[k].value = d[k]; });
    if (d.slot) { const r = form.querySelector(`[name=slot][value="${d.slot}"]`); if (r) r.checked = true; }
    if (d.venue) { const r = form.querySelector(`[name=venue][value="${d.venue}"]`); if (r) r.checked = true; }
    (d.addons || []).forEach((a) => { const c = form.querySelector(`[name=addons][value="${a}"]`); if (c) c.checked = true; });
  }
  const looksList = () => saved.map((s) => GALLERY.find((g) => g.src === s)).filter(Boolean);
  function drawSaved() {
    const looks = looksList();
    const b = $("#savedBadge"); b.hidden = !looks.length; b.textContent = looks.length;
    $("#savedWrap").hidden = !looks.length;
    $("#savedRow").innerHTML = looks.map((g) => `<li><a href="#ideas/${photoId(g.src)}" class="saved-tile"><img src="${thumb(g.src)}" alt="${esc(g.title)}" width="440" height="550" loading="lazy" /></a></li>`).join("");
    const box = $("#savedBox");
    box.innerHTML = looks.length
      ? `<p class="saved-h">${T("saved.count", "Your saved looks ({n}) will be sent with this booking").replace("{n}", looks.length)}</p>
        <ul class="saved-list">${looks.map((g) => `<li><img src="${thumb(g.src)}" alt="${esc(g.title)}" width="64" height="64" /><button type="button" class="unsave" data-src="${g.src}" aria-label="Remove ${esc(g.title)}">✕</button></li>`).join("")}</ul>`
      : `<p class="muted small">Tip: tap ♡ on the looks you like and they'll be added to this booking.</p><p class="small"><a href="#ideas">Open ideas</a></p>`;
    refresh(box);
  }
  $("#savedBox").addEventListener("click", (e) => { const b = e.target.closest(".unsave"); if (b) toggleSave(b.dataset.src); });

  const prettyDate = (v, loc) => new Date(v + "T00:00").toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short", year: loc === "en-IN" ? "numeric" : undefined });
  function drawSummary() {
    const d = readForm();
    const p = PACKAGES.find((x) => x.name === d.pkg);
    const loc = { hi: "hi-IN", gu: "gu-IN" }[lang()] || "en-IN";
    const slot = SLOTS.find((s) => s[0] === d.slot);
    const c = chosenInfo();
    const rows = [
      [T("Look", "Look"), c ? T(c.title, c.title) : ""],
      [T("Package", "Package"), d.pkg ? (d.pkg === "Something else" ? T("Something else / my own idea", "Something else / my own idea") : T(d.pkg, d.pkg)) : ""],
      [T("Date", "Date"), d.date ? prettyDate(d.date, loc) + (slot ? ", " + T(slot[1], slot[1]).replace(/^🎂 /, "").toLowerCase() : "") + (d.time ? " · " + d.time : "") : ""],
      [T("Area", "Area"), d.area ? T(d.area, d.area) + (d.venue ? " · " + T(d.venue, d.venue) : "") : d.venue ? T(d.venue, d.venue) : ""],
      [T("Backdrop", "Backdrop"), d.backdrop.trim()],
      [T("Add-ons", "Add-ons"), d.addons.map((a) => T(a, a)).join(", ")],
      [T("Saved looks", "Saved looks"), looksList().length ? String(looksList().length) : ""],
    ];
    $("#midHint").hidden = d.slot !== "midnight";
    $("#summary").innerHTML = `<p class="sum-h">Your booking</p>
      <dl>${rows.filter(([k, v], i) => v || i === 2).map(([k, v]) => `<dt>${esc(k)}</dt><dd${v ? "" : ' class="empty"'}>${v ? esc(v) : "—"}</dd>`).join("")}</dl>
      ${p && p.price ? `<p class="sum-total"><span>Starting from</span> <strong>${rupees(p.price)}</strong></p>` : ""}
      <p class="muted small">Add-on prices and the final total are confirmed on WhatsApp.</p>`;
    refresh($("#summary"));
  }
  form.addEventListener("input", () => { $("#formError").textContent = ""; syncDateChips(); saveDraft(); drawSummary(); });
  form.addEventListener("change", () => { syncDateChips(); saveDraft(); drawSummary(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = readForm(), c = chosenInfo();
    const err = $("#formError");
    $$(".invalid", form).forEach((x) => x.classList.remove("invalid"));
    const miss = [];
    if (!c && !d.pkg) miss.push("pkg");
    if (!d.date) miss.push("date");
    miss.forEach((k) => form.elements[k].classList.add("invalid"));
    if (miss.length) {
      err.textContent = miss.length === 2 ? T("form.needed", "Please choose what you'd like and the date.") : miss[0] === "date" ? T("form.date", "Please pick the date.") : T("form.what", "Please choose a package, or tap Book this look on a photo.");
      form.elements[miss[0]].focus(); return;
    }
    if (d.phone.trim() && !/^[6-9]\d{9}$/.test(d.phone.trim())) { err.textContent = T("form.phone", "Please enter a valid 10-digit mobile number."); form.elements.phone.classList.add("invalid"); form.elements.phone.focus(); return; }
    err.textContent = "";
    const p = PACKAGES.find((x) => x.name === d.pkg);
    const slot = SLOTS.find((s) => s[0] === d.slot);
    const lines = ["Hi Surprise Decor Studio! I'd like to book a decoration:"];
    if (c) lines.push(c.kind === "photo" ? `Look: ${c.title}` : "Like this reel:", c.link);
    if (d.pkg) lines.push(`Package: ${d.pkg === "Something else" ? "My own idea" : d.pkg}` + (p && p.price ? ` (starting ${rupees(p.price)})` : ""));
    lines.push(`Date: ${prettyDate(d.date, "en-IN")}` + (slot ? ` – ${slot[1].replace(/^🎂 /, "")} (${slot[2]})` : "") + (d.time ? ` – at ${d.time}` : ""));
    if (d.area) lines.push(`Area: ${d.area}` + (d.venue ? ` – ${d.venue}` : ""));
    else if (d.venue) lines.push(`Place: ${d.venue}`);
    if (d.addons.length) lines.push(`Add-ons: ${d.addons.join(", ")}`);
    if (d.backdrop.trim()) lines.push(`Name on backdrop: ${d.backdrop.trim()}`);
    if (d.name.trim()) lines.push(`Name: ${d.name.trim()}`);
    if (d.phone.trim()) lines.push(`Phone: ${d.phone.trim()}`);
    if (d.notes.trim()) lines.push(`Note: ${d.notes.trim()}`);
    const looks = looksList().filter((g) => !c || photoId(g.src) !== chosen.id);
    if (looks.length) lines.push("Other looks I liked:", ...looks.map((g) => `– ${g.title}: ${lookUrl(photoId(g.src))}`));
    const url = wa(lines.join("\n"));
    track("booking_submit", { pkg: d.pkg, look: c ? chosen.id : "", looks: looks.length });
    window.open(url, "_blank", "noopener");
    $("#sentAgain").href = url;
    form.hidden = true; $("#sentPanel").hidden = false; $("#sentPanel").focus();
  });
  $("#sentEdit").addEventListener("click", () => { $("#sentPanel").hidden = true; form.hidden = false; form.elements.pkg.focus(); });

  /* ---------- Laptop extras: plan-my-surprise quiz, name in lights, colour filter ---------- */
  const QUIZ_OCC = [
    { id: "birthday", label: "🎂 Birthday", match: (p) => p.category === "birthday" && p.label !== "Kids Birthday" },
    { id: "kids", label: "🧸 Kids birthday", match: (p) => p.label === "Kids Birthday" || p.label === "Birthday" },
    { id: "anniversary", label: "💞 Anniversary", match: (p) => p.category === "anniversary" || p.label === "Romantic Room" },
    { id: "proposal", label: "💍 Proposal", match: (p) => p.label === "Proposal" || p.label === "Romantic Room" },
    { id: "room", label: "🌹 Romantic room", match: (p) => p.label === "Romantic Room" || p.label === "Proposal" },
    { id: "bride", label: "👰 Bride to be", match: (p) => p.label === "Bride To Be" },
    { id: "baby", label: "👶 Baby shower / welcome", match: (p) => p.label === "Baby Shower" || p.label === "Welcome Baby" },
    { id: "naming", label: "🎀 Naming ceremony", match: (p) => p.label === "Naming Ceremony" || p.label === "Welcome Baby" },
    { id: "haldi", label: "💛 Haldi / Mehndi", match: (p) => p.category === "haldi" },
    { id: "pooja", label: "🪔 Navratri / Ganpati", match: (p) => p.category === "pooja" },
    { id: "office", label: "🏢 Office / corporate", match: (p) => p.category === "custom" },
  ];
  const QUIZ_WHO = ["❤️ Partner", "🧒 Child", "👪 Parents", "🤝 Friend", "🎉 Family / group", "🏢 Team / company"];
  const QUIZ_BUDGET = [{ id: "0-1999", label: "Under ₹2,000" }, { id: "2000-3999", label: "₹2,000 – ₹3,999" }, { id: "4000-6999", label: "₹4,000 – ₹6,999" }, { id: "any", label: "Not sure yet" }];
  const QUIZ_PLACE = ["🏠 Home", "🏨 Hotel room", "☕ Café / restaurant", "🏢 Office", "🏛️ Banquet hall", "🌳 Society / outdoor"];
  const QUIZ_STEPS = [
    { key: "occasion", q: "What are we celebrating?", opts: QUIZ_OCC.map((o) => ({ id: o.id, label: o.label })) },
    { key: "who", q: "Who is the surprise for?", opts: QUIZ_WHO.map((w) => ({ id: w, label: w })) },
    { key: "budget", q: "What's your budget?", opts: QUIZ_BUDGET },
    { key: "place", q: "Where should we set it up?", opts: QUIZ_PLACE.map((p) => ({ id: p, label: p })) },
  ];
  const strip = (s) => s.replace(/^\S+\s/, "");
  let qStep = 0, qAns = {};
  function quizAnswers() {
    const occ = QUIZ_OCC.find((o) => o.id === qAns.occasion), bud = QUIZ_BUDGET.find((b) => b.id === qAns.budget);
    return `Occasion: ${occ ? strip(occ.label) : "-"}\nFor: ${strip(qAns.who || "-")}\nBudget: ${bud ? bud.label : "-"}\nPlace: ${strip(qAns.place || "-")}`;
  }
  function quizPicks() {
    const pool = PACKAGES.filter(QUIZ_OCC.find((o) => o.id === qAns.occasion).match);
    if (qAns.budget === "any") return pool.slice(0, 3);
    const [min, max] = qAns.budget.split("-").map(Number);
    const dist = (p) => (!p.price ? 1e6 : p.price < min ? min - p.price : p.price > max ? p.price - max : 0);
    return pool.slice().sort((x, y) => dist(x) - dist(y)).slice(0, 3);
  }
  function drawQuiz() {
    const box = $("#quizBox"); if (!box) return;
    if (qStep < QUIZ_STEPS.length) {
      const s = QUIZ_STEPS[qStep];
      box.innerHTML = `<p class="q-count">${T("pl.step", "Step {n} of 4").replace("{n}", qStep + 1)}</p>
        <div class="q-bar" aria-hidden="true">${QUIZ_STEPS.map((_, i) => `<i class="${i <= qStep ? "on" : ""}"></i>`).join("")}</div>
        <h3 class="q-q" tabindex="-1">${s.q}</h3>
        <div class="q-opts" role="group" aria-label="${s.q}">${s.opts.map((o) => `<button type="button" class="chip q-opt" data-v="${esc(o.id)}" aria-pressed="${qAns[s.key] === o.id}">${o.label}</button>`).join("")}</div>
        ${qStep ? `<button type="button" class="btn btn-line btn-small q-back">← <span>Back</span></button>` : ""}`;
    } else {
      const picks = quizPicks();
      const occ = QUIZ_OCC.find((o) => o.id === qAns.occasion);
      const all = `Hi Surprise Decor Studio! I used the planner on your website.\n\n${quizAnswers()}\n\nPlease suggest a setup and share the price.`;
      box.innerHTML = `<div class="q-bar" aria-hidden="true">${QUIZ_STEPS.map(() => `<i class="on"></i>`).join("")}</div>
        <h3 class="q-q" tabindex="-1"><span>Our picks for you</span> · <span>${occ.label}</span></h3>
        <ul class="q-picks">${picks.map((p) => {
          const msg = `Hi Surprise Decor Studio! I used the planner on your website.\n\nI like the "${p.name}" package${p.price ? ` (starting ${rupees(p.price)})` : ""}.\n${quizAnswers()}\n\nPlease share details & availability.`;
          return `<li class="q-pick"><a href="#package/${p.slug}" class="q-pick-link"><img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
            <span class="prow-name">${esc(p.name)}</span><span class="prow-price">${priceHTML(p)}</span></a>
            <a class="btn btn-wa btn-small" target="_blank" rel="noopener" href="${wa(msg)}">Book on WhatsApp</a></li>`;
        }).join("") || `<li class="none">No package fits yet — send us your answers for a custom quote.</li>`}</ul>
        <div class="q-end"><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(all)}">Send my answers on WhatsApp</a>
        <button type="button" class="btn btn-line q-restart">↺ <span>Start again</span></button></div>`;
      track("planner_result", { occasion: qAns.occasion, budget: qAns.budget });
    }
    refresh(box);
    const h = $(".q-q", box); if (h) h.focus({ preventScroll: true });
  }
  const THEMES = {
    "Pink & Gold": ["#ff7eb3", "#f5b942", "#fff3f8", "#ff4d8d"],
    "Royal Blue & Gold": ["#1e3a8a", "#f5b942", "#ffffff", "#3b82f6"],
    "Red & White": ["#e11d48", "#ffffff", "#fecdd3", "#be123c"],
    "Pastel": ["#c9a7ff", "#a5f3fc", "#fbcfe8", "#fde68a"],
    "Black & Gold": ["#1f1f1f", "#f5b942", "#d4af37", "#3a3a3a"],
  };
  const NP_MSGS = ["Happy Birthday", "Happy Anniversary", "Will You Marry Me?", "Welcome Baby", "Bride To Be", "Congratulations"];
  let npTheme = "Pink & Gold";
  function drawName() {
    const stage = $("#npStage"); if (!stage) return;
    const name = $("#npName").value.trim(), msg = $("#npMsg").value;
    THEMES[npTheme].forEach((c, i) => stage.style.setProperty(`--b${i + 1}`, c));
    $("#npLine").textContent = msg;
    $("#npNameOut").textContent = (name || T("np.yourname", "Your Name")).slice(0, 18);
    $$("#npThemes .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.theme === npTheme)));
    $("#npSend").href = wa(`Hi Surprise Decor Studio! I made a preview on your website:\n\nText: ${`${msg} ${name}`.trim()}\nTheme: ${npTheme}\n\nCan you make a setup like this? Please share price & availability.`);
  }
  function openTool(kind, preset) {
    if (kind === "quiz") {
      qStep = 0; qAns = {};
      showSheet(`<h2 id="sheetTitle">Plan my surprise</h2><p class="muted">4 quick questions. We'll suggest packages that fit.</p><div id="quizBox" class="quiz"></div>`, "quiz");
      drawQuiz(); track("planner_open");
    } else if (kind === "name") {
      showSheet(`<div class="np">
        <div class="np-controls">
          <h2 id="sheetTitle">See your name in lights</h2>
          <p class="muted">Type a name and pick colours to imagine your backdrop. Our team then designs the real setup for you.</p>
          <label class="np-field">Name<input type="text" id="npName" maxlength="18" placeholder="e.g. Priya" autocomplete="off" /></label>
          <label class="np-field">Message<select id="npMsg">${NP_MSGS.map((m) => `<option value="${m}" ${m === preset ? "selected" : ""}>${esc(T(m, m))}</option>`).join("")}</select></label>
          <p class="flabel">Colours</p>
          <div class="chips" id="npThemes">${Object.keys(THEMES).map((t) => `<button type="button" class="chip" data-theme="${t}"><i style="--c:${THEMES[t][0]}"></i><i style="--c:${THEMES[t][1]}"></i> ${t}</button>`).join("")}</div>
          <a id="npSend" class="btn btn-wa" target="_blank" rel="noopener" href="#">Send this design on WhatsApp</a>
        </div>
        <div class="np-stage-wrap">
          <div class="np-stage" id="npStage" aria-live="polite">
            <div class="np-balloons" aria-hidden="true">${"<i></i>".repeat(12)}</div>
            <div class="np-text"><span class="np-line" id="npLine">Happy Birthday</span><strong class="np-name" id="npNameOut">Your Name</strong></div>
          </div>
          <p class="muted small center">Preview only — your real setup is designed and handmade by our team.</p>
        </div></div>`, "name");
      drawName(); track("name_preview_open");
    }
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); openTool(o.dataset.open, o.dataset.msg); return; }
    if (!sheet.contains(e.target)) return;
    const opt = e.target.closest(".q-opt");
    if (opt) { qAns[QUIZ_STEPS[qStep].key] = opt.dataset.v; qStep++; track("planner_answer", { step: qStep }); drawQuiz(); return; }
    if (e.target.closest(".q-back")) { qStep--; drawQuiz(); return; }
    if (e.target.closest(".q-restart")) { qStep = 0; qAns = {}; drawQuiz(); return; }
    const th = e.target.closest("#npThemes .chip"); if (th) { npTheme = th.dataset.theme; drawName(); }
  });
  document.addEventListener("input", (e) => { if (e.target.id === "npName") drawName(); });
  document.addEventListener("change", (e) => { if (e.target.id === "npMsg") drawName(); });

  // colour filter for the photo grid (laptop); matched on words in each photo's title
  const COLOURS = [
    ["all", "All colours", ""], ["pink", "Pink", "#ff7eb3", ["pink"]], ["gold", "Gold", "#e0b14a", ["gold"]], ["red", "Red", "#e11d48", ["red "]],
    ["blue", "Blue", "#2f6fd6", ["blue"]], ["white", "White & silver", "#e9e9ef", ["white", "silver"]], ["black", "Black", "#222", ["black"]],
    ["yellow", "Yellow", "#f5c400", ["yellow", "haldi"]], ["floral", "Floral", "#e8590c", ["floral", "flower", "marigold", "rose ring", "lotus"]],
    ["neon", "Neon", "#ff3d8b", ["neon"]], ["theme", "Kids themes", "#7c5cff", ["theme", "jungle", "princess", "cocomelon", "boss baby", "kitty", "butterfly", "explorer", "rainbow", "castle", "fairy"]],
  ];
  let feedColour = "all";
  const matchesColour = (g) => { if (feedColour === "all") return true; const c = COLOURS.find((x) => x[0] === feedColour); return c[3].some((w) => (g.title.toLowerCase() + " ").includes(w)); };
  $("#colourChips").innerHTML = COLOURS.map((c) => `<button type="button" class="cchip" data-colour="${c[0]}" aria-pressed="${c[0] === "all"}">${c[2] ? `<i style="--c:${c[2]}" aria-hidden="true"></i>` : ""}${c[1]}</button>`).join("");
  $("#colourChips").addEventListener("click", (e) => {
    const b = e.target.closest(".cchip"); if (!b) return;
    feedColour = b.dataset.colour; $$("#colourChips .cchip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $(".colour-toggle").classList.toggle("on", feedColour !== "all");
    feedBuilt = false; ensureFeed(); track("colour_filter", { colour: feedColour });
  });

  /* ---------- Install (add to home screen) ----------
     Android Chrome: one tap (the browser's own install prompt).
     iPhone: Apple lets no website add itself, so we show the exact steps for the browser being used. */
  let deferred = null;
  const UA = navigator.userAgent;
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /android/i.test(UA);
  const inApp = /Instagram|FBAN|FBAV|FB_IAB|Line\/|Snapchat|LinkedInApp|Twitter|; wv\)/i.test(UA);
  const iosBrowser = /CriOS/i.test(UA) ? "chrome" : /FxiOS/i.test(UA) ? "firefox" : /EdgiOS/i.test(UA) ? "edge" : "safari";
  const SHARE_ICON = `<svg class="ios-share" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const step = (n, html) => `<li><b>${n}</b><span>${html}</span></li>`;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; $("#installBtn").hidden = false; });
  window.addEventListener("appinstalled", () => { $("#installBtn").hidden = true; toast(T("install.done", "Added to your home screen")); });
  if (!standalone && (ios || (android && inApp))) $("#installBtn").hidden = false;
  function installHelp() {
    let steps, where;
    if (inApp) {
      where = T("in.inapp", "This page is open inside another app, which can't add it to your home screen. Open it in your phone's browser first:");
      steps = [step(1, T("in.inapp1", "Tap <strong>⋯</strong> at the top right.")), step(2, ios ? T("in.inapp2i", "Choose <strong>Open in browser</strong> (or <strong>Open in Safari</strong>).") : T("in.inapp2a", "Choose <strong>Open in Chrome</strong> (or <strong>Open in browser</strong>).")), step(3, T("in.inapp3", "Then tap <strong>Install</strong> again."))];
    } else if (ios && iosBrowser === "safari") {
      where = T("in.ios", "On iPhone, Apple only allows this from the Share menu. It takes 3 taps:");
      steps = [step(1, T("in.safari1", "Tap <strong>Share</strong> {icon} at the bottom of the screen.").replace("{icon}", SHARE_ICON)), step(2, T("in.safari2", "Scroll down and tap <strong>Add to Home Screen</strong>.")), step(3, T("in.add", "Tap <strong>Add</strong>. Surprise Decor opens like an app."))];
    } else if (ios) {
      where = T("in.ios", "On iPhone, Apple only allows this from the Share menu. It takes 3 taps:");
      steps = [step(1, T("in.chrome1", "Tap <strong>Share</strong> {icon} in the address bar at the top right.").replace("{icon}", SHARE_ICON)), step(2, T("in.chrome2", "Tap <strong>Add to Home Screen</strong>. If you don't see it, scroll down or tap <strong>More</strong>.")), step(3, T("in.add", "Tap <strong>Add</strong>. Surprise Decor opens like an app."))];
    } else {
      where = T("in.android", "Add it from your browser's menu:");
      steps = [step(1, T("in.android1", "Tap the menu <strong>⋮</strong> at the top right.")), step(2, T("in.android2", "Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.")), step(3, T("in.android3", "Tap <strong>Install</strong>."))];
    }
    const note = ios && !inApp && iosBrowser !== "safari" ? `<p class="muted small">${T("in.update", "If you don't see <strong>Add to Home Screen</strong>, your iPhone needs an update, or open this page in Safari.")}</p>` : "";
    showSheet(`<h2 id="sheetTitle">Add to your home screen</h2>
      <p class="muted">${where}</p>
      <ol class="howto install-steps">${steps.join("")}</ol>${note}
      <button type="button" class="btn btn-line btn-block" id="copyLink">Copy website link</button>`, "install");
    $("#copyLink").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(BASE_URL); toast(T("share.copied", "Link copied")); } catch (e) { toast(BASE_URL); }
    });
    track("install_help", { ios, inApp, browser: ios ? iosBrowser : android ? "android" : "other" });
  }
  $("#installBtn").addEventListener("click", async () => {
    if (deferred) { deferred.prompt(); const c = await deferred.userChoice; deferred = null; if (c.outcome === "accepted") $("#installBtn").hidden = true; return; }
    installHelp();
  });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register(ROOT + "sw.js", { scope: ROOT || "./" }).catch(() => {});

  document.addEventListener("click", (e) => { const m = $("#occMenuWrap"); if (m.open && !m.contains(e.target)) m.open = false; });

  /* ---------- Start ---------- */
  document.addEventListener("langchange", () => {
    buildPkgSelect(); buildDateChips(); drawPackages(); drawSaved(); drawRecent(); drawSummary(); drawTiles(); drawLook();
    if (current === "event") { const c = location.hash.startsWith("#event/") ? location.hash.split("/")[1] : START_EVENT; renderEvent(c); }
    const top = current === "ideas" ? visibleIdea() : null;
    feedBuilt = false; if (current === "ideas") { ensureFeed(); if (top) focusPhoto(top); }
  });
  buildPkgSelect(); buildDateChips(); loadDraft(); syncDateChips(); syncPkgChips(); drawLook();
  drawPackages(); drawSaved(); drawRecent(); drawSummary(); drawTiles();
  route();
  if (window.I18N) window.I18N.init();
})();
