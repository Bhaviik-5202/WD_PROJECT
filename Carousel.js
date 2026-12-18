(() => {
  "use strict";

  const PLATES = [
    {
      index: "01",
      name: "Taj Mahal",
      role: "Mughal Marble · Agra",
      image: "WD_PRO_IMG_VID/Taj Mahel.jpg",
      desc: "Ivory Makrana marble mausoleum along the Yamuna River, inlaid with pietra dura.",
      href: "Landmarks.html",
    },
    {
      index: "02",
      name: "Red Fort",
      role: "Lal Qila · Old Delhi",
      image: "WD_PRO_IMG_VID/RedFort.jpg",
      desc: "Octagonal Vindhyan red sandstone citadel enclosing marble Mughal pavilions.",
      href: "Landmarks.html",
    },
    {
      index: "03",
      name: "Qutub Minar",
      role: "Victory Tower · 1199 CE",
      image: "WD_PRO_IMG_VID/Qutub Minar.jpg",
      desc: "Five-storey fluted sandstone and marble minaret rising 72.5 meters in Mehrauli.",
      href: "Landmarks.html",
    },
    {
      index: "04",
      name: "Classical Dance",
      role: "Natya Mudras · Heritage",
      image: "WD_PRO_IMG_VID/Dance.webp",
      desc: "Classical traditions encoding myth, rhythm, and emotion through mudras and raga.",
      href: "Culture.html",
    },
    {
      index: "05",
      name: "Handloom Saree",
      role: "Banarasi Silk · Loom Craft",
      image: "WD_PRO_IMG_VID/Saree.jpg",
      desc: "Six-yard silk weaves uniting Banarasi brocade, Kanjeevaram zari, and Bandhani.",
      href: "Culture.html",
    },
    {
      index: "06",
      name: "Diwali Lights",
      role: "Festival of Diyas · Autumn",
      image: "WD_PRO_IMG_VID/Diwali.jpeg",
      desc: "Earthen oil lamps and rice-flour rangoli illuminating courtyards across India.",
      href: "Culture.html",
    },
    {
      index: "07",
      name: "Dum Biryani",
      role: "Royal Kitchens · Saffron",
      image: "WD_PRO_IMG_VID/Biryani.webp",
      desc: "Aged basmati steamed in dough-sealed handis with saffron, mint, and whole spices.",
      href: "Cuisine.html",
    },
    {
      index: "08",
      name: "Masala Dosa",
      role: "Southern Table · Udupi",
      image: "WD_PRO_IMG_VID/Mashala Dosa.jpeg",
      desc: "Crisp fermented rice-and-lentil crepe served with coconut chutney and sambar.",
      href: "Cuisine.html",
    },
  ];

  const DEFAULTS = {
    speed: 1.0,
    scale: 1.0,
    opacity: 1.0,
    hue: 0,
    saturation: 1.0,
    brightness: 1.0,
  };

  class FilmstripCarouselController {
    constructor(rootEl) {
      this.root = rootEl;
      this.stage = rootEl.querySelector("#stage");
      this.deck = rootEl.querySelector("#deck");

      this.btnPrev = rootEl.querySelector("#cc-prev");
      this.btnNext = rootEl.querySelector("#cc-next");
      this.btnTuning = rootEl.querySelector("#btn-toggle-tuning");
      this.tuningDrawer = rootEl.querySelector("#cc-tuning-drawer");
      this.btnReset = rootEl.querySelector("#btn-reset-tuning");

      this.activeIndexEl = rootEl.querySelector("#cc-active-index");
      this.activeTitleEl = rootEl.querySelector("#cc-active-title");
      this.activeDescEl = rootEl.querySelector("#cc-active-desc");
      this.activeLinkEl = rootEl.querySelector("#cc-active-link");

      this.state = { ...DEFAULTS };
      this.abortController = new AbortController();
      this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reducedMotion = this.reducedMotionQuery.matches;

      this.scrollPos = 0;
      this.targetPos = null;
      this.velocity = 0;
      this.isDragging = false;
      this.isHoveringCard = false;
      this.dragStart = { x: 0, pos: 0, moved: false };
      this.activePlateIndex = 0;
      this.rafId = null;
      this.lastTime = performance.now();

      this.cards = this.buildCards();
      this.bindEvents();
      this.applyVisualVars();
      this.renderFrame(0);
      this.startLoop();
    }

    buildCards() {
      this.deck.innerHTML = "";
      return PLATES.map((plate, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "card";
        btn.dataset.index = String(idx);
        btn.setAttribute("aria-label", `${plate.index} ${plate.name} — ${plate.role}`);
        btn.innerHTML = `
          <div class="portrait">
            <img src="${plate.image}" alt="${plate.name}" draggable="false" decoding="async" />
          </div>
          <div class="footer">
            <span class="index">${plate.index}</span>
            <div class="meta">
              <span class="name">${plate.name}</span>
              <span class="role">${plate.role}</span>
            </div>
          </div>
        `;
        this.deck.appendChild(btn);
        return btn;
      });
    }

    bindEvents() {
      const { signal } = this.abortController;

      this.btnPrev.addEventListener("click", () => this.stepCard(-1), { signal });
      this.btnNext.addEventListener("click", () => this.stepCard(1), { signal });

      this.btnTuning.addEventListener(
        "click",
        () => {
          const isOpen = !this.tuningDrawer.hidden;
          this.tuningDrawer.hidden = isOpen;
          this.btnTuning.setAttribute("aria-expanded", String(!isOpen));
        },
        { signal }
      );

      this.btnReset.addEventListener("click", () => this.resetTuning(), { signal });

      const bindSlider = (id, key, suffix = "", decimals = 2) => {
        const input = this.root.querySelector(`#ctrl-${id}`);
        const output = this.root.querySelector(`#val-${id}`);
        if (!input) return;
        input.addEventListener(
          "input",
          () => {
            const val = Number(input.value);
            this.state[key] = val;
            if (output) output.textContent = `${val.toFixed(decimals)}${suffix}`;
            this.applyVisualVars();
          },
          { signal }
        );
      };

      bindSlider("speed", "speed", "×", 2);
      bindSlider("scale", "scale", "×", 2);
      bindSlider("opacity", "opacity", "", 2);
      bindSlider("hue", "hue", "°", 0);
      bindSlider("saturation", "saturation", "", 2);
      bindSlider("brightness", "brightness", "", 2);

      this.stage.addEventListener(
        "pointermove",
        (e) => {
          const rect = this.stage.getBoundingClientRect();
          if (rect.width) {
            const px = ((e.clientX - rect.left) / rect.width) * 100;
            this.stage.style.setProperty("--pointer-x", `${px.toFixed(1)}%`);
          }

          if (!this.isDragging) return;
          const deltaPx = e.clientX - this.dragStart.x;
          if (Math.abs(deltaPx) > 6) {
            this.dragStart.moved = true;
          }
          const cardSpacing = this.getCardSpacing();
          const nextPos = this.dragStart.pos - deltaPx / cardSpacing;
          this.velocity = (nextPos - this.scrollPos) * 0.45;
          this.scrollPos = nextPos;
          this.targetPos = null;
        },
        { signal }
      );

      this.stage.addEventListener(
        "pointerdown",
        (e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          this.isDragging = true;
          this.targetPos = null;
          this.dragStart = {
            x: e.clientX,
            pos: this.scrollPos,
            moved: false,
          };
          this.stage.setPointerCapture?.(e.pointerId);
        },
        { signal }
      );

      window.addEventListener(
        "pointerup",
        () => {
          if (!this.isDragging) return;
          this.isDragging = false;
        },
        { signal }
      );

      this.deck.addEventListener(
        "click",
        (e) => {
          if (this.dragStart.moved) {
            this.dragStart.moved = false;
            return;
          }
          const card = e.target.closest(".card");
          if (!card) return;
          const idx = Number(card.dataset.index);
          this.focusPlate(idx);
        },
        { signal }
      );

      this.deck.addEventListener(
        "pointerover",
        (e) => {
          if (e.target.closest(".card")) this.isHoveringCard = true;
        },
        { signal }
      );
      this.deck.addEventListener(
        "pointerout",
        (e) => {
          if (e.target.closest(".card")) this.isHoveringCard = false;
        },
        { signal }
      );

      this.stage.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          this.targetPos = null;
          this.velocity += (raw / 600) * 0.6;
        },
        { passive: false, signal }
      );

      window.addEventListener(
        "keydown",
        (e) => {
          if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            this.stepCard(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            this.stepCard(-1);
          } else if (e.key === "Home") {
            e.preventDefault();
            this.focusPlate(0);
          } else if (e.key === "End") {
            e.preventDefault();
            this.focusPlate(PLATES.length - 1);
          }
        },
        { signal }
      );

      this.reducedMotionQuery.addEventListener(
        "change",
        (ev) => {
          this.reducedMotion = ev.matches;
          if (this.reducedMotion) {
            this.velocity = 0;
          }
        },
        { signal }
      );

      document.addEventListener(
        "visibilitychange",
        () => {
          if (document.hidden) {
            this.stopLoop();
          } else {
            this.lastTime = performance.now();
            this.startLoop();
          }
        },
        { signal }
      );

      if (typeof ResizeObserver === "function") {
        this.resizeObserver = new ResizeObserver(() => this.renderFrame(0));
        this.resizeObserver.observe(this.stage);
      }
    }

    getCardSpacing() {
      const cardW = this.cards[0]?.offsetWidth || 190;
      return cardW * 1.08;
    }

    stepCard(delta) {
      const base = this.targetPos !== null ? this.targetPos : Math.round(this.scrollPos);
      this.targetPos = base + delta;
      this.velocity = 0;
    }

    focusPlate(targetIndex) {
      const n = PLATES.length;
      const currentMod = ((this.scrollPos % n) + n) % n;
      let diff = targetIndex - currentMod;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      this.targetPos = this.scrollPos + diff;
      this.velocity = 0;
    }

    applyVisualVars() {
      document.documentElement.style.setProperty("--cc-scale", String(this.state.scale));
      document.documentElement.style.setProperty("--cc-opacity", String(this.state.opacity));
      document.documentElement.style.setProperty("--cc-hue", `${this.state.hue}deg`);
      document.documentElement.style.setProperty("--cc-saturation", String(this.state.saturation));
      document.documentElement.style.setProperty("--cc-brightness", String(this.state.brightness));
    }

    resetTuning() {
      this.state = { ...DEFAULTS };
      const setVal = (id, val, suffix, decimals) => {
        const inp = this.root.querySelector(`#ctrl-${id}`);
        const out = this.root.querySelector(`#val-${id}`);
        if (inp) inp.value = String(val);
        if (out) out.textContent = `${val.toFixed(decimals)}${suffix}`;
      };
      setVal("speed", 1, "×", 2);
      setVal("scale", 1, "×", 2);
      setVal("opacity", 1, "", 2);
      setVal("hue", 0, "°", 0);
      setVal("saturation", 1, "", 2);
      setVal("brightness", 1, "", 2);
      this.applyVisualVars();
    }

    startLoop() {
      if (this.rafId !== null) return;
      this.lastTime = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;
        this.renderFrame(dt);
        this.rafId = window.requestAnimationFrame(tick);
      };
      this.rafId = window.requestAnimationFrame(tick);
    }

    stopLoop() {
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    renderFrame(dt) {
      const n = PLATES.length;
      const speedFactor = this.reducedMotion ? 0 : this.state.speed;

      if (!this.isDragging) {
        if (this.targetPos !== null) {
          const diff = this.targetPos - this.scrollPos;
          if (Math.abs(diff) < 0.002) {
            this.scrollPos = this.targetPos;
            this.targetPos = null;
          } else {
            this.scrollPos += diff * Math.min(1, dt * 8.5);
          }
        } else {
          const idleDrift = this.isHoveringCard ? 0 : 0.24 * speedFactor;
          this.scrollPos += (idleDrift + this.velocity) * dt;
          this.velocity *= Math.pow(0.04, dt);
          if (Math.abs(this.velocity) < 0.001) this.velocity = 0;
        }
      }

      const spacing = this.getCardSpacing();
      let bestIdx = 0;
      let bestFocus = -1;

      for (let i = 0; i < n; i += 1) {
        let d = (i - this.scrollPos) % n;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        if (d > n / 2) d -= n;

        const absD = Math.abs(d);
        const focus = Math.max(0, 1 - absD / 1.45);
        const smoothFocus = focus * focus * (3 - 2 * focus);

        if (smoothFocus > bestFocus) {
          bestFocus = smoothFocus;
          bestIdx = i;
        }

        const x = d * spacing;
        const y = Math.pow(absD, 1.4) * 7 - smoothFocus * 10;
        const z = -Math.pow(absD, 1.35) * 52 + smoothFocus * 72;
        const ry = d * -8.5;
        const s = 0.85 + smoothFocus * 0.2;
        const opacity = Math.max(0.18, 1 - Math.max(0, absD - 1.8) * 0.34);

        const card = this.cards[i];
        card.style.setProperty("--focus", smoothFocus.toFixed(3));
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(100 + smoothFocus * 100 - absD * 10));
        card.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      }

      if (bestIdx !== this.activePlateIndex) {
        this.activePlateIndex = bestIdx;
        this.updateDetailBar(PLATES[bestIdx]);
      }
    }

    updateDetailBar(plate) {
      if (!plate) return;
      this.activeIndexEl.textContent = plate.index;
      this.activeTitleEl.textContent = `${plate.name.toUpperCase()} · ${plate.role.toUpperCase()}`;
      this.activeDescEl.textContent = plate.desc;
      this.activeLinkEl.href = plate.href;
    }

    destroy() {
      this.stopLoop();
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      this.abortController.abort();
    }
  }

  function initCarousel() {
    const app = document.getElementById("carousel-app");
    if (!app) return;
    const instance = new FilmstripCarouselController(app);
    window.__incredibleIndiaCarousel = instance;
    window.addEventListener("pagehide", () => instance.destroy(), { once: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCarousel, { once: true });
  } else {
    initCarousel();
  }
})();
