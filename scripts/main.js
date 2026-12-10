// Opening Greeting Preloader, Navigation, Theme Toggle, Interactive Dot Field & Expertise Stack
document.addEventListener('DOMContentLoaded', () => {
  initEditorialTheme();
  initIntroPreloader();
  initEditorialHeader();
  initMobileDrawer();
  initPendingAnchorFeedback();
  initInteractiveDotGrid();
  initExpertiseStack();
  initHowIDesignBook();
  initPhotographyClothesline();
  initCaseStudyShell();
});

function initIntroPreloader() {
  const preloader = document.getElementById('introPreloader');
  const wordEl = document.getElementById('introWord');
  const dotEl = document.getElementById('introDot');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!preloader || !wordEl || !dotEl || prefersReduced) {
    if (preloader) preloader.classList.add('is-hidden');
    document.body.classList.add('intro-done');
    return;
  }

  // Always plays on initial load and every refresh (no sessionStorage skip)
  const greetings = [
    { text: 'Hello', duration: 220, kannada: false },
    { text: 'ನಮಸ್ತೆ', duration: 320, kannada: true },
    { text: 'Bonjour', duration: 175, kannada: false },
    { text: 'Hola', duration: 175, kannada: false },
    { text: 'Olá', duration: 175, kannada: false },
    { text: 'Ciao', duration: 175, kannada: false }
  ];

  let idx = 0;

  function showNext() {
    if (idx >= greetings.length) {
      wordEl.classList.add('is-faded');
      dotEl.classList.add('is-visible');

      setTimeout(() => {
        dotEl.classList.add('is-expanding');
        preloader.classList.add('is-leaving');
        document.body.classList.add('intro-done');

        setTimeout(() => {
          preloader.classList.add('is-hidden');
        }, 650);
      }, 360);
      return;
    }

    const item = greetings[idx];
    wordEl.textContent = item.text;
    wordEl.classList.toggle('is-kannada', item.kannada);
    idx += 1;
    setTimeout(showNext, item.duration);
  }

  showNext();
}

function initEditorialTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!toggleBtn) return;

  const urlParams = new URLSearchParams(window.location.search);
  const paramTheme = urlParams.get('theme');
  const storedTheme = localStorage.getItem('pallavi_v2_theme');
  const initialTheme =
    paramTheme === 'dark' || paramTheme === 'light'
      ? paramTheme
      : storedTheme === 'dark'
        ? 'dark'
        : 'light';

  applyTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    root.classList.add('theme-transitioning');
    const isDark = root.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('pallavi_v2_theme', nextTheme);
    window.dispatchEvent(new CustomEvent('portfolio-theme-change'));
    setTimeout(() => root.classList.remove('theme-transitioning'), 420);
  });

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      toggleBtn.setAttribute('aria-pressed', 'true');
      toggleBtn.setAttribute('aria-label', 'Switch to light theme');
    } else {
      root.removeAttribute('data-theme');
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
    }
  }
}

function initEditorialHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const syncHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
  };

  const updateScrollState = () => {
    const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    if (scrollTop > 8) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  syncHeaderHeight();
  updateScrollState();
  requestAnimationFrame(updateScrollState);
  window.addEventListener('load', () => {
    syncHeaderHeight();
    updateScrollState();
    setTimeout(updateScrollState, 80);
  }, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(updateScrollState, 40), { passive: true });
  window.addEventListener('resize', syncHeaderHeight, { passive: true });
  window.addEventListener('scroll', updateScrollState, { passive: true });
}

function initMobileDrawer() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const header = document.getElementById('siteHeader');
  const menuLabel = document.getElementById('mobileMenuLabel');
  if (!menuBtn || !drawer) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-drawer-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  drawer.parentNode.insertBefore(backdrop, drawer);

  const setOpen = (open) => {
    if (header) {
      document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
      header.classList.toggle('is-menu-open', open);
    }
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    if (menuLabel) {
      menuLabel.textContent = open ? 'CLOSE' : 'MENU';
    }
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setOpen(!isOpen);
  });

  backdrop.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

function initPendingAnchorFeedback() {
  const noteEl = document.getElementById('heroAnchorNote');
  let hideTimer = null;

  document.querySelectorAll('a[data-pending-section]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetSelector = link.getAttribute('href');
      if (!targetSelector || !targetSelector.startsWith('#')) return;

      const targetEl = document.querySelector(targetSelector);
      if (targetEl) return;

      e.preventDefault();
      if (!noteEl) return;

      const sectionName = link.getAttribute('data-pending-section') || 'next';
      noteEl.textContent = `The ${sectionName} section will be connected in the upcoming build steps.`;
      noteEl.classList.add('is-visible');

      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        noteEl.classList.remove('is-visible');
      }, 3600);
    });
  });
}

/* ==========================================================================
   CURSOR-REACTIVE ARCHITECTURAL DOT FIELD (Movement-Only)
   Aligned 1:1 with the 48px CSS grid intersections across Hero & sections.
   Only appears while the cursor moves; zero stagnant resting animation.
   ========================================================================== */
function initInteractiveDotGrid() {
  const homeView = document.getElementById('homeView');
  const canvas = document.getElementById('heroDotCanvas');
  if (!homeView || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const GRID = 48; // Matches CSS background-size: 48px 48px
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;

  let hasPointer = false;
  let targetX = -9999;
  let targetY = -9999;
  let currentX = -9999;
  let currentY = -9999;
  let currentIntensity = 0;
  let targetIntensity = 0;
  let idleTimer = null;
  let rafId = null;

  function getPalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return isDark
      ? {
          line: 'rgba(222, 216, 208, 0.08)',
          baseDot: [222, 216, 208],
          baseAlpha: 0.18,
          accent: [124, 58, 237],
          halo: [124, 58, 237],
          haloAlpha: 0.36
        }
      : {
          line: 'rgba(222, 216, 208, 0.58)',
          baseDot: [119, 113, 109],
          baseAlpha: 0.22,
          accent: [124, 58, 237],
          halo: [124, 58, 237],
          haloAlpha: 0.22
        };
  }

  function resize() {
    width = Math.max(1, canvas.clientWidth || document.documentElement.clientWidth || window.innerWidth);
    height = Math.max(1, canvas.clientHeight || window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    if (homeView.classList.contains('hidden')) return;

    const palette = getPalette();
    const scrollOffsetY = -((window.scrollY || 0) % GRID);
    const cols = Math.ceil(width / GRID) + 1;
    const rows = Math.ceil(height / GRID) + 2;
    const activeRadius = 180;
    const strength = currentIntensity;

    // 1. Draw architectural 48x48 grid lines snapped to exact half-pixel centers
    ctx.beginPath();
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;

    for (let c = 0; c < cols; c++) {
      const gx = c * GRID + 0.5;
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
    }

    for (let r = 0; r < rows; r++) {
      const gy = Math.round(r * GRID + scrollOffsetY) + 0.5;
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
    }
    ctx.stroke();

    // 2. Draw dots strictly at the exact line intersections (gx, gy)
    for (let r = 0; r < rows; r++) {
      const gy = Math.round(r * GRID + scrollOffsetY) + 0.5;
      for (let c = 0; c < cols; c++) {
        const gx = c * GRID + 0.5;

        let eased = 0;
        if (strength > 0.005 && hasPointer) {
          const dx = gx - currentX;
          const dy = gy - currentY;
          const dist = Math.hypot(dx, dy);
          const t = Math.max(0, 1 - dist / activeRadius);
          eased = t * t * (3 - 2 * t) * strength;
        }

        const radius = 1.2 + eased * 2.55;
        const red = Math.round(palette.baseDot[0] + (palette.accent[0] - palette.baseDot[0]) * eased);
        const green = Math.round(palette.baseDot[1] + (palette.accent[1] - palette.baseDot[1]) * eased);
        const blue = Math.round(palette.baseDot[2] + (palette.accent[2] - palette.baseDot[2]) * eased);
        const alpha = palette.baseAlpha + (0.95 - palette.baseAlpha) * eased;

        if (eased > 0.35) {
          ctx.beginPath();
          ctx.arc(gx, gy, radius + 4.5 * eased, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${palette.halo[0]}, ${palette.halo[1]}, ${palette.halo[2]}, ${(eased * palette.haloAlpha * 0.75).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(gx, gy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    // Smooth purple focal indicator replacing the native cursor while moving
    if (strength > 0.01 && hasPointer) {
      ctx.beginPath();
      ctx.arc(currentX, currentY, 11 * strength, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${palette.halo[0]}, ${palette.halo[1]}, ${palette.halo[2]}, ${(0.45 * strength).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(currentX, currentY, 4 * strength, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${palette.accent[0]}, ${palette.accent[1]}, ${palette.accent[2]}, ${(0.95 * strength).toFixed(3)})`;
      ctx.fill();
    }
  }

  function step() {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    currentIntensity += (targetIntensity - currentIntensity) * 0.12;

    draw();

    const moving =
      Math.abs(targetX - currentX) > 0.25 ||
      Math.abs(targetY - currentY) > 0.25 ||
      Math.abs(targetIntensity - currentIntensity) > 0.008;

    if (moving || targetIntensity > 0) {
      rafId = requestAnimationFrame(step);
    } else {
      currentIntensity = 0;
      draw();
      rafId = null;
    }
  }

  function startLoop() {
    if (!rafId) {
      rafId = requestAnimationFrame(step);
    }
  }

  resize();

  if (!prefersReduced) {
    const onMove = (x, y) => {
      if (!hasPointer) {
        currentX = x;
        currentY = y;
        hasPointer = true;
      }

      targetX = x;
      targetY = y;
      targetIntensity = 1;

      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        targetIntensity = 0;
      }, 450);

      startLoop();
    };

    homeView.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'touch') return;
        onMove(e.clientX, e.clientY);
      },
      { passive: true }
    );

    homeView.addEventListener('pointerleave', () => {
      clearTimeout(idleTimer);
      targetIntensity = 0;
      startLoop();
    });
  }

  window.addEventListener('scroll', draw, { passive: true });
  window.addEventListener('resize', resize);
  window.addEventListener('portfolio-theme-change', () => draw());
}

/* ==========================================================================
   STICKY-STACKING EXPERTISE CARDS (Depth Scale & Overlap Animation)
   ========================================================================== */
function initExpertiseStack() {
  const deck = document.getElementById('expertiseDeck');
  if (!deck) return;

  const cards = Array.from(deck.querySelectorAll('.expertise-card'));
  if (cards.length < 2) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let ticking = false;

  function updateStack() {
    ticking = false;
    if (window.innerHeight <= 480) {
      cards.forEach((card) => {
        card.style.transform = '';
        card.style.opacity = '';
      });
      return;
    }

    cards.forEach((card, index) => {
      let overlapProgress = 0;

      // Measure how far subsequent cards have slid over this card
      for (let j = index + 1; j < cards.length; j++) {
        const nextCard = cards[j];
        const cardTop = parseFloat(getComputedStyle(card).top) || 100;
        const nextRect = nextCard.getBoundingClientRect();
        const cardHeight = card.offsetHeight || 320;
        const distance = nextRect.top - cardTop;

        if (distance < cardHeight) {
          const p = Math.min(1, Math.max(0, 1 - distance / cardHeight));
          overlapProgress += p * (j === index + 1 ? 1 : 0.45);
        }
      }

      const clamped = Math.min(1.6, overlapProgress);
      const scale = Math.max(0.9, 1 - clamped * 0.045);
      const opacity = Math.max(0.68, 1 - clamped * 0.16);

      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateStack);
    }
  }

  updateStack();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

/* ==========================================================================
   LAZY STYLE SUPPORT FOR PRESERVED #work/:id CASE STUDY ROUTES
   ========================================================================== */
function initCaseStudyShell() {
  let tailwindLoaded = false;

  const ensureCaseStudyStyles = () => {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#work/') || tailwindLoaded) return;
    tailwindLoaded = true;

    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    script.onload = () => {
      if (window.tailwind) {
        window.tailwind.config = {
          corePlugins: { preflight: false },
          theme: {
            extend: {
              fontFamily: {
                serif: ['var(--font-display)', 'Georgia', 'serif'],
                heading: ['var(--font-display)', 'Georgia', 'serif'],
                sans: ['var(--font-sans)', 'sans-serif']
              }
            }
          }
        };
      }
    };
    document.head.appendChild(script);
  };

  ensureCaseStudyStyles();
  window.addEventListener('hashchange', ensureCaseStudyStyles);
}

/* ==========================================================================
   FULL-BLEED CURVED CLOTHESLINE GALLERY (Matches Reference Motion)
   Each frame rides continuously along the quadratic wire curve and tilts
   with the wire tangent + a gentle breeze sway.
   ========================================================================== */
function initPhotographyClothesline() {
  const stage = document.getElementById('clotheslineStage');
  const track = document.getElementById('clotheslineTrack');
  if (!stage || !track) return;

  const cards = Array.from(track.querySelectorAll('.polaroid-slot'));
  const birds = Array.from(document.querySelectorAll('#clotheslineBirds .pixel-bird'));
  if (cards.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WIRE_TOP = 22; // Matches .clothesline-wire top: 22px
  const Y0 = 28;
  const Y1 = 112;
  const Y2 = 28;

  let stageWidth = 0;
  let cardWidth = 0;
  let slotStep = 0;
  let totalSpan = 0;
  let offset = 0;
  let isPaused = false;
  let rafId = null;
  let lastTs = 0;

  function evalWire(t) {
    const inv = 1 - t;
    const yLocal = inv * inv * Y0 + 2 * inv * t * Y1 + t * t * Y2;
    const dyDt = 2 * inv * (Y1 - Y0) + 2 * t * (Y2 - Y1);
    const angleRad = Math.atan2(dyDt, stageWidth || 1440);
    return {
      y: WIRE_TOP + yLocal,
      angleDeg: (angleRad * 180) / Math.PI
    };
  }

  function layout() {
    stageWidth = stage.clientWidth || window.innerWidth;
    cardWidth = cards[0].offsetWidth || 180;
    const minGap = stageWidth < 640 ? 22 : 34;
    slotStep = Math.max(cardWidth + minGap, (stageWidth + cardWidth * 1.4) / cards.length);
    totalSpan = slotStep * cards.length;

    // Position perched pixel birds directly on the curved wire
    birds.forEach((bird) => {
      const t = parseFloat(bird.getAttribute('data-wire-t')) || 0.25;
      const pt = evalWire(t);
      bird.style.left = `${(t * stageWidth).toFixed(1)}px`;
      bird.style.top = `${pt.y.toFixed(1)}px`;
    });

    render(0);
  }

  function render(timeMs) {
    const startBound = -cardWidth * 0.85;
    cards.forEach((card, i) => {
      const rawX = ((i * slotStep - offset) % totalSpan + totalSpan) % totalSpan;
      const xCenter = startBound + rawX;
      const t = xCenter / (stageWidth || 1);
      const { y, angleDeg } = evalWire(t);
      const sway = prefersReduced ? 0 : Math.sin(timeMs * 0.0016 + i * 1.35) * 1.1;
      const rot = angleDeg + sway;

      card.style.transform = `translate3d(${(xCenter - cardWidth / 2).toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    });
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(48, ts - lastTs);
    lastTs = ts;

    if (!isPaused && !prefersReduced) {
      offset = (offset + dt * 0.036) % totalSpan;
    }

    render(ts);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }
  }

  layout();

  if (!prefersReduced) {
    stage.addEventListener('mouseenter', () => { isPaused = true; });
    stage.addEventListener('mouseleave', () => { isPaused = false; });
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', layout, { passive: true });
}

/* ==========================================================================
   HOW I DESIGN — INTERACTIVE 3D PAGE-FLIP JOURNAL
   ========================================================================== */
function initHowIDesignBook() {
  const bookElement = document.getElementById('interactiveBookElement');
  if (!bookElement) return;

  const pages = Array.from(bookElement.querySelectorAll('.book-page'));
  const prevBtn = document.getElementById('bookPrevBtn');
  const nextBtn = document.getElementById('bookNextBtn');
  const pagerStatus = document.getElementById('bookPagerStatus');
  const coverOpenBtn = document.getElementById('coverOpenJournalBtn');
  const backReplayBtn = document.getElementById('backReplayJournalBtn');
  const bookWrapper = document.getElementById('designProcessBook');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MAX_SPREAD = 4; // 0 = Front Cover, 1 = 01-02, 2 = 03-04, 3 = 05-06, 4 = Back Cover (Thank You)
  let currentSpread = 0;
  let activeStage = 0; // 0 = Front Cover, 1..6 = Process steps, 7 = Back Cover

  function updateNavButtons() {
    const isMobile = window.innerWidth < 768;
    if (prevBtn) {
      prevBtn.disabled = isMobile ? activeStage === 0 : currentSpread === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = isMobile ? activeStage >= 7 : currentSpread >= MAX_SPREAD;
    }
    if (pagerStatus) {
      if (isMobile) {
        if (activeStage === 0) pagerStatus.textContent = 'COVER · 00 / 06';
        else if (activeStage >= 7) pagerStatus.textContent = 'THANK YOU';
        else pagerStatus.textContent = `STEP 0${activeStage} · 06`;
      } else {
        const labels = [
          'COVER · 00 / 06',
          'PAGE 01 — 02',
          'PAGE 03 — 04',
          'PAGE 05 — 06',
          'THANK YOU'
        ];
        pagerStatus.textContent = labels[currentSpread] || labels[0];
      }
    }
  }

  function setBookState(targetSpread, selectedStage = null) {
    currentSpread = Math.max(0, Math.min(targetSpread, MAX_SPREAD));

    if (selectedStage !== null) {
      activeStage = selectedStage;
    } else if (currentSpread === 0) {
      activeStage = 0;
    } else if (currentSpread === 1) {
      activeStage = 1;
    } else if (currentSpread === 2) {
      activeStage = 3;
    } else if (currentSpread === 3) {
      activeStage = 5;
    } else {
      activeStage = 7;
    }

    bookElement.style.transition = '';
    bookElement.style.transform = '';
    bookElement.setAttribute('data-active-stage', String(activeStage));

    bookElement.classList.remove('is-closed', 'is-open', 'is-back-closed');
    if (currentSpread === 0) {
      bookElement.classList.add('is-closed');
    } else if (currentSpread >= MAX_SPREAD) {
      bookElement.classList.add('is-back-closed');
    } else {
      bookElement.classList.add('is-open');
    }

    pages.forEach((page, idx) => {
      if (idx < currentSpread) {
        page.classList.add('flipped');
        page.style.zIndex = String(idx + 1);
      } else {
        page.classList.remove('flipped');
        page.style.zIndex = String(pages.length - idx);
      }
    });

    updateNavButtons();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        if (activeStage < 7) {
          const nextStage = activeStage === 0 ? 1 : activeStage + 1;
          setBookState(Math.ceil(nextStage / 2), nextStage);
        }
      } else if (currentSpread < MAX_SPREAD) {
        setBookState(currentSpread + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        if (activeStage > 0) {
          const prevStage = activeStage - 1;
          setBookState(Math.ceil(prevStage / 2), prevStage);
        }
      } else if (currentSpread > 0) {
        setBookState(currentSpread - 1);
      }
    });
  }

  if (coverOpenBtn) {
    coverOpenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setBookState(1, 1);
    });
  }

  if (backReplayBtn) {
    backReplayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setBookState(0, 0);
    });
  }

  pages.forEach((page, idx) => {
    page.addEventListener('click', (e) => {
      if (e.target.closest('#coverOpenJournalBtn') || e.target.closest('#backReplayJournalBtn')) return;
      if (window.innerWidth < 768) {
        if (activeStage < 7) {
          const nextStage = activeStage === 0 ? 1 : activeStage + 1;
          setBookState(Math.ceil(nextStage / 2), nextStage);
        } else {
          setBookState(0, 0);
        }
      } else if (page.classList.contains('flipped')) {
        setBookState(idx);
      } else if (currentSpread < MAX_SPREAD) {
        setBookState(Math.min(idx + 1, MAX_SPREAD));
      }
    });
  });

  if (bookWrapper) {
    bookWrapper.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentSpread < MAX_SPREAD) setBookState(currentSpread + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentSpread > 0) setBookState(currentSpread - 1);
      }
    });
  }

  // Mobile touch swipe gesture
  let touchStartX = 0;
  bookElement.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  bookElement.addEventListener('touchend', (e) => {
    if (window.innerWidth >= 768) return;
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) <= 40) return;

    if (diff < 0 && activeStage < 7) {
      const nextStage = activeStage === 0 ? 1 : activeStage + 1;
      setBookState(Math.ceil(nextStage / 2), nextStage);
    } else if (diff > 0 && activeStage > 0) {
      const prevStage = activeStage - 1;
      setBookState(Math.ceil(prevStage / 2), prevStage);
    }
  }, { passive: true });

  // Subtle 3D tilt when hovering the closed book on desktop
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  if (!prefersReducedMotion && !isTouch && bookWrapper) {
    let isHovering = false;
    let rafId = null;

    bookWrapper.addEventListener('mouseenter', () => {
      if (currentSpread === 0) {
        isHovering = true;
        bookElement.style.transition = 'transform 0.15s ease-out';
      }
    });

    bookWrapper.addEventListener('mousemove', (e) => {
      if (!isHovering || currentSpread !== 0) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = bookWrapper.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 3.5).toFixed(2);
        const rotateY = (x * 4.5).toFixed(2);
        bookElement.style.transform = `perspective(2200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
    });

    bookWrapper.addEventListener('mouseleave', () => {
      isHovering = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (currentSpread === 0) {
        bookElement.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        bookElement.style.transform = '';
      }
    });
  }

  window.addEventListener('resize', updateNavButtons, { passive: true });
  setBookState(0, 0);
}
