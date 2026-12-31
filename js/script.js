/**
 * ============================================================
 *   INTERAKSI & EFEK ROMANTIS
 *   - Amplop pembuka dengan segel lilin emas
 *   - Navigasi multi-halaman halus (Beranda, Galeri, Surat, Kata)
 *   - Hujan kelopak mawar & kilauan emas di Canvas
 *   - Penghitung waktu bersama (real-time)
 *   - Galeri filter & Lightbox
 *   - Kartu flip alasan sayang & carousel kutipan
 *   - Kejutan kupon cinta + burst mawar & hati
 *   - Music Box melodi romantis (Web Audio API) / MP3 custom
 * ============================================================
 */

(() => {
  "use strict";

  const C = LOVE_CONFIG;

  /* ------------------------------------------------------------
     1. POPULATE CONTENT FROM data.js
     ------------------------------------------------------------ */
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("nav-brand", C.coupleTitle);
  setText("peek-date", `Untuk ${C.partnerName}`);
  setText("hero-eyebrow", C.heroEyebrow);
  setText("hero-my-name", C.myName);
  setText("hero-partner-name", C.partnerName);
  setText("hero-subtitle", C.heroSubtitle);
  setText("spotlight-caption", C.spotlightCaption);
  setText("spotlight-quote", C.spotlightQuote);
  setText("hero-date-chip", C.dateDisplayText);
  setText("footer-names", C.coupleTitle);

  const spotlightImg = document.getElementById("spotlight-img");
  if (spotlightImg) spotlightImg.src = C.spotlightPhoto;

  // Populate Love Letter
  setText("letter-greeting", C.letter.greeting);
  setText("letter-closing", C.letter.closing);
  setText("letter-signature", C.letter.signature);

  const letterBody = document.getElementById("letter-body");
  if (letterBody) {
    letterBody.innerHTML = C.letter.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
  }

  // Populate Reasons Flip Cards
  const iconSvg = (type) => {
    const paths = {
      rose: '<circle cx="12" cy="10" r="5" fill="#f792a9"/><circle cx="12" cy="10" r="2.6" fill="#87122a"/><path d="M12 15v6M12 18c-2 0-3.5-1.2-3.5-2.5M12 17c2 0 3.5-1.2 3.5-2.5" stroke="#fbe5be" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
      heart: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#fbe5be"/>',
      sparkle: '<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" fill="#fbe5be"/>',
      letter: '<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="#fbe5be"/>',
      ribbon: '<path d="M12 13c2.5 0 4.5-2 4.5-4.5S14.5 4 12 4 7.5 6 7.5 8.5 9.5 13 12 13zm-5 8l3-7h4l3 7-5-2.5L7 21z" fill="#fbe5be"/>',
      infinity: '<path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.66 9.17 8.15c-.97-.97-2.33-1.53-3.77-1.53C2.42 6.62 0 9.04 0 12s2.42 5.38 5.4 5.38c1.44 0 2.8-.56 3.77-1.53L12 13.34l2.83 2.51c.97.97 2.33 1.53 3.77 1.53 2.98 0 5.4-2.42 5.4-5.38s-2.42-5.38-5.4-5.38zM5.4 15.38c-1.86 0-3.4-1.52-3.4-3.38s1.54-3.38 3.4-3.38c.9 0 1.76.35 2.4.99L10.5 12l-2.7 2.39c-.64.64-1.5.99-2.4.99zm13.2 0c-.9 0-1.76-.35-2.4-.99L13.5 12l2.7-2.39c.64-.64 1.5-.99 2.4-.99 1.86 0 3.4 1.52 3.4 3.38s-1.54 3.38-3.4 3.38z" fill="#fbe5be"/>',
    };
    return `<svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">${paths[type] || paths.heart}</svg>`;
  };

  const reasonsGrid = document.getElementById("reasons-grid");
  if (reasonsGrid) {
    reasonsGrid.innerHTML = C.reasons
      .map(
        (r) => `
        <div class="flip-card" role="button" tabindex="0" aria-label="${escapeHtml(r.front)}: klik untuk membuka">
          <div class="flip-inner">
            <div class="flip-face flip-front">
              ${iconSvg(r.icon)}
              <div class="badge-num">${escapeHtml(r.front)}</div>
              <small>Ketuk untuk membuka</small>
            </div>
            <div class="flip-face flip-back">
              <h4>${escapeHtml(r.title)}</h4>
              <p>${escapeHtml(r.text)}</p>
            </div>
          </div>
        </div>`
      )
      .join("");

    reasonsGrid.querySelectorAll(".flip-card").forEach((card) => {
      const toggle = () => {
        card.classList.toggle("flipped");
        const rect = card.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  // Populate Coupons
  const couponList = document.getElementById("coupon-list");
  if (couponList) {
    couponList.innerHTML = C.coupons
      .map(
        (cp) => `
        <div class="coupon-card">
          <strong>♥ ${escapeHtml(cp.title)}</strong>
          <span>${escapeHtml(cp.note)}</span>
        </div>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------
     2. FALLING ROSE PETALS & GOLDEN SPARKLES CANVAS
     ------------------------------------------------------------ */
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const petals = [];
  const bursts = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const petalPalette = ["#d1284a", "#e6395a", "#a61634", "#f57692", "#ff9cb2", "#8a0e29"];

  function createPetal(randomY = false) {
    const isSparkle = Math.random() < 0.24;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -24 - Math.random() * 80,
      size: isSparkle ? 1.8 + Math.random() * 2.4 : 7 + Math.random() * 8,
      speedY: isSparkle ? 0.35 + Math.random() * 0.55 : 0.7 + Math.random() * 1.15,
      speedX: (Math.random() - 0.5) * 0.65,
      swayAmp: 0.4 + Math.random() * 1.1,
      swayFreq: 0.008 + Math.random() * 0.015,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      color: isSparkle ? "#fbe5be" : petalPalette[Math.floor(Math.random() * petalPalette.length)],
      opacity: isSparkle ? 0.45 + Math.random() * 0.45 : 0.52 + Math.random() * 0.38,
      isSparkle,
      phase: Math.random() * 1000,
    };
  }

  const petalCount = window.innerWidth < 640 ? 28 : 48;
  for (let i = 0; i < petalCount; i++) {
    petals.push(createPetal(true));
  }

  function spawnBurst(originX, originY, count = 24) {
    const types = ["petal", "heart", "sparkle"];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 2.6 + Math.random() * 5.8;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.4,
        gravity: 0.11 + Math.random() * 0.05,
        size: 6 + Math.random() * 8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.15,
        alpha: 1,
        life: 65 + Math.random() * 45,
        type: types[Math.floor(Math.random() * types.length)],
        color: i % 4 === 0 ? "#fbe5be" : petalPalette[Math.floor(Math.random() * petalPalette.length)],
      });
    }
  }

  function drawHeartShape(x, y, s, color, alpha, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(s * 0.5, -s * 0.25, s * 1.1, s * 0.25, 0, s);
    ctx.bezierCurveTo(-s * 1.1, s * 0.25, -s * 0.5, -s * 0.25, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawPetalShape(x, y, s, color, alpha, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.58, s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Ambient falling rose petals & golden sparkles
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.phase += 1;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.phase * p.swayFreq) * p.swayAmp;
      p.angle += p.spin;

      if (p.isSparkle) {
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(p.phase * 0.04));
        ctx.save();
        ctx.globalAlpha = p.opacity * twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        drawPetalShape(p.x, p.y, p.size, p.color, p.opacity, p.angle);
      }

      if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
        petals[i] = createPetal(false);
      }
    }

    // Burst particles
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.angle += b.spin;
      b.life -= 1;
      b.alpha = Math.max(0, b.life / 90);

      if (b.type === "heart") {
        drawHeartShape(b.x, b.y, b.size, b.color, b.alpha, b.angle);
      } else if (b.type === "sparkle") {
        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = "#fbe5be";
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        drawPetalShape(b.x, b.y, b.size, b.color, b.alpha, b.angle);
      }

      if (b.life <= 0) {
        bursts.splice(i, 1);
      }
    }

    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  /* ------------------------------------------------------------
     3. ENVELOPE OPENING CURTAIN
     ------------------------------------------------------------ */
  const curtain = document.getElementById("envelope-curtain");
  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const openBtn = document.getElementById("open-envelope-btn");
  let isOpening = false;

  function openEnvelope() {
    if (isOpening || !curtain) return;
    isOpening = true;
    envelopeWrapper.classList.add("opening");
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 46);

    // Start soft romantic melody on user interaction
    startMusic();

    setTimeout(() => {
      curtain.classList.add("opened");
      document.body.classList.remove("locked");
      spawnBurst(window.innerWidth * 0.25, window.innerHeight * 0.25, 22);
      spawnBurst(window.innerWidth * 0.75, window.innerHeight * 0.25, 22);
    }, 850);
  }

  envelopeWrapper?.addEventListener("click", openEnvelope);
  openBtn?.addEventListener("click", openEnvelope);
  envelopeWrapper?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  /* ------------------------------------------------------------
     4. MULTI-PAGE NAVIGATION (HASH ROUTING)
     ------------------------------------------------------------ */
  const pages = ["beranda", "galeri", "surat", "kata"];

  function navigateTo(pageKey) {
    const target = pages.includes(pageKey) ? pageKey : "beranda";
    pages.forEach((p) => {
      const sec = document.getElementById(`page-${p}`);
      if (sec) sec.classList.toggle("active", p === target);
    });
    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === target);
    });
    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(el.dataset.nav);
    });
  });

  const initialHash = window.location.hash.replace("#", "");
  if (pages.includes(initialHash)) {
    navigateTo(initialHash);
  }

  /* ------------------------------------------------------------
     5. GALLERY ALBUM CARDS, SECTION VIEW & LIGHTBOX
     ------------------------------------------------------------ */
  const galleryAlbums = document.getElementById("gallery-albums");
  const gallerySectionBar = document.getElementById("gallery-section-bar");
  const gallerySectionTabs = document.getElementById("gallery-section-tabs");
  const galleryGrid = document.getElementById("gallery-grid");
  const gallerySubtitle = document.getElementById("galeri-subtitle");
  const galleryBackBtn = document.getElementById("gallery-back-btn");

  let activeSectionId = null;
  let currentFilteredList = [...C.gallery];
  let activeLightboxIndex = 0;

  function renderAlbumCards() {
    if (!galleryAlbums || !Array.isArray(C.gallerySections)) return;
    galleryAlbums.innerHTML = C.gallerySections
      .map((sec) => {
        const count = C.gallery.filter((item) => item.section === sec.id).length;
        return `
        <button class="album-card" type="button" data-section="${escapeHtml(sec.id)}">
          <div class="album-cover-wrap">
            <img src="${escapeHtml(sec.cover)}" alt="${escapeHtml(sec.title)}" loading="lazy" style="object-position:${escapeHtml(sec.coverPosition || "48% 35%")}" />
          </div>
          <span class="album-badge">${escapeHtml(sec.badge)}</span>
          <h3 class="album-title">${escapeHtml(sec.title)}</h3>
          <span class="album-count">Buka ${count} Foto →</span>
        </button>`;
      })
      .join("");

    galleryAlbums.querySelectorAll(".album-card").forEach((card) => {
      card.addEventListener("click", () => {
        openGallerySection(card.dataset.section);
      });
    });
  }

  function renderSectionTabs() {
    if (!gallerySectionTabs || !Array.isArray(C.gallerySections)) return;
    gallerySectionTabs.innerHTML = C.gallerySections
      .map(
        (sec) => `
        <button class="filter-btn${sec.id === activeSectionId ? " active" : ""}" type="button" data-section="${escapeHtml(sec.id)}">
          ${escapeHtml(sec.badge)}
        </button>`
      )
      .join("");

    gallerySectionTabs.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openGallerySection(btn.dataset.section);
      });
    });
  }

  function openGallerySection(sectionId) {
    const sec = C.gallerySections.find((s) => s.id === sectionId);
    if (!sec) return;
    activeSectionId = sectionId;
    currentFilteredList = C.gallery.filter((item) => item.section === sectionId);

    if (galleryAlbums) galleryAlbums.hidden = true;
    if (gallerySectionBar) gallerySectionBar.hidden = false;
    if (galleryGrid) galleryGrid.hidden = false;
    if (gallerySubtitle) {
      gallerySubtitle.textContent = `${sec.badge}: ${sec.title} — klik foto untuk melihat lebih dekat.`;
    }

    renderSectionTabs();

    if (!galleryGrid) return;
    galleryGrid.innerHTML = currentFilteredList
      .map(
        (item, idx) => `
        <figure class="gallery-polaroid" style="--rot:${item.rotate || "0deg"}" data-idx="${idx}">
          <div class="gallery-img-wrap">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" style="object-position:${escapeHtml(item.position || "48% 35%")}" />
          </div>
        </figure>`
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-polaroid").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(Number(card.dataset.idx));
      });
    });
  }

  function showAllAlbums() {
    activeSectionId = null;
    if (galleryAlbums) galleryAlbums.hidden = false;
    if (gallerySectionBar) gallerySectionBar.hidden = true;
    if (galleryGrid) galleryGrid.hidden = true;
    if (gallerySubtitle) {
      gallerySubtitle.textContent = "Pilih salah satu kartu di bawah ini untuk membuka foto-foto kita per bagian.";
    }
  }

  renderAlbumCards();
  showAllAlbums();
  galleryBackBtn?.addEventListener("click", showAllAlbums);

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");

  function showLightboxItem(index) {
    if (!currentFilteredList.length) return;
    activeLightboxIndex = (index + currentFilteredList.length) % currentFilteredList.length;
    const item = currentFilteredList[activeLightboxIndex];
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.title;
    }
    setText("lb-date", "");
    setText("lb-title", "");
    setText("lb-caption", "");
  }

  function openLightbox(idx) {
    showLightboxItem(idx);
    lightbox?.classList.add("open");
  }

  function closeLightbox() {
    lightbox?.classList.remove("open");
  }

  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => showLightboxItem(activeLightboxIndex - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => showLightboxItem(activeLightboxIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeSurprise();
    }
    if (lightbox?.classList.contains("open")) {
      if (e.key === "ArrowLeft") showLightboxItem(activeLightboxIndex - 1);
      if (e.key === "ArrowRight") showLightboxItem(activeLightboxIndex + 1);
    }
  });

  /* ------------------------------------------------------------
     7. ROMANTIC QUOTE CAROUSEL
     ------------------------------------------------------------ */
  let quoteIdx = 0;
  const quoteDisplay = document.getElementById("quote-display");

  function showQuote(idx) {
    if (!quoteDisplay || !C.quotes.length) return;
    quoteIdx = (idx + C.quotes.length) % C.quotes.length;
    quoteDisplay.style.opacity = "0";
    setTimeout(() => {
      quoteDisplay.textContent = C.quotes[quoteIdx];
      quoteDisplay.style.opacity = "1";
    }, 180);
  }
  showQuote(0);

  document.getElementById("prev-quote-btn")?.addEventListener("click", () => showQuote(quoteIdx - 1));
  document.getElementById("next-quote-btn")?.addEventListener("click", () => {
    showQuote(quoteIdx + 1);
    const r = document.getElementById("next-quote-btn").getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top, 8);
  });

  /* ------------------------------------------------------------
     8. SURPRISE MODAL & ROSE SHOWER
     ------------------------------------------------------------ */
  const surpriseModal = document.getElementById("surprise-modal");

  function openSurprise() {
    surpriseModal?.classList.add("open");
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.4, 55);
    spawnBurst(window.innerWidth * 0.2, window.innerHeight * 0.5, 25);
    spawnBurst(window.innerWidth * 0.8, window.innerHeight * 0.5, 25);
  }

  function closeSurprise() {
    surpriseModal?.classList.remove("open");
  }

  document.getElementById("open-surprise-btn")?.addEventListener("click", openSurprise);
  document.getElementById("surprise-close")?.addEventListener("click", closeSurprise);
  document.getElementById("surprise-shower-btn")?.addEventListener("click", () => {
    spawnBurst(window.innerWidth * 0.3, window.innerHeight * 0.35, 36);
    spawnBurst(window.innerWidth * 0.7, window.innerHeight * 0.35, 36);
  });
  surpriseModal?.addEventListener("click", (e) => {
    if (e.target === surpriseModal) closeSurprise();
  });

  document.getElementById("burst-from-letter-btn")?.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top, 42);
  });

  /* ------------------------------------------------------------
     9. SUBTLE HEART CLICK SPARKLE
     ------------------------------------------------------------ */
  const floatingSymbols = ["❤", "♥", "❀", "✿", "✨"];
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, .flip-card, .gallery-polaroid, .envelope-wrapper")) return;
    const span = document.createElement("span");
    span.className = "click-heart";
    span.textContent = floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];
    span.style.left = `${e.clientX}px`;
    span.style.top = `${e.clientY}px`;
    span.style.color = Math.random() > 0.3 ? "#f792a9" : "#fbe5be";
    span.style.setProperty("--dx", `${(Math.random() - 0.5) * 60}px`);
    span.style.setProperty("--rot", `${(Math.random() - 0.5) * 40}deg`);
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 1100);
  });

  /* ------------------------------------------------------------
     10. MUSIC PLAYER: COMING UP ROSES (YOUTUBE) / MP3 / MUSIC BOX
     ------------------------------------------------------------ */
  const musicFab = document.getElementById("music-fab");
  const musicLabel = document.getElementById("music-label");
  const customAudio = document.getElementById("custom-audio");
  const songLabel = C.songLabel || "Melodi";

  let isPlaying = false;
  let audioCtx = null;
  let musicTimer = null;
  let noteStep = 0;

  let ytPlayer = null;
  let ytReady = false;
  let ytFailed = false;
  let pendingYtPlay = false;

  const useYouTube =
    !C.customAudioFile &&
    Boolean(C.youtubeVideoId) &&
    window.location.protocol !== "file:";

  if (musicLabel) {
    musicLabel.textContent = useYouTube ? `Putar ${songLabel}` : "Putar Melodi";
  }

  if (useYouTube) {
    window.onYouTubeIframeAPIReady = () => {
      if (!window.YT || !window.YT.Player) {
        ytFailed = true;
        if (pendingYtPlay) startMusicBox();
        return;
      }
      ytPlayer = new window.YT.Player("yt-player", {
        width: "200",
        height: "120",
        videoId: C.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: C.youtubeVideoId,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            ytReady = true;
            ytPlayer.setVolume(75);
            if (pendingYtPlay && isPlaying) {
              pendingYtPlay = false;
              ytPlayer.playVideo();
            }
          },
          onStateChange: (ev) => {
            if (ev.data === window.YT.PlayerState.ENDED && isPlaying) {
              ytPlayer.seekTo(0);
              ytPlayer.playVideo();
            }
          },
          onError: () => {
            ytFailed = true;
            pendingYtPlay = false;
            if (isPlaying) {
              startMusicBox();
              if (musicLabel) musicLabel.textContent = "Jeda Melodi";
            }
          },
        },
      });
    };

    const ytTag = document.createElement("script");
    ytTag.src = "https://www.youtube.com/iframe_api";
    ytTag.async = true;
    ytTag.onerror = () => {
      ytFailed = true;
      if (isPlaying) startMusicBox();
    };
    document.head.appendChild(ytTag);
  }

  // Sweet gentle waltz music-box notes (Hz) as offline/fallback
  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.0, 698.46,
    523.25, 659.25, 783.99, 1046.5,
    987.77, 880.0, 783.99, 659.25,
    698.46, 880.0, 1046.5, 880.0,
    659.25, 783.99, 987.77, 783.99,
    587.33, 659.25, 783.99, 698.46,
    659.25, 587.33, 523.25, 0,
  ];

  function playMusicBoxNote(freq) {
    if (!audioCtx || !freq) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.4);
    osc2.stop(now + 1.4);
  }

  function startMusicBox() {
    if (musicTimer) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      playMusicBoxNote(melody[noteStep % melody.length]);
      noteStep += 1;
      musicTimer = setInterval(() => {
        playMusicBoxNote(melody[noteStep % melody.length]);
        noteStep += 1;
      }, 560);
    } catch {
      return;
    }
  }

  function startMusic() {
    if (isPlaying) return;
    isPlaying = true;
    musicFab?.classList.add("playing");

    if (C.customAudioFile) {
      customAudio.src = C.customAudioFile;
      customAudio.play().catch(() => {});
      if (musicLabel) musicLabel.textContent = `${songLabel} · Jeda`;
    } else if (useYouTube && !ytFailed) {
      if (ytReady && ytPlayer) {
        ytPlayer.playVideo();
      } else {
        pendingYtPlay = true;
      }
      if (musicLabel) musicLabel.textContent = `${songLabel} · Jeda`;
    } else {
      startMusicBox();
      if (musicLabel) musicLabel.textContent = "Jeda Melodi";
    }
  }

  function stopMusic() {
    isPlaying = false;
    pendingYtPlay = false;
    musicFab?.classList.remove("playing");

    if (C.customAudioFile) {
      customAudio.pause();
    }
    if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
      ytPlayer.pauseVideo();
    }
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (musicLabel) {
      musicLabel.textContent =
        useYouTube && !ytFailed ? `Putar ${songLabel}` : "Putar Melodi";
    }
  }

  musicFab?.addEventListener("click", () => {
    if (isPlaying) stopMusic();
    else startMusic();
  });
})();
