(() => {
  "use strict";

  const STRIP_COUNT = 18;
  const LOUPE_MAGNIFICATION = 2.15;
  const MIN_ZOOM = 0.75;
  const MAX_ZOOM = 1.75;
  const ZOOM_STEP = 0.15;

  /**
   * Eight physical leaves -> nine spread states (0 = Front Cover .. 8 = Back Cover).
   * Every leaf carries a front (recto) plate and a back (verso) plate using local WD_PRO_IMG_VID assets.
   */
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
        title: "Colors of <em>Everyday</em> Culture",
        image: "WD_PRO_IMG_VID/BG_Culture.jpg",
        imageAlt: "Vibrant cultural heritage scene of India",
        note: "Twenty-two official languages, brass temple crafts, and neighborhood bazaars sustain a living mosaic of craft and hospitality.",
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

  /**
   * Build semantic HTML for one plate face (cover, index, editorial plate, or colophon).
   */
  function renderFaceMarkup(face, sideClass) {
    if (!face) {
      return "";
    }

    if (face.kind === "cover") {
      return `
        <article class="sb-page sb-page--cover ${sideClass}">
          <div class="sb-cover-frame">
            <div class="sb-cover-stamp">${face.stamp}</div>
            <div class="sb-cover-hero">
              <h2 class="sb-cover-heading">${face.title}</h2>
              <p class="sb-cover-sub">${face.subtitle}</p>
              <img class="sb-cover-thumb" src="${face.image}" alt="${face.imageAlt}" loading="eager" />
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

    if (face.kind === "colophon") {
      return `
        <article class="sb-page ${sideClass}">
          <div class="sb-plate-meta">
            <span>${face.section}</span>
            <span>FOL. ${face.folio}</span>
          </div>
          <div class="sb-plate-body">
            <h2 class="sb-plate-title">${face.title}</h2>
            <div class="sb-photo-frame">
              <span class="sb-tape" aria-hidden="true"></span>
              <img src="${face.image}" alt="Map of India regions" loading="lazy" />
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
            <img src="${face.logo}" alt="Government of India Logo" style="height:20px; width:auto;" />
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
          <div class="sb-photo-frame">
            <span class="sb-tape" aria-hidden="true"></span>
            <img src="${face.image}" alt="${face.imageAlt}" loading="lazy" />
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

  /**
   * Build one turning leaf from 18 nested CSS 3D strips (`strip-0` -> `strip-1` -> ... -> `strip-17`).
   */
  function createNestedStripLeaf(leafData, leafIndex) {
    const leafEl = document.createElement("div");
    leafEl.className = "sb-leaf";
    leafEl.dataset.leafIndex = String(leafIndex);

    const strips = [];
    const frontShades = [];
    const backShades = [];

    let parentContainer = leafEl;
    const frontHtml = renderFaceMarkup(leafData.front, "sb-page--recto");
    const backHtml = renderFaceMarkup(leafData.back, "sb-page--verso");

    for (let i = 0; i < STRIP_COUNT; i += 1) {
      const stripEl = document.createElement("div");
      stripEl.className = i === 0 ? "sb-strip sb-strip--root" : "sb-strip sb-strip--child";
      stripEl.style.setProperty("--strip-index", String(i));

      const frontFace = document.createElement("div");
      frontFace.className = "sb-strip-face sb-strip-face--front";
      const frontContent = document.createElement("div");
      frontContent.className = "sb-strip-content";
      frontContent.innerHTML = frontHtml;
      const frontShade = document.createElement("div");
      frontShade.className = "sb-strip-shade";
      frontFace.appendChild(frontContent);
      frontFace.appendChild(frontShade);

      const backFace = document.createElement("div");
      backFace.className = "sb-strip-face sb-strip-face--back";
      const backContent = document.createElement("div");
      backContent.className = "sb-strip-content";
      backContent.innerHTML = backHtml;
      const backShade = document.createElement("div");
      backShade.className = "sb-strip-shade";
      backFace.appendChild(backContent);
      backFace.appendChild(backShade);

      stripEl.appendChild(frontFace);
      stripEl.appendChild(backFace);
      parentContainer.appendChild(stripEl);

      strips.push(stripEl);
      frontShades.push(frontShade);
      backShades.push(backShade);

      parentContainer = stripEl;
    }

    return {
      index: leafIndex,
      el: leafEl,
      strips,
      frontShades,
      backShades,
      progress: 0,
      targetProgress: 0,
      velocity: 0,
    };
  }

  /**
   * Compute and apply per-strip CSS 3D curl transforms and dynamic paper shading.
   * Ensures every strip stays strictly above the book desk (z >= 0) during turns.
   */
  function applyLeafCurl(leaf, progress, velocity = 0, reducedMotion = false) {
    const p = Math.max(0, Math.min(1, progress));
    leaf.progress = p;

    if (reducedMotion) {
      leaf.strips[0].style.transform = `rotateY(${(-180 * p).toFixed(3)}deg)`;
      for (let i = 1; i < STRIP_COUNT; i += 1) {
        leaf.strips[i].style.transform = "rotateY(0deg)";
        leaf.frontShades[i].style.setProperty("--shade-start", "0");
        leaf.frontShades[i].style.setProperty("--highlight-mid", "0");
        leaf.frontShades[i].style.setProperty("--shade-end", "0");
        leaf.backShades[i].style.setProperty("--shade-start", "0");
        leaf.backShades[i].style.setProperty("--highlight-mid", "0");
        leaf.backShades[i].style.setProperty("--shade-end", "0");
      }
      return;
    }

    const bell = Math.sin(Math.PI * p);
    const bellSq = bell * bell;
    const easeP = 0.5 - 0.5 * Math.cos(Math.PI * p);

    // Root hinge rotation (clamped within [-180, 0] so spine never clips under board)
    const rootAngle = Math.max(-180, Math.min(0, -180 * easeP + 28 * bellSq));

    // Total distributed bend across strips 1..17:
    // Lifts outer edge first near p=0, arches through mid-turn, trails gently near p=1.
    const clampedVel = Math.max(-1.2, Math.min(1.2, velocity));
    const totalBend =
      -56 * Math.pow(bell, 1.35) -
      50 * bell * Math.cos(Math.PI * p) +
      clampedVel * 14 * bell;

    // Taper weights so outer strips flex more than spine-adjacent strips
    let weightSum = 0;
    const weights = new Array(STRIP_COUNT);
    for (let i = 1; i < STRIP_COUNT; i += 1) {
      const t = i / (STRIP_COUNT - 1);
      const w = 0.35 + 1.3 * t;
      weights[i] = w;
      weightSum += w;
    }

    leaf.strips[0].style.transform = `rotateY(${rootAngle.toFixed(3)}deg)`;

    let cumulativeDeg = rootAngle;
    for (let i = 0; i < STRIP_COUNT; i += 1) {
      if (i > 0) {
        const dAngle = (totalBend * weights[i]) / weightSum;
        leaf.strips[i].style.transform = `rotateY(${dAngle.toFixed(3)}deg)`;
        cumulativeDeg += dAngle;
      }

      // Compute realistic paper lighting from cumulative strip angle
      const rad = (cumulativeDeg * Math.PI) / 180;
      const facing = Math.abs(Math.cos(rad));
      const shadowIntensity = (1 - facing) * 0.24 * bell;
      const highlightIntensity = Math.max(0, Math.sin(-rad)) * 0.14 * bell;
      const gutterAO = i < 2 ? (2 - i) * 0.08 * (1 - bell * 0.6) : 0;

      leaf.frontShades[i].style.setProperty("--shade-start", (gutterAO + shadowIntensity * 0.85).toFixed(3));
      leaf.frontShades[i].style.setProperty("--highlight-mid", highlightIntensity.toFixed(3));
      leaf.frontShades[i].style.setProperty("--shade-end", (shadowIntensity * 0.6).toFixed(3));

      leaf.backShades[i].style.setProperty("--shade-start", (shadowIntensity * 0.6).toFixed(3));
      leaf.backShades[i].style.setProperty("--highlight-mid", highlightIntensity.toFixed(3));
      leaf.backShades[i].style.setProperty("--shade-end", (gutterAO + shadowIntensity * 0.85).toFixed(3));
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
      this.lastFrameTime = performance.now();

      this.leaves = LEAVES.map((leafData, idx) => {
        const leaf = createNestedStripLeaf(leafData, idx);
        this.leavesLayer.appendChild(leaf.el);
        return leaf;
      });

      this.buildDots();
      this.bindEvents();
      this.setupResizeObserver();

      // Snap initial state at Cover (spread 0)
      this.applyImmediateSpread(0);
      this.updateHUD();
      this.root.dataset.state = "ready";

      // Trigger subtle tactile intro riffle on non-reduced-motion devices
      if (!this.reducedMotion) {
        this.playIntroRiffle();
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
        dot.addEventListener(
          "click",
          () => this.goToSpread(s),
          { signal: this.abortController.signal }
        );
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

      // Index jump buttons & Return to Cover delegated inside leaves
      this.leavesLayer.addEventListener(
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

      // Direct pointer drag or tap on page edges or anywhere non-interactive on the book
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

      // Cursor tilt over stage (disabled for coarse pointers and reduced motion)
      this.stage.addEventListener("pointerleave", () => this.resetTilt(), { signal });

      // Wheel zoom when holding Ctrl/Meta or hovering zoomed stage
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

      // Keyboard navigation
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

      // Draggable loupe pointer events
      this.loupe.addEventListener("pointerdown", (e) => this.startLoupeDrag(e), { signal });

      // Media query listeners
      const onMotionChange = (ev) => {
        this.reducedMotion = ev.matches;
        if (this.reducedMotion) {
          this.resetTilt();
          this.applyImmediateSpread(this.currentSpread);
        }
      };
      const onPointerChange = (ev) => {
        this.coarsePointer = ev.matches;
        if (this.coarsePointer) this.resetTilt();
      };
      this.reducedMotionQuery.addEventListener("change", onMotionChange, { signal });
      this.coarsePointerQuery.addEventListener("change", onPointerChange, { signal });

      // Pause/settle animations when tab is hidden
      document.addEventListener(
        "visibilitychange",
        () => {
          if (document.hidden) {
            this.cancelIntroRiffle();
            this.applyImmediateSpread(this.currentSpread);
          }
        },
        { signal }
      );
    }

    playIntroRiffle() {
      // Gentle physical settle of the front cover corner to signal interactivity
      const t1 = window.setTimeout(() => {
        if (this.currentSpread !== 0 || this.dragState) return;
        this.leaves[0].targetProgress = 0.085;
        this.ensureLoop();
      }, 280);

      const t2 = window.setTimeout(() => {
        if (this.currentSpread !== 0 || this.dragState) return;
        this.leaves[0].targetProgress = 0;
        this.ensureLoop();
      }, 720);

      this.riffleTimers.push(t1, t2);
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
      if (clamped === this.currentSpread && !this.dragState) return;

      this.currentSpread = clamped;

      if (this.reducedMotion) {
        this.applyImmediateSpread(clamped);
      } else {
        for (let i = 0; i < this.leaves.length; i += 1) {
          this.leaves[i].targetProgress = i < clamped ? 1 : 0;
        }
        this.ensureLoop();
      }

      this.updateHUD();
      this.refreshLoupeSpreadContent();
    }

    applyImmediateSpread(spread) {
      this.currentSpread = spread;
      for (let i = 0; i < this.leaves.length; i += 1) {
        const p = i < spread ? 1 : 0;
        this.leaves[i].targetProgress = p;
        this.leaves[i].velocity = 0;
        applyLeafCurl(this.leaves[i], p, 0, this.reducedMotion);
      }
      this.updateLeafStacking();
      this.refreshLoupeSpreadContent();
    }

    startPageDrag(e, direction) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this.cancelIntroRiffle();

      const leafIndex = direction === 1 ? this.currentSpread : this.currentSpread - 1;
      if (leafIndex < 0 || leafIndex >= this.leaves.length) return;

      e.preventDefault();
      e.currentTarget.setPointerCapture?.(e.pointerId);

      const bookWidth = Math.max(240, this.book.offsetWidth / 2);
      this.dragState = {
        pointerId: e.pointerId,
        direction,
        leafIndex,
        startX: e.clientX,
        lastX: e.clientX,
        lastTime: performance.now(),
        startProgress: direction === 1 ? 0 : 1,
        currentProgress: direction === 1 ? 0 : 1,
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
        if (Math.abs(dx) > 6) {
          this.dragState.moved = true;
        }

        const now = performance.now();
        const dt = Math.max(8, now - this.dragState.lastTime);
        const stepDx = e.clientX - this.dragState.lastX;
        this.dragState.velocity = (-stepDx / this.dragState.pageWidth) * (16 / dt) * 2.4;
        this.dragState.lastX = e.clientX;
        this.dragState.lastTime = now;

        const deltaProgress = -dx / (this.dragState.pageWidth * 1.15);
        const p = Math.max(0.005, Math.min(0.995, this.dragState.startProgress + deltaProgress));
        this.dragState.currentProgress = p;

        const leaf = this.leaves[this.dragState.leafIndex];
        leaf.targetProgress = p;
        applyLeafCurl(leaf, p, this.dragState.velocity, this.reducedMotion);
        this.updateLeafStacking();
        return;
      }

      // Subtle cursor tilt when hovering desktop viewport
      if (!this.coarsePointer && !this.reducedMotion && e.pointerType !== "touch") {
        const rect = this.stage.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          this.book.classList.add("is-tilting");
          this.root.style.setProperty("--tilt-y", `${(nx * 4.5).toFixed(2)}deg`);
          this.root.style.setProperty("--tilt-x", `${(-ny * 3.5).toFixed(2)}deg`);
          this.syncLoupeProjection();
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
        // Quick tap/click turns the page cleanly
        this.stepSpread(drag.direction);
        return;
      }

      const p = drag.currentProgress;
      const shouldCommit =
        drag.direction === 1
          ? p > 0.34 || drag.velocity > 0.18
          : p < 0.66 || drag.velocity < -0.18;

      if (shouldCommit) {
        this.goToSpread(drag.direction === 1 ? drag.leafIndex + 1 : drag.leafIndex);
      } else {
        this.goToSpread(this.currentSpread);
      }
    }

    resetTilt() {
      this.book.classList.remove("is-tilting");
      this.root.style.setProperty("--tilt-x", "0deg");
      this.root.style.setProperty("--tilt-y", "0deg");
      this.syncLoupeProjection();
    }

    ensureLoop() {
      if (this.rafId !== null) return;
      this.lastFrameTime = performance.now();
      const tick = (now) => {
        const dt = Math.min(32, Math.max(4, now - this.lastFrameTime));
        this.lastFrameTime = now;

        let anyMoving = false;
        const stiffness = 0.16 * (dt / 16.67);

        for (let i = 0; i < this.leaves.length; i += 1) {
          const leaf = this.leaves[i];
          const diff = leaf.targetProgress - leaf.progress;
          if (Math.abs(diff) > 0.0012 || Math.abs(leaf.velocity) > 0.001) {
            const nextVel = diff * stiffness * 1.45;
            leaf.velocity = leaf.velocity * 0.42 + nextVel * 0.58;
            const nextP = Math.max(0, Math.min(1, leaf.progress + diff * Math.min(0.45, stiffness * 1.35)));
            applyLeafCurl(leaf, nextP, leaf.velocity * 8, this.reducedMotion);
            anyMoving = true;
          } else if (leaf.progress !== leaf.targetProgress) {
            leaf.velocity = 0;
            applyLeafCurl(leaf, leaf.targetProgress, 0, this.reducedMotion);
          }
        }

        this.updateLeafStacking();
        if (this.loupeActive) {
          this.syncLoupeProjection();
        }

        if (anyMoving) {
          this.rafId = window.requestAnimationFrame(tick);
        } else {
          this.rafId = null;
          this.refreshLoupeSpreadContent();
        }
      };

      this.rafId = window.requestAnimationFrame(tick);
    }

    updateLeafStacking() {
      const n = this.leaves.length;
      let highestLeft = -1;
      let lowestRight = n;

      for (let i = 0; i < n; i += 1) {
        const p = this.leaves[i].progress;
        if (p >= 0.999 && i > highestLeft) highestLeft = i;
        if (p <= 0.001 && i < lowestRight) lowestRight = i;
      }

      for (let i = 0; i < n; i += 1) {
        const leaf = this.leaves[i];
        const p = leaf.progress;
        const isTurning = p > 0.001 && p < 0.999;

        // Z-order and visibility culling for buried pages
        const isVisible =
          isTurning ||
          i === highestLeft ||
          i === highestLeft - 1 ||
          i === lowestRight ||
          i === lowestRight + 1;

        leaf.el.style.visibility = isVisible ? "visible" : "hidden";

        const baseZOffset = (n - i) * 0.45;
        leaf.el.style.transform = `translateZ(${baseZOffset.toFixed(2)}px)`;

        if (isTurning) {
          const turnOrder = p < 0.5 ? 40 + (n - i) : 40 + i;
          leaf.el.style.zIndex = String(turnOrder);
        } else if (p >= 0.999) {
          leaf.el.style.zIndex = String(i + 1);
        } else {
          leaf.el.style.zIndex = String(n - i);
        }
      }
    }

    updateHUD() {
      const s = this.currentSpread;

      // Center closed covers nicely on desk; center open spine during spreads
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
      window.setTimeout(() => this.syncLoupeProjection(), 160);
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
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      this.abortController.abort();
    }
  }

  // Boot Sketchbook cleanly and expose teardown hook on window for lifecycle verification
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
