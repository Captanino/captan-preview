/* ==========================================================================
   CAPTAN — Editorial Design System v2.0 Interaction Controller
   Aceternity Patterns: Floating Navbar, Text Generate, Proximity Glowing
   Effect, Apple Cards Carousel, 3D Card Effect, Sticky Scroll Reveal,
   12 Clean Vector SVG Blueprint Schematics & Live Studio Integration
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFloatingNavbar();
  initMobileMenu();
  initTextGenerate();
  initScrollReveals();
  initGlowingEffect();
  initBeforeAfterSlider();
  initAppleCarousel();
  init3DCards();
  initStickyScrollReveal();
  initDistinctCatalog();
  initPricingHooks();
  initFaqAccordion();
  initContactForm();
  initStudioDeepLink();
});

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* --------------------------------------------------------------------------
   1. ACETERNITY FLOATING NAVBAR (Hide on Scroll Down, Reveal on Scroll Up)
   -------------------------------------------------------------------------- */
function initFloatingNavbar() {
  const navWrap = document.getElementById('navWrap');
  const navbar = document.getElementById('navbar');
  const drawer = document.getElementById('mobileDrawer');
  if (!navWrap || !navbar) return;

  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 36);

    const drawerOpen = drawer && drawer.classList.contains('open');
    if (drawerOpen || y <= 80) {
      navWrap.classList.remove('is-hidden');
    } else if (y > lastY + 8 && y > 160) {
      navWrap.classList.add('is-hidden');
    } else if (y < lastY - 6) {
      navWrap.classList.remove('is-hidden');
    }
    lastY = y;
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   2. RESPONSIVE MOBILE / TABLET DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  };

  toggle.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('open'));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. ACETERNITY TEXT GENERATE EFFECT (Hero Headline)
   -------------------------------------------------------------------------- */
function initTextGenerate() {
  const targets = document.querySelectorAll('[data-text-generate]');
  if (!targets.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  targets.forEach((el) => {
    const words = [];
    const wrapTextNodes = (parent) => {
      Array.from(parent.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const parts = node.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = reduced ? 'tg-word is-in' : 'tg-word';
              span.textContent = part;
              frag.appendChild(span);
              words.push(span);
            }
          });
          parent.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
          wrapTextNodes(node);
        }
      });
    };

    wrapTextNodes(el);
    if (!reduced) {
      words.forEach((w, idx) => {
        setTimeout(() => w.classList.add('is-in'), 80 + idx * 55);
      });
    }
  });
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEALS
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach((n) => n.setAttribute('data-reveal', 'visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );
  nodes.forEach((n) => observer.observe(n));
}

/* --------------------------------------------------------------------------
   5. ACETERNITY PROXIMITY GLOWING EFFECT (Border Light Across Neighboring Cards)
   -------------------------------------------------------------------------- */
function bindGlowGroups(root = document) {
  root.querySelectorAll('[data-glow-group]').forEach((group) => {
    if (group.dataset.glowBound === '1') return;
    group.dataset.glowBound = '1';
    const cards = Array.from(group.querySelectorAll('[data-glow-card]'));
    if (!cards.length) return;

    group.addEventListener('pointermove', (e) => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--glow-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--glow-y', `${(e.clientY - rect.top).toFixed(1)}px`);
        card.style.setProperty('--glow-active', '1');
      });
    });

    group.addEventListener('pointerleave', () => {
      cards.forEach((card) => {
        card.style.setProperty('--glow-active', '0');
      });
    });
  });
}

function initGlowingEffect() {
  bindGlowGroups(document);
  window.bindGlowGroups = bindGlowGroups;
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE BEFORE / AFTER SLIDER
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const stage = document.getElementById('compareStage');
  const range = document.getElementById('compareRange');
  if (!stage || !range) return;

  const updateSplit = (val) => {
    const clamped = Math.max(10, Math.min(90, Number(val)));
    stage.style.setProperty('--split', `${clamped}%`);
  };
  updateSplit(range.value);
  range.addEventListener('input', (e) => updateSplit(e.target.value));
}

/* --------------------------------------------------------------------------
   7. ACETERNITY APPLE CARDS CAROUSEL (#referenzen)
   -------------------------------------------------------------------------- */
function initAppleCarousel() {
  const track = document.getElementById('appleCarouselTrack');
  const prevBtn = document.getElementById('applePrev');
  const nextBtn = document.getElementById('appleNext');
  if (!track) return;

  const stepSize = () => Math.min(430, Math.max(300, track.clientWidth * 0.72));
  prevBtn?.addEventListener('click', () => {
    track.scrollBy({ left: -stepSize(), behavior: 'smooth' });
  });
  nextBtn?.addEventListener('click', () => {
    track.scrollBy({ left: stepSize(), behavior: 'smooth' });
  });

  track.querySelectorAll('[data-video-card]').forEach((card) => {
    const video = card.querySelector('video');
    if (!video) return;

    card.addEventListener('pointerenter', () => {
      card.classList.add('is-playing');
      video.play().catch(() => {});
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-playing');
      video.pause();
      video.currentTime = 0;
    });
  });
}

/* --------------------------------------------------------------------------
   8. ACETERNITY 3D CARD EFFECT (#projekte Konzept-Studien)
   -------------------------------------------------------------------------- */
function init3DCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-3d-card]').forEach((card) => {
    const inner = card.querySelector('.study-card-inner');
    const lifts = card.querySelectorAll('[data-3d-lift]');
    if (!inner) return;

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      inner.style.setProperty('--rx', `${((0.5 - py) * 10).toFixed(2)}deg`);
      inner.style.setProperty('--ry', `${((px - 0.5) * 10).toFixed(2)}deg`);
      lifts.forEach((el) => {
        el.style.transform = `translateZ(${el.getAttribute('data-3d-lift') || 18}px)`;
      });
    });

    card.addEventListener('pointerleave', () => {
      inner.style.setProperty('--rx', '0deg');
      inner.style.setProperty('--ry', '0deg');
      lifts.forEach((el) => {
        el.style.transform = 'translateZ(0px)';
      });
    });
  });
}

/* --------------------------------------------------------------------------
   9. ACETERNITY STICKY SCROLL REVEAL (#prozess)
   -------------------------------------------------------------------------- */
function initStickyScrollReveal() {
  const steps = Array.from(document.querySelectorAll('.sticky-step[data-sticky-step]'));
  const stage = document.getElementById('stickyProcessStage');
  if (!steps.length || !stage) return;

  const panels = Array.from(stage.querySelectorAll('.sticky-panel'));

  const activate = (idx) => {
    const targetIdx = String(idx);
    stage.dataset.activeStep = targetIdx;
    steps.forEach((s) => s.classList.toggle('is-active', s.dataset.stickyStep === targetIdx));
    panels.forEach((p, i) => p.classList.toggle('is-visible', String(i) === targetIdx));
  };

  steps.forEach((step) => {
    step.addEventListener('click', () => activate(step.dataset.stickyStep));
    step.addEventListener('pointerenter', () => activate(step.dataset.stickyStep));
  });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activate(entry.target.dataset.stickyStep);
          }
        });
      },
      { rootMargin: '-30% 0px -42% 0px', threshold: 0.25 }
    );
    steps.forEach((s) => obs.observe(s));
  }
}

/* --------------------------------------------------------------------------
   10. 12 CLEAN VECTOR SVG WEBPAGE SCHEMATICS (ZERO MICRO-TEXT SOUP)
   -------------------------------------------------------------------------- */
function getArchType(item, idx) {
  if (item.category === 'Gastronomie & Food') return idx % 2 === 0 ? 3 : 6;
  if (item.category === 'Gesundheit & Praxis') return idx % 2 === 0 ? 5 : 0;
  if (item.category === 'Kfz & Mobilität') return idx % 2 === 0 ? 8 : 1;
  if (item.category === 'Beratung & Recht') return idx % 2 === 0 ? 7 : 2;
  if (item.category === 'Einzelhandel & Lokal') return idx % 2 === 0 ? 9 : 6;
  if (item.category === 'Beauty & Studio') return idx % 2 === 0 ? 6 : 11;
  if (item.category === 'Handwerk & Bau') return [4, 11, 0, 2][idx % 4];
  return [10, 1, 2, 0][idx % 4];
}

function renderBlueprintSchematicSVG(item, idx) {
  const arch = getArchType(item, idx);
  const bg = item.bg || '#111114';
  const surf = item.surface || '#18181B';
  const ink = item.ink || '#FAFAFA';
  const acc = item.accent || '#2563EB';
  const isLight = bg.toUpperCase().startsWith('#F') || bg.toUpperCase().startsWith('#E') || bg.toUpperCase().startsWith('#W');
  const hairline = isLight ? 'rgba(9,9,11,0.10)' : 'rgba(255,255,255,0.12)';
  const muted = isLight ? 'rgba(9,9,11,0.22)' : 'rgba(255,255,255,0.26)';
  const faint = isLight ? 'rgba(9,9,11,0.10)' : 'rgba(255,255,255,0.10)';

  const chrome = `
    <rect width="320" height="168" rx="8" fill="${bg}" />
    <line x1="0" y1="22" x2="320" y2="22" stroke="${hairline}" />
    <circle cx="14" cy="11" r="2.6" fill="${muted}" />
    <circle cx="24" cy="11" r="2.6" fill="${muted}" />
    <circle cx="34" cy="11" r="2.6" fill="${muted}" />
    <rect x="254" y="7" width="52" height="8" rx="4" fill="${acc}" fill-opacity="0.22" />
    <rect x="262" y="9.5" width="36" height="3" rx="1.5" fill="${acc}" />`;

  switch (arch) {
    case 0: // Split-Hero + Floating Stat Card
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="42" width="44" height="5" rx="2.5" fill="${acc}" />
        <rect x="18" y="56" width="132" height="11" rx="3" fill="${ink}" fill-opacity="0.92" />
        <rect x="18" y="74" width="108" height="11" rx="3" fill="${ink}" fill-opacity="0.82" />
        <rect x="18" y="94" width="124" height="5" rx="2" fill="${muted}" />
        <rect x="18" y="105" width="96" height="5" rx="2" fill="${faint}" />
        <rect x="18" y="124" width="68" height="18" rx="5" fill="${acc}" />
        <rect x="172" y="40" width="130" height="106" rx="8" fill="${surf}" stroke="${hairline}" />
        <rect x="186" y="54" width="46" height="6" rx="2" fill="${acc}" />
        <rect x="186" y="70" width="100" height="14" rx="4" fill="${faint}" />
        <rect x="186" y="92" width="100" height="14" rx="4" fill="${faint}" />
        <rect x="186" y="114" width="76" height="16" rx="4" fill="${ink}" fill-opacity="0.14" />
      </svg>`;

    case 1: // Centered Dark Flagship + Spotlight Orb
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <ellipse cx="160" cy="72" rx="92" ry="42" fill="${acc}" fill-opacity="0.14" />
        <rect x="118" y="40" width="84" height="10" rx="5" fill="${surf}" stroke="${acc}" stroke-opacity="0.45" />
        <rect x="64" y="62" width="192" height="13" rx="3" fill="${ink}" fill-opacity="0.92" />
        <rect x="94" y="82" width="132" height="7" rx="2" fill="${muted}" />
        <rect x="108" y="102" width="54" height="16" rx="5" fill="${acc}" />
        <rect x="168" y="102" width="44" height="16" rx="5" stroke="${hairline}" />
        <line x1="24" y1="134" x2="296" y2="134" stroke="${hairline}" />
        <rect x="44" y="144" width="44" height="6" rx="2" fill="${muted}" />
        <rect x="138" y="144" width="44" height="6" rx="2" fill="${muted}" />
        <rect x="232" y="144" width="44" height="6" rx="2" fill="${muted}" />
      </svg>`;

    case 2: // Asymmetric 4-Tile Bento Grid
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="174" height="62" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="30" y="46" width="38" height="4" rx="2" fill="${acc}" />
        <rect x="30" y="58" width="118" height="10" rx="2.5" fill="${ink}" fill-opacity="0.88" />
        <rect x="30" y="75" width="90" height="5" rx="2" fill="${muted}" />
        <rect x="200" y="34" width="102" height="62" rx="7" fill="${acc}" fill-opacity="0.16" stroke="${acc}" stroke-opacity="0.4" />
        <rect x="214" y="54" width="44" height="16" rx="3" fill="${acc}" />
        <rect x="214" y="76" width="66" height="5" rx="2" fill="${muted}" />
        <rect x="18" y="104" width="102" height="50" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="30" y="118" width="54" height="8" rx="2" fill="${ink}" fill-opacity="0.8" />
        <rect x="30" y="132" width="70" height="5" rx="2" fill="${muted}" />
        <rect x="128" y="104" width="174" height="50" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="142" y="118" width="110" height="8" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="142" y="132" width="84" height="5" rx="2" fill="${muted}" />
      </svg>`;

    case 3: // Gastronomie Editorial Menu Grid
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="112" y="34" width="96" height="6" rx="2" fill="${acc}" />
        <rect x="78" y="48" width="164" height="11" rx="2.5" fill="${ink}" fill-opacity="0.9" />
        <line x1="24" y1="70" x2="296" y2="70" stroke="${hairline}" />
        <rect x="24" y="82" width="84" height="6" rx="2" fill="${ink}" fill-opacity="0.8" />
        <rect x="130" y="82" width="22" height="6" rx="2" fill="${acc}" />
        <rect x="168" y="82" width="84" height="6" rx="2" fill="${ink}" fill-opacity="0.8" />
        <rect x="274" y="82" width="22" height="6" rx="2" fill="${acc}" />
        <rect x="24" y="102" width="72" height="5" rx="2" fill="${muted}" />
        <rect x="168" y="102" width="72" height="5" rx="2" fill="${muted}" />
        <rect x="24" y="116" width="92" height="6" rx="2" fill="${ink}" fill-opacity="0.72" />
        <rect x="168" y="116" width="92" height="6" rx="2" fill="${ink}" fill-opacity="0.72" />
        <rect x="100" y="136" width="120" height="18" rx="9" fill="${acc}" />
      </svg>`;

    case 4: // 24h Notdienst & Handwerk Command Bar
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="32" width="284" height="20" rx="5" fill="${acc}" fill-opacity="0.2" stroke="${acc}" stroke-opacity="0.55" />
        <circle cx="30" cy="42" r="3.5" fill="${acc}" />
        <rect x="40" y="39" width="144" height="6" rx="2" fill="${ink}" fill-opacity="0.88" />
        <rect x="18" y="66" width="152" height="12" rx="3" fill="${ink}" fill-opacity="0.92" />
        <rect x="18" y="86" width="132" height="6" rx="2" fill="${muted}" />
        <rect x="18" y="99" width="108" height="6" rx="2" fill="${faint}" />
        <rect x="18" y="120" width="84" height="20" rx="5" fill="${acc}" />
        <rect x="186" y="66" width="116" height="74" rx="8" fill="${surf}" stroke="${hairline}" />
        <rect x="200" y="80" width="54" height="5" rx="2" fill="${acc}" />
        <rect x="200" y="94" width="88" height="12" rx="3" fill="${ink}" fill-opacity="0.9" />
        <rect x="200" y="114" width="70" height="6" rx="2" fill="${muted}" />
      </svg>`;

    case 5: // Praxis & Klinik Time-Slot Calendar Split
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="42" width="134" height="12" rx="3" fill="${ink}" fill-opacity="0.9" />
        <rect x="18" y="62" width="114" height="6" rx="2" fill="${muted}" />
        <rect x="18" y="75" width="96" height="6" rx="2" fill="${faint}" />
        <rect x="18" y="96" width="128" height="48" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="28" y="108" width="60" height="5" rx="2" fill="${acc}" />
        <rect x="28" y="120" width="96" height="6" rx="2" fill="${muted}" />
        <rect x="166" y="38" width="136" height="110" rx="8" fill="${surf}" stroke="${hairline}" />
        <rect x="178" y="50" width="72" height="6" rx="2" fill="${ink}" fill-opacity="0.82" />
        <rect x="178" y="66" width="52" height="16" rx="4" fill="${acc}" />
        <rect x="236" y="66" width="52" height="16" rx="4" fill="${faint}" />
        <rect x="178" y="88" width="52" height="16" rx="4" fill="${faint}" />
        <rect x="236" y="88" width="52" height="16" rx="4" fill="${faint}" />
        <rect x="178" y="114" width="110" height="20" rx="5" fill="${ink}" fill-opacity="0.85" />
      </svg>`;

    case 6: // 3-Column Showroom / Editorial Lookbook
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="112" height="9" rx="2.5" fill="${ink}" fill-opacity="0.9" />
        <rect x="242" y="35" width="60" height="6" rx="2" fill="${muted}" />
        <rect x="18" y="54" width="88" height="96" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="18" y="54" width="88" height="4" rx="2" fill="${acc}" />
        <rect x="28" y="118" width="56" height="7" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="28" y="131" width="40" height="5" rx="2" fill="${muted}" />
        <rect x="116" y="54" width="88" height="96" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="116" y="54" width="88" height="4" rx="2" fill="${acc}" fill-opacity="0.65" />
        <rect x="126" y="118" width="56" height="7" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="126" y="131" width="40" height="5" rx="2" fill="${muted}" />
        <rect x="214" y="54" width="88" height="96" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="214" y="54" width="88" height="4" rx="2" fill="${acc}" fill-opacity="0.35" />
        <rect x="224" y="118" width="56" height="7" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="224" y="131" width="40" height="5" rx="2" fill="${muted}" />
      </svg>`;

    case 7: // Kanzlei & Beratung 3-Pillar Architecture
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="66" height="5" rx="2" fill="${acc}" />
        <rect x="18" y="46" width="210" height="12" rx="3" fill="${ink}" fill-opacity="0.92" />
        <rect x="18" y="65" width="154" height="6" rx="2" fill="${muted}" />
        <line x1="18" y1="88" x2="104" y2="88" stroke="${acc}" stroke-width="2" />
        <rect x="18" y="98" width="64" height="7" rx="2" fill="${ink}" fill-opacity="0.82" />
        <rect x="18" y="112" width="76" height="5" rx="2" fill="${muted}" />
        <rect x="18" y="123" width="58" height="5" rx="2" fill="${faint}" />
        <line x1="118" y1="88" x2="204" y2="88" stroke="${acc}" stroke-opacity="0.6" stroke-width="2" />
        <rect x="118" y="98" width="64" height="7" rx="2" fill="${ink}" fill-opacity="0.82" />
        <rect x="118" y="112" width="76" height="5" rx="2" fill="${muted}" />
        <rect x="118" y="123" width="58" height="5" rx="2" fill="${faint}" />
        <line x1="218" y1="88" x2="302" y2="88" stroke="${acc}" stroke-opacity="0.35" stroke-width="2" />
        <rect x="218" y="98" width="64" height="7" rx="2" fill="${ink}" fill-opacity="0.82" />
        <rect x="218" y="112" width="76" height="5" rx="2" fill="${muted}" />
        <rect x="218" y="123" width="58" height="5" rx="2" fill="${faint}" />
      </svg>`;

    case 8: // Kfz / Technik Service-Calculator Layout
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="64" height="18" rx="5" fill="${acc}" />
        <rect x="88" y="34" width="64" height="18" rx="5" fill="${surf}" stroke="${hairline}" />
        <rect x="158" y="34" width="64" height="18" rx="5" fill="${surf}" stroke="${hairline}" />
        <rect x="18" y="64" width="166" height="84" rx="8" fill="${surf}" stroke="${hairline}" />
        <rect x="30" y="78" width="12" height="12" rx="3" fill="${acc}" />
        <rect x="48" y="81" width="96" height="6" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="30" y="100" width="12" height="12" rx="3" fill="${acc}" fill-opacity="0.4" />
        <rect x="48" y="103" width="112" height="6" rx="2" fill="${muted}" />
        <rect x="30" y="122" width="12" height="12" rx="3" stroke="${hairline}" />
        <rect x="48" y="125" width="84" height="6" rx="2" fill="${muted}" />
        <rect x="196" y="64" width="106" height="84" rx="8" fill="${surf}" stroke="${acc}" stroke-opacity="0.5" />
        <rect x="210" y="80" width="52" height="5" rx="2" fill="${muted}" />
        <rect x="210" y="94" width="74" height="16" rx="3" fill="${ink}" fill-opacity="0.92" />
        <rect x="210" y="120" width="78" height="16" rx="4" fill="${acc}" />
      </svg>`;

    case 9: // Einzelhandel / Local Shop 3-Product Grid
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="126" height="9" rx="2.5" fill="${ink}" fill-opacity="0.9" />
        <rect x="248" y="34" width="54" height="10" rx="5" fill="${acc}" fill-opacity="0.2" />
        <rect x="18" y="54" width="88" height="96" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="26" y="62" width="72" height="48" rx="5" fill="${acc}" fill-opacity="0.18" />
        <rect x="26" y="118" width="54" height="6" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="26" y="131" width="32" height="7" rx="2" fill="${acc}" />
        <rect x="116" y="54" width="88" height="96" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="124" y="62" width="72" height="48" rx="5" fill="${acc}" fill-opacity="0.28" />
        <rect x="124" y="118" width="54" height="6" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="124" y="131" width="32" height="7" rx="2" fill="${acc}" />
        <rect x="214" y="54" width="88" height="96" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="222" y="62" width="72" height="48" rx="5" fill="${acc}" fill-opacity="0.14" />
        <rect x="222" y="118" width="54" height="6" rx="2" fill="${ink}" fill-opacity="0.85" />
        <rect x="222" y="131" width="32" height="7" rx="2" fill="${acc}" />
      </svg>`;

    case 10: // SaaS / Tech App-Dashboard Frame
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="52" height="118" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="28" y="48" width="32" height="5" rx="2" fill="${acc}" />
        <rect x="28" y="62" width="28" height="5" rx="2" fill="${muted}" />
        <rect x="28" y="74" width="32" height="5" rx="2" fill="${faint}" />
        <rect x="28" y="86" width="24" height="5" rx="2" fill="${faint}" />
        <rect x="80" y="34" width="222" height="118" rx="7" fill="${surf}" stroke="${hairline}" />
        <rect x="94" y="48" width="118" height="10" rx="2.5" fill="${ink}" fill-opacity="0.88" />
        <rect x="94" y="114" width="28" height="24" rx="4" fill="${acc}" fill-opacity="0.28" />
        <rect x="132" y="96" width="28" height="42" rx="4" fill="${acc}" fill-opacity="0.45" />
        <rect x="170" y="106" width="28" height="32" rx="4" fill="${acc}" fill-opacity="0.35" />
        <rect x="208" y="76" width="28" height="62" rx="4" fill="${acc}" fill-opacity="0.72" />
        <rect x="246" y="64" width="34" height="74" rx="4" fill="${acc}" />
      </svg>`;

    case 11: // Vorher / Nachher Split-Transformation
    default:
      return `<svg viewBox="0 0 320 168" fill="none" aria-hidden="true">${chrome}
        <rect x="18" y="34" width="132" height="116" rx="7" fill="${faint}" stroke="${hairline}" />
        <rect x="30" y="48" width="44" height="6" rx="2" fill="${muted}" />
        <rect x="30" y="64" width="94" height="6" rx="2" fill="${faint}" />
        <rect x="30" y="78" width="84" height="6" rx="2" fill="${faint}" />
        <rect x="30" y="92" width="102" height="6" rx="2" fill="${faint}" />
        <rect x="158" y="34" width="144" height="116" rx="7" fill="${surf}" stroke="${acc}" stroke-opacity="0.55" />
        <rect x="172" y="48" width="52" height="5" rx="2" fill="${acc}" />
        <rect x="172" y="62" width="112" height="11" rx="3" fill="${ink}" fill-opacity="0.92" />
        <rect x="172" y="80" width="92" height="6" rx="2" fill="${muted}" />
        <rect x="172" y="98" width="112" height="16" rx="4" fill="${faint}" />
        <rect x="172" y="122" width="76" height="16" rx="5" fill="${acc}" />
      </svg>`;
  }
}

/* --------------------------------------------------------------------------
   11. 96-CONCEPT CATALOG WITH EDITORIAL FILTERS & MODAL PREVIEW
   -------------------------------------------------------------------------- */
function initDistinctCatalog() {
  const catalog = Array.isArray(window.CAPTAN_CATALOG) ? window.CAPTAN_CATALOG : [];
  const grid = document.getElementById('catalogGrid');
  const counter = document.getElementById('catalogCounter');
  const searchInput = document.getElementById('catalogSearch');
  const sortSelect = document.getElementById('catalogSort');
  const moreWrap = document.getElementById('catalogMoreWrap');
  const moreBtn = document.getElementById('catalogMoreBtn');
  const catTabs = document.querySelectorAll('#categoryPills .cat-tab');
  const styleTabs = document.querySelectorAll('#stylePills .st-tab');
  if (!grid || !catalog.length) return;

  const modal = document.getElementById('catalogModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalStageWrap = document.getElementById('modalStageWrap');
  const modalStage = document.getElementById('modalStage');
  const modalViewDesktop = document.getElementById('modalViewDesktop');
  const modalViewMobile = document.getElementById('modalViewMobile');
  const modalBadge = document.getElementById('modalBadge');
  const modalSerpUrl = document.getElementById('modalSerpUrl');
  const modalSerpTitle = document.getElementById('modalSerpTitle');
  const modalSerpDesc = document.getElementById('modalSerpDesc');
  const modalSpeed = document.getElementById('modalSpeed');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const modalUseBtn = document.getElementById('modalUseBtn');

  let activeCat = 'Alle';
  let activeStyle = 'Alle';
  let searchTerm = '';
  let sortMode = 'recommended';
  let visibleLimit = 12;
  let modalCurrentItem = null;

  function getFiltered() {
    const q = searchTerm.trim().toLowerCase();
    const list = catalog.filter((item) => {
      const matchCat = activeCat === 'Alle' || item.category === activeCat;
      const matchStyle = activeStyle === 'Alle' || item.style === activeStyle;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.headline.toLowerCase().includes(q) ||
        (item.seoKeywords || []).some((k) => k.toLowerCase().includes(q)) ||
        item.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchStyle && matchSearch;
    });

    if (sortMode === 'live') {
      list.sort((a, b) => (b.liveUrl ? 1 : 0) - (a.liveUrl ? 1 : 0));
    } else if (sortMode === 'price-asc') {
      list.sort((a, b) => (a.priceFrom || 690) - (b.priceFrom || 690));
    } else if (activeCat === 'Alle' && !q) {
      const buckets = new Map();
      list.forEach((it) => {
        if (!buckets.has(it.category)) buckets.set(it.category, []);
        buckets.get(it.category).push(it);
      });
      const keys = Array.from(buckets.keys());
      const mixed = [];
      let added = true;
      let depth = 0;
      while (added) {
        added = false;
        for (const k of keys) {
          const arr = buckets.get(k);
          if (arr[depth]) {
            mixed.push(arr[depth]);
            added = true;
          }
        }
        depth++;
      }
      return mixed;
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFiltered();
    if (counter) counter.textContent = `${filtered.length} von ${catalog.length} Konzepten`;

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="catalog-empty">Keine Vorlage gefunden – ziehen Sie unten im Website-Studio einfach Ihre Wunsch-Sektionen zusammen.</div>';
      if (moreWrap) moreWrap.style.display = 'none';
      return;
    }

    const slice = filtered.slice(0, visibleLimit);
    grid.innerHTML = slice
      .map((item, idx) => {
        const seoHint = (item.seoKeywords || []).slice(0, 2).join(' · ') || `${item.category} Gerlingen`;
        return `
      <article class="bp-card">
        <div class="bp-schematic">${renderBlueprintSchematicSVG(item, idx)}</div>
        <div class="bp-body">
          <div class="bp-meta">
            <span>${escapeHtml(item.category)} · ${escapeHtml(item.speed)}</span>
            <span class="bp-price">ab ${(item.priceFrom || 690).toLocaleString('de-DE')} €</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.sub)}</p>
          <div class="bp-seo-line">SEO: ${escapeHtml(seoHint)}</div>
          <div class="bp-actions">
            <button type="button" class="bp-link-btn" data-preview="${item.id}">Vorschau öffnen</button>
            <button type="button" class="bp-link-btn primary" data-pick="${item.id}">Im Studio bearbeiten →</button>
          </div>
        </div>
      </article>`;
      })
      .join('');

    if (moreWrap && moreBtn) {
      if (filtered.length > visibleLimit) {
        moreWrap.style.display = 'block';
        moreBtn.textContent = `Weitere Konzepte laden (${filtered.length - visibleLimit} übrig)`;
      } else {
        moreWrap.style.display = 'none';
      }
    }
  }

  function openModal(item) {
    if (!modal || !item) return;
    modalCurrentItem = item;
    const slug = item.id.replace(/[^a-z0-9]/gi, '-');
    modalBadge.textContent = `${item.category.toUpperCase()} · ${item.style.toUpperCase()}`;
    modalStage.style.background = item.bg;
    modalStage.style.color = item.ink;

    modalStage.innerHTML = `
      <div class="modal-full-site">
        <div class="modal-mock-nav">
          <strong>${escapeHtml(item.name)}</strong>
          <span>Leistungen · Bewertungen · Kontakt</span>
          <em style="background:${item.accent}; color:#FFF; padding:5px 12px; border-radius:6px; font-style:normal; font-size:0.74rem;">Termin anfragen</em>
        </div>
        <div class="modal-mock-hero">
          <span style="display:inline-block; font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.08em; color:${item.accent}; margin-bottom:10px; text-transform:uppercase;">
            ${escapeHtml(item.category)} · ${escapeHtml(item.days || '5–7 Werktage')}
          </span>
          <h3>${escapeHtml(item.headline)}</h3>
          <p>${escapeHtml(item.sub)}</p>
        </div>
        <div class="modal-mock-bento">
          ${item.features
            .map(
              (f, i) => `
            <div style="background:${item.surface}; border:1px solid rgba(128,128,128,0.22); border-radius:8px; padding:14px;">
              <small style="color:${item.accent}; font-family:var(--font-mono); font-size:0.68rem;">0${i + 1} / MODUL</small>
              <strong style="display:block; margin-top:4px; font-size:0.9rem;">${escapeHtml(f)}</strong>
            </div>`
            )
            .join('')}
        </div>
        <div class="modal-mock-trust" style="background:${item.surface}; border:1px solid rgba(128,128,128,0.2);">
          <span>★ 4,9 Google-Bewertung</span>
          <span>Ladezeit ${escapeHtml(item.speed)}</span>
          <span>SSL &amp; DSGVO-konform</span>
        </div>
      </div>`;

    if (modalSerpUrl) modalSerpUrl.textContent = `https://ihr-${slug}.de › leistungen`;
    if (modalSerpTitle) modalSerpTitle.textContent = `${item.name} in Gerlingen & Stuttgart | Empfohlen`;
    if (modalSerpDesc) modalSerpDesc.textContent = `${item.headline} ${item.sub} ★ 4,9 Google-Bewertung.`;
    if (modalSpeed) {
      modalSpeed.textContent = `SEO ${item.seoScore || 99}/100 · Speed ${item.speed} · ab ${(item.priceFrom || 690).toLocaleString('de-DE')} €`;
    }

    if (modalLiveLink) {
      if (item.liveUrl) {
        modalLiveLink.href = item.liveUrl;
        modalLiveLink.style.display = 'inline-flex';
      } else {
        modalLiveLink.style.display = 'none';
      }
    }
    modalStageWrap?.classList.remove('is-mobile');
    modalViewDesktop?.classList.add('active');
    modalViewMobile?.classList.remove('active');
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  catTabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      catTabs.forEach((x) => x.classList.remove('active'));
      tab.classList.add('active');
      activeCat = tab.dataset.cat;
      visibleLimit = 12;
      renderCatalog();
    })
  );

  styleTabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      styleTabs.forEach((x) => x.classList.remove('active'));
      tab.classList.add('active');
      activeStyle = tab.dataset.style;
      visibleLimit = 12;
      renderCatalog();
    })
  );

  searchInput?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    visibleLimit = 12;
    renderCatalog();
  });

  sortSelect?.addEventListener('change', (e) => {
    sortMode = e.target.value;
    visibleLimit = 12;
    renderCatalog();
  });

  moreBtn?.addEventListener('click', () => {
    visibleLimit += 12;
    renderCatalog();
  });

  grid.addEventListener('click', (e) => {
    const prevBtn = e.target.closest('[data-preview]');
    const pickBtn = e.target.closest('[data-pick]');
    if (prevBtn) {
      openModal(catalog.find((x) => x.id === prevBtn.dataset.preview));
    } else if (pickBtn) {
      const item = catalog.find((x) => x.id === pickBtn.dataset.pick);
      if (!item) return;
      if (typeof window.openBlueprintInBuilder === 'function') {
        window.openBlueprintInBuilder(item);
      } else {
        window.location.href = `studio.html?blueprint=${encodeURIComponent(item.id)}`;
      }
    }
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  modalUseBtn?.addEventListener('click', () => {
    closeModal();
    if (!modalCurrentItem) return;
    if (typeof window.openBlueprintInBuilder === 'function') {
      window.openBlueprintInBuilder(modalCurrentItem);
    } else {
      window.location.href = `studio.html?blueprint=${encodeURIComponent(modalCurrentItem.id)}`;
    }
  });
  modalViewDesktop?.addEventListener('click', () => {
    modalStageWrap?.classList.remove('is-mobile');
    modalViewDesktop.classList.add('active');
    modalViewMobile?.classList.remove('active');
  });
  modalViewMobile?.addEventListener('click', () => {
    modalStageWrap?.classList.add('is-mobile');
    modalViewMobile.classList.add('active');
    modalViewDesktop?.classList.remove('active');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  renderCatalog();
}

/* --------------------------------------------------------------------------
   12. PRICING HOOKS, FAQ ACCORDION & CONTACT ANALYSIS FORM
   -------------------------------------------------------------------------- */
function initPricingHooks() {
  document.querySelectorAll('[data-open-preset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (typeof window.selectBuilderPreset === 'function') {
        e.preventDefault();
        window.selectBuilderPreset(btn.dataset.openPreset);
      }
    });
  });
}

function initStudioDeepLink() {
  if (!document.getElementById('odooBuilderStudio')) return;
  const params = new URLSearchParams(window.location.search);
  const blueprintId = params.get('blueprint');
  const presetKey = params.get('preset');
  if (!blueprintId && !presetKey) return;

  requestAnimationFrame(() => {
    if (blueprintId && Array.isArray(window.CAPTAN_CATALOG) && typeof window.openBlueprintInBuilder === 'function') {
      const item = window.CAPTAN_CATALOG.find((x) => x.id === blueprintId);
      if (item) {
        window.openBlueprintInBuilder(item);
        return;
      }
    }
    if (presetKey && typeof window.selectBuilderPreset === 'function') {
      window.selectBuilderPreset(presetKey);
    }
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        const ot = other.querySelector('.faq-trigger');
        const op = other.querySelector('.faq-panel');
        if (ot) ot.setAttribute('aria-expanded', 'false');
        if (op) op.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('analysisForm');
  const feedback = document.getElementById('formFeedback');
  const mailFallback = document.getElementById('mailtoFallback');
  const waFallback = document.getElementById('whatsappFallback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const company = String(data.get('company') || '').trim();
    const email = String(data.get('email') || '').trim();
    const url = String(data.get('website') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email) {
      feedback.textContent = 'Bitte geben Sie Ihren Namen sowie eine E-Mail-Adresse oder Telefonnummer an.';
      feedback.classList.add('show');
      return;
    }

    const ref = `ANA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const bodyText =
      `Anfrage-Referenz: ${ref}\nName: ${name}\nUnternehmen: ${company || '-'}\nAktuelle Website: ${url || 'Keine vorhanden'}\nKontakt: ${email}\n\nNachricht:\n${message || '-'}`;
    const subject = encodeURIComponent(`Kostenlose Website-Analyse (${ref}): ${company || name}`);

    try {
      localStorage.setItem('captan_last_analysis', JSON.stringify({ ref, name, company, email, url, message }));
    } catch (_) {}

    if (mailFallback) {
      mailFallback.href = `mailto:kontakt@bycaptan.de?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      mailFallback.style.display = 'inline-flex';
    }
    if (waFallback) {
      waFallback.href = `https://wa.me/?text=${encodeURIComponent(bodyText)}`;
      waFallback.style.display = 'inline-flex';
    }

    feedback.innerHTML =
      `<strong>Analyse-Anfrage ${ref} für ${escapeHtml(name)} vorbereitet.</strong><br />` +
      `Senden Sie die Zusammenfassung jetzt direkt per E-Mail oder WhatsApp an CAPTAN in Gerlingen.`;
    feedback.classList.add('show');
  });
}
