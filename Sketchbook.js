(() => {
  "use strict";

  const STRIP_COUNT = 18;
  const LOUPE_MAGNIFICATION = 2.15;
  const MIN_ZOOM = 0.75;
  const MAX_ZOOM = 1.75;
  const ZOOM_STEP = 0.15;
  const TURN_DURATION_MS = 380;

  const LEAVES = [
    {
      id: "leaf-0",
      front: {
        kind: "cover",
        stamp: "FOLIO IV · FIELD EDITION",
        title: "Incredible India",
        subtitle: "An interactive 3D sketchbook of monuments, silk, festivals, and regional kitchens.",
        image: "WD_PRO_IMG_VID/Taj Mahel.jpg",
        imageAlt: "Taj Mahal reflected at dawn",
        footerLeft: "NEW DELHI · AGRA · JAIPUR",
        footerRight: "DRAG PAGE TO OPEN",
      },
      back: {
        kind: "index",
        section: "PROLOGUE & INDEX",
        folio: "01",
        title: "Notes from the <em>Subcontinent</em>",
        note: "Collected plates from across India's architectural marvels, classical arts, woven textiles, and regional spice kitchens. Select any plate below to turn directly to its spread.",
        coords: "20.5937° N · 78.9629° E",
        footerLeft: "TABLE OF PLATES",
        footerRight: "PLATES I – XII",
        entries: [
          { label: "I–II · Taj Mahal & Red Fort", spread: 2, num: "02" },
          { label: "III–IV · Qutub Minar & Tranquil Lakes", spread: 3, num: "03" },
          { label: "V–VI · Classical Dance & Diwali Lights", spread: 4, num: "04" },
          { label: "VII–VIII · The Timeless Saree & Folk Heritage", spread: 5, num: "05" },
          { label: "IX–X · Royal Biryani & Masala Dosa", spread: 6, num: "06" },
          { label: "XI–XII · Gulab Jamun & Festive Mithai", spread: 7, num: "07" },
        ],
      },
    },
    {
      id: "leaf-1",
      front: {
        kind: "plate",
        section: "CARTOGRAPHY",
        folio: "02",
        title: "Atlas of <em>Twenty-Eight</em> States",
        image: "WD_PRO_IMG_VID/India-Map1.jpg",
        imageAlt: "Map of India showing diverse regions and states",
        fit: "contain",
        note: "From Himalayan passes in the north to coral coasts in the south, each latitude shapes distinct stone, weave, and flavor.",
        coords: "8°4' N TO 37°6' N · SURVEY PLATE",
        footerLeft: "GEOGRAPHY & CLIMATE",
        footerRight: "P. 02",
      },
      back: {
        kind: "plate",
        section: "PLATE I · MONUMENTS",
        folio: "03",
        title: "The <em>Taj Mahal</em>, Agra",
        image: "WD_PRO_IMG_VID/Taj Mahel.jpg",
        imageAlt: "Taj Mahal white marble mausoleum in Agra",
        note: "Commissioned in 1632 along the Yamuna River, Makrana marble inlaid with pietra dura shifts from blush pink at sunrise to pearl white at noon.",
        coords: "27.1751° N · 78.0421° E",
        footerLeft: "MUGHAL ARCHITECTURE",
        footerRight: "P. 03",
      },
    },
    {
      id: "leaf-2",
      front: {
        kind: "plate",
        section: "PLATE II · CITADELS",
        folio: "04",
        title: "Red Fort <em>(Lal Qila)</em>",
        image: "WD_PRO_IMG_VID/RedFort.jpg",
        imageAlt: "Red sandstone ramparts of the Red Fort in Delhi",
        note: "Massive Vindhyan red sandstone walls enclose marble pavilions, lotus fountains, and the Diwan-i-Khas in Old Delhi.",
        coords: "28.6562° N · 77.2410° E",
        footerLeft: "OLD DELHI · 1648",
        footerRight: "P. 04",
      },
      back: {
        kind: "plate",
        section: "PLATE III · TOWERS",
        folio: "05",
        title: "Qutub <em>Minar</em>, Mehrauli",
        image: "WD_PRO_IMG_VID/Qutub Minar.jpg",
        imageAlt: "Tall fluted sandstone tower of Qutub Minar",
        note: "Rising 72.5 meters in five tapering storeys of fluted red sandstone and marble, carved with intricate geometric bands and calligraphy.",
        coords: "28.5245° N · 77.1855° E",
        footerLeft: "DELHI SULTANATE · 1199",
        footerRight: "P. 05",
      },
    },
    {
      id: "leaf-3",
      front: {
        kind: "plate",
        section: "PLATE IV · WATERS",
        folio: "06",
        title: "Lakes & <em>Highland</em> Mirrors",
        image: "WD_PRO_IMG_VID/Lake.jpg",
        imageAlt: "Serene mountain and palace lake landscape in India",
        note: "Quiet emerald basins framed by stepped ghats and mountain ridges, reflecting monsoon clouds and evening temple lamps.",
        coords: "HIGHLAND WATERS · FIELD STUDY",
        footerLeft: "NATURAL HERITAGE",
        footerRight: "P. 06",
      },
      back: {
        kind: "plate",
        section: "PLATE V · PERFORMING ARTS",
        folio: "07",
        title: "Classical <em>Dance</em> & Mudras",
        image: "WD_PRO_IMG_VID/Dance.webp",
        imageAlt: "Indian classical dancer in traditional costume",
        note: "Eight classical lineages—from Bharatanatyam and Kathak to Odissi—encode myth, rhythm, and emotion through hand mudras and ankle bells.",
        coords: "NATYA SHASTRA TRADITION",
        footerLeft: "CULTURE & RHYTHM",
        footerRight: "P. 07",
      },
    },
    {
      id: "leaf-4",
      front: {
        kind: "plate",
        section: "PLATE VI · FESTIVALS",
        folio: "08",
        title: "Diwali, <em>Festival</em> of Lights",
        image: "WD_PRO_IMG_VID/Diwali.jpeg",
        imageAlt: "Glowing clay diyas lit for Diwali celebrations",
        note: "Rows of hand-thrown earthen diyas and rice-flour rangoli patterns illuminate courtyards on the autumn new moon.",
        coords: "KARTIKA AMAVASYA · AUTUMN",
        footerLeft: "FESTIVALS OF INDIA",
        footerRight: "P. 08",
      },
      back: {
        kind: "plate",
        section: "PLATE VII · TEXTILES",
        folio: "09",
        title: "The Six-Yard <em>Saree</em>",
        image: "WD_PRO_IMG_VID/Saree.jpg",
        imageAlt: "Traditional silk saree woven with gold zari",
        note: "Handloom Banarasi brocades, Kanjeevaram mulberry silks, Chanderi muslins, and tie-dyed Bandhani carry centuries of regional loom craft.",
        coords: "VARANASI · KANCHIPURAM · KUTCH",
        footerLeft: "TEXTILE ARCHIVE",
        footerRight: "P. 09",
      },
    },
    {
      id: "leaf-5",
      front: {
        kind: "plate",
        section: "PLATE VIII · LIVING HERITAGE",
        folio: "10",
        title: "Roots of <em>Everyday</em> Culture",
        image: "WD_PRO_IMG_VID/India-Map2.jpg",
        imageAlt: "Cultural heritage illustration map of India",
        fit: "contain",
        note: "Twenty-two official languages, brass temple crafts, agrarian rhythms, and neighborhood bazaars sustain a living mosaic of craft and hospitality.",
        coords: "22 LANGUAGES · LIVING CRAFT",
        footerLeft: "CULTURAL MOSAIC",
        footerRight: "P. 10",
      },
      back: {
        kind: "plate",
        section: "PLATE IX · ROYAL KITCHENS",
        folio: "11",
        title: "Aromatic <em>Dum Biryani</em>",
        image: "WD_PRO_IMG_VID/Biryani.webp",
        imageAlt: "Steaming saffron and basmati dum biryani",
        note: "Aged long-grain basmati layered with caramelized onions, mint, saffron milk, and whole spices, slow-sealed in clay handis.",
        coords: "HYDERABAD · LUCKNOW · MALABAR",
        footerLeft: "REGIONAL CUISINE",
        footerRight: "P. 11",
      },
    },
    {
      id: "leaf-6",
      front: {
        kind: "plate",
        section: "PLATE X · SOUTHERN TABLE",
        folio: "12",
        title: "Golden <em>Masala Dosa</em>",
        image: "WD_PRO_IMG_VID/Mashala Dosa.jpeg",
        imageAlt: "Crisp golden masala dosa served with chutneys and sambar",
        note: "Fermented rice-and-lentil batter griddled paper-thin around turmeric-spiced potato filling, paired with coconut chutney and sambar.",
        coords: "UDUPI · CHENNAI · BENGALURU",
        footerLeft: "SOUTH INDIAN CUISINE",
        footerRight: "P. 12",
      },
      back: {
        kind: "plate",
        section: "PLATE XI · CONFECTIONERY",
        folio: "13",
        title: "Warm <em>Gulab Jamun</em>",
        image: "WD_PRO_IMG_VID/Gulab Jamun.jpg",
        imageAlt: "Golden gulab jamun soaked in rose cardamom syrup",
        note: "Slow-reduced milk solids kneaded soft, fried golden-amber, and steeped in fragrant rosewater, saffron, and green cardamom syrup.",
        coords: "FESTIVE MITHAI · NORTH & WEST",
        footerLeft: "SWEET TRADITIONS",
        footerRight: "P. 13",
      },
    },
    {
      id: "leaf-7",
      front: {
        kind: "plate",
        section: "PLATE XII · MITHAI TRAY",
        folio: "14",
        title: "Artisanal <em>Sweets</em> & Spice",
        image: "WD_PRO_IMG_VID/Sweet Food.jpeg",
        imageAlt: "Assorted traditional Indian sweets and mithai",
        note: "Pistachio barfi, saffron laddoo, and silver-leafed kaju katli mark celebrations, weddings, and welcoming tables across every region.",
        coords: "FESTIVE CONFECTIONS · PLATE XII",
        footerLeft: "CULINARY FINALE",
        footerRight: "P. 14",
      },
      back: {
        kind: "colophon",
        section: "COLOPHON & ARCHIVE",
        folio: "15",
        title: "Continue Exploring <em>India</em>",
        image: "WD_PRO_IMG_VID/India-Map2.jpg",
        fit: "contain",
        logo: "WD_PRO_IMG_VID/government-logo.png",
        note: "Every plate in this sketchbook draws from the Incredible India gallery. Visit the dedicated sections for full stories, tables, and routes.",
        footerLeft: "MINISTRY OF TOURISM",
        footerRight: "FINIS",
      },
    },
  ];

  const SPREAD_NAMES = [
    "Cover",
    "Index & Atlas",
    "Taj Mahal & Red Fort",
    "Qutub Minar & Lakes",
    "Dance & Diwali",
    "Saree & Heritage",
    "Biryani & Dosa",
    "Gulab Jamun & Mithai",
    "Colophon",
  ];

  function renderFaceMarkup(face, sideClass) {
    if (!face) return "";

    if (face.kind === "cover") {
      return `
        <article class="sb-page sb-page--cover ${sideClass}">
          <div class="sb-cover-frame">
            <div class="sb-cover-stamp">${face.stamp}</div>
            <div class="sb-cover-hero">
              <h2 class="sb-cover-heading">${face.title}</h2>
              <p class="sb-cover-sub">${face.subtitle}</p>
              <img class="sb-cover-thumb" src="${face.image}" alt="${face.imageAlt}" decoding="async" />
            </div>
            <div class="sb-cover-footer">
              <span>${face.footerLeft}</span>
              <span>${face.footerRight}</span>
            </div>
          </div>
        </article>
      `;
    }

    if (face.kind === "index") {
      const itemsHtml = face.entries
        .map(
          (entry) => `
          <li>
            <button type="button" class="sb-index-btn" data-jump-spread="${entry.spread}">
              <span>${entry.label}</span>
              <span class="sb-index-num">${entry.num}</span>
            </button>
          </li>`
        )
        .join("");

      return `
        <article class="sb-page ${sideClass}">
          <div class="sb-plate-meta">
            <span>${face.section}</span>
            <span>FOL. ${face.folio}</span>
          </div>
          <div class="sb-plate-body">
            <h2 class="sb-plate-title">${face.title}</h2>
            <p class="sb-plate-note">${face.note}</p>
            <ul class="sb-index-list">${itemsHtml}</ul>
          </div>
          <div class="sb-plate-footer">
            <span>${face.coords}</span>
            <span>${face.footerRight}</span>
          </div>
        </article>
      `;
    }

    const frameCls = face.fit === "contain" ? "sb-photo-frame sb-photo-frame--contain" : "sb-photo-frame";

    if (face.kind === "colophon") {
      return `
        <article class="sb-page ${sideClass}">
          <div class="sb-plate-meta">
            <span>${face.section}</span>
            <span>FOL. ${face.folio}</span>
          </div>
          <div class="sb-plate-body">
            <h2 class="sb-plate-title">${face.title}</h2>
            <div class="${frameCls}">
              <span class="sb-tape" aria-hidden="true"></span>
              <img src="${face.image}" alt="Map of India regions" decoding="async" />
            </div>
            <p class="sb-plate-note">${face.note}</p>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;">
              <a class="sb-inline-cta sb-inline-cta--dark" href="Landmarks.html">Landmarks</a>
              <a class="sb-inline-cta sb-inline-cta--dark" href="Culture.html">Culture</a>
              <a class="sb-inline-cta sb-inline-cta--dark" href="Cuisine.html">Cuisine</a>
              <button type="button" class="sb-inline-cta sb-inline-cta--dark" data-jump-spread="0">Return to Cover</button>
            </div>
          </div>
          <div class="sb-plate-footer">
            <span>${face.footerLeft}</span>
            <img src="${face.logo}" alt="Government of India Logo" style="height:20px; width:auto;" decoding="async" />
          </div>
        </article>
      `;
    }

    return `
      <article class="sb-page ${sideClass}">
        <div class="sb-plate-meta">
          <span>${face.section}</span>
          <span>FOL. ${face.folio}</span>
        </div>
        <div class="sb-plate-body">
          <h2 class="sb-plate-title">${face.title}</h2>
          <div class="${frameCls}">
            <span class="sb-tape" aria-hidden="true"></span>
            <img src="${face.image}" alt="${face.imageAlt}" decoding="async" />
          </div>
          <p class="sb-plate-note">${face.note}</p>
          <div class="sb-plate-coords">${face.coords}</div>
        </div>
        <div class="sb-plate-footer">
          <span>${face.footerLeft}</span>
          <span>${face.footerRight}</span>
        </div>
      </article>
    `;
  }

  // Precompute normalized strip bend weights once
  const STRIP_WEIGHTS = (() => {
    const arr = new Array(STRIP_COUNT).fill(0);
    let sum = 0;
    for (let i = 1; i < STRIP_COUNT; i += 1) {
      const t = i / (STRIP_COUNT - 1);
      const w = 0.35 + 1.3 * t;
      arr[i] = w;
      sum += w;
    }
    for (let i = 1; i < STRIP_COUNT; i += 1) {
      arr[i] /= sum;
    }
    return arr;
  })();

  /**
   * Build ONE reusable 18-strip nested CSS 3D turning leaf.
   * Resting pages are rendered flat in #sb-base-left and #sb-base-right for 60fps performance.
   */
  function createReusableTurningLeaf() {
    const leafEl = document.createElement("div");
    leafEl.className = "sb-leaf";
    leafEl.hidden = true;

    const strips = [];
    const frontContents = [];
    const backContents = [];
    const frontShades = [];
    const backShades = [];

    let parentContainer = leafEl;

    for (let i = 0; i < STRIP_COUNT; i += 1) {
      const stripEl = document.createElement("div");
      stripEl.className = i === 0 ? "sb-strip sb-strip--root" : "sb-strip sb-strip--child";
      stripEl.style.setProperty("--strip-index", String(i));

      const frontFace = document.createElement("div");
      frontFace.className = "sb-strip-face sb-strip-face--front";
      const frontContent = document.createElement("div");
      frontContent.className = "sb-strip-content";
      const frontShade = document.createElement("div");
      frontShade.className = "sb-strip-shade";
      frontFace.appendChild(frontContent);
      frontFace.appendChild(frontShade);

      const backFace = document.createElement("div");
      backFace.className = "sb-strip-face sb-strip-face--back";
      const backContent = document.createElement("div");
      backContent.className = "sb-strip-content";
      const backShade = document.createElement("div");
      backShade.className = "sb-strip-shade";
      backFace.appendChild(backContent);
      backFace.appendChild(backShade);

      stripEl.appendChild(frontFace);
      stripEl.appendChild(backFace);
      parentContainer.appendChild(stripEl);

      strips.push(stripEl);
      frontContents.push(frontContent);
      backContents.push(backContent);
      frontShades.push(frontShade);
      backShades.push(backShade);

      parentContainer = stripEl;
    }

    return {
      el: leafEl,
      strips,
      frontContents,
      backContents,
      frontShades,
      backShades,
      progress: 0,
      frontKey: "",
      backKey: "",
    };
  }

  function setTurningLeafFaces(leaf, frontFace, backFace, frontKey, backKey) {
    if (leaf.frontKey !== frontKey) {
      leaf.frontKey = frontKey;
      const html = renderFaceMarkup(frontFace, "sb-page--recto");
      for (let i = 0; i < STRIP_COUNT; i += 1) {
        leaf.frontContents[i].innerHTML = html;
      }
    }
    if (leaf.backKey !== backKey) {
      leaf.backKey = backKey;
      const html = renderFaceMarkup(backFace, "sb-page--verso");
      for (let i = 0; i < STRIP_COUNT; i += 1) {
        leaf.backContents[i].innerHTML = html;
      }
    }
  }

  function applyLeafCurl(leaf, progress, velocity = 0, reducedMotion = false) {
    const p = Math.max(0, Math.min(1, progress));
    leaf.progress = p;

    if (reducedMotion) {
      leaf.strips[0].style.transform = `rotateY(${(-180 * p).toFixed(2)}deg)`;
      for (let i = 1; i < STRIP_COUNT; i += 1) {
        leaf.strips[i].style.transform = "rotateY(0deg)";
      }
      return;
    }

    const bell = Math.sin(Math.PI * p);
    const easeP = 0.5 - 0.5 * Math.cos(Math.PI * p);
    const rootAngle = Math.max(-180, Math.min(0, -180 * easeP + 28 * bell * bell));

    const clampedVel = Math.max(-1.2, Math.min(1.2, velocity));
    const totalBend =
      -54 * Math.pow(bell, 1.35) -
      48 * bell * Math.cos(Math.PI * p) +
      clampedVel * 14 * bell;

    leaf.strips[0].style.transform = `rotateY(${rootAngle.toFixed(2)}deg)`;

    let cumulativeDeg = rootAngle;
    for (let i = 0; i < STRIP_COUNT; i += 1) {
      if (i > 0) {
        const dAngle = totalBend * STRIP_WEIGHTS[i];
        leaf.strips[i].style.transform = `rotateY(${dAngle.toFixed(2)}deg)`;
        cumulativeDeg += dAngle;
      }

      const rad = (cumulativeDeg * Math.PI) / 180;
      const facing = Math.abs(Math.cos(rad));
      const shadowIntensity = (1 - facing) * 0.24 * bell;
      const highlightIntensity = Math.max(0, Math.sin(-rad)) * 0.14 * bell;
      const gutterAO = i < 2 ? (2 - i) * 0.08 * (1 - bell * 0.6) : 0;

      const fs = leaf.frontShades[i].style;
      fs.setProperty("--shade-start", (gutterAO + shadowIntensity * 0.85).toFixed(2));
      fs.setProperty("--highlight-mid", highlightIntensity.toFixed(2));
      fs.setProperty("--shade-end", (shadowIntensity * 0.6).toFixed(2));

      const bs = leaf.backShades[i].style;
      bs.setProperty("--shade-start", (shadowIntensity * 0.6).toFixed(2));
      bs.setProperty("--highlight-mid", highlightIntensity.toFixed(2));
      bs.setProperty("--shade-end", (gutterAO + shadowIntensity * 0.85).toFixed(2));
    }
  }

  class SketchbookController {
    constructor(rootEl) {
      this.root = rootEl;
      this.stage = rootEl.querySelector("#sb-stage");
      this.camera = rootEl.querySelector("#sb-camera");
      this.book = rootEl.querySelector("#sb-book");
      this.leavesLayer = rootEl.querySelector("#sb-leaves-layer");
      this.baseLeft = rootEl.querySelector("#sb-base-left");
      this.baseRight = rootEl.querySelector("#sb-base-right");

      this.btnPrev = rootEl.querySelector("#btn-prev");
      this.btnNext = rootEl.querySelector("#btn-next");
      this.btnIndex = rootEl.querySelector("#btn-index");
      this.btnZoomIn = rootEl.querySelector("#btn-zoom-in");
      this.btnZoomOut = rootEl.querySelector("#btn-zoom-out");
      this.btnZoomReset = rootEl.querySelector("#btn-zoom-reset");
      this.btnLoupe = rootEl.querySelector("#btn-loupe");

      this.hotspotPrev = rootEl.querySelector("#hotspot-prev");
      this.hotspotNext = rootEl.querySelector("#hotspot-next");

      this.spreadLabel = rootEl.querySelector("#sb-spread-label");
      this.dotsContainer = rootEl.querySelector("#sb-dots");
      this.liveRegion = rootEl.querySelector("#sb-live-region");

      this.loupe = rootEl.querySelector("#sb-loupe");
      this.loupeLens = rootEl.querySelector("#sb-loupe-lens");
      this.loupeWorld = rootEl.querySelector("#sb-loupe-world");

      this.abortController = new AbortController();
      this.rafId = null;
      this.tiltRafId = null;
      this.pendingTilt = null;
      this.riffleTimers = [];

      this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.coarsePointerQuery = window.matchMedia("(pointer: coarse)");
      this.reducedMotion = this.reducedMotionQuery.matches;
      this.coarsePointer = this.coarsePointerQuery.matches;

      this.currentSpread = 0;
      this.maxSpread = LEAVES.length;
      this.zoom = 1;
      this.loupeActive = false;
      this.loupePos = { x: 0, y: 0 };

      this.dragState = null;
      this.loupeDrag = null;
      this.animState = null;

      this.turningLeaf = createReusableTurningLeaf();
      this.leavesLayer.appendChild(this.turningLeaf.el);

      this.preloadAssets();
      this.buildDots();
      this.bindEvents();
      this.setupResizeObserver();

      this.renderStaticSpread(0);
      this.updateHUD();
      this.root.dataset.state = "ready";

      if (!this.reducedMotion) {
        this.playIntroRiffle();
      }
    }

    preloadAssets() {
      // Load initial Cover + Index assets immediately; defer remaining plates until browser is idle
      const immediate = [LEAVES[0]?.front?.image, LEAVES[1]?.front?.image].filter(Boolean);
      const deferred = new Set();
      LEAVES.forEach((leaf) => {
        if (leaf.front?.image && !immediate.includes(leaf.front.image)) deferred.add(leaf.front.image);
        if (leaf.back?.image && !immediate.includes(leaf.back.image)) deferred.add(leaf.back.image);
        if (leaf.back?.logo) deferred.add(leaf.back.logo);
      });

      immediate.forEach((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      });

      const loadRemaining = () => {
        deferred.forEach((src) => {
          const img = new Image();
          img.decoding = "async";
          img.src = src;
        });
      };

      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(loadRemaining, { timeout: 1500 });
      } else {
        window.setTimeout(loadRemaining, 500);
      }
    }

    buildDots() {
      this.dots = [];
      for (let s = 0; s <= this.maxSpread; s += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "sb-dot";
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `Go to ${SPREAD_NAMES[s] || `Spread ${s + 1}`}`);
        dot.addEventListener("click", () => this.goToSpread(s), { signal: this.abortController.signal });
        this.dotsContainer.appendChild(dot);
        this.dots.push(dot);
      }
    }

    setupResizeObserver() {
      if (typeof ResizeObserver === "function") {
        this.resizeObserver = new ResizeObserver(() => {
          this.clampLoupePosition();
          this.syncLoupeProjection();
        });
        this.resizeObserver.observe(this.stage);
      }
    }

    bindEvents() {
      const { signal } = this.abortController;

      this.btnPrev.addEventListener("click", () => this.stepSpread(-1), { signal });
      this.btnNext.addEventListener("click", () => this.stepSpread(1), { signal });
      this.btnIndex.addEventListener("click", () => this.goToSpread(1), { signal });

      this.btnZoomIn.addEventListener("click", () => this.setZoom(this.zoom + ZOOM_STEP), { signal });
      this.btnZoomOut.addEventListener("click", () => this.setZoom(this.zoom - ZOOM_STEP), { signal });
      this.btnZoomReset.addEventListener("click", () => this.setZoom(1), { signal });
      this.btnLoupe.addEventListener("click", () => this.toggleLoupe(), { signal });

      // Delegated clicks for Index jump buttons & Return to Cover (works in base slots AND turning leaf)
      this.book.addEventListener(
        "click",
        (e) => {
          const jumpBtn = e.target.closest("[data-jump-spread]");
          if (!jumpBtn) return;
          const target = Number(jumpBtn.getAttribute("data-jump-spread"));
          if (!Number.isNaN(target)) {
            e.stopPropagation();
            this.goToSpread(target);
          }
        },
        { signal }
      );

      this.hotspotNext.addEventListener("pointerdown", (e) => this.startPageDrag(e, 1), { signal });
      this.hotspotPrev.addEventListener("pointerdown", (e) => this.startPageDrag(e, -1), { signal });
      this.book.addEventListener(
        "pointerdown",
        (e) => {
          if (this.loupeActive) return;
          if (e.target.closest("button, a, .sb-edge-hotspot")) return;
          const rect = this.book.getBoundingClientRect();
          const dir = e.clientX >= rect.left + rect.width / 2 ? 1 : -1;
          this.startPageDrag(e, dir);
        },
        { signal }
      );

      window.addEventListener("pointermove", (e) => this.handlePointerMove(e), { signal });
      window.addEventListener("pointerup", (e) => this.handlePointerUp(e), { signal });
      window.addEventListener("pointercancel", (e) => this.handlePointerUp(e), { signal });

      this.stage.addEventListener("pointerleave", () => this.resetTilt(), { signal });

      this.stage.addEventListener(
        "wheel",
        (e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.1 : -0.1;
            this.setZoom(this.zoom + delta);
          }
        },
        { passive: false, signal }
      );

      window.addEventListener(
        "keydown",
        (e) => {
          if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
          if (e.key === "ArrowRight" || e.key === "PageDown") {
            e.preventDefault();
            this.stepSpread(1);
          } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
            e.preventDefault();
            this.stepSpread(-1);
          } else if (e.key === "Home") {
            e.preventDefault();
            this.goToSpread(0);
          } else if (e.key === "End") {
            e.preventDefault();
            this.goToSpread(this.maxSpread);
          } else if (e.key === "l" || e.key === "L") {
            this.toggleLoupe();
          } else if (e.key === "+" || e.key === "=") {
            this.setZoom(this.zoom + ZOOM_STEP);
          } else if (e.key === "-" || e.key === "_") {
            this.setZoom(this.zoom - ZOOM_STEP);
          } else if (e.key === "0") {
            this.setZoom(1);
          }
        },
        { signal }
      );

      this.loupe.addEventListener("pointerdown", (e) => this.startLoupeDrag(e), { signal });

      this.reducedMotionQuery.addEventListener(
        "change",
        (ev) => {
          this.reducedMotion = ev.matches;
          if (this.reducedMotion) {
            this.resetTilt();
            this.finishAnimationImmediately();
          }
        },
        { signal }
      );

      this.coarsePointerQuery.addEventListener(
        "change",
        (ev) => {
          this.coarsePointer = ev.matches;
          if (this.coarsePointer) this.resetTilt();
        },
        { signal }
      );

      document.addEventListener(
        "visibilitychange",
        () => {
          if (document.hidden) {
            this.cancelIntroRiffle();
            this.finishAnimationImmediately();
          }
        },
        { signal }
      );
    }

    renderStaticSpread(spread) {
      const leftFace = spread > 0 ? LEAVES[spread - 1].back : null;
      const rightFace = spread < this.maxSpread ? LEAVES[spread].front : null;
      this.baseLeft.innerHTML = renderFaceMarkup(leftFace, "sb-page--verso");
      this.baseRight.innerHTML = renderFaceMarkup(rightFace, "sb-page--recto");
      this.turningLeaf.el.hidden = true;
      this.refreshLoupeSpreadContent();
    }

    prepareTurnPair(fromSpread, toSpread, initialProgress) {
      if (toSpread === fromSpread) return;
      const forward = toSpread > fromSpread;
      const frontLeafIdx = forward ? fromSpread : toSpread;
      const backLeafIdx = forward ? toSpread - 1 : fromSpread - 1;

      const underlyingLeft = forward
        ? fromSpread > 0 ? LEAVES[fromSpread - 1].back : null
        : toSpread > 0 ? LEAVES[toSpread - 1].back : null;
      const underlyingRight = forward
        ? toSpread < this.maxSpread ? LEAVES[toSpread].front : null
        : fromSpread < this.maxSpread ? LEAVES[fromSpread].front : null;

      this.baseLeft.innerHTML = renderFaceMarkup(underlyingLeft, "sb-page--verso");
      this.baseRight.innerHTML = renderFaceMarkup(underlyingRight, "sb-page--recto");

      setTurningLeafFaces(
        this.turningLeaf,
        LEAVES[frontLeafIdx].front,
        LEAVES[backLeafIdx].back,
        `f-${frontLeafIdx}`,
        `b-${backLeafIdx}`
      );

      this.turningLeaf.el.hidden = false;
      applyLeafCurl(this.turningLeaf, initialProgress, 0, this.reducedMotion);
    }

    playIntroRiffle() {
      const t1 = window.setTimeout(() => {
        if (this.currentSpread !== 0 || this.dragState || this.animState) return;
        this.prepareTurnPair(0, 1, 0);
        this.animateLeafTo(0.085, 220, 0, () => {
          if (this.currentSpread !== 0 || this.dragState) return;
          this.animateLeafTo(0, 260, 0, () => {
            this.renderStaticSpread(0);
          });
        });
      }, 240);
      this.riffleTimers.push(t1);
    }

    cancelIntroRiffle() {
      while (this.riffleTimers.length) {
        window.clearTimeout(this.riffleTimers.pop());
      }
    }

    stepSpread(delta) {
      this.goToSpread(this.currentSpread + delta);
    }

    goToSpread(targetSpread) {
      this.cancelIntroRiffle();
      const clamped = Math.max(0, Math.min(this.maxSpread, targetSpread));
      if (clamped === this.currentSpread && !this.dragState && !this.animState) return;

      const prevSpread = this.currentSpread;
      this.currentSpread = clamped;
      this.updateHUD();

      if (this.reducedMotion || prevSpread === clamped) {
        this.stopAnimation();
        this.renderStaticSpread(clamped);
        return;
      }

      const forward = clamped > prevSpread;
      this.prepareTurnPair(prevSpread, clamped, forward ? 0 : 1);
      this.animateLeafTo(forward ? 1 : 0, TURN_DURATION_MS, 0, () => {
        this.renderStaticSpread(this.currentSpread);
      });
    }

    animateLeafTo(targetP, durationMs, initialVel = 0, onComplete = null) {
      this.stopAnimation();
      const startP = this.turningLeaf.progress;
      const startTime = performance.now();
      const span = Math.abs(targetP - startP);
      const scaledDuration = Math.max(140, Math.round(durationMs * Math.max(0.45, span)));

      this.animState = {
        startP,
        targetP,
        startTime,
        duration: scaledDuration,
        initialVel,
        onComplete,
      };

      const step = (now) => {
        if (!this.animState) return;
        const elapsed = now - this.animState.startTime;
        const t = Math.min(1, elapsed / this.animState.duration);
        // Snappy cubic-out easing
        const eased = 1 - Math.pow(1 - t, 3);
        const p = this.animState.startP + (this.animState.targetP - this.animState.startP) * eased;
        const vel = (1 - t) * this.animState.initialVel;

        applyLeafCurl(this.turningLeaf, p, vel, this.reducedMotion);
        if (this.loupeActive) this.syncLoupeProjection();

        if (t < 1) {
          this.rafId = window.requestAnimationFrame(step);
        } else {
          const cb = this.animState.onComplete;
          this.animState = null;
          this.rafId = null;
          if (cb) cb();
        }
      };

      this.rafId = window.requestAnimationFrame(step);
    }

    stopAnimation() {
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.animState = null;
    }

    finishAnimationImmediately() {
      if (!this.animState && this.turningLeaf.el.hidden) return;
      this.stopAnimation();
      this.renderStaticSpread(this.currentSpread);
    }

    startPageDrag(e, direction) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this.cancelIntroRiffle();
      this.stopAnimation();

      const targetSpread = this.currentSpread + direction;
      if (targetSpread < 0 || targetSpread > this.maxSpread) return;

      e.preventDefault();
      e.currentTarget.setPointerCapture?.(e.pointerId);

      const startP = direction === 1 ? 0 : 1;
      this.prepareTurnPair(this.currentSpread, targetSpread, startP);

      const bookWidth = Math.max(240, this.book.offsetWidth / 2);
      this.dragState = {
        pointerId: e.pointerId,
        direction,
        fromSpread: this.currentSpread,
        toSpread: targetSpread,
        startX: e.clientX,
        lastX: e.clientX,
        lastTime: performance.now(),
        startProgress: startP,
        currentProgress: startP,
        velocity: 0,
        moved: false,
        pageWidth: bookWidth,
      };
    }

    handlePointerMove(e) {
      if (this.loupeDrag && e.pointerId === this.loupeDrag.pointerId) {
        const stageRect = this.stage.getBoundingClientRect();
        const loupeSize = this.loupe.offsetWidth;
        const maxX = Math.max(0, stageRect.width - loupeSize);
        const maxY = Math.max(0, stageRect.height - loupeSize);
        this.loupePos.x = Math.max(0, Math.min(maxX, e.clientX - stageRect.left - this.loupeDrag.offsetX));
        this.loupePos.y = Math.max(0, Math.min(maxY, e.clientY - stageRect.top - this.loupeDrag.offsetY));
        this.loupe.style.transform = `translate3d(${this.loupePos.x}px, ${this.loupePos.y}px, 0)`;
        this.syncLoupeProjection();
        return;
      }

      if (this.dragState && e.pointerId === this.dragState.pointerId) {
        const dx = e.clientX - this.dragState.startX;
        if (Math.abs(dx) > 6) this.dragState.moved = true;

        const now = performance.now();
        const dt = Math.max(8, now - this.dragState.lastTime);
        const stepDx = e.clientX - this.dragState.lastX;
        this.dragState.velocity = (-stepDx / this.dragState.pageWidth) * (16 / dt) * 2.2;
        this.dragState.lastX = e.clientX;
        this.dragState.lastTime = now;

        const deltaProgress = -dx / (this.dragState.pageWidth * 1.12);
        const p = Math.max(0.005, Math.min(0.995, this.dragState.startProgress + deltaProgress));
        this.dragState.currentProgress = p;

        applyLeafCurl(this.turningLeaf, p, this.dragState.velocity, this.reducedMotion);
        return;
      }

      // Skip tilt while turning leaf is active to keep 60fps smooth
      if (this.animState || this.coarsePointer || this.reducedMotion || e.pointerType === "touch") {
        return;
      }

      const rect = this.stage.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        this.pendingTilt = {
          nx: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          ny: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
        if (this.tiltRafId === null) {
          this.tiltRafId = window.requestAnimationFrame(() => {
            this.tiltRafId = null;
            if (!this.pendingTilt) return;
            this.book.classList.add("is-tilting");
            this.root.style.setProperty("--tilt-y", `${(this.pendingTilt.nx * 4.2).toFixed(2)}deg`);
            this.root.style.setProperty("--tilt-x", `${(-this.pendingTilt.ny * 3.2).toFixed(2)}deg`);
            if (this.loupeActive) this.syncLoupeProjection();
          });
        }
      }
    }

    handlePointerUp(e) {
      if (this.loupeDrag && e.pointerId === this.loupeDrag.pointerId) {
        this.loupeDrag = null;
        return;
      }

      if (!this.dragState || e.pointerId !== this.dragState.pointerId) return;

      const drag = this.dragState;
      this.dragState = null;

      if (!drag.moved) {
        this.currentSpread = drag.toSpread;
        this.updateHUD();
        this.animateLeafTo(drag.direction === 1 ? 1 : 0, TURN_DURATION_MS, 0, () => {
          this.renderStaticSpread(this.currentSpread);
        });
        return;
      }

      const p = drag.currentProgress;
      const shouldCommit =
        drag.direction === 1
          ? p > 0.34 || drag.velocity > 0.18
          : p < 0.66 || drag.velocity < -0.18;

      if (shouldCommit) {
        this.currentSpread = drag.toSpread;
        this.updateHUD();
        this.animateLeafTo(drag.direction === 1 ? 1 : 0, 260, drag.velocity, () => {
          this.renderStaticSpread(this.currentSpread);
        });
      } else {
        this.animateLeafTo(drag.direction === 1 ? 0 : 1, 240, drag.velocity, () => {
          this.renderStaticSpread(drag.fromSpread);
        });
      }
    }

    resetTilt() {
      this.pendingTilt = null;
      this.book.classList.remove("is-tilting");
      this.root.style.setProperty("--tilt-x", "0deg");
      this.root.style.setProperty("--tilt-y", "0deg");
      if (this.loupeActive) this.syncLoupeProjection();
    }

    updateHUD() {
      const s = this.currentSpread;

      if (s === 0) {
        this.root.style.setProperty("--book-shift-x", "-25%");
        this.book.dataset.coverState = "front";
      } else if (s === this.maxSpread) {
        this.root.style.setProperty("--book-shift-x", "25%");
        this.book.dataset.coverState = "back";
      } else {
        this.root.style.setProperty("--book-shift-x", "0%");
        this.book.dataset.coverState = "open";
      }

      this.btnPrev.disabled = s <= 0;
      this.btnNext.disabled = s >= this.maxSpread;
      this.hotspotPrev.disabled = s <= 0;
      this.hotspotNext.disabled = s >= this.maxSpread;

      const label = `${SPREAD_NAMES[s] || "Spread"} · ${s + 1} / ${this.maxSpread + 1}`;
      this.spreadLabel.textContent = label;
      this.liveRegion.textContent = `Showing ${label}`;

      this.dots.forEach((dot, idx) => {
        const active = idx === s;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    setZoom(nextZoom) {
      this.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextZoom.toFixed(2))));
      this.root.style.setProperty("--book-zoom", String(this.zoom));
      this.btnZoomReset.textContent = `${Math.round(this.zoom * 100)}%`;
      this.btnZoomOut.disabled = this.zoom <= MIN_ZOOM;
      this.btnZoomIn.disabled = this.zoom >= MAX_ZOOM;
      if (this.loupeActive) {
        window.setTimeout(() => this.syncLoupeProjection(), 160);
      }
    }

    toggleLoupe(forceState) {
      this.loupeActive = typeof forceState === "boolean" ? forceState : !this.loupeActive;
      this.btnLoupe.setAttribute("aria-pressed", this.loupeActive ? "true" : "false");
      this.stage.classList.toggle("is-loupe-active", this.loupeActive);
      this.loupe.hidden = !this.loupeActive;

      if (this.loupeActive) {
        if (this.loupePos.x === 0 && this.loupePos.y === 0) {
          const stageRect = this.stage.getBoundingClientRect();
          const size = this.loupe.offsetWidth || 176;
          this.loupePos.x = Math.max(12, stageRect.width * 0.56 - size / 2);
          this.loupePos.y = Math.max(12, stageRect.height * 0.46 - size / 2);
        }
        this.clampLoupePosition();
        this.loupe.style.transform = `translate3d(${this.loupePos.x}px, ${this.loupePos.y}px, 0)`;
        this.refreshLoupeSpreadContent();
        this.syncLoupeProjection();
      }
    }

    startLoupeDrag(e) {
      if (!this.loupeActive) return;
      e.preventDefault();
      e.stopPropagation();
      this.loupe.setPointerCapture?.(e.pointerId);
      const loupeRect = this.loupe.getBoundingClientRect();
      this.loupeDrag = {
        pointerId: e.pointerId,
        offsetX: e.clientX - loupeRect.left,
        offsetY: e.clientY - loupeRect.top,
      };
    }

    clampLoupePosition() {
      if (!this.loupeActive) return;
      const stageRect = this.stage.getBoundingClientRect();
      const size = this.loupe.offsetWidth || 176;
      this.loupePos.x = Math.max(0, Math.min(Math.max(0, stageRect.width - size), this.loupePos.x));
      this.loupePos.y = Math.max(0, Math.min(Math.max(0, stageRect.height - size), this.loupePos.y));
      this.loupe.style.transform = `translate3d(${this.loupePos.x}px, ${this.loupePos.y}px, 0)`;
    }

    refreshLoupeSpreadContent() {
      if (!this.loupeActive) return;
      const s = this.currentSpread;
      const leftFace = s > 0 ? LEAVES[s - 1].back : null;
      const rightFace = s < this.maxSpread ? LEAVES[s].front : null;

      const worldW = this.book.offsetWidth;
      const worldH = this.book.offsetHeight;
      this.loupeWorld.style.width = `${worldW}px`;
      this.loupeWorld.style.height = `${worldH}px`;
      this.loupeWorld.innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; width:100%; height:100%; background:transparent;">
          <div style="width:100%; height:100%; overflow:hidden;">${renderFaceMarkup(leftFace, "sb-page--verso")}</div>
          <div style="width:100%; height:100%; overflow:hidden;">${renderFaceMarkup(rightFace, "sb-page--recto")}</div>
        </div>
      `;
      this.syncLoupeProjection();
    }

    syncLoupeProjection() {
      if (!this.loupeActive) return;
      const bookRect = this.book.getBoundingClientRect();
      const lensRect = this.loupeLens.getBoundingClientRect();
      if (!bookRect.width || !lensRect.width) return;

      const cx = lensRect.left + lensRect.width / 2;
      const cy = lensRect.top + lensRect.height / 2;

      const relX = (cx - bookRect.left) / bookRect.width;
      const relY = (cy - bookRect.top) / bookRect.height;

      const worldW = this.book.offsetWidth;
      const worldH = this.book.offsetHeight;
      const effectiveScale = (bookRect.width / worldW) * LOUPE_MAGNIFICATION;

      const tx = lensRect.width / 2 - relX * worldW * effectiveScale;
      const ty = lensRect.height / 2 - relY * worldH * effectiveScale;

      this.loupeWorld.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${effectiveScale.toFixed(3)})`;
    }

    destroy() {
      this.cancelIntroRiffle();
      this.stopAnimation();
      if (this.tiltRafId !== null) {
        window.cancelAnimationFrame(this.tiltRafId);
        this.tiltRafId = null;
      }
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      this.abortController.abort();
    }
  }

  function initSketchbook() {
    const appEl = document.getElementById("sketchbook-app");
    if (!appEl) return;
    const instance = new SketchbookController(appEl);
    window.__incredibleIndiaSketchbook = instance;
    window.addEventListener("pagehide", () => instance.destroy(), { once: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSketchbook, { once: true });
  } else {
    initSketchbook();
  }
})();
