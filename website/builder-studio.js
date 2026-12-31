/* ==========================================================================
   CAPTAN — Odoo-Style 3-Panel Drag-and-Drop Website Builder & Order Studio
   24 Draggable & Clickable Visual Sections · 9 Industry Starter Presets ·
   Inline Text Editing · Desktop/Tablet/Mobil Canvas · § 19 UStG Live Quote ·
   Real Multi-Channel Order Checkout (CAP-2026-XXXX + A4 PDF Dossier + WA/Mail)
   ========================================================================== */

(function () {
  const BLOCK_CATALOG = [
    // 1. HERO & SHADER (5)
    {
      type: 'hero-vortex',
      cat: 'Hero & Shader',
      icon: '🌀',
      label: 'Vortex Partikel-Hero',
      tag: 'Shader +180 €',
      premium: 180,
      defaults: {
        badge: 'REGION STUTTGART · PREMIUM',
        title: 'Digitaler Auftritt, der sofort überzeugt.',
        sub: 'Schnell, mobiloptimiert und mit lebendigem Simplex-Partikel-Vortex im Hintergrund.',
        cta: 'Jetzt unverbindlich anfragen →'
      }
    },
    {
      type: 'hero-split',
      cat: 'Hero & Shader',
      icon: '◧',
      label: 'Split-Screen Business-Hero',
      tag: 'Basis Inkl.',
      premium: 0,
      defaults: {
        badge: 'MEISTERBETRIEB VOR ORT',
        title: 'Zuverlässige Qualität in Ihrer Region.',
        sub: 'Klare Leistungen, persönliche Beratung und direkte Erreichbarkeit auf jedem Smartphone.',
        cta: 'Beratung vereinbaren →'
      }
    },
    {
      type: 'hero-lamp',
      cat: 'Hero & Shader',
      icon: '✦',
      label: 'Lamp Spotlight Editorial-Hero',
      tag: 'Motion Inkl.',
      premium: 0,
      defaults: {
        badge: 'ARCHITEKTUR & PRÄZISION',
        title: 'Ihre Marke im perfekten Bühnenlicht.',
        sub: 'Dramatischer Konus-Lichtkegel mit edler Typografie für maximale Aufmerksamkeit.',
        cta: 'Projekt starten →'
      }
    },
    {
      type: 'hero-emergency',
      cat: 'Hero & Shader',
      icon: '☎',
      label: '24h Notdienst & Sofort-Anruf',
      tag: 'Handwerk Inkl.',
      premium: 0,
      defaults: {
        badge: '24/7 SOFORTHILFE VOR ORT',
        title: 'In 45 Minuten bei Ihnen – sauber & zum Festpreis.',
        sub: 'Direkter Klick-Anruf für eilige Kunden in Gerlingen, Leonberg, Ditzingen und Stuttgart.',
        cta: '☎ 07156 / 000 000 anrufen'
      }
    },
    {
      type: 'hero-showcase',
      cat: 'Hero & Shader',
      icon: '▣',
      label: '3D Perspektiv-Showcase Hero',
      tag: '3D +180 €',
      premium: 180,
      defaults: {
        badge: 'INTERAKTIVES FLAGSHIP',
        title: 'Zeigen Sie Ihre Projekte in 3D-Qualität.',
        sub: 'Mit perspektivischem Browser-Frame, Kennzahlen und direktem Einstieg in Ihre Leistungen.',
        cta: 'Referenzen entdecken →'
      }
    },

    // 2. INHALTE & BENTO (5)
    {
      type: 'content-bento',
      cat: 'Inhalte & Bento',
      icon: '⊞',
      label: 'Asymmetrisches Bento-Gitter',
      tag: 'Anti-Slop Inkl.',
      premium: 0,
      defaults: {
        title: 'Unsere Leistungen im klaren Überblick',
        sub: 'Vier strukturierte Bento-Kacheln statt endloser Textwände.'
      }
    },
    {
      type: 'content-before-after',
      cat: 'Inhalte & Bento',
      icon: '⇄',
      label: 'Vorher / Nachher Vergleich',
      tag: 'Interaktiv Inkl.',
      premium: 0,
      defaults: {
        title: 'Sichtbare Ergebnisse im Direktvergleich',
        sub: 'Überzeugen Sie Neukunden mit echten Vorher/Nachher-Projekten.'
      }
    },
    {
      type: 'content-team',
      cat: 'Inhalte & Bento',
      icon: '👥',
      label: 'Team, Meisterbrief & Werte',
      tag: 'Vertrauen Inkl.',
      premium: 0,
      defaults: {
        title: 'Persönlich für Sie vor Ort',
        sub: 'Echte Gesichter, Meister-Qualifikation und langjährige Erfahrung in der Region.'
      }
    },
    {
      type: 'content-process',
      cat: 'Inhalte & Bento',
      icon: '⇣',
      label: '4-Schritte Ablauf-Timeline',
      tag: 'Tracing Beam',
      premium: 0,
      defaults: {
        title: 'In 4 klaren Schritten zum Ergebnis',
        sub: 'Transparent, planbar und ohne böse Überraschungen.'
      }
    },
    {
      type: 'content-stats',
      cat: 'Inhalte & Bento',
      icon: '📊',
      label: 'Zahlen-Ticker & Google-Trust',
      tag: 'Conversion',
      premium: 0,
      defaults: {
        title: 'Zahlen, auf die Sie sich verlassen können',
        sub: '4,9★ Google-Schnitt · 18+ Jahre Erfahrung · < 0,8 s Ladezeit'
      }
    },

    // 3. BRANCHEN-MODULE (6)
    {
      type: 'industry-menu',
      cat: 'Branchen-Module',
      icon: '📋',
      label: 'Digitale Speise- & Preisliste',
      tag: 'Modul +160 €',
      premium: 160,
      defaults: {
        title: 'Aktuelle Karte & Transparente Preise',
        sub: 'Sofort mobil lesbar – ganz ohne umständlichen PDF-Download.'
      }
    },
    {
      type: 'industry-booking',
      cat: 'Branchen-Module',
      icon: '📅',
      label: 'Online-Termin & Wunschzeit',
      tag: 'Modul +140 €',
      premium: 140,
      defaults: {
        title: 'Wunschtermin in 30 Sekunden reservieren',
        sub: 'Kunden wählen direkt Tag & Uhrzeit – weniger Telefon-Unterbrechungen im Alltag.'
      }
    },
    {
      type: 'industry-calculator',
      cat: 'Branchen-Module',
      icon: '🧮',
      label: 'Interaktiver Preis-Rechner',
      tag: 'Modul +180 €',
      premium: 180,
      defaults: {
        title: 'Unverbindlicher Richtpreis-Rechner',
        sub: 'Ihre Kunden klicken Leistungen an und erhalten sofort eine erste Einschätzung.'
      }
    },
    {
      type: 'industry-gallery',
      cat: 'Branchen-Module',
      icon: '🖼',
      label: 'Projekt- & Showroom-Galerie',
      tag: 'Filterbar Inkl.',
      premium: 0,
      defaults: {
        title: 'Ausgewählte Referenzen & Arbeiten',
        sub: 'Hochwertige Präsentation Ihrer besten Aufträge aus der Region.'
      }
    },
    {
      type: 'industry-reviews',
      cat: 'Branchen-Module',
      icon: '★',
      label: '3D Google-Bewertungen (4,9★)',
      tag: 'Social Proof',
      premium: 0,
      defaults: {
        title: 'Das sagen Kunden aus unserer Region',
        sub: 'Echte Stimmen für sofortiges Vertrauen beim ersten Besuch.'
      }
    },
    {
      type: 'industry-faq',
      cat: 'Branchen-Module',
      icon: '❓',
      label: 'FAQ-Akkordeon (Antworten)',
      tag: 'SEO-Schema',
      premium: 0,
      defaults: {
        title: 'Häufige Fragen klar beantwortet',
        sub: 'Beantwortet Einwände vorab und stärkt Ihr Google-Ranking durch FAQ-Schema.'
      }
    },

    // 4. MOTION & 3D (4)
    {
      type: 'motion-beam',
      cat: 'Motion & 3D',
      icon: '⚡',
      label: 'Animated Conversion-Beam',
      tag: 'Magic UI',
      premium: 0,
      defaults: {
        title: 'Von der Google-Suche direkt zur Anfrage',
        sub: 'Animierte Lichtbahnen visualisieren Ihren digitalen Kundengewinnungs-Prozess.'
      }
    },
    {
      type: 'motion-3d-card',
      cat: 'Motion & 3D',
      icon: '💎',
      label: '3D Hologramm- & Gutschein-Karte',
      tag: '3D +180 €',
      premium: 180,
      defaults: {
        title: 'Exklusives Angebot & 3D-Highlight',
        sub: 'Fühlbare Perspektive und Lichtreflexe auf jedem Desktop & Smartphone.'
      }
    },
    {
      type: 'motion-physics',
      cat: 'Motion & 3D',
      icon: '🫧',
      label: '2D Physik-Badges & Tag-Wolke',
      tag: 'Physik +180 €',
      premium: 180,
      defaults: {
        title: 'Unsere Stärken zum Anfassen',
        sub: 'Interaktive Leistungs-Tags mit spielerischer Physik-Anmutung.'
      }
    },
    {
      type: 'motion-marquee',
      cat: 'Motion & 3D',
      icon: '∞',
      label: 'Endlose Regional- & Marken-Leiste',
      tag: 'Marquee Inkl.',
      premium: 0,
      defaults: {
        title: 'Tätig in der gesamten Region',
        sub: 'Gerlingen · Stuttgart · Leonberg · Ditzingen · Ludwigsburg · Korntal'
      }
    },

    // 5. KONTAKT & RECHT (4)
    {
      type: 'contact-form',
      cat: 'Kontakt & Recht',
      icon: '✉',
      label: 'Anfrageformular & Rückruf',
      tag: 'DSGVO Inkl.',
      premium: 0,
      defaults: {
        title: 'Direkt unverbindlich anfragen',
        sub: 'Antwort in der Regel noch am selben Werktag.'
      }
    },
    {
      type: 'contact-map',
      cat: 'Kontakt & Recht',
      icon: '📍',
      label: 'Standort, Anfahrt & Öffnungszeiten',
      tag: 'Local SEO',
      premium: 0,
      defaults: {
        title: 'So finden Sie uns schnell vor Ort',
        sub: 'Kostenlose Parkplätze direkt vor der Tür · Barrierefreier Zugang.'
      }
    },
    {
      type: 'contact-dock',
      cat: 'Kontakt & Recht',
      icon: '📱',
      label: 'Sticky WhatsApp- & Anruf-Dock',
      tag: 'Mobile UX',
      premium: 0,
      defaults: {
        title: 'Schnellzugriff-Leiste (Anruf · WhatsApp · Route · Termin)',
        sub: 'Immer 1 Fingertipp entfernt – maximale mobile Konversionsrate.'
      }
    },
    {
      type: 'contact-footer',
      cat: 'Kontakt & Recht',
      icon: '⚖',
      label: 'DSGVO-Footer & Pflichtseiten',
      tag: '§ 5 DDG Inkl.',
      premium: 0,
      defaults: {
        title: 'Rechtssichere Fußzeile mit Impressum & Datenschutz',
        sub: 'Ohne unnötige Tracking-Cookies · Saubere Navigation.'
      }
    }
  ];

  const PRESETS = {
    handwerk: {
      name: 'Weber Sanitär & Heizung',
      city: 'Gerlingen / Stuttgart',
      domain: 'weber-sanitaer-gerlingen.de',
      theme: 'obsidian',
      accent: '#C9A96E',
      font: 'sans',
      blocks: ['hero-emergency', 'content-stats', 'content-bento', 'content-before-after', 'industry-reviews', 'contact-form', 'contact-footer']
    },
    gastro: {
      name: 'Osteria Vela',
      city: 'Stuttgart-West',
      domain: 'osteria-vela.de',
      theme: 'espresso',
      accent: '#D4A373',
      font: 'editorial',
      blocks: ['hero-lamp', 'industry-menu', 'industry-booking', 'industry-reviews', 'contact-map', 'contact-footer']
    },
    praxis: {
      name: 'Zahnarztpraxis Dr. Keller',
      city: 'Leonberg / Gerlingen',
      domain: 'praxis-dr-keller.de',
      theme: 'alabaster',
      accent: '#0F766E',
      font: 'trust',
      blocks: ['hero-split', 'content-bento', 'industry-booking', 'content-team', 'industry-faq', 'contact-map', 'contact-footer']
    },
    kfz: {
      name: 'Brenner Kfz-Meisterbetrieb',
      city: 'Leonberg',
      domain: 'brenner-kfz.de',
      theme: 'obsidian',
      accent: '#D9381E',
      font: 'sans',
      blocks: ['hero-vortex', 'industry-calculator', 'content-bento', 'industry-reviews', 'contact-dock', 'contact-footer']
    },
    architektur: {
      name: 'Atelier KRAFT Innenausbau',
      city: 'Stuttgart',
      domain: 'atelier-kraft.de',
      theme: 'alabaster',
      accent: '#9A5B3A',
      font: 'editorial',
      blocks: ['hero-showcase', 'industry-gallery', 'content-process', 'content-team', 'contact-form', 'contact-footer']
    },
    beauty: {
      name: 'Lumina Aesthetics & Spa',
      city: 'Stuttgart-Mitte',
      domain: 'lumina-studio.de',
      theme: 'espresso',
      accent: '#C084FC',
      font: 'editorial',
      blocks: ['hero-lamp', 'industry-menu', 'motion-3d-card', 'industry-booking', 'industry-reviews', 'contact-footer']
    },
    kanzlei: {
      name: 'Kanzlei Berger & Partner',
      city: 'Stuttgart / Ditzingen',
      domain: 'kanzlei-berger.de',
      theme: 'alabaster',
      accent: '#1D4ED8',
      font: 'trust',
      blocks: ['hero-split', 'content-stats', 'content-process', 'industry-faq', 'contact-form', 'contact-footer']
    },
    handel: {
      name: 'Lavanta Markt & Feinkost',
      city: 'Gailingen / Region',
      domain: 'lavanta-markt.de',
      theme: 'alabaster',
      accent: '#8367C7',
      font: 'sans',
      blocks: ['hero-split', 'industry-gallery', 'motion-marquee', 'contact-map', 'contact-dock', 'contact-footer']
    },
    tech: {
      name: 'NexaFlow Digital GmbH',
      city: 'Stuttgart / DACH',
      domain: 'nexaflow.de',
      theme: 'obsidian',
      accent: '#C9A96E',
      font: 'sans',
      blocks: ['hero-vortex', 'motion-beam', 'content-bento', 'motion-physics', 'industry-faq', 'contact-form', 'contact-footer']
    },
    blank: {
      name: 'Ihr Unternehmen',
      city: 'Gerlingen / Stuttgart',
      domain: 'ihr-betrieb.de',
      theme: 'obsidian',
      accent: '#C9A96E',
      font: 'sans',
      blocks: []
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initBuilderStudio() {
    const root = document.getElementById('odooBuilderStudio');
    if (!root) return;

    const paletteTabs = root.querySelectorAll('#obPaletteTabs .ob-ptab');
    const paletteList = document.getElementById('obPaletteList');
    const canvasInner = document.getElementById('obCanvasInner');
    const canvasFrame = document.getElementById('obCanvasFrame');
    const presetSelect = document.getElementById('obPresetSelect');
    const vpBtns = root.querySelectorAll('[data-ob-vp]');
    const blockCountEl = document.getElementById('obBlockCount');
    const topPriceEl = document.getElementById('obTopPrice');
    const undoBtn = document.getElementById('obUndoBtn');
    const clearBtn = document.getElementById('obClearBtn');

    // Inspector inputs
    const inBizName = document.getElementById('obBizName');
    const inCity = document.getElementById('obCity');
    const inDomain = document.getElementById('obDomain');
    const themeBtns = root.querySelectorAll('[data-ob-theme]');
    const fontBtns = root.querySelectorAll('[data-ob-font]');
    const colorDots = root.querySelectorAll('#obColorDots .sw-dot');
    const customColor = document.getElementById('obCustomColor');
    const radiusBtns = root.querySelectorAll('[data-ob-radius]');
    const seoRadios = root.querySelectorAll('input[name="obSeo"]');
    const addonChecks = root.querySelectorAll('#obAddons input[type="checkbox"]');

    // Right inspector outputs
    const serpUrl = document.getElementById('obSerpUrl');
    const serpTitle = document.getElementById('obSerpTitle');
    const serpDesc = document.getElementById('obSerpDesc');
    const breakdownEl = document.getElementById('obBreakdown');
    const totalPriceEl = document.getElementById('obTotalPrice');
    const monthlyEl = document.getElementById('obMonthlyPrice');
    const tierBadgeEl = document.getElementById('obTierBadge');
    const openOrderBtn = document.getElementById('obOpenOrderBtn');
    const quickPdfBtn = document.getElementById('obQuickPdfBtn');

    // Order Modal elements
    const orderModal = document.getElementById('orderModal');
    const orderBackdrop = document.getElementById('orderModalBackdrop');
    const orderClose = document.getElementById('orderModalClose');
    const orderForm = document.getElementById('orderCheckoutForm');
    const orderSummaryBox = document.getElementById('orderSummaryBox');
    const orderResultBox = document.getElementById('orderResultBox');
    const orderRefCode = document.getElementById('orderRefCode');
    const orderPrintBtn = document.getElementById('orderPrintBtn');
    const orderWaBtn = document.getElementById('orderWaBtn');
    const orderMailBtn = document.getElementById('orderMailBtn');
    const orderCopyBtn = document.getElementById('orderCopyBtn');
    const orderCopyFeedback = document.getElementById('orderCopyFeedback');
    const orderEditBack = document.getElementById('orderEditBack');

    let activeCat = 'Hero & Shader';
    let uidSeq = 1;
    let historyStack = [];
    let draggedNewType = null;
    let draggedInstanceId = null;
    let activeCanvasShaders = [];

    const state = {
      bizName: 'Weber Sanitär & Heizung',
      city: 'Gerlingen / Stuttgart',
      domain: 'weber-sanitaer-gerlingen.de',
      theme: 'obsidian',
      font: 'sans',
      accent: '#C9A96E',
      radius: '10px',
      seo: { name: 'Basis-SEO', price: 0 },
      addons: [],
      blocks: []
    };

    function createBlockInstance(type, customOverrides = {}) {
      const def = BLOCK_CATALOG.find((b) => b.type === type) || BLOCK_CATALOG[0];
      return {
        uid: `blk_${uidSeq++}`,
        type: def.type,
        data: { ...def.defaults, ...customOverrides }
      };
    }

    function pushHistory() {
      historyStack.push(JSON.stringify(state.blocks));
      if (historyStack.length > 20) historyStack.shift();
    }

    function destroyCanvasShaders() {
      activeCanvasShaders.forEach((s) => {
        try { s.destroy(); } catch (_) {}
      });
      activeCanvasShaders = [];
    }

    function computeQuote() {
      const n = state.blocks.length;
      let baseTier = 'Starter · Basis-Präsenz';
      let basePrice = 690;
      let days = '5–7 Werktage';
      if (n >= 9) {
        baseTier = 'Signature · Flagship-Auftritt';
        basePrice = 1890;
        days = '2–3 Wochen';
      } else if (n >= 5) {
        baseTier = 'Business · Komplett-Paket';
        basePrice = 1290;
        days = '10–14 Werktage';
      }

      const items = [{ label: `${baseTier} (${n} Sektionen)`, price: `${basePrice.toLocaleString('de-DE')} €` }];
      let total = basePrice;
      let monthly = 0;

      // Charge each unique premium module type once
      const chargedPremium = new Set();
      state.blocks.forEach((b) => {
        const def = BLOCK_CATALOG.find((x) => x.type === b.type);
        if (def && def.premium > 0 && !chargedPremium.has(def.type)) {
          chargedPremium.add(def.type);
          total += def.premium;
          items.push({ label: `Modul: ${def.label}`, price: `+${def.premium} €` });
        }
      });

      if (state.seo.price > 0) {
        total += state.seo.price;
        items.push({ label: state.seo.name, price: `+${state.seo.price} €` });
      }

      state.addons.forEach((ad) => {
        if (ad.once > 0) {
          total += ad.once;
          items.push({ label: ad.name, price: `+${ad.once} €` });
        }
        if (ad.monthly > 0) {
          monthly += ad.monthly;
        }
        if (ad.name.includes('Express')) days = '4 Werktage (Express)';
      });

      return { baseTier, basePrice, total, monthly, days, items, blockCount: n };
    }

    function renderPalette() {
      if (!paletteList) return;
      const list = BLOCK_CATALOG.filter((b) => b.cat === activeCat);
      paletteList.innerHTML = list
        .map(
          (b) => `
        <div class="ob-pitem" draggable="true" data-new-block="${b.type}">
          <div class="ob-pitem-left">
            <span class="ob-picon" aria-hidden="true">${b.icon}</span>
            <div>
              <strong>${escapeHtml(b.label)}</strong>
              <small>${escapeHtml(b.tag)}</small>
            </div>
          </div>
          <button type="button" class="ob-padd" data-add-block="${b.type}" title="Auf die Leinwand hinzufügen">+</button>
        </div>`
        )
        .join('');

      paletteList.querySelectorAll('[data-new-block]').forEach((el) => {
        el.addEventListener('dragstart', (e) => {
          draggedNewType = el.dataset.newBlock;
          draggedInstanceId = null;
          e.dataTransfer.effectAllowed = 'copy';
          e.dataTransfer.setData('text/plain', draggedNewType);
          canvasInner.classList.add('is-dragging');
        });
        el.addEventListener('dragend', () => {
          draggedNewType = null;
          canvasInner.classList.remove('is-dragging');
          clearDropHighlights();
        });
      });

      paletteList.querySelectorAll('[data-add-block]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          addBlockAt(btn.dataset.addBlock, state.blocks.length);
        });
      });
    }

    function clearDropHighlights() {
      canvasInner.querySelectorAll('.ob-dropzone.is-over').forEach((z) => z.classList.remove('is-over'));
    }

    function addBlockAt(type, index, customOverrides = {}) {
      pushHistory();
      const inst = createBlockInstance(type, customOverrides);
      const idx = Math.max(0, Math.min(state.blocks.length, index));
      state.blocks.splice(idx, 0, inst);
      renderCanvas();
      updateInspector();
      const addedEl = canvasInner.querySelector(`[data-uid="${inst.uid}"]`);
      if (addedEl) addedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function renderBlockInnerHTML(blk) {
      const d = blk.data;
      const biz = escapeHtml(state.bizName || 'Ihr Unternehmen');
      const city = escapeHtml(state.city || 'Gerlingen / Stuttgart');

      switch (blk.type) {
        case 'hero-vortex':
          return `
            <div class="ob-sec ob-sec-vortex">
              <canvas class="ob-vortex-cvs" data-ob-vortex="${blk.uid}"></canvas>
              <div class="ob-vortex-content">
                <span class="ob-mini-badge" contenteditable="true" data-field="badge">${escapeHtml(d.badge)}</span>
                <h2 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h2>
                <p contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
                <span class="ob-btn-acc" contenteditable="true" data-field="cta">${escapeHtml(d.cta)}</span>
              </div>
            </div>`;
        case 'hero-split':
          return `
            <div class="ob-sec ob-sec-split">
              <div>
                <span class="ob-mini-badge" contenteditable="true" data-field="badge">${escapeHtml(d.badge)} · ${city}</span>
                <h2 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h2>
                <p contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
                <span class="ob-btn-acc" contenteditable="true" data-field="cta">${escapeHtml(d.cta)}</span>
              </div>
              <div class="ob-split-visual">
                <div class="ob-stat-pill">★ 4,9 Google-Bewertung</div>
                <strong>${biz}</strong>
                <small>Persönlich &amp; termintreu in ${city}</small>
                <div class="ob-split-bars"><span>Ladezeit 0,6 s</span><span>100 % Mobil</span></div>
              </div>
            </div>`;
        case 'hero-lamp':
          return `
            <div class="ob-sec ob-sec-lamp">
              <div class="ob-lamp-glow" aria-hidden="true"></div>
              <span class="ob-mini-badge" contenteditable="true" data-field="badge">${escapeHtml(d.badge)}</span>
              <h2 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h2>
              <p contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              <span class="ob-btn-acc" contenteditable="true" data-field="cta">${escapeHtml(d.cta)}</span>
            </div>`;
        case 'hero-emergency':
          return `
            <div class="ob-sec ob-sec-emerg">
              <div class="ob-emerg-top">⚡ 24h NOTDIENST IN ${city.toUpperCase()} · FESTPREIS-GARANTIE</div>
              <div class="ob-sec-split" style="padding:20px 0 0;">
                <div>
                  <h2 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h2>
                  <p contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
                  <span class="ob-btn-acc" contenteditable="true" data-field="cta">${escapeHtml(d.cta)}</span>
                </div>
                <div class="ob-emerg-card">
                  <span>SOFORT-RÜCKRUF</span>
                  <strong>07156 / 000 000</strong>
                  <small>Direkt vom Meister in ${city}</small>
                </div>
              </div>
            </div>`;
        case 'hero-showcase':
          return `
            <div class="ob-sec ob-sec-show3d">
              <span class="ob-mini-badge" contenteditable="true" data-field="badge">${escapeHtml(d.badge)}</span>
              <h2 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h2>
              <div class="ob-mock-browser">
                <div class="ob-mb-bar"><span></span><span></span><span></span><em>${escapeHtml(state.domain)}</em></div>
                <div class="ob-mb-body"><strong>${biz}</strong><small>3D Perspektiv-Vorschau · 99/100 PageSpeed</small></div>
              </div>
            </div>`;
        case 'content-bento':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <p class="ob-sub" contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              <div class="ob-bento-4">
                <div class="ob-btile ob-btile-wide"><span>01 / KERNLEISTUNG</span><strong>Maßgeschneiderte Umsetzung</strong><small>Direkt aus Meisterhand in ${city}</small></div>
                <div class="ob-btile"><span>02 / SPEED</span><strong>&lt; 0,8 s</strong><small>Blitzschnell mobil</small></div>
                <div class="ob-btile"><span>03 / SEO</span><strong>Platz 1–3</strong><small>Lokale Sichtbarkeit</small></div>
                <div class="ob-btile ob-btile-wide"><span>04 / SERVICE</span><strong>Persönlicher Ansprechpartner</strong><small>Schnelle Rückmeldung am selben Tag</small></div>
              </div>
            </div>`;
        case 'content-before-after':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-ba-split">
                <div class="ob-ba-old"><span>VORHER</span><strong>Veraltet &amp; unübersichtlich</strong><small>Schlecht lesbar auf dem Smartphone</small></div>
                <div class="ob-ba-new"><span>NACHHER · ${biz}</span><strong>Modern, schnell &amp; klar</strong><small>Direkte Anfragen über Google &amp; Handy</small></div>
              </div>
            </div>`;
        case 'content-team':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <p class="ob-sub" contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              <div class="ob-cols-3">
                <div class="ob-mini-card"><div class="ob-avatar">IN</div><strong>Inhaber &amp; Leitung</strong><small>Persönliche Beratung</small></div>
                <div class="ob-mini-card"><div class="ob-avatar">ME</div><strong>Meister-Team</strong><small>Zertifizierte Qualität</small></div>
                <div class="ob-mini-card"><div class="ob-avatar">SV</div><strong>Kundenservice</strong><small>Immer erreichbar</small></div>
              </div>
            </div>`;
        case 'content-process':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-proc-4">
                <div><span>01</span><strong>Erstgespräch</strong></div>
                <div><span>02</span><strong>Konzept</strong></div>
                <div><span>03</span><strong>Umsetzung</strong></div>
                <div><span>04</span><strong>Übergabe</strong></div>
              </div>
            </div>`;
        case 'content-stats':
          return `
            <div class="ob-sec">
              <div class="ob-stats-3">
                <div><strong>4,9 ★</strong><span>Google-Bewertung</span></div>
                <div><strong>+164 %</strong><span>Mehr Anfragen</span></div>
                <div><strong>100 %</strong><span>Regional in ${city}</span></div>
              </div>
            </div>`;
        case 'industry-menu':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <p class="ob-sub" contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              <div class="ob-menu-2">
                <div class="ob-mrow"><div><strong>Leistung / Klassiker A</strong><small>Transparente Beschreibung, sofort mobil lesbar</small></div><span>24,50 €</span></div>
                <div class="ob-mrow"><div><strong>Signature-Angebot B</strong><small>Beliebte Empfehlung unserer Kunden vor Ort</small></div><span>39,00 €</span></div>
                <div class="ob-mrow"><div><strong>Komplett-Service C</strong><small>Inklusive Beratung, Material &amp; Qualitätsprüfung</small></div><span>89,00 €</span></div>
                <div class="ob-mrow"><div><strong>Saison-Special D</strong><small>Jederzeit im Handumdrehen aktualisierbar</small></div><span>18,00 €</span></div>
              </div>
            </div>`;
        case 'industry-booking':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <p class="ob-sub" contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              <div class="ob-book-grid">
                <div class="ob-slots">
                  <button type="button" class="ob-slot active">Mo · 09:30</button>
                  <button type="button" class="ob-slot">Di · 11:00</button>
                  <button type="button" class="ob-slot">Mi · 14:30</button>
                  <button type="button" class="ob-slot">Do · 16:00</button>
                  <button type="button" class="ob-slot">Fr · 10:00</button>
                </div>
                <span class="ob-btn-acc">Termin verbindlich anfragen →</span>
              </div>
            </div>`;
        case 'industry-calculator':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-calc-mini" data-ob-calc>
                <div class="ob-calc-checks">
                  <label><input type="checkbox" value="220" checked /> Basis-Inspektion / Paket (220 €)</label>
                  <label><input type="checkbox" value="145" /> Zusatz-Check / Prüfung (145 €)</label>
                  <label><input type="checkbox" value="180" /> Premium-Aufbereitung (180 €)</label>
                </div>
                <div class="ob-calc-out"><span>Richtpreis:</span><strong class="ob-calc-sum">220 €</strong></div>
              </div>
            </div>`;
        case 'industry-gallery':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-cols-3">
                <div class="ob-gal-item"><span>PROJEKT 01</span><strong>Referenz ${city}</strong></div>
                <div class="ob-gal-item"><span>PROJEKT 02</span><strong>Meister-Ausführung</strong></div>
                <div class="ob-gal-item"><span>PROJEKT 03</span><strong>Vor-Ort Beispiel</strong></div>
              </div>
            </div>`;
        case 'industry-reviews':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-cols-3">
                <div class="ob-mini-card"><span style="color:#F59E0B;">★★★★★</span><p>„Sehr pünktlich, transparent und top Ergebnis!“</p><small>Kunde aus ${city}</small></div>
                <div class="ob-mini-card"><span style="color:#F59E0B;">★★★★★</span><p>„Klare Kommunikation von Anfang bis Ende.“</p><small>Google Bewertung</small></div>
                <div class="ob-mini-card"><span style="color:#F59E0B;">★★★★★</span><p>„Absolute Empfehlung in der Region!“</p><small>Stammkunde</small></div>
              </div>
            </div>`;
        case 'industry-faq':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-faq-list">
                <details open><summary>Wie schnell erhalte ich ein Angebot?</summary><p>In der Regel innerhalb von 24 Stunden klar &amp; unverbindlich.</p></details>
                <details><summary>Sind Sie auch direkt in ${city} tätig?</summary><p>Ja, wir betreuen Privat- und Gewerbekunden in der gesamten Region.</p></details>
              </div>
            </div>`;
        case 'motion-beam':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-beam-inline">
                <span>Google Suche</span><em>━━⚡━━▶</em><strong>${biz}</strong><em>━━⚡━━▶</em><span class="ob-green">Neukunde</span>
              </div>
            </div>`;
        case 'motion-3d-card':
          return `
            <div class="ob-sec">
              <div class="ob-3d-banner">
                <span>✦ 3D HOLOGRAMM-HIGHLIGHT</span>
                <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
                <p contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              </div>
            </div>`;
        case 'motion-physics':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <div class="ob-pill-cloud">
                <span>Local SEO</span><span>0,6 s Ladezeit</span><span>Meisterqualität</span><span>DSGVO-Sicher</span><span>${city}</span><span>Direkt-Kontakt</span>
              </div>
            </div>`;
        case 'motion-marquee':
          return `
            <div class="ob-sec ob-sec-marq">
              <div class="ob-marq-strip"><span>${city}</span><span>★ 4,9 Google</span><span>${biz}</span><span>Schnelle Termine</span><span>Festpreis-Garantie</span></div>
            </div>`;
        case 'contact-form':
          return `
            <div class="ob-sec">
              <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
              <p class="ob-sub" contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
              <div class="ob-fake-form">
                <div>Ihr Name</div><div>Telefon / E-Mail</div><div class="ob-ff-wide">Ihre Anfrage...</div>
                <span class="ob-btn-acc">Anfrage absenden →</span>
              </div>
            </div>`;
        case 'contact-map':
          return `
            <div class="ob-sec ob-sec-split">
              <div>
                <h3 contenteditable="true" data-field="title">${escapeHtml(d.title)}</h3>
                <p class="ob-sub" contenteditable="true" data-field="sub">${escapeHtml(d.sub)}</p>
                <small>Mo–Fr: 08:00–18:00 · ${city}</small>
              </div>
              <div class="ob-map-card">📍 Google Maps · ${city}<br /><small>Route mit 1 Klick starten</small></div>
            </div>`;
        case 'contact-dock':
          return `
            <div class="ob-sec" style="text-align:center;">
              <div class="ob-dock-preview">
                <span>☎ Anruf</span><span>💬 WhatsApp</span><span>📍 Route</span><span>📅 Termin</span>
              </div>
            </div>`;
        case 'contact-footer':
        default:
          return `
            <div class="ob-sec ob-sec-foot">
              <strong>© 2026 ${biz} · ${city}</strong>
              <span>Impressum (§ 5 DDG) · Datenschutz (DSGVO) · ${escapeHtml(state.domain)}</span>
            </div>`;
      }
    }

    function renderCanvas() {
      destroyCanvasShaders();
      if (!canvasInner) return;

      canvasFrame.dataset.theme = state.theme;
      canvasFrame.dataset.font = state.font;
      canvasFrame.style.setProperty('--ob-accent', state.accent);
      canvasFrame.style.setProperty('--ob-radius', state.radius);

      const headerBar = `
        <div class="ob-site-nav">
          <strong>${escapeHtml(state.bizName || 'Ihr Unternehmen')}</strong>
          <div class="ob-site-nav-links"><span>Leistungen</span><span>Über uns</span><span>Kontakt</span></div>
          <span class="ob-site-nav-cta">Anfragen</span>
        </div>`;

      if (!state.blocks.length) {
        canvasInner.innerHTML =
          headerBar +
          `<div class="ob-dropzone ob-drop-empty" data-drop-index="0">
             <strong>Leere Leinwand</strong>
             <span>Ziehen Sie links einen Baustein hierher oder klicken Sie auf „+“, um Ihre Website zusammenzubauen.</span>
           </div>`;
        wireCanvasInteractions();
        return;
      }

      const sectionsHtml = state.blocks
        .map((blk, idx) => {
          const def = BLOCK_CATALOG.find((x) => x.type === blk.type);
          return `
          <div class="ob-dropzone" data-drop-index="${idx}"><span>Hier ablegen</span></div>
          <div class="ob-placed" data-uid="${blk.uid}" data-idx="${idx}" draggable="true">
            <div class="ob-placed-bar">
              <span class="ob-drag-handle" title="Ziehen zum Verschieben">⠿ ${escapeHtml(def?.label || blk.type)}</span>
              <div class="ob-placed-acts">
                <button type="button" data-act="up" title="Nach oben">↑</button>
                <button type="button" data-act="down" title="Nach unten">↓</button>
                <button type="button" data-act="dup" title="Duplizieren">⎘</button>
                <button type="button" data-act="del" title="Entfernen">✕</button>
              </div>
            </div>
            ${renderBlockInnerHTML(blk)}
          </div>`;
        })
        .join('');

      canvasInner.innerHTML =
        headerBar +
        sectionsHtml +
        `<div class="ob-dropzone ob-drop-tail" data-drop-index="${state.blocks.length}"><span>+ Weiteren Baustein hier ablegen</span></div>`;

      wireCanvasInteractions();
    }

    function wireCanvasInteractions() {
      // Mount live Vortex canvases inside any placed hero-vortex block
      canvasInner.querySelectorAll('[data-ob-vortex]').forEach((cvs) => {
        if (window.CaptanShaders?.mountVortex) {
          const ctrl = window.CaptanShaders.mountVortex(cvs, {
            particleCount: 220,
            baseHue: 38,
            rangeY: 85,
            baseSpeed: 0.25,
            rangeSpeed: 1.1
          });
          activeCanvasShaders.push(ctrl);
        }
      });

      // Interactive mini booking slots & price calculator inside preview canvas
      canvasInner.querySelectorAll('.ob-slots').forEach((wrap) => {
        const btns = wrap.querySelectorAll('.ob-slot');
        btns.forEach((b) =>
          b.addEventListener('click', () => {
            btns.forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          })
        );
      });
      canvasInner.querySelectorAll('[data-ob-calc]').forEach((calc) => {
        const chks = calc.querySelectorAll('input[type="checkbox"]');
        const sumEl = calc.querySelector('.ob-calc-sum');
        const recalc = () => {
          let s = 0;
          chks.forEach((c) => { if (c.checked) s += Number(c.value || 0); });
          if (sumEl) sumEl.textContent = `${s} €`;
        };
        chks.forEach((c) => c.addEventListener('change', recalc));
      });

      // Inline contenteditable persistence
      canvasInner.querySelectorAll('.ob-placed').forEach((el) => {
        const uid = el.dataset.uid;
        const blk = state.blocks.find((b) => b.uid === uid);

        el.querySelectorAll('[contenteditable="true"]').forEach((ed) => {
          ed.addEventListener('input', () => {
            if (blk && ed.dataset.field) blk.data[ed.dataset.field] = ed.textContent.trim();
          });
        });

        // Reorder Drag events
        el.addEventListener('dragstart', (e) => {
          if (e.target.closest('[contenteditable="true"]')) {
            e.preventDefault();
            return;
          }
          draggedInstanceId = uid;
          draggedNewType = null;
          el.classList.add('is-moving');
          canvasInner.classList.add('is-dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', uid);
        });
        el.addEventListener('dragend', () => {
          draggedInstanceId = null;
          el.classList.remove('is-moving');
          canvasInner.classList.remove('is-dragging');
          clearDropHighlights();
        });

        // Up / Down / Duplicate / Delete buttons
        el.querySelectorAll('[data-act]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = state.blocks.findIndex((b) => b.uid === uid);
            if (idx < 0) return;
            const act = btn.dataset.act;
            pushHistory();
            if (act === 'up' && idx > 0) {
              const [m] = state.blocks.splice(idx, 1);
              state.blocks.splice(idx - 1, 0, m);
            } else if (act === 'down' && idx < state.blocks.length - 1) {
              const [m] = state.blocks.splice(idx, 1);
              state.blocks.splice(idx + 1, 0, m);
            } else if (act === 'dup') {
              const copy = createBlockInstance(blk.type, { ...blk.data });
              state.blocks.splice(idx + 1, 0, copy);
            } else if (act === 'del') {
              state.blocks.splice(idx, 1);
            }
            renderCanvas();
            updateInspector();
          });
        });
      });

      // Drop zones
      canvasInner.querySelectorAll('.ob-dropzone').forEach((zone) => {
        zone.addEventListener('dragover', (e) => {
          e.preventDefault();
          zone.classList.add('is-over');
        });
        zone.addEventListener('dragleave', () => {
          zone.classList.remove('is-over');
        });
        zone.addEventListener('drop', (e) => {
          e.preventDefault();
          clearDropHighlights();
          const dropIdx = Number(zone.dataset.dropIndex);
          if (draggedNewType) {
            addBlockAt(draggedNewType, dropIdx);
            draggedNewType = null;
          } else if (draggedInstanceId) {
            const oldIdx = state.blocks.findIndex((b) => b.uid === draggedInstanceId);
            if (oldIdx >= 0) {
              pushHistory();
              const [moved] = state.blocks.splice(oldIdx, 1);
              const targetIdx = oldIdx < dropIdx ? dropIdx - 1 : dropIdx;
              state.blocks.splice(Math.max(0, targetIdx), 0, moved);
              renderCanvas();
              updateInspector();
            }
            draggedInstanceId = null;
          }
        });
      });
    }

    function updateInspector() {
      const q = computeQuote();
      if (blockCountEl) blockCountEl.textContent = `${q.blockCount} Bausteine`;
      if (topPriceEl) topPriceEl.textContent = `ab ${q.total.toLocaleString('de-DE')} €`;
      if (tierBadgeEl) tierBadgeEl.textContent = `${q.baseTier} · ca. ${q.days}`;

      const cleanDom = (state.domain || 'ihr-betrieb.de').replace(/^https?:\/\//, '');
      if (serpUrl) serpUrl.textContent = `https://${cleanDom} › ${state.city.toLowerCase().split('/')[0].trim()}`;
      if (serpTitle) serpTitle.textContent = `${state.bizName} | ${state.city} · Offizielle Website`;
      if (serpDesc) {
        serpDesc.textContent = `${state.bizName} in ${state.city}: ${q.blockCount} maßgeschneiderte Bereiche, < 0,8 s Ladezeit & ${state.seo.name}. ★ 4,9`;
      }

      if (breakdownEl) {
        breakdownEl.innerHTML = q.items
          .map((i) => `<div class="cfg-bd-line"><span>${escapeHtml(i.label)}</span><strong>${escapeHtml(i.price)}</strong></div>`)
          .join('');
      }
      if (totalPriceEl) totalPriceEl.textContent = `ab ${q.total.toLocaleString('de-DE')} € *`;
      if (monthlyEl) monthlyEl.textContent = q.monthly ? `+ ${q.monthly} € / Monat Care & Wartung` : '';
    }

    function loadPreset(key, customName, customCity) {
      const p = PRESETS[key] || PRESETS.handwerk;
      pushHistory();
      state.bizName = customName || p.name;
      state.city = customCity || p.city;
      state.domain = customName
        ? `${customName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.de`
        : p.domain;
      state.theme = p.theme;
      state.accent = p.accent;
      state.font = p.font;
      state.blocks = p.blocks.map((t) => createBlockInstance(t));

      if (inBizName) inBizName.value = state.bizName;
      if (inCity) inCity.value = state.city;
      if (inDomain) inDomain.value = state.domain;
      if (customColor) customColor.value = state.accent;
      themeBtns.forEach((b) => b.classList.toggle('active', b.dataset.obTheme === state.theme));
      fontBtns.forEach((b) => b.classList.toggle('active', b.dataset.obFont === state.font));
      colorDots.forEach((d) => d.classList.toggle('active', d.dataset.color.toLowerCase() === state.accent.toLowerCase()));
      if (presetSelect && PRESETS[key]) presetSelect.value = key;

      renderCanvas();
      updateInspector();
    }

    function buildOrderPayload(refId, client) {
      const q = computeQuote();
      const blockLines = state.blocks
        .map((b, i) => {
          const def = BLOCK_CATALOG.find((x) => x.type === b.type);
          return `  ${i + 1}. ${def?.label || b.type} — „${b.data.title || ''}“`;
        })
        .join('\n');

      return (
        `CAPTAN PROJEKT-BESTELLUNG / KONZEPT-AUFTRAG\n` +
        `=============================================\n` +
        `Referenz-Nr.: ${refId}\n` +
        `Unternehmen: ${state.bizName}\n` +
        `Zielregion (Local SEO): ${state.city}\n` +
        `Wunsch-Domain: ${state.domain}\n` +
        `Design-Theme: ${state.theme} · Schrift: ${state.font} · Akzent: ${state.accent}\n` +
        `Paket-Einstufung: ${q.baseTier} (ca. ${q.days})\n` +
        `SEO-Stufe: ${state.seo.name}\n` +
        `Zusatz-Optionen: ${state.addons.map((a) => a.name).join(', ') || 'Keine'}\n` +
        `Richtpreis einmalig: ab ${q.total.toLocaleString('de-DE')} € (§ 19 UStG)\n` +
        (q.monthly ? `Laufende Betreuung: ${q.monthly} € / Monat\n` : '') +
        `---------------------------------------------\n` +
        `GEBAUTE WEBSITE-SEKTIONEN (${state.blocks.length}):\n` +
        `${blockLines || '  (Individuelle Beratung gewünscht)'}\n` +
        `---------------------------------------------\n` +
        `Ansprechpartner: ${client.name}\n` +
        `E-Mail / Telefon: ${client.contact}\n` +
        `Anmerkungen: ${client.notes || '-'}`
      );
    }

    function printOrderDossierPdf(refId, client) {
      const q = computeQuote();
      const win = window.open('', '_blank', 'width=900,height=1000');
      if (!win) return;
      const rows = state.blocks
        .map((b, i) => {
          const def = BLOCK_CATALOG.find((x) => x.type === b.type);
          return `<tr><td>${i + 1}</td><td><strong>${escapeHtml(def?.label || b.type)}</strong></td><td>${escapeHtml(b.data.title || '-')}</td></tr>`;
        })
        .join('');
      const priceRows = q.items
        .map((it) => `<tr><td colspan="2">${escapeHtml(it.label)}</td><td style="text-align:right;font-weight:700;">${escapeHtml(it.price)}</td></tr>`)
        .join('');

      win.document.write(`<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><title>CAPTAN Projekt-Dossier ${refId}</title>
        <style>
          body{font-family:Inter,Segoe UI,Arial,sans-serif;color:#0A0B0E;margin:32px;line-height:1.5;}
          .top{display:flex;justify-content:space-between;border-bottom:2px solid #0A0B0E;padding-bottom:14px;margin-bottom:22px;}
          h1{font-size:22px;margin:0 0 6px;} .meta{font-size:12px;color:#525866;}
          .grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;background:#F6F5F1;padding:14px;border-radius:10px;margin-bottom:20px;font-size:13px;}
          table{width:100%;border-collapse:collapse;margin-bottom:20px;font-size:13px;}
          th,td{padding:8px 10px;border-bottom:1px solid #E5E7EB;text-align:left;}
          th{background:#0A0B0E;color:#FFF;font-size:11px;text-transform:uppercase;letter-spacing:.06em;}
          .total{font-size:18px;font-weight:800;text-align:right;padding:12px;background:#0A0B0E;color:#FFF;border-radius:8px;}
          .note{font-size:11px;color:#525866;margin-top:14px;}
        </style></head><body>
        <div class="top">
          <div><h1>CAPTAN — Projekt- &amp; Website-Dossier</h1><div class="meta">Webdesign &amp; Digitale Präsenz · 70839 Gerlingen · kontakt@bycaptan.de</div></div>
          <div style="text-align:right;"><strong>Ref: ${escapeHtml(refId)}</strong><div class="meta">${new Date().toLocaleDateString('de-DE')}</div></div>
        </div>
        <div class="grid">
          <div><strong>Unternehmen:</strong> ${escapeHtml(state.bizName)}<br><strong>Region:</strong> ${escapeHtml(state.city)}<br><strong>Wunsch-Domain:</strong> ${escapeHtml(state.domain)}</div>
          <div><strong>Ansprechpartner:</strong> ${escapeHtml(client.name)}<br><strong>Kontakt:</strong> ${escapeHtml(client.contact)}<br><strong>Design:</strong> ${escapeHtml(state.theme)} · ${escapeHtml(state.accent)}</div>
        </div>
        <h3>1. Zusammengestellte Website-Bausteine (${state.blocks.length} Sektionen)</h3>
        <table><thead><tr><th>#</th><th>Baustein</th><th>Individuelle Überschrift</th></tr></thead><tbody>${rows || '<tr><td colspan="3">Individuelle Konzeption</td></tr>'}</tbody></table>
        <h3>2. Transparente Kalkulation</h3>
        <table><tbody>${priceRows}</tbody></table>
        <div class="total">Unverbindlicher Gesamtpreis: ab ${q.total.toLocaleString('de-DE')} € * ${q.monthly ? `(+ ${q.monthly} € / Monat Care)` : ''}</div>
        <p class="note">* Endpreise gemäß § 19 UStG (Kleinunternehmerregelung – keine Umsatzsteuer ausgewiesen). Umsetzungszeit ca. ${escapeHtml(q.days)}.</p>
        </body></html>`);
      win.document.close();
      setTimeout(() => win.print(), 250);
    }

    function openOrderModal() {
      if (!orderModal) return;
      const q = computeQuote();
      if (orderSummaryBox) {
        orderSummaryBox.innerHTML = `
          <div><strong>${escapeHtml(state.bizName)}</strong> · ${escapeHtml(state.city)}</div>
          <div>${q.blockCount} Bausteine · ${escapeHtml(q.baseTier)} · <strong>ab ${q.total.toLocaleString('de-DE')} € *</strong></div>`;
      }
      if (orderForm) orderForm.hidden = false;
      if (orderResultBox) orderResultBox.hidden = true;
      orderModal.hidden = false;
    }

    function closeOrderModal() {
      if (orderModal) orderModal.hidden = true;
    }

    // Wire Palette Tabs
    paletteTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        paletteTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.dataset.pcat;
        renderPalette();
      });
    });

    // Wire Top Toolbar
    if (presetSelect) {
      presetSelect.addEventListener('change', (e) => loadPreset(e.target.value));
    }
    vpBtns.forEach((b) => {
      b.addEventListener('click', () => {
        vpBtns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        canvasFrame.dataset.vp = b.dataset.obVp;
      });
    });
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (!historyStack.length) return;
        state.blocks = JSON.parse(historyStack.pop());
        renderCanvas();
        updateInspector();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        pushHistory();
        state.blocks = [];
        renderCanvas();
        updateInspector();
      });
    }

    // Wire Inspector inputs
    if (inBizName) inBizName.addEventListener('input', (e) => { state.bizName = e.target.value || 'Ihr Unternehmen'; renderCanvas(); updateInspector(); });
    if (inCity) inCity.addEventListener('input', (e) => { state.city = e.target.value || 'Gerlingen / Stuttgart'; renderCanvas(); updateInspector(); });
    if (inDomain) inDomain.addEventListener('input', (e) => { state.domain = e.target.value || 'ihr-betrieb.de'; updateInspector(); });

    themeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        themeBtns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.theme = b.dataset.obTheme;
        renderCanvas();
      })
    );
    fontBtns.forEach((b) =>
      b.addEventListener('click', () => {
        fontBtns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.font = b.dataset.obFont;
        renderCanvas();
      })
    );
    colorDots.forEach((d) =>
      d.addEventListener('click', () => {
        colorDots.forEach((x) => x.classList.remove('active'));
        d.classList.add('active');
        state.accent = d.dataset.color;
        if (customColor) customColor.value = state.accent;
        renderCanvas();
      })
    );
    if (customColor) {
      customColor.addEventListener('input', (e) => {
        colorDots.forEach((x) => x.classList.remove('active'));
        state.accent = e.target.value;
        renderCanvas();
      });
    }
    radiusBtns.forEach((b) =>
      b.addEventListener('click', () => {
        radiusBtns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.radius = b.dataset.obRadius;
        renderCanvas();
      })
    );
    seoRadios.forEach((r) =>
      r.addEventListener('change', () => {
        state.seo = { name: r.value, price: Number(r.dataset.price || 0) };
        updateInspector();
      })
    );
    addonChecks.forEach((c) =>
      c.addEventListener('change', () => {
        state.addons = Array.from(addonChecks)
          .filter((x) => x.checked)
          .map((x) => ({ name: x.value, once: Number(x.dataset.once || 0), monthly: Number(x.dataset.monthly || 0) }));
        updateInspector();
      })
    );

    if (openOrderBtn) openOrderBtn.addEventListener('click', openOrderModal);
    if (quickPdfBtn) {
      quickPdfBtn.addEventListener('click', () => {
        printOrderDossierPdf(`ENTWURF-${Math.floor(1000 + Math.random() * 9000)}`, {
          name: 'Vorab-Entwurf',
          contact: 'kontakt@bycaptan.de',
          notes: ''
        });
      });
    }
    if (orderBackdrop) orderBackdrop.addEventListener('click', closeOrderModal);
    if (orderClose) orderClose.addEventListener('click', closeOrderModal);
    if (orderEditBack) {
      orderEditBack.addEventListener('click', () => {
        if (orderForm) orderForm.hidden = false;
        if (orderResultBox) orderResultBox.hidden = true;
      });
    }

    let lastOrder = null;
    if (orderForm) {
      orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(orderForm);
        const client = {
          name: String(fd.get('orderName') || '').trim(),
          contact: String(fd.get('orderContact') || '').trim(),
          notes: String(fd.get('orderNotes') || '').trim()
        };
        if (!client.name || !client.contact) return;

        const refId = `CAP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const payload = buildOrderPayload(refId, client);
        lastOrder = { refId, client, payload };

        try {
          localStorage.setItem('captan_last_order', JSON.stringify(lastOrder));
        } catch (_) {}

        if (orderRefCode) orderRefCode.textContent = refId;
        if (orderWaBtn) {
          orderWaBtn.href = `https://wa.me/?text=${encodeURIComponent(payload)}`;
        }
        if (orderMailBtn) {
          const subj = encodeURIComponent(`Projekt-Bestellung ${refId}: ${state.bizName}`);
          orderMailBtn.href = `mailto:kontakt@bycaptan.de?subject=${subj}&body=${encodeURIComponent(payload)}`;
        }
        orderForm.hidden = true;
        if (orderResultBox) orderResultBox.hidden = false;
      });
    }

    if (orderPrintBtn) {
      orderPrintBtn.addEventListener('click', () => {
        if (lastOrder) printOrderDossierPdf(lastOrder.refId, lastOrder.client);
      });
    }
    if (orderCopyBtn) {
      orderCopyBtn.addEventListener('click', async () => {
        if (!lastOrder) return;
        try { await navigator.clipboard.writeText(lastOrder.payload); } catch (_) {}
        if (orderCopyFeedback) {
          orderCopyFeedback.textContent = `✓ Bestellung ${lastOrder.refId} kopiert!`;
          setTimeout(() => (orderCopyFeedback.textContent = ''), 2400);
        }
      });
    }

    // Global cross-section integration hooks
    window.addEffectBlockToBuilder = (blockType, customTitle) => {
      const def = BLOCK_CATALOG.find((b) => b.type === blockType) || BLOCK_CATALOG[0];
      activeCat = def.cat;
      paletteTabs.forEach((t) => t.classList.toggle('active', t.dataset.pcat === activeCat));
      renderPalette();
      addBlockAt(def.type, def.cat === 'Hero & Shader' ? 0 : state.blocks.length, customTitle ? { badge: `EFFEKT: ${customTitle.toUpperCase()}` } : {});
      document.getElementById('konfigurator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.openBlueprintInBuilder = (item) => {
      const catMap = {
        'Handwerk & Bau': 'handwerk',
        'Gastronomie & Food': 'gastro',
        'Gesundheit & Praxis': 'praxis',
        'Beauty & Studio': 'beauty',
        'Kfz & Mobilität': 'kfz',
        'Beratung & Recht': 'kanzlei',
        'Einzelhandel & Lokal': 'handel',
        'Bildung & Services': 'tech'
      };
      const presetKey = catMap[item.category] || 'handwerk';
      loadPreset(presetKey, item.name, 'Gerlingen / Stuttgart');
      if (item.accent) {
        state.accent = item.accent;
        if (customColor) customColor.value = item.accent;
      }
      if (state.blocks[0]) {
        state.blocks[0].data.title = item.headline;
        state.blocks[0].data.sub = item.sub;
      }
      renderCanvas();
      updateInspector();
      document.getElementById('konfigurator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.selectBuilderPreset = (presetKey) => {
      loadPreset(presetKey);
      document.getElementById('konfigurator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.CAPTAN_BUILDER_BLOCKS = BLOCK_CATALOG;

    renderPalette();
    loadPreset('handwerk');
  }

  document.addEventListener('DOMContentLoaded', initBuilderStudio);
})();
