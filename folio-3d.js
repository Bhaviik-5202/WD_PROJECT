(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

  function initFolio3D() {
    const abortController = new AbortController();
    const { signal } = abortController;
    const observers = [];

    // 1. Pointer 3D Tilt & Specular Paper Sheen
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          if (reducedMotionQuery.matches || coarsePointerQuery.matches || e.pointerType === "touch") {
            return;
          }
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          const maxTilt = Number(card.dataset.tiltMax || 7);
          const rx = ((0.5 - y) * maxTilt * 2).toFixed(2);
          const ry = ((x - 0.5) * maxTilt * 2).toFixed(2);

          card.classList.add("is-tilting");
          card.style.setProperty("--rx", `${rx}deg`);
          card.style.setProperty("--ry", `${ry}deg`);
          card.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
          card.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
          card.style.setProperty("--glare-o", "1");
        },
        { signal }
      );

      card.addEventListener(
        "pointerleave",
        () => {
          card.classList.remove("is-tilting");
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
          card.style.setProperty("--glare-o", "0");
        },
        { signal }
      );
    });

    // 2. Interactive 3D Flip Plates
    document.querySelectorAll("[data-flip-card]").forEach((card) => {
      const toggleFlip = (e) => {
        if (e.target && e.target.closest("a, button")) return;
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped ? "true" : "false");
      };

      card.addEventListener("click", toggleFlip, { signal });
      card.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip(e);
          }
        },
        { signal }
      );
    });

    // 3. 3D Revolving Carousel Rings
    document.querySelectorAll("[data-carousel-3d]").forEach((wrap) => {
      const ring = wrap.querySelector("[data-carousel-ring]");
      const items = Array.from(wrap.querySelectorAll("[data-carousel-item]"));
      const btnPrev = wrap.querySelector("[data-carousel-prev]");
      const btnNext = wrap.querySelector("[data-carousel-next]");
      const statusEl = wrap.querySelector("[data-carousel-status]");
      if (!ring || items.length === 0) return;

      let activeIndex = 0;
      const count = items.length;
      const stepDeg = 360 / count;

      const layoutRing = () => {
        const cardW = ring.offsetWidth || 260;
        const radius = Math.round(cardW / (2 * Math.tan(Math.PI / count))) + 34;
        items.forEach((item, idx) => {
          const angle = idx * stepDeg;
          item.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
        });
        updateRing();
      };

      const updateRing = () => {
        const targetDeg = -activeIndex * stepDeg;
        ring.style.transform = `rotateY(${targetDeg}deg)`;
        const normalized = ((activeIndex % count) + count) % count;
        items.forEach((item, idx) => {
          const isCurrent = idx === normalized;
          item.style.opacity = isCurrent ? "1" : "0.62";
          item.setAttribute("aria-hidden", isCurrent ? "false" : "true");
        });
        if (statusEl) {
          const title = items[normalized].dataset.title || `Plate ${normalized + 1}`;
          statusEl.textContent = `${title} · ${normalized + 1} / ${count}`;
        }
      };

      if (btnPrev) {
        btnPrev.addEventListener(
          "click",
          () => {
            activeIndex -= 1;
            updateRing();
          },
          { signal }
        );
      }
      if (btnNext) {
        btnNext.addEventListener(
          "click",
          () => {
            activeIndex += 1;
            updateRing();
          },
          { signal }
        );
      }

      let swipeStartX = null;
      ring.addEventListener(
        "pointerdown",
        (e) => {
          swipeStartX = e.clientX;
        },
        { signal }
      );
      window.addEventListener(
        "pointerup",
        (e) => {
          if (swipeStartX === null) return;
          const dx = e.clientX - swipeStartX;
          swipeStartX = null;
          if (Math.abs(dx) > 36) {
            activeIndex += dx < 0 ? 1 : -1;
            updateRing();
          }
        },
        { signal }
      );

      if (typeof ResizeObserver === "function") {
        const ro = new ResizeObserver(() => layoutRing());
        ro.observe(wrap);
        observers.push(ro);
      }
      layoutRing();
    });

    // 4. Compact 3D Mini-Sketchbook Preview (Index.html)
    document.querySelectorAll("[data-mini-book]").forEach((root) => {
      const leaves = Array.from(root.querySelectorAll("[data-mini-leaf]"));
      const btnPrev = root.querySelector("[data-mini-prev]");
      const btnNext = root.querySelector("[data-mini-next]");
      const readout = root.querySelector("[data-mini-readout]");
      if (!leaves.length) return;

      let spread = 1; // Start slightly open to show off 2-page spread depth
      const maxSpread = leaves.length;

      const renderMini = () => {
        leaves.forEach((leaf, idx) => {
          const turned = idx < spread;
          leaf.style.transform = turned ? "rotateY(-174deg)" : "rotateY(0deg)";
          leaf.style.zIndex = turned ? String(idx + 1) : String(leaves.length - idx + 5);
        });
        if (btnPrev) btnPrev.disabled = spread <= 0;
        if (btnNext) btnNext.disabled = spread >= maxSpread;
        if (readout) readout.textContent = `Preview ${spread + 1} / ${maxSpread + 1}`;
      };

      leaves.forEach((leaf, idx) => {
        leaf.addEventListener(
          "click",
          () => {
            spread = idx < spread ? idx : idx + 1;
            renderMini();
          },
          { signal }
        );
      });

      if (btnPrev) {
        btnPrev.addEventListener(
          "click",
          () => {
            spread = Math.max(0, spread - 1);
            renderMini();
          },
          { signal }
        );
      }
      if (btnNext) {
        btnNext.addEventListener(
          "click",
          () => {
            spread = Math.min(maxSpread, spread + 1);
            renderMini();
          },
          { signal }
        );
      }

      renderMini();
    });

    // 5. Category / Region Filter Groups
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const groupName = group.dataset.filterGroup;
      const buttons = Array.from(group.querySelectorAll("[data-filter]"));
      const items = Array.from(document.querySelectorAll(`[data-filter-item="${groupName}"]`));
      if (!buttons.length || !items.length) return;

      buttons.forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const filter = btn.dataset.filter;
            buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
            items.forEach((item) => {
              const tags = (item.dataset.tags || "").split(",").map((t) => t.trim());
              const match = filter === "all" || tags.includes(filter);
              item.classList.toggle("is-filtered-out", !match);
            });
          },
          { signal }
        );
      });
    });

    // 6. Scroll Reveal Animation
    const revealEls = Array.from(document.querySelectorAll(".folio-reveal"));
    if (revealEls.length && typeof IntersectionObserver === "function" && !reducedMotionQuery.matches) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
      observers.push(io);
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // 7. Interactive Regional Explorer (Index.html)
    const regionRoot = document.querySelector("[data-region-explorer]");
    if (regionRoot) {
      const REGIONS = {
        north: {
          kicker: "NORTHERN CIRCUIT · HIMALAYAS & INDO-GANGETIC PLAINS",
          title: "Marble Citadels & Mountain Mirrors",
          summary:
            "Stretching from the snow-fed valleys of Kashmir and Ladakh to Delhi's Sultanate towers and Agra's Yamuna riverfront, the North unites Mughal symmetry with high-altitude serenity.",
          image: "WD_PRO_IMG_VID/Taj Mahel.jpg",
          imageAlt: "Taj Mahal in Agra, Northern India",
          coords: "27.1751° N · 78.0421° E",
          monument: "Taj Mahal, Red Fort & Qutub Minar",
          cuisine: "Awadhi Dum Biryani & Kashmiri Kahwa",
          craft: "Banarasi Zari Brocade & Pashmina",
          season: "October – March",
          href: "Landmarks.html",
        },
        west: {
          kicker: "WESTERN CIRCUIT · THAR DESERT, GUJARAT & KONKAN COAST",
          title: "Sandstone Palaces & Living Looms",
          summary:
            "From Jaipur's honeycomb Hawa Mahal and Gujarat's Rann of Kutch to Mumbai's coastal energy and Ellora's rock-cut sanctuaries, Western India radiates color and hospitality.",
          image: "WD_PRO_IMG_VID/Saree.jpg",
          imageAlt: "Traditional handloom saree with intricate craft",
          coords: "26.9239° N · 75.8267° E",
          monument: "Hawa Mahal, Rani ki Vav & Ajanta-Ellora",
          cuisine: "Vada Pav, Dhokla & Dal Baati Churma",
          craft: "Bandhani Tie-Dye & Mirror Embroidery",
          season: "November – February",
          href: "Culture.html",
        },
        south: {
          kicker: "SOUTHERN CIRCUIT · DECCAN PLATEAU & COROMANDEL COAST",
          title: "Granite Temples & Spice Shores",
          summary:
            "Cradled by the Arabian Sea and Bay of Bengal, South India celebrates ancient Chola temple architecture, Bharatanatyam mudras, fermented dosa mornings, and emerald backwaters.",
          image: "WD_PRO_IMG_VID/Mashala Dosa.jpeg",
          imageAlt: "Golden Masala Dosa with sambar and coconut chutney",
          coords: "13.0827° N · 80.2707° E",
          monument: "Charminar, Hampi & Brihadeeswarar",
          cuisine: "Masala Dosa, Filter Kaapi & Hyderabadi Biryani",
          craft: "Kanjeevaram Mulberry Silk & Carnatic Raga",
          season: "November – March",
          href: "Cuisine.html",
        },
        east: {
          kicker: "EASTERN & HIGHLAND CIRCUIT · BENGAL, ODISHA & HIMALAYAN FOOTHILLS",
          title: "Terracotta Rivers & Literary Heritage",
          summary:
            "Defined by the Sundarbans delta, Odisha's Sun Temple at Konark, lush tea hills, Odissi classical sculpture, and Bengal's celebrated chhena confectionery.",
          image: "WD_PRO_IMG_VID/Diwali.jpeg",
          imageAlt: "Warm glowing clay diyas during festive evening",
          coords: "22.5726° N · 88.3639° E",
          monument: "Konark Sun Temple & Victoria Memorial",
          cuisine: "Chhena Rasgulla, Sandesh & Mustard Curries",
          craft: "Odissi Dance & Handwoven Jamdani Muslin",
          season: "October – March",
          href: "Sketchbook.html",
        },
      };

      const buttons = Array.from(regionRoot.querySelectorAll("[data-region-btn]"));
      const elKicker = regionRoot.querySelector("[data-region-kicker]");
      const elTitle = regionRoot.querySelector("[data-region-title]");
      const elSummary = regionRoot.querySelector("[data-region-summary]");
      const elImg = regionRoot.querySelector("[data-region-img]");
      const elCoords = regionRoot.querySelector("[data-region-coords]");
      const elMonument = regionRoot.querySelector("[data-region-monument]");
      const elCuisine = regionRoot.querySelector("[data-region-cuisine]");
      const elCraft = regionRoot.querySelector("[data-region-craft]");
      const elSeason = regionRoot.querySelector("[data-region-season]");
      const elLink = regionRoot.querySelector("[data-region-link]");

      const selectRegion = (key) => {
        const data = REGIONS[key];
        if (!data) return;
        buttons.forEach((b) => {
          const active = b.dataset.regionBtn === key;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        if (elKicker) elKicker.textContent = data.kicker;
        if (elTitle) elTitle.textContent = data.title;
        if (elSummary) elSummary.textContent = data.summary;
        if (elImg) {
          elImg.src = data.image;
          elImg.alt = data.imageAlt;
        }
        if (elCoords) elCoords.textContent = data.coords;
        if (elMonument) elMonument.textContent = data.monument;
        if (elCuisine) elCuisine.textContent = data.cuisine;
        if (elCraft) elCraft.textContent = data.craft;
        if (elSeason) elSeason.textContent = data.season;
        if (elLink) elLink.href = data.href;
      };

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => selectRegion(btn.dataset.regionBtn), { signal });
      });
    }

    // 7b. Six Pillars 3D Filmstrip Showcase (Index.html — Carousel-style 3D animation)
    const pillarsWrap = document.querySelector("[data-pillars-filmstrip]");
    let pillarsRafId = null;
    if (pillarsWrap) {
      const PILLARS = [
        {
          index: "01",
          name: "Taj Mahal",
          role: "Mughal Marble · Agra",
          image: "WD_PRO_IMG_VID/Taj Mahel.jpg",
          desc: "UNESCO World Heritage jewel of translucent Makrana marble along the Yamuna River.",
          href: "Landmarks.html",
        },
        {
          index: "02",
          name: "Red Fort",
          role: "Lal Qila · Old Delhi",
          image: "WD_PRO_IMG_VID/RedFort.jpg",
          desc: "Massive Vindhyan red sandstone citadel enclosing Shah Jahan's marble pavilions.",
          href: "Landmarks.html",
        },
        {
          index: "03",
          name: "Classical Dance",
          role: "Natya Mudras · Heritage",
          image: "WD_PRO_IMG_VID/Dance.webp",
          desc: "Eight classical lineages encoding myth, rhythm, and emotion through mudras and raga.",
          href: "Culture.html",
        },
        {
          index: "04",
          name: "Diwali Lights",
          role: "Festival of Diyas · Autumn",
          image: "WD_PRO_IMG_VID/Diwali.jpeg",
          desc: "Hand-thrown clay diyas and rice-flour rangoli illuminating courtyards across India.",
          href: "Culture.html",
        },
        {
          index: "05",
          name: "Handloom Saree",
          role: "Banarasi Silk · Loom Craft",
          image: "WD_PRO_IMG_VID/Saree.jpg",
          desc: "Six yards of unstitched artistry uniting Banarasi brocade, Kanjeevaram silk, and Bandhani.",
          href: "Culture.html",
        },
        {
          index: "06",
          name: "Dum Biryani",
          role: "Royal Kitchens · Saffron",
          image: "WD_PRO_IMG_VID/Biryani.webp",
          desc: "Aged basmati slow-steamed in dough-sealed clay handis with saffron, mint, and whole spices.",
          href: "Cuisine.html",
        },
      ];

      const stage = pillarsWrap.querySelector("[data-pillars-stage]");
      const deck = pillarsWrap.querySelector("[data-pillars-deck]");
      const btnPrev = pillarsWrap.querySelector("[data-pillars-prev]");
      const btnNext = pillarsWrap.querySelector("[data-pillars-next]");
      const capIndex = pillarsWrap.querySelector("[data-pillars-index]");
      const capTitle = pillarsWrap.querySelector("[data-pillars-title]");
      const capDesc = pillarsWrap.querySelector("[data-pillars-desc]");
      const capLink = pillarsWrap.querySelector("[data-pillars-link]");

      if (stage && deck) {
        deck.innerHTML = "";
        const cards = PILLARS.map((item, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pillars-card";
          btn.dataset.index = String(idx);
          btn.setAttribute("aria-label", `${item.index} ${item.name} — ${item.role}`);
          btn.innerHTML = `
            <div class="pillars-portrait">
              <img src="${item.image}" alt="${item.name}" draggable="false" />
            </div>
            <div class="pillars-footer">
              <span class="pillars-index">${item.index}</span>
              <div class="pillars-meta">
                <span class="pillars-name">${item.name}</span>
                <span class="pillars-role">${item.role}</span>
              </div>
            </div>
          `;
          deck.appendChild(btn);
          return btn;
        });

        let scrollPos = 0;
        let targetPos = null;
        let velocity = 0;
        let isDragging = false;
        let isHoveringCard = false;
        let activeIdx = -1;
        let dragStart = { x: 0, pos: 0, moved: false };
        let lastTime = performance.now();

        const getSpacing = () => (cards[0]?.offsetWidth || 190) * 1.1;

        const focusCard = (idx) => {
          const n = PILLARS.length;
          const currentMod = ((scrollPos % n) + n) % n;
          let diff = idx - currentMod;
          if (diff > n / 2) diff -= n;
          if (diff < -n / 2) diff += n;
          targetPos = scrollPos + diff;
          velocity = 0;
        };

        const stepCard = (delta) => {
          const base = targetPos !== null ? targetPos : Math.round(scrollPos);
          targetPos = base + delta;
          velocity = 0;
        };

        btnPrev?.addEventListener("click", () => stepCard(-1), { signal });
        btnNext?.addEventListener("click", () => stepCard(1), { signal });

        stage.addEventListener(
          "pointermove",
          (e) => {
            const rect = stage.getBoundingClientRect();
            if (rect.width) {
              const px = ((e.clientX - rect.left) / rect.width) * 100;
              stage.style.setProperty("--pointer-x", `${px.toFixed(1)}%`);
            }
            if (!isDragging) return;
            const dx = e.clientX - dragStart.x;
            if (Math.abs(dx) > 6) dragStart.moved = true;
            const nextPos = dragStart.pos - dx / getSpacing();
            velocity = (nextPos - scrollPos) * 0.45;
            scrollPos = nextPos;
            targetPos = null;
          },
          { signal }
        );

        stage.addEventListener(
          "pointerdown",
          (e) => {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            isDragging = true;
            targetPos = null;
            dragStart = { x: e.clientX, pos: scrollPos, moved: false };
            stage.setPointerCapture?.(e.pointerId);
          },
          { signal }
        );

        window.addEventListener(
          "pointerup",
          () => {
            isDragging = false;
          },
          { signal }
        );

        deck.addEventListener(
          "click",
          (e) => {
            if (dragStart.moved) {
              dragStart.moved = false;
              return;
            }
            const card = e.target.closest(".pillars-card");
            if (!card) return;
            focusCard(Number(card.dataset.index));
          },
          { signal }
        );

        deck.addEventListener(
          "pointerover",
          (e) => {
            if (e.target.closest(".pillars-card")) isHoveringCard = true;
          },
          { signal }
        );
        deck.addEventListener(
          "pointerout",
          (e) => {
            if (e.target.closest(".pillars-card")) isHoveringCard = false;
          },
          { signal }
        );

        // Support horizontal wheel or Shift+wheel without blocking vertical page scroll
        stage.addEventListener(
          "wheel",
          (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
              e.preventDefault();
              const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
              targetPos = null;
              velocity += (raw / 600) * 0.65;
            }
          },
          { passive: false, signal }
        );

        const renderPillars = (dt) => {
          const n = PILLARS.length;
          const speed = reducedMotionQuery.matches ? 0 : 1.0;

          if (!isDragging) {
            if (targetPos !== null) {
              const diff = targetPos - scrollPos;
              if (Math.abs(diff) < 0.002) {
                scrollPos = targetPos;
                targetPos = null;
              } else {
                scrollPos += diff * Math.min(1, dt * 8.5);
              }
            } else {
              const idleDrift = isHoveringCard ? 0 : 0.24 * speed;
              scrollPos += (idleDrift + velocity) * dt;
              velocity *= Math.pow(0.04, dt);
              if (Math.abs(velocity) < 0.001) velocity = 0;
            }
          }

          const spacing = getSpacing();
          let bestIdx = 0;
          let bestFocus = -1;

          for (let i = 0; i < n; i += 1) {
            let d = (i - scrollPos) % n;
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
            const opacity = Math.max(0.2, 1 - Math.max(0, absD - 1.75) * 0.36);

            const card = cards[i];
            card.style.setProperty("--focus", smoothFocus.toFixed(3));
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(Math.round(100 + smoothFocus * 100 - absD * 10));
            card.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(3)})`;
          }

          if (bestIdx !== activeIdx) {
            activeIdx = bestIdx;
            const item = PILLARS[bestIdx];
            if (capIndex) capIndex.textContent = item.index;
            if (capTitle) capTitle.textContent = `${item.name.toUpperCase()} · ${item.role.toUpperCase()}`;
            if (capDesc) capDesc.textContent = item.desc;
            if (capLink) capLink.href = item.href;
          }
        };

        const tick = (now) => {
          const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
          lastTime = now;
          renderPillars(dt);
          pillarsRafId = window.requestAnimationFrame(tick);
        };

        const startPillarsLoop = () => {
          if (pillarsRafId !== null) return;
          lastTime = performance.now();
          pillarsRafId = window.requestAnimationFrame(tick);
        };

        const stopPillarsLoop = () => {
          if (pillarsRafId !== null) {
            window.cancelAnimationFrame(pillarsRafId);
            pillarsRafId = null;
          }
        };

        document.addEventListener(
          "visibilitychange",
          () => {
            if (document.hidden) stopPillarsLoop();
            else startPillarsLoop();
          },
          { signal }
        );

        if (typeof ResizeObserver === "function") {
          const ro = new ResizeObserver(() => renderPillars(0));
          ro.observe(stage);
          observers.push(ro);
        }

        renderPillars(0);
        startPillarsLoop();
      }
    }

    // 8. Contact Page Live 3D Postcard & Interactive Star Rating
    const contactForm = document.getElementById("travel-dispatch-form");
    if (contactForm) {
      const nameIn = document.getElementById("visitorName");
      const stateIn = document.getElementById("destinationState");
      const topicIn = document.getElementById("inquiryTopic");
      const msgIn = document.getElementById("visitorMessage");
      const statusOut = document.getElementById("dispatch-status");

      const pvName = document.getElementById("postcard-from");
      const pvDest = document.getElementById("postcard-dest");
      const pvTopic = document.getElementById("postcard-topic");
      const pvMsg = document.getElementById("postcard-body");

      const syncPostcard = () => {
        if (pvName) pvName.textContent = nameIn?.value.trim() || "Traveler";
        if (pvDest) pvDest.textContent = stateIn?.value || "All of India";
        if (pvTopic) pvTopic.textContent = topicIn?.value || "Heritage Inquiry";
        if (pvMsg) {
          pvMsg.textContent =
            msgIn?.value.trim() ||
            "Planning a journey across India's monuments, textile looms, and regional kitchens.";
        }
      };

      [nameIn, stateIn, topicIn, msgIn].forEach((el) => {
        el?.addEventListener("input", syncPostcard, { signal });
        el?.addEventListener("change", syncPostcard, { signal });
      });

      contactForm.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          if (!contactForm.checkValidity()) {
            contactForm.classList.add("was-validated");
            return;
          }
          contactForm.classList.add("was-validated");
          const traveler = nameIn?.value.trim() || "Traveler";
          const dest = stateIn?.value || "Incredible India";
          if (statusOut) {
            statusOut.hidden = false;
            statusOut.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i>Dispatch prepared for <strong>${traveler}</strong> regarding <strong>${dest}</strong>. (Static site preview — no network transmission performed.)`;
          }
        },
        { signal }
      );

      contactForm.addEventListener(
        "reset",
        () => {
          contactForm.classList.remove("was-validated");
          if (statusOut) statusOut.hidden = true;
          window.setTimeout(syncPostcard, 10);
        },
        { signal }
      );
      syncPostcard();
    }

    const ratingWrap = document.getElementById("feedback-rating");
    const ratingInput = document.getElementById("feedback-rating-value");
    const feedbackForm = document.getElementById("feedback-form");
    const feedbackStatus = document.getElementById("feedback-status");

    if (ratingWrap && ratingInput) {
      const stars = Array.from(ratingWrap.querySelectorAll("[data-star]"));
      const paintStars = (val) => {
        stars.forEach((star) => {
          const sVal = Number(star.dataset.star);
          star.classList.toggle("is-lit", sVal <= val);
        });
      };

      stars.forEach((star) => {
        star.addEventListener(
          "click",
          () => {
            const val = Number(star.dataset.star);
            ratingInput.value = String(val);
            paintStars(val);
          },
          { signal }
        );
      });
      paintStars(Number(ratingInput.value || 5));
    }

    if (feedbackForm) {
      feedbackForm.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          if (feedbackStatus) {
            feedbackStatus.hidden = false;
            feedbackStatus.innerHTML = `<i class="fa-solid fa-feather-pointed me-2"></i>Thank you for recording your ${ratingInput?.value || 5}-star field note!`;
          }
          feedbackForm.reset();
        },
        { signal }
      );
    }

    // 8. Footer Newsletter Feedback
    document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
      const msg = form.querySelector("[data-newsletter-msg]");
      form.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          const email = form.querySelector("input[type='email']")?.value.trim();
          if (!email) return;
          if (msg) {
            msg.hidden = false;
            msg.textContent = `Subscribed ${email} to Field Notes.`;
          }
          form.reset();
        },
        { signal }
      );
    });

    window.addEventListener(
      "pagehide",
      () => {
        if (pillarsRafId !== null) {
          window.cancelAnimationFrame(pillarsRafId);
          pillarsRafId = null;
        }
        observers.forEach((obs) => obs.disconnect());
        abortController.abort();
      },
      { once: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFolio3D, { once: true });
  } else {
    initFolio3D();
  }
})();
