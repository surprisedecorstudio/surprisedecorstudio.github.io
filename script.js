/* =========================================================
   Surprise Decor Studio – Ahmedabad
   ========================================================= */

const WHATSAPP_NUMBER = "916350613846";

/* ---------------------------------------------------------
   PACKAGES – edit names, prices and items here.
   Prices are starting-price placeholders; change to your real rates.
   category: birthday | anniversary | couples | baby | haldi | pooja
   image: optional photo, e.g. "images/birthday-1.webp" (shows the emoji if empty or missing)
   --------------------------------------------------------- */
const PACKAGES = [
  // ── Birthday ──
  {
    category: "birthday", label: "Birthday", badge: "Bestseller",
    name: "Classic Balloon Birthday Surprise", emoji: "🎂", price: 1499, image: "images/birthday-055.webp",
    colors: ["#ff9a9e", "#fecfef"],
    items: ["Metallic & pastel balloon decor", "Happy Birthday foil banner", "Shimmer curtain & cake table", "Setup at home or room"],
  },
  {
    category: "birthday", label: "Birthday", badge: "Trending",
    name: "Neon Name Backdrop Decor", emoji: "✨", price: 3499, image: "images/birthday-066.webp",
    colors: ["#a18cd1", "#fbc2eb"],
    items: ["Balloon garland with chrome balloons", "Customised name / age backdrop", "Neon 'Happy Birthday' light", "Fairy lights & cake table"],
  },
  {
    category: "birthday", label: "Kids Birthday", badge: "Kids",
    name: "Kids Theme Party Decor", emoji: "🧸", price: 4999, image: "images/birthday-088.webp",
    colors: ["#84fab0", "#8fd3f4"],
    items: ["Theme of choice (Boss Baby, Jungle, CoComelon…)", "Printed theme backdrop & cutouts", "Balloon garland & pillars", "Name & age board"],
  },
  {
    category: "birthday", label: "Milestone Birthday", badge: "Premium",
    name: "50th / 60th Birthday Royal Decor", emoji: "👑", price: 3999, image: "images/birthday-114.webp",
    colors: ["#f6d365", "#fda085"],
    items: ["Black & gold luxury balloons", "Big number foil / marquee", "'Happy 50th' custom board", "Pillar & cake table decor"],
  },
  // ── Anniversary ──
  {
    category: "anniversary", label: "Anniversary", badge: "Bestseller",
    name: "Red & Gold Grand Anniversary", emoji: "🥂", price: 2499, image: "images/anniversary-019.webp",
    colors: ["#f6d365", "#fda085"],
    items: ["Red & gold chrome balloon ring", "Happy Anniversary golden script", "Heart balloons & fairy lights", "Pillars with candles"],
  },
  {
    category: "anniversary", label: "Anniversary", badge: "Royal",
    name: "Royal Blue & Gold Heart Anniversary", emoji: "💞", price: 3999, image: "images/anniversary-015.webp",
    colors: ["#c471f5", "#fa71cd"],
    items: ["Giant heart-shaped balloon frame", "Royal blue & golden balloons", "Neon 'Happy Anniversary' sign", "Custom couple name board"],
  },
  // ── Proposal, room & bride to be ──
  {
    category: "couples", label: "Proposal", badge: "Romantic",
    name: "Marry Me Proposal Setup", emoji: "💍", price: 5999,
    colors: ["#ff758c", "#ff7eb3"],
    items: ["'Marry Me' marquee lights", "Candle & rose-petal pathway", "Red & white heart balloons", "Perfect photo spot setup"],
  },
  {
    category: "couples", label: "Romantic Room", badge: "Couples' Pick",
    name: "Romantic Room / Hotel Surprise", emoji: "🌹", price: 1999, image: "images/couples-103.webp",
    colors: ["#ff6a88", "#ff99ac"],
    items: ["Red & white heart balloons", "Rose petals heart on bed", "'Just Married' / 'I Love You' foils", "Hanging ribbons on ceiling"],
  },
  {
    category: "couples", label: "Bride To Be", badge: "Trending",
    name: "Bride To Be Night Decor", emoji: "👰", price: 2999, image: "images/couples-016.webp",
    colors: ["#fbc2eb", "#a6c1ee"],
    items: ["Black, pink & gold balloon arch", "Neon 'Bride To Be' sign", "Fairy light curtain", "Floral & photo corner"],
  },
  // ── Baby ──
  {
    category: "baby", label: "Baby Shower", badge: "Pastel",
    name: "Oh Baby! / He or She Baby Shower", emoji: "👶", price: 3999, image: "images/baby-106.webp",
    colors: ["#89f7fe", "#66a6ff"],
    items: ["Pastel balloon garland", "'He or She' / 'Oh Baby' backdrop", "BABY letter blocks & teddy", "Gender-reveal balloon (add-on)"],
  },
  {
    category: "baby", label: "Welcome Baby", badge: "New",
    name: "Welcome Home Baby Decor", emoji: "🍼", price: 2499, image: "images/baby-062.webp",
    colors: ["#fbc2eb", "#a6c1ee"],
    items: ["Pink / blue / neutral balloons", "'Welcome Baby' foil banner", "Fairy lights & teddy", "Door & room decoration"],
  },
  {
    category: "baby", label: "Naming Ceremony", badge: "Custom",
    name: "Naming Ceremony Decor", emoji: "🎀", price: 3999, image: "images/baby-124.webp",
    colors: ["#f093fb", "#f5576c"],
    items: ["Theme backdrop with baby's name", "Balloon garland & pillars", "Cradle / seating decor", "Welcome board"],
  },
  // ── Haldi & Mehndi ──
  {
    category: "haldi", label: "Haldi", badge: "Wedding",
    name: "Royal Haldi Ceremony Decor", emoji: "💛", price: 5999, image: "images/haldi-010.webp",
    colors: ["#ffd200", "#f7971e"],
    items: ["Yellow drape & marigold backdrop", "Colourful umbrellas & hangings", "Haldi urli with flowers", "Seating for bride / groom"],
  },
  {
    category: "haldi", label: "Mehndi", badge: "Wedding",
    name: "Royal Mehndi Ceremony Decor", emoji: "💚", price: 5999, image: "images/haldi-006.webp",
    colors: ["#56ab2f", "#a8e063"],
    items: ["Green leaf 'मेहंदी' backdrop", "Kites, tassels & umbrellas", "Floor seating with cushions", "Fairy lights"],
  },
  // ── Navratri & Ganpati ──
  {
    category: "pooja", label: "Navratri", badge: "Festival",
    name: "Navratri Mata Ki Chowki Decor", emoji: "🪔", price: 3999, image: "images/pooja-213.webp",
    colors: ["#ff9966", "#ff5e62"],
    items: ["Rose ring / floral backdrop", "Red & gold drapes", "Diyas, lights & rangoli", "Home, office or society"],
  },
  {
    category: "pooja", label: "Ganpati", badge: "Festival",
    name: "Ganpati Sthapana Mandap Decor", emoji: "🌺", price: 3499, image: "images/pooja-253.webp",
    colors: ["#f7971e", "#ffd200"],
    items: ["Floral mandap / canopy", "Pink, orange or purple drapes", "Table & platform decor", "Fairy lights & diyas"],
  },
];

/* ---------------------------------------------------------
   GALLERY – photos from @surprise_decor_studio_amd (files in /images)
   cat: birthday | anniversary | baby | couples | haldi | pooja
   --------------------------------------------------------- */
const GALLERY = [
  { src: "images/birthday-055.webp", cat: "birthday", title: "Rose Gold & White Balloon Birthday" },
  { src: "images/birthday-066.webp", cat: "birthday", title: "Pink & Gold Neon Birthday" },
  { src: "images/birthday-021.webp", cat: "birthday", title: "Royal Blue & White Birthday" },
  { src: "images/birthday-081.webp", cat: "birthday", title: "White & Gold Birthday Arch" },
  { src: "images/birthday-126.webp", cat: "birthday", title: "Black, Gold & White Luxury Birthday" },
  { src: "images/birthday-114.webp", cat: "birthday", title: "50th Birthday Black & Gold" },
  { src: "images/birthday-077.webp", cat: "birthday", title: "65th Birthday Royal Theme" },
  { src: "images/birthday-109.webp", cat: "birthday", title: "25th Birthday Special" },
  { src: "images/birthday-098.webp", cat: "birthday", title: "Neon Ring 25th Birthday (Outdoor)" },
  { src: "images/birthday-150.webp", cat: "birthday", title: "Balcony Birthday Candle Setup" },
  { src: "images/birthday-102.webp", cat: "birthday", title: "Poolside Birthday Night" },
  { src: "images/birthday-054.webp", cat: "birthday", title: "Pink, White & Gold Birthday" },
  { src: "images/birthday-134.webp", cat: "birthday", title: "Premium Purple Birthday" },
  { src: "images/birthday-170.webp", cat: "birthday", title: "Princess Birthday Backdrop" },
  { src: "images/birthday-090.webp", cat: "birthday", title: "Name Letters Birthday" },
  { src: "images/birthday-155.webp", cat: "birthday", title: "Colourful Ring Birthday" },
  { src: "images/birthday-185.webp", cat: "birthday", title: "Kitty Theme 1st Birthday" },
  { src: "images/birthday-088.webp", cat: "birthday", title: "Boss Baby Theme Party" },
  { src: "images/birthday-128.webp", cat: "birthday", title: "Jungle Safari 1st Birthday" },
  { src: "images/birthday-107.webp", cat: "birthday", title: "Little Explorer Theme" },
  { src: "images/birthday-142.webp", cat: "birthday", title: "CoComelon 2nd Birthday" },
  { src: "images/birthday-144.webp", cat: "birthday", title: "Rainbow 1st Birthday" },
  { src: "images/birthday-141.webp", cat: "birthday", title: "Princess Theme 1st Birthday" },
  { src: "images/birthday-025.webp", cat: "birthday", title: "Lavender Fairy First Birthday" },
  { src: "images/birthday-069.webp", cat: "birthday", title: "Butterfly Theme Birthday" },
  { src: "images/birthday-085.webp", cat: "birthday", title: "Princess Castle Birthday" },
  { src: "images/anniversary-019.webp", cat: "anniversary", title: "Red & Gold Grand Anniversary" },
  { src: "images/anniversary-015.webp", cat: "anniversary", title: "Royal Blue & Gold Heart Anniversary" },
  { src: "images/anniversary-013.webp", cat: "anniversary", title: "Black, Gold & Silver Anniversary" },
  { src: "images/anniversary-017.webp", cat: "anniversary", title: "Red Heart Ring Frame Anniversary" },
  { src: "images/anniversary-046.webp", cat: "anniversary", title: "Blue & Gold Neon Anniversary" },
  { src: "images/anniversary-047.webp", cat: "anniversary", title: "Royal Blue & Silver Anniversary" },
  { src: "images/anniversary-048.webp", cat: "anniversary", title: "Red & White Neon Anniversary" },
  { src: "images/anniversary-044.webp", cat: "anniversary", title: "Name Board Anniversary" },
  { src: "images/anniversary-045.webp", cat: "anniversary", title: "Gold Letters Anniversary" },
  { src: "images/anniversary-120.webp", cat: "anniversary", title: "Candle Walkway Anniversary" },
  { src: "images/anniversary-125.webp", cat: "anniversary", title: "Pink & Red Hearts Anniversary" },
  { src: "images/baby-106.webp", cat: "baby", title: "\"He or She\" Baby Shower" },
  { src: "images/baby-119.webp", cat: "baby", title: "Sage Green Baby Shower" },
  { src: "images/baby-062.webp", cat: "baby", title: "Welcome Baby Teddy Setup" },
  { src: "images/baby-118.webp", cat: "baby", title: "Pink Welcome Baby Room" },
  { src: "images/baby-124.webp", cat: "baby", title: "Naming Ceremony Decor" },
  { src: "images/baby-138.webp", cat: "baby", title: "Jungle Naming Ceremony" },
  { src: "images/baby-060.webp", cat: "baby", title: "Promoted to Mommy & Daddy" },
  { src: "images/baby-051.webp", cat: "baby", title: "Royal Blue Baby Welcome" },
  { src: "images/baby-052.webp", cat: "baby", title: "Blue & Silver Welcome Baby" },
  { src: "images/baby-053.webp", cat: "baby", title: "Baby Boy Welcome Arch" },
  { src: "images/baby-057.webp", cat: "baby", title: "Welcome Baby Stair Decor" },
  { src: "images/baby-058.webp", cat: "baby", title: "Welcome Baby Neon Ring" },
  { src: "images/baby-059.webp", cat: "baby", title: "5 Months Celebration" },
  { src: "images/baby-061.webp", cat: "baby", title: "Welcome Baby Boy Walkway" },
  { src: "images/baby-137.webp", cat: "baby", title: "Welcome Home Little Princess" },
  { src: "images/baby-140.webp", cat: "baby", title: "Baby Girl Photo Wall" },
  { src: "images/baby-188.webp", cat: "baby", title: "Welcome Little Prince" },
  { src: "images/baby-205.webp", cat: "baby", title: "Green & White Welcome Baby" },
  { src: "images/baby-219.webp", cat: "baby", title: "Welcome Baby Boy Teddy Arch" },
  { src: "images/baby-200.webp", cat: "baby", title: "Welcome Baby Room Surprise" },
  { src: "images/haldi-010.webp", cat: "haldi", title: "Royal Haldi Ceremony" },
  { src: "images/haldi-006.webp", cat: "haldi", title: "Royal Mehndi Ceremony" },
  { src: "images/haldi-008.webp", cat: "haldi", title: "Haldi Ceremony with Urli" },
  { src: "images/haldi-007.webp", cat: "haldi", title: "Yellow Mehndi Seating" },
  { src: "images/haldi-009.webp", cat: "haldi", title: "Green Mehndi Backdrop" },
  { src: "images/haldi-011.webp", cat: "haldi", title: "Mehndi Lounge Setup" },
  { src: "images/haldi-012.webp", cat: "haldi", title: "Haldi Floral Frame" },
  { src: "images/haldi-003.webp", cat: "haldi", title: "Mehndi Stage" },
  { src: "images/haldi-005.webp", cat: "haldi", title: "Haldi Umbrella Decor" },
  { src: "images/haldi-030.webp", cat: "haldi", title: "Floral Ring Mehndi" },
  { src: "images/haldi-031.webp", cat: "haldi", title: "Royal Haldi Throne" },
  { src: "images/haldi-032.webp", cat: "haldi", title: "Colourful Mehndi Kites" },
  { src: "images/haldi-034.webp", cat: "haldi", title: "Mehndi with Umbrellas" },
  { src: "images/haldi-037.webp", cat: "haldi", title: "Yellow Theme Haldi" },
  { src: "images/haldi-074.webp", cat: "haldi", title: "Royal Yellow Haldi Sofa" },
  { src: "images/haldi-168.webp", cat: "haldi", title: "Haldi Stage Decor" },
  { src: "images/haldi-214.webp", cat: "haldi", title: "Haldi Ceremony Special" },
  { src: "images/pooja-213.webp", cat: "pooja", title: "Navratri Rose Ring Darbar" },
  { src: "images/pooja-253.webp", cat: "pooja", title: "Ganpati Floral Mandap" },
  { src: "images/pooja-186.webp", cat: "pooja", title: "Navratri Round Floral Backdrop" },
  { src: "images/pooja-190.webp", cat: "pooja", title: "Mata Rani Darbar Decor" },
  { src: "images/pooja-252.webp", cat: "pooja", title: "Ganpati Purple Floral Canopy" },
  { src: "images/pooja-187.webp", cat: "pooja", title: "Navratri Diya Decor" },
  { src: "images/pooja-193.webp", cat: "pooja", title: "Navratri Lotus & Diya Decor" },
  { src: "images/pooja-171.webp", cat: "pooja", title: "Navratri Flower Mandir" },
  { src: "images/pooja-000.webp", cat: "pooja", title: "Navratri Golden Drape Decor" },
  { src: "images/pooja-001.webp", cat: "pooja", title: "Navratri Marigold Decor" },
  { src: "images/pooja-151.webp", cat: "pooja", title: "Navratri Yellow Marigold" },
  { src: "images/pooja-152.webp", cat: "pooja", title: "Mata Ki Chowki Decor" },
  { src: "images/pooja-156.webp", cat: "pooja", title: "White Floral Navratri Decor" },
  { src: "images/pooja-160.webp", cat: "pooja", title: "Navratri Arch Decor" },
  { src: "images/pooja-224.webp", cat: "pooja", title: "Pink Drape Navratri Decor" },
  { src: "images/pooja-225.webp", cat: "pooja", title: "Red Rose Navratri Frame" },
  { src: "images/pooja-247.webp", cat: "pooja", title: "Ganpati Crystal Canopy" },
  { src: "images/pooja-259.webp", cat: "pooja", title: "Ganpati Pink & Yellow Mandap" },
  { src: "images/pooja-261.webp", cat: "pooja", title: "Ganpati Orange Drape Decor" },
  { src: "images/pooja-264.webp", cat: "pooja", title: "Ganpati Purple Drape Decor" },
  { src: "images/pooja-273.webp", cat: "pooja", title: "Navratri Pink Drape Darbar" },
  { src: "images/pooja-147.webp", cat: "pooja", title: "Navratri Floral Arch" },
  { src: "images/couples-103.webp", cat: "couples", title: "Just Married Room Surprise" },
  { src: "images/couples-016.webp", cat: "couples", title: "Bride To Be Night Decor" },
  { src: "images/couples-014.webp", cat: "couples", title: "Royal Blue & Gold Bride To Be" },
  { src: "images/couples-104.webp", cat: "couples", title: "Black & Silver Bride To Be" },
  { src: "images/couples-105.webp", cat: "couples", title: "Peach & Gold Bride To Be" },
  { src: "images/couples-018.webp", cat: "couples", title: "Floral Bride To Be" },
  { src: "images/couples-122.webp", cat: "couples", title: "Bride To Be Light Curtain" },
];

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const formatINR = (n) => "₹" + n.toLocaleString("en-IN");

/* ---------- Render packages ---------- */
function renderPackages() {
  const grid = $("#packagesGrid");
  grid.innerHTML = PACKAGES.map((p) => {
    const msg = `Hi Surprise Decor Studio! 🎈\nI'm interested in the *${p.name}* package (starting ${formatINR(p.price)}).\nPlease share details & availability.`;
    return `
      <article class="package reveal" data-category="${p.category}">
        <div class="package-art${p.image ? " has-photo" : ""}" style="--a1:${p.colors[0]};--a2:${p.colors[1]}">
          <span class="package-badge">${p.badge}</span>
          ${p.image
            ? `<img src="${p.image}" alt="${p.name} – Surprise Decor Studio Ahmedabad" loading="lazy" decoding="async" onerror="this.parentNode.classList.remove('has-photo');this.remove()">`
            : ""}
          <span class="p-emoji" aria-hidden="true">${p.emoji}</span>
        </div>
        <div class="package-body">
          <span class="package-cat">${p.label}</span>
          <h3>${p.name}</h3>
          <ul>${p.items.map((i) => `<li>${i}</li>`).join("")}</ul>
          <div class="package-foot">
            <div class="price"><small>Starting at</small><strong>${formatINR(p.price)}</strong></div>
            <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm confetti-trigger">Book Now</a>
          </div>
        </div>
      </article>`;
  }).join("");
}

/* ---------- Package filters ---------- */
function setupFilters() {
  const tabs = $$("#packages .tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const filter = tab.dataset.filter;
      $$(".package").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hide", !show);
        card.classList.remove("fade-in");
        if (show) {
          card.classList.add("visible");
          void card.offsetWidth; // restart animation
          card.classList.add("fade-in");
        }
      });
    });
  });
}

/* ---------- Hero photo slideshow ---------- */
function setupHeroSlides() {
  const slides = $$("#heroSlides .hero-slide");
  const label = $("#heroLabel");
  if (slides.length < 2) return;
  // load the other photos once the page is ready, so the first one shows fast
  const loadRest = () => slides.forEach((img) => {
    if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; }
  });
  if (document.readyState === "complete") loadRest(); else window.addEventListener("load", loadRest);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    const next = (i + 1) % slides.length;
    if (!slides[next].complete || !slides[next].naturalWidth) return; // wait until it has loaded
    slides[i].classList.toggle("active", false);
    slides[next].classList.toggle("active", true);
    label.classList.add("fade");
    setTimeout(() => { label.textContent = slides[next].dataset.label; label.classList.toggle("fade", false); }, 350);
    i = next;
  }, 3500);
}

/* ---------- Gallery: filter, show more, lightbox ---------- */
function setupGallery() {
  const grid = $("#galleryGrid");
  const more = $("#galleryMore");
  const tabs = $$("#gallery .tab");
  const box = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCaption = $("#lbCaption");
  const lbBook = $("#lbBook");
  const STEP = window.innerWidth < 600 ? 8 : 12;
  let filter = "all";
  let shown = STEP;
  let list = GALLERY;
  let current = 0;
  let lastFocus = null;

  function render() {
    list = filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter);
    grid.innerHTML = list.slice(0, shown).map((g, i) => `
      <button class="g-item" type="button" data-i="${i}" aria-label="View photo: ${g.title}">
        <img src="${g.src}" alt="${g.title} – Surprise Decor Studio Ahmedabad" loading="lazy" decoding="async" width="720" height="720">
        <span class="g-cap">${g.title}</span>
      </button>`).join("");
    more.hidden = shown >= list.length;
    more.textContent = `Show more photos (${list.length - shown}) ↓`;
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((t) => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
    filter = tab.dataset.gfilter;
    shown = STEP;
    render();
  }));
  more.addEventListener("click", () => { shown += STEP; render(); });

  function open(i) {
    current = (i + list.length) % list.length;
    const g = list[current];
    lbImg.src = g.src;
    lbImg.alt = g.title;
    lbCaption.textContent = `${g.title}  ·  ${current + 1} / ${list.length}`;
    lbBook.href = waLink(`Hi Surprise Decor Studio! 🎈\nI liked this setup from your website: *${g.title}*.\nPlease share price & availability.`);
  }
  function show(i) {
    lastFocus = document.activeElement;
    open(i);
    box.hidden = false;
    document.body.classList.add("menu-open");
    $("#lbClose").focus();
  }
  function hide() {
    box.hidden = true;
    document.body.classList.remove("menu-open");
    if (lastFocus) lastFocus.focus();
  }

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".g-item");
    if (item) show(Number(item.dataset.i));
  });
  $("#lbClose").addEventListener("click", hide);
  $("#lbPrev").addEventListener("click", () => open(current - 1));
  $("#lbNext").addEventListener("click", () => open(current + 1));
  box.addEventListener("click", (e) => { if (e.target === box) hide(); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") hide();
    if (e.key === "ArrowLeft") open(current - 1);
    if (e.key === "ArrowRight") open(current + 1);
  });
  let sx = null;
  box.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) open(current + (dx < 0 ? 1 : -1));
    sx = null;
  });

  render();
}

/* ---------- Header: shadow, mobile menu, active link ---------- */
function setupHeader() {
  const header = $("#header");
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");
  const backToTop = $("#backToTop");

  const backdrop = $("#navBackdrop");

  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    hamburger.classList.toggle("open", open);
    backdrop.classList.toggle("show", open);
    document.body.classList.toggle("menu-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  const closeMenu = () => setMenu(false);

  hamburger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  backdrop.addEventListener("click", closeMenu);
  window.addEventListener("resize", () => { if (window.innerWidth > 860) closeMenu(); });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    backToTop.classList.toggle("show", y > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // highlight nav link of the section in view
  const links = $$(".nav-links a[href^='#']:not(.btn)");
  const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Reviews slider ---------- */
function setupSlider() {
  const slider = $("#reviewSlider");
  const track = $(".slides", slider);
  const slides = $$(".review", track);
  const dotsWrap = $("#reviewDots");
  let index = 0;
  let timer;

  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Go to review ${i + 1}`);
    b.addEventListener("click", () => { go(i); restart(); });
    dotsWrap.appendChild(b);
  });
  const dots = $$("button", dotsWrap);

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("active", j === index));
  }
  const next = () => go(index + 1);
  const prev = () => go(index - 1);
  const restart = () => { clearInterval(timer); timer = setInterval(next, 5500); };

  $("#nextReview").addEventListener("click", () => { next(); restart(); });
  $("#prevReview").addEventListener("click", () => { prev(); restart(); });

  // swipe on touch devices
  let startX = null;
  slider.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); restart(); }
    startX = null;
  });

  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", restart);

  go(0);
  restart();
}

/* ---------- Booking form → WhatsApp ---------- */
function setupBookingForm() {
  const form = $("#bookingForm");
  const error = $("#formError");
  const dateInput = $("#eventDate");

  // no past dates
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().split("T")[0];

  // "Book this" on service cards pre-selects the occasion
  $$(".service-card").forEach((card) => {
    $(".service-link", card).addEventListener("click", () => {
      $("#occasionSelect").value = card.dataset.occasion;
    });
  });

  form.addEventListener("input", (e) => {
    e.target.classList.remove("invalid");
    if (e.target.name === "phone") {
      let v = e.target.value.replace(/\D/g, "");
      if (v.length > 10 && v.startsWith("91")) v = v.slice(2);
      e.target.value = v.slice(0, 10);
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    error.textContent = "";
    const data = Object.fromEntries(new FormData(form).entries());

    let firstBad = null;
    $$("[required]", form).forEach((field) => {
      let ok = field.value.trim() !== "";
      if (field.name === "phone") ok = /^[6-9]\d{9}$/.test(field.value.trim());
      field.classList.toggle("invalid", !ok);
      if (!ok && !firstBad) firstBad = field;
    });

    if (firstBad) {
      error.textContent = firstBad.name === "phone" && firstBad.value
        ? "Please enter a valid 10-digit mobile number."
        : "Please fill in all required fields (*).";
      firstBad.focus();
      return;
    }

    const prettyDate = new Date(data.date + "T00:00").toLocaleDateString("en-IN", {
      weekday: "short", day: "numeric", month: "short", year: "numeric",
    });

    const lines = [
      "Hi Surprise Decor Studio! 🎈 I'd like to book a decoration.",
      "",
      `👤 Name: ${data.name}`,
      `📞 Phone: ${data.phone}`,
      `🎉 Occasion: ${data.occasion}`,
      `📅 Date: ${prettyDate}${data.time ? " at " + data.time : ""}`,
      `📍 Area: ${data.area}`,
    ];
    if (data.budget) lines.push(`💰 Budget: ${data.budget}`);
    if (data.notes.trim()) lines.push(`📝 Details: ${data.notes.trim()}`);

    launchConfetti();
    const url = waLink(lines.join("\n"));
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) setTimeout(() => { window.location.href = url; }, 400);
    else window.open(url, "_blank", "noopener");
  });
}

/* ---------- Confetti ---------- */
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let animating = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function launchConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#ff4d8d", "#f5b942", "#c86bfa", "#ff7eb3", "#ffd77a", "#66a6ff", "#25d366"];
  for (let i = 0; i < 140; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 9;
    pieces.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 6,
      size: 5 + Math.random() * 7,
      color: colors[(Math.random() * colors.length) | 0],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 14,
      life: 0,
      circle: Math.random() < 0.3,
    });
  }
  if (!animating) { animating = true; requestAnimationFrame(tick); }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces.forEach((p) => {
    p.vy += 0.28;
    p.vx *= 0.985;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - p.life / 140);
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    if (p.circle) { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
    else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  });
  pieces = pieces.filter((p) => p.life < 140 && p.y < canvas.height + 40);
  if (pieces.length) requestAnimationFrame(tick);
  else { animating = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
}

function setupConfetti() {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".confetti-trigger");
    if (trigger) launchConfetti(e.clientX, e.clientY);
  });
}

/* ---------- WhatsApp bubble hint ---------- */
function showWhatsAppHint() {
  const label = $(".fab-label");
  setTimeout(() => {
    label.classList.add("show");
    setTimeout(() => label.classList.remove("show"), 4000);
  }, 3500);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderPackages();
  setupFilters();
  setupGallery();
  setupHeroSlides();
  setupHeader();
  setupReveal();
  setupSlider();
  setupBookingForm();
  setupConfetti();
  showWhatsAppHint();
});
