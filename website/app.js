/* ==========================================================================
   CAPTAN — Core Interactive UI, 12-Architecture Catalog & Agency Flow
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initScrollReveals();
  initBentoSpotlight();
  initMagneticButtons();
  initBeforeAfterSlider();
  initFaqAccordion();
  initContactForm();
  initShowcaseMarquee();
  initPricingHooks();
  initProcessBeam();
  initDistinctCatalog();
});

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 36);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollReveals() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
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
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  nodes.forEach((n) => observer.observe(n));
}

function initBentoSpotlight() {
  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

function initMagneticButtons() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

function initBeforeAfterSlider() {
  const stage = document.getElementById('compareStage');
  const range = document.getElementById('compareRange');
  if (!stage || !range) return;
  const updateSplit = (val) => {
    const clamped = Math.max(8, Math.min(92, Number(val)));
    stage.style.setProperty('--split', `${clamped}%`);
  };
  updateSplit(range.value);
  range.addEventListener('input', (e) => updateSplit(e.target.value));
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
        const p = other.querySelector('.faq-panel');
        if (p) p.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

function initPricingHooks() {
  document.querySelectorAll('[data-open-preset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.selectBuilderPreset === 'function') {
        window.selectBuilderPreset(btn.dataset.openPreset);
      }
    });
  });
}

function initProcessBeam() {
  const steps = document.querySelectorAll('#prozess .process-step');
  const beam = document.getElementById('processBeamFill');
  if (!steps.length || !beam) return;
  steps.forEach((step, idx) => {
    step.addEventListener('pointerenter', () => {
      beam.style.width = `${(idx + 1) * 25}%`;
      steps.forEach((s, i) => s.classList.toggle('is-lit', i <= idx));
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
      `<strong>✓ Analyse-Anfrage ${ref} für ${escapeHtml(name)} vorbereitet!</strong><br />` +
      `Senden Sie die fertige Zusammenfassung jetzt mit einem Klick per E-Mail oder WhatsApp an unser Team in Gerlingen.`;
    feedback.classList.add('show');
  });
}

function initShowcaseMarquee() {
  const viewport = document.getElementById('marqueeViewport');
  const track = document.getElementById('marqueeTrack');
  const toggleBtn = document.getElementById('scToggle');
  const prevBtn = document.getElementById('scPrev');
  const nextBtn = document.getElementById('scNext');
  if (!viewport || !track) return;

  let manualPause = false;
  const cards = track.querySelectorAll('[data-tilt-card]');

  const syncPauseState = (hovering) => {
    track.classList.toggle('is-paused', manualPause || hovering);
    track.classList.toggle('has-focus', hovering);
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      manualPause = !manualPause;
      toggleBtn.textContent = manualPause ? '▶ Weiter' : '❚❚ Pause';
      toggleBtn.setAttribute('aria-pressed', String(manualPause));
      syncPauseState(false);
    });
  }

  if (prevBtn && nextBtn) {
    let nudge = 0;
    const applyNudge = (delta) => {
      nudge = Math.max(-420, Math.min(420, nudge + delta));
      track.style.marginLeft = `${nudge}px`;
    };
    prevBtn.addEventListener('click', () => applyNudge(260));
    nextBtn.addEventListener('click', () => applyNudge(-260));
  }

  cards.forEach((card) => {
    const video = card.querySelector('video');
    card.addEventListener('pointerenter', () => {
      syncPauseState(true);
      if (video) {
        card.classList.add('is-playing');
        video.play().catch(() => {});
      }
    });
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--rx', `${((0.5 - py) * 11).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${((px - 0.5) * 11).toFixed(2)}deg`);
      card.style.setProperty('--sx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--sy', `${(py * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      if (video) {
        card.classList.remove('is-playing');
        video.pause();
        video.currentTime = 0;
      }
      syncPauseState(false);
    });
  });
}

/* ==========================================================================
   12 GENUINELY DISTINCT WEBPAGE ARCHITECTURES FOR THE 96-CONCEPT CATALOG
   ========================================================================== */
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

function renderBlueprintMiniDOM(item, idx) {
  const arch = getArchType(item, idx);
  const f0 = escapeHtml(item.features[0] || 'Leistung');
  const f1 = escapeHtml(item.features[1] || 'Beratung');
  const f2 = escapeHtml(item.features[2] || 'Kontakt');
  const shortTitle = escapeHtml(item.headline.length > 48 ? item.headline.slice(0, 46) + '…' : item.headline);

  switch (arch) {
    case 0: // Split-Hero + Floating Stat Card
      return `
        <div class="bp-arch bp-arch-0">
          <div class="bpa-nav"><b>${escapeHtml(item.name.split(' ')[0])}</b><span>Leistungen · Kontakt</span></div>
          <div class="bpa-split">
            <div><strong>${shortTitle}</strong><em style="background:${item.accent}">Termin →</em></div>
            <div class="bpa-card" style="background:${item.surface}; border-color:${item.accent}44;">
              <small style="color:${item.accent}">★ 4,9 GOOGLE</small>
              <span>${f0}</span>
              <span>${f1}</span>
            </div>
          </div>
        </div>`;
    case 1: // Centered Vortex / Dark Shader Hero
      return `
        <div class="bp-arch bp-arch-1">
          <div class="bpa-orb" style="background:radial-gradient(circle, ${item.accent}66 0%, transparent 70%);"></div>
          <span class="bpa-kicker" style="border-color:${item.accent}66; color:${item.accent};">● VORTEX FLAGSHIP</span>
          <strong>${shortTitle}</strong>
          <div class="bpa-dual-cta"><em style="background:${item.accent}">Starten</em><i>Demo</i></div>
          <div class="bpa-strip"><span>0,6 s</span><span>99 SEO</span><span>DSGVO</span></div>
        </div>`;
    case 2: // Asymmetric 4-Tile Bento Grid
      return `
        <div class="bp-arch bp-arch-2">
          <div class="bpa-bento">
            <div class="bpa-bt tall" style="background:${item.surface}; border-left:2px solid ${item.accent};"><strong>${shortTitle}</strong><small>${f0}</small></div>
            <div class="bpa-bt" style="background:${item.accent}; color:#FFF;"><b>99/100</b><small>Speed</small></div>
            <div class="bpa-bt" style="background:${item.surface};"><b>${f1}</b><small>Regional</small></div>
            <div class="bpa-bt wide" style="background:${item.surface};"><span>${f2} · Direkt anfragen →</span></div>
          </div>
        </div>`;
    case 3: // Gastronomie Editorial Menu Grid
      return `
        <div class="bp-arch bp-arch-3">
          <div class="bpa-crest" style="color:${item.accent};">✦ ${escapeHtml(item.name.toUpperCase())} ✦</div>
          <div class="bpa-menu-grid">
            <div style="border-bottom:1px dashed ${item.accent}55;"><span>Spezialität I</span><b>18,50 €</b></div>
            <div style="border-bottom:1px dashed ${item.accent}55;"><span>Haus-Empfehlung</span><b>24,00 €</b></div>
            <div><span>Tagesmenü</span><b>14,90 €</b></div>
            <div><span>Dessert / Wein</span><b>8,50 €</b></div>
          </div>
          <div class="bpa-res-bar" style="background:${item.accent};">Tisch direkt reservieren →</div>
        </div>`;
    case 4: // 24h Notdienst & Handwerk Command Bar
      return `
        <div class="bp-arch bp-arch-4">
          <div class="bpa-emerg" style="background:${item.accent};">⚡ 24h NOTDIENST · GERLINGEN &amp; STUTTGART</div>
          <div class="bpa-split">
            <div><strong>${shortTitle}</strong><small>✓ ${f0} · ✓ ${f1}</small></div>
            <div class="bpa-phone" style="background:${item.surface};"><span>SOFORT-HILFE</span><b>07156 / 000</b></div>
          </div>
        </div>`;
    case 5: // Praxis & Klinik Time-Slot Calendar Split
      return `
        <div class="bp-arch bp-arch-5">
          <div class="bpa-nav"><b>${escapeHtml(item.name.split('&')[0].trim())}</b><em style="background:${item.accent}">Termin</em></div>
          <div class="bpa-split">
            <div><strong>${shortTitle}</strong><small>${f0}</small></div>
            <div class="bpa-cal" style="background:${item.surface};">
              <span style="background:${item.accent};color:#FFF;">Mo 09:30</span><span>Di 11:00</span><span>Mi 14:00</span><span>Do 16:30</span>
            </div>
          </div>
        </div>`;
    case 6: // 3-Column Showroom / Editorial Lookbook
      return `
        <div class="bp-arch bp-arch-6">
          <div class="bpa-nav"><b>ATELIER</b><span>${f0} · ${f2}</span></div>
          <div class="bpa-look3">
            <div style="background:${item.surface}; border-top:3px solid ${item.accent};"><span>01</span><small>${f0}</small></div>
            <div style="background:${item.surface}; border-top:3px solid ${item.accent}88;"><span>02</span><small>${f1}</small></div>
            <div style="background:${item.surface}; border-top:3px solid ${item.accent}55;"><span>03</span><small>${f2}</small></div>
          </div>
        </div>`;
    case 7: // Kanzlei & Beratung 3-Pillar Architecture
      return `
        <div class="bp-arch bp-arch-7">
          <div class="bpa-kicker-plain" style="color:${item.accent};">MANDANTEN · STUTTGART</div>
          <strong>${shortTitle}</strong>
          <div class="bpa-pillars">
            <div style="border-top:2px solid ${item.accent};"><b>01</b><small>${f0}</small></div>
            <div style="border-top:2px solid ${item.accent}77;"><b>02</b><small>${f1}</small></div>
            <div style="border-top:2px solid ${item.accent}44;"><b>03</b><small>${f2}</small></div>
          </div>
        </div>`;
    case 8: // Kfz / Technik Service-Calculator Layout
      return `
        <div class="bp-arch bp-arch-8">
          <div class="bpa-tabs"><span style="background:${item.accent};color:#FFF;">Kompakt</span><span>Kombi</span><span>SUV</span></div>
          <div class="bpa-calc-row">
            <div class="bpa-chk-list"><span>☑ ${f0}</span><span>☑ ${f1}</span></div>
            <div class="bpa-price-pill" style="background:${item.surface}; border-color:${item.accent};">ab 220 €</div>
          </div>
        </div>`;
    case 9: // Einzelhandel / Local Shop 3-Product Grid
      return `
        <div class="bp-arch bp-arch-9">
          <div class="bpa-nav"><b>SHOP &amp; LOKAL</b><span style="color:${item.accent};">● Vor Ort</span></div>
          <div class="bpa-prod3">
            <div style="background:${item.surface};"><i style="background:${item.accent}33;"></i><span>Bestseller</span><b>19 €</b></div>
            <div style="background:${item.surface};"><i style="background:${item.accent}55;"></i><span>Regional</span><b>29 €</b></div>
            <div style="background:${item.surface};"><i style="background:${item.accent}22;"></i><span>Geschenk</span><b>45 €</b></div>
          </div>
        </div>`;
    case 10: // SaaS / Tech App-Dashboard Frame
      return `
        <div class="bp-arch bp-arch-10">
          <div class="bpa-dash">
            <div class="bpa-dside" style="background:${item.surface};"><i></i><i></i><i></i></div>
            <div class="bpa-dmain">
              <strong>${shortTitle}</strong>
              <div class="bpa-bars">
                <span style="height:40%;background:${item.accent}55;"></span>
                <span style="height:68%;background:${item.accent}88;"></span>
                <span style="height:54%;background:${item.accent}66;"></span>
                <span style="height:95%;background:${item.accent};"></span>
              </div>
            </div>
          </div>
        </div>`;
    case 11: // Vorher / Nachher Split-Transformation
    default:
      return `
        <div class="bp-arch bp-arch-11">
          <div class="bpa-ba">
            <div class="bpa-ba-l"><span>ALT</span><small>Unruhig</small></div>
            <div class="bpa-ba-r" style="background:${item.surface}; border-left:2px solid ${item.accent};">
              <span style="color:${item.accent};">NEU · 0,5 s</span>
              <strong>${shortTitle}</strong>
            </div>
          </div>
        </div>`;
  }
}

function initDistinctCatalog() {
  const catalog = Array.isArray(window.CAPTAN_CATALOG) ? window.CAPTAN_CATALOG : [];
  const grid = document.getElementById('catalogGrid');
  const counter = document.getElementById('catalogCounter');
  const searchInput = document.getElementById('catalogSearch');
  const sortSelect = document.getElementById('catalogSort');
  const moreWrap = document.getElementById('catalogMoreWrap');
  const moreBtn = document.getElementById('catalogMoreBtn');
  const catPills = document.querySelectorAll('#categoryPills .cat-pill');
  const stylePills = document.querySelectorAll('#stylePills .st-pill');
  if (!grid || !catalog.length) return;

  // Modal elements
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
      // Interleave across all 8 industries so the first screen showcases all 12 distinct webpage architectures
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
    if (counter) counter.textContent = `${filtered.length} von ${catalog.length} Branchen-Konzepten`;
    if (!filtered.length) {
      grid.innerHTML = '<div class="catalog-empty">Keine Vorlage gefunden – ziehen Sie unten im Drag-&-Drop Baukasten einfach Ihre Wunsch-Sektionen zusammen!</div>';
      if (moreWrap) moreWrap.style.display = 'none';
      return;
    }

    const slice = filtered.slice(0, visibleLimit);
    grid.innerHTML = slice
      .map(
        (item, idx) => `
      <article class="bp-card">
        <div class="bp-screen" style="background:${item.bg}; color:${item.ink};">
          <div class="bp-screen-top">
            <span class="bp-dots"><span></span><span></span><span></span></span>
            <span class="bp-pill" style="background:${item.accent}; color:#FFFFFF;">SEO ${item.seoScore || 99} · ${escapeHtml(item.speed)}</span>
          </div>
          ${renderBlueprintMiniDOM(item, idx)}
        </div>
        <div class="bp-body">
          <div class="bp-meta">
            <span>${escapeHtml(item.style)} · ${escapeHtml(item.days || '5–7 Werktage')}</span>
            <span class="bp-price-tag">ab ${(item.priceFrom || 690).toLocaleString('de-DE')} €</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.sub)}</p>
          <div class="bp-seo-row">
            ${(item.seoKeywords || []).slice(0, 2).map((kw) => `<span class="bp-kw">⌕ ${escapeHtml(kw)}</span>`).join('')}
          </div>
          <div class="bp-actions">
            <button type="button" class="bp-btn" data-preview="${item.id}">Voll-Vorschau</button>
            <button type="button" class="bp-btn bp-btn-primary" data-pick="${item.id}">Im Baukasten ⊞</button>
          </div>
        </div>
      </article>`
      )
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

    // Render a full scrollable multi-section live website preview inside the modal
    modalStage.innerHTML = `
      <div class="modal-full-site">
        <div class="modal-mock-nav">
          <strong>${escapeHtml(item.name)}</strong>
          <span>Leistungen · Bewertungen · Kontakt</span>
          <em style="background:${item.accent}; color:#FFF; padding:4px 10px; border-radius:999px; font-style:normal; font-size:0.72rem;">Termin anfragen</em>
        </div>
        <div class="modal-mock-hero">
          <span class="modal-style-pill" style="background:${item.accent}; color:#FFF;">${escapeHtml(item.category)} · ${escapeHtml(item.days)}</span>
          <h3>${escapeHtml(item.headline)}</h3>
          <p>${escapeHtml(item.sub)}</p>
        </div>
        <div class="modal-mock-bento">
          ${item.features
            .map(
              (f, i) => `
            <div style="background:${item.surface}; border:1px solid rgba(128,128,128,0.22); border-radius:10px; padding:12px;">
              <small style="color:${item.accent}; font-family:var(--font-mono); font-size:0.68rem;">0${i + 1} / MODUL</small>
              <strong style="display:block; margin-top:4px; font-size:0.88rem;">${escapeHtml(f)}</strong>
            </div>`
            )
            .join('')}
        </div>
        <div class="modal-mock-trust" style="background:${item.surface}; border:1px solid rgba(128,128,128,0.2);">
          <span>★ 4,9 Google-Bewertung</span>
          <span>⚡ ${escapeHtml(item.speed)} Ladezeit</span>
          <span>🔒 SSL &amp; DSGVO-konform</span>
        </div>
      </div>`;

    if (modalSerpUrl) modalSerpUrl.textContent = `https://ihr-${slug}.de › leistungen`;
    if (modalSerpTitle) modalSerpTitle.textContent = `${item.name} in Gerlingen & Stuttgart | Empfohlen`;
    if (modalSerpDesc) modalSerpDesc.textContent = `${item.headline} ${item.sub} ★ 4,9 Google-Bewertung.`;
    if (modalSpeed) modalSpeed.textContent = `SEO ${item.seoScore || 99}/100 · Speed ${item.speed} · ab ${(item.priceFrom || 690).toLocaleString('de-DE')} €`;

    if (item.liveUrl) {
      modalLiveLink.href = item.liveUrl;
      modalLiveLink.style.display = 'inline-flex';
    } else {
      modalLiveLink.style.display = 'none';
    }
    modalStageWrap?.classList.remove('is-mobile');
    modalViewDesktop?.classList.add('active');
    modalViewMobile?.classList.remove('active');
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  catPills.forEach((p) =>
    p.addEventListener('click', () => {
      catPills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      activeCat = p.dataset.cat;
      visibleLimit = 12;
      renderCatalog();
    })
  );
  stylePills.forEach((p) =>
    p.addEventListener('click', () => {
      stylePills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      activeStyle = p.dataset.style;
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
      if (item && typeof window.openBlueprintInBuilder === 'function') {
        window.openBlueprintInBuilder(item);
      }
    }
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  modalUseBtn?.addEventListener('click', () => {
    closeModal();
    if (modalCurrentItem && typeof window.openBlueprintInBuilder === 'function') {
      window.openBlueprintInBuilder(modalCurrentItem);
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
