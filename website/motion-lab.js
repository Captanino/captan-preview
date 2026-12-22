/* ==========================================================================
   CAPTAN — Aceternity-Style 20-Component Interactive Showcase Explorer
   Left Categorized Sidebar + Giant 500px Live Interactive Stage + Live Sliders
   + Direct "In Website-Baukasten einfügen ->" Integration
   ========================================================================== */

(function () {
  const COMPONENTS = [
    // 1. SHADERS & HINTERGRÜNDE (5)
    {
      id: 'vortex',
      name: 'Vortex Particle Field',
      group: 'Shaders & Hintergründe',
      source: 'Aceternity UI · Vortex',
      badge: '60 FPS · Simplex Noise',
      builderBlock: 'hero-vortex',
      hasHue: true,
      hasSpeed: true,
      desc: '600 leuchtende Partikel strömen entlang eines organischen 3D-Simplex-Noise-Feldes und reagieren sanft auf den Mauszeiger.',
      benefit: 'Sofortiger Wow-Effekt im Hero – Besucher erkennen in 0,5 Sekunden, dass hier kein Standard-Baukasten am Werk war.'
    },
    {
      id: 'wavy-ribbons',
      name: 'Wavy Silk Ribbon Shader',
      group: 'Shaders & Hintergründe',
      source: 'Aceternity UI · Wavy Background',
      badge: 'Canvas Blur · Fluid',
      builderBlock: 'hero-vortex',
      hasHue: true,
      hasSpeed: true,
      desc: 'Fünf weichgezeichnete, durchscheinende Lichtbänder gleiten wie flüssige Seide hinter Ihrer Typografie.',
      benefit: 'Ruhige, luxuriöse Atmosphäre für Architektur, Kliniken, Hotels und Premium-Dienstleister.'
    },
    {
      id: 'collision-beams',
      name: 'Background Beams w/ Collision',
      group: 'Shaders & Hintergründe',
      source: 'Aceternity UI · Beams Collision',
      badge: 'Partikel-Explosion · GPU',
      builderBlock: 'hero-lamp',
      hasHue: true,
      hasSpeed: true,
      desc: 'Leuchtende Lichtstrahlen fallen herab und zerplatzen beim Aufprall auf die Horizontlinie in feine Funken.',
      benefit: 'Dynamische Energie für Tech-Unternehmen, Elektrotechnik, Photovoltaik und Kfz-Betriebe.'
    },
    {
      id: 'lamp-spotlight',
      name: 'Lamp Conic Hero Spotlight',
      group: 'Shaders & Hintergründe',
      source: 'Aceternity UI · Lamp Effect',
      badge: 'Pure CSS · 0 KB JS',
      builderBlock: 'hero-lamp',
      hasHue: true,
      desc: 'Zwei symmetrische Konus-Lichtkegel tauchen Ihre zentrale Botschaft in dramatisches Bühnenlicht.',
      benefit: 'Maximale Fokussierung auf ein einziges starkes Angebot oder einen Marken-Slogan.'
    },
    {
      id: 'meteors-starfield',
      name: 'Meteors & Midnight Card',
      group: 'Shaders & Hintergründe',
      source: 'Magic UI · Meteors',
      badge: 'Pure CSS · Ultralight',
      builderBlock: 'motion-3d-card',
      hasHue: false,
      desc: 'Diagonale Sternschnuppen mit feinem Lichtschweif ziehen über dunkle Obsidian-Feature-Karten.',
      benefit: 'Verwandelt trockene Produkt- oder Paketkarten in hochwertige visuelle Highlights.'
    },

    // 2. 3D, GLAS & KARTEN (5)
    {
      id: 'comet-3d-foil',
      name: 'Comet 3D Holographic Foil',
      group: '3D, Glas & Karten',
      source: 'Aceternity Comet · SmoothUI Foil',
      badge: '3D Depth · Iridescent',
      builderBlock: 'motion-3d-card',
      hasHue: false,
      desc: 'Echte Z-Ebenen-Tiefe kombiniert mit einem irisierenden Hologramm-Schimmer, der Ihrem Mauszeiger folgt.',
      benefit: 'Ideal für Gutscheine, Meisterbriefe, Premium-Pakete und exklusive Referenzkarten.'
    },
    {
      id: 'macbook-3d-scroll',
      name: '3D Perspective Browser / Lid',
      group: '3D, Glas & Karten',
      source: 'Aceternity · Macbook Scroll',
      badge: '3D Perspective · Scrub',
      builderBlock: 'hero-showcase',
      hasHue: false,
      desc: 'Ein perspektivisch gekipptes Display klappt beim Ziehen/Scrollen butterweich in die volle Frontansicht auf.',
      benefit: 'Perfekt für Vorher/Nachher-Enthüllungen, Software-Demos und Immobilien-Exposés.'
    },
    {
      id: 'evervault-cipher',
      name: 'Evervault Cipher Matrix',
      group: '3D, Glas & Karten',
      source: 'Aceternity · Evervault Card',
      badge: 'Cursor Mask · Live Cipher',
      builderBlock: 'motion-3d-card',
      hasHue: false,
      desc: 'Fahren Sie über die Karte: Ein radialer Lichtkreis legt eine dynamische Zeichenmatrix frei.',
      benefit: 'Kommuniziert Sicherheit, Datenschutz (DSGVO), IT-Kompetenz und technische Präzision.'
    },
    {
      id: 'crystal-loupe',
      name: 'Crystal Optical Magnifier Loupe',
      group: '3D, Glas & Karten',
      source: 'SmoothUI Loupe · Magic UI Lens',
      badge: '2.2× Zoom · Interactive',
      builderBlock: 'content-before-after',
      hasHue: false,
      desc: 'Eine runde Kristall-Lupe folgt dem Mauszeiger und vergrößert feine Details direkt auf dem Bild oder Layout.',
      benefit: 'Herausragend für Handwerk, Goldschmiede, Architektur, Zahntechnik und Gastronomie-Fotos.'
    },
    {
      id: 'border-beam-spotlight',
      name: 'Border-Beam & Magic Spotlight',
      group: '3D, Glas & Karten',
      source: 'Magic UI · Border Beam',
      badge: '60 FPS · Conic Glow',
      builderBlock: 'content-bento',
      hasHue: true,
      desc: 'Ein kontinuierlicher Lichtstrahl umkreist den 1px-Rahmen Ihrer wichtigsten Preiskarte mit Cursor-Spotlight.',
      benefit: 'Steigert nachweislich die Klickrate auf Ihr beliebtestes Paket oder Ihr Hauptformular.'
    },

    // 3. PHYSIK, GLOBUS & INTERAKTION (5)
    {
      id: 'matter-ballpit',
      name: '2D Matter-Physics Pill Sandbox',
      group: 'Physik, Globus & Interaktion',
      source: 'Matter.js · React Bits Ballpit',
      badge: 'Real 2D Collisions',
      builderBlock: 'motion-physics',
      hasHue: true,
      desc: 'Echte Schwerkraft, Elastizität und Maus-Abstoßung: Klicken Sie in das Feld, um Ihre Leistungs-Tags springen zu lassen.',
      benefit: 'Macht Ihre Stärken spielerisch erlebbar und erhöht die Verweildauer deutlich.'
    },
    {
      id: 'dot-globe-3d',
      name: 'Interactive 3D DACH Dot-Globe',
      group: 'Physik, Globus & Interaktion',
      source: 'Magic UI · Cobe 3D Globe',
      badge: 'Drag to Rotate · 3D',
      builderBlock: 'contact-map',
      hasHue: true,
      hasSpeed: true,
      desc: 'Frei drehbarer 3D-Punkte-Globus mit leuchtenden Standort-Beacons für Gerlingen, Stuttgart, München und Zürich.',
      benefit: 'Zeigt regionale Verankerung und überregionale Reichweite auf modernstem Agentur-Niveau.'
    },
    {
      id: 'macos-dock',
      name: 'macOS Magnetic Proximity Dock',
      group: 'Physik, Globus & Interaktion',
      source: 'Magic UI Dock · Motion.dev',
      badge: 'Gaussian Spring Curve',
      builderBlock: 'contact-dock',
      hasHue: false,
      desc: 'Eine schwebende Kontakt-Leiste, deren Symbole sich bei Mausnähe geschmeidig vergrößern.',
      benefit: 'Bündelt Anruf, WhatsApp, Route, Termin und Angebot dauerhaft griffbereit.'
    },
    {
      id: 'dynamic-island',
      name: 'Dynamic Island Status-Capsule',
      group: 'Physik, Globus & Interaktion',
      source: 'SmoothUI · Dynamic Island',
      badge: 'Spring Morphing Pill',
      builderBlock: 'industry-booking',
      hasHue: false,
      desc: 'Eine federnd expandierende Status-Kapsel für Live-Hinweise wie freie Termine, Notdienst oder Bestellbestätigung.',
      benefit: 'Schafft App-Gefühl und kommuniziert Verfügbarkeit ohne nervige Pop-ups.'
    },
    {
      id: 'stacked-swipe-deck',
      name: '3D Stacked Swipe Card Deck',
      group: 'Physik, Globus & Interaktion',
      source: 'Swiper · Cult UI · SmoothUI',
      badge: '3D Depth Stack · Touch',
      builderBlock: 'industry-reviews',
      hasHue: false,
      desc: 'Fünf gestapelte 3D-Bewertungs- oder Referenzkarten, die per Klick mit Federphysik rotieren.',
      benefit: 'Präsentiert 4,9★ Google-Bewertungen platzsparend und spürbar hochwertiger als Standard-Slider.'
    },

    // 4. TYPOGRAFIE & CONVERSION (5)
    {
      id: 'split-flap-board',
      name: 'Vestaboard Split-Flap & Scramble',
      group: 'Typografie & Conversion',
      source: 'Aceternity Flip · React Bits',
      badge: 'Mechanical Flip · Cipher',
      builderBlock: 'hero-split',
      hasHue: false,
      desc: 'Mechanische Anzeigetafel wie am Flughafen kombiniert mit blitzschnellem Hyper-Text-Decoding.',
      benefit: 'Stoppt den Scroll-Reflex sofort und lenkt 100 % Aufmerksamkeit auf Ihre Kernbotschaft.'
    },
    {
      id: 'multi-node-beam',
      name: 'Animated Multi-Node Beam Graph',
      group: 'Typografie & Conversion',
      source: 'Magic UI · Animated Beam',
      badge: 'Bidirectional SVG Pulse',
      builderBlock: 'motion-beam',
      hasHue: false,
      desc: 'Leuchtende Datenpulse verbinden Google-Suche, Maps und Instagram mit Ihrer Website und Neukunden-Anfragen.',
      benefit: 'Erklärt Ihren Kunden in 2 Sekunden, wie aus Sichtbarkeit echte Anfragen entstehen.'
    },
    {
      id: 'tracing-beam',
      name: 'Sticky Tracing-Beam Timeline',
      group: 'Typografie & Conversion',
      source: 'Aceternity · Tracing Beam',
      badge: 'Progress Glow · Interactive',
      builderBlock: 'content-process',
      hasHue: false,
      desc: 'Ein vertikaler leuchtender Gradienten-Strahl füllt sich beim Durchlaufen Ihrer 4 Projekt-Meilensteine.',
      benefit: 'Nimmt Interessenten die Unsicherheit und zeigt transparent, wie einfach die Zusammenarbeit läuft.'
    },
    {
      id: 'liquid-glass-tabs',
      name: 'Liquid Glass & Morphing Tabs',
      group: 'Typografie & Conversion',
      source: 'Aceternity Glass · Motion layoutId',
      badge: 'Refractive Frost · Spring',
      builderBlock: 'industry-menu',
      hasHue: false,
      desc: 'Refraktive Glas-Oberfläche mit chromatischem Rand und gleitender Feder-Auswahl für Kategorien oder Tarife.',
      benefit: 'Gliedert Speisekarten, Preislisten oder Leistungen elegant ohne Seiten-Neuladen.'
    },
    {
      id: 'live-audit-terminal',
      name: 'Live Lighthouse & DSGVO Terminal',
      group: 'Typografie & Conversion',
      source: 'AffectUI · Origin UI Trace',
      badge: 'Staggered Diagnostic',
      builderBlock: 'content-stats',
      hasHue: false,
      desc: 'Simulierter Echtzeit-Check für Ladezeit, SSL, Schema.org und DSGVO mit laufenden Kennzahlen.',
      benefit: 'Beweist technische Überlegenheit schwarz auf weiß statt leerer Werbeversprechen.'
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initMotionAtelier() {
    const sidebar = document.getElementById('explorerSidebar');
    const stage = document.getElementById('explorerStage');
    const titleEl = document.getElementById('expTitle');
    const sourceEl = document.getElementById('expSource');
    const badgeEl = document.getElementById('expBadge');
    const descEl = document.getElementById('expDesc');
    const benefitEl = document.getElementById('expBenefit');
    const addBuilderBtn = document.getElementById('expAddToBuilder');
    const hueWrap = document.getElementById('expHueWrap');
    const hueRange = document.getElementById('expHueRange');
    const speedWrap = document.getElementById('expSpeedWrap');
    const speedRange = document.getElementById('expSpeedRange');
    const searchInput = document.getElementById('explorerSearch');
    const counterEl = document.getElementById('motionCounter');
    const viewStageBtn = document.getElementById('expViewStageBtn');
    const viewGridBtn = document.getElementById('expViewGridBtn');
    const splitWrap = document.getElementById('aceternityExplorer');
    const gridWrap = document.getElementById('explorerOverviewGrid');

    if (!sidebar || !stage) return;

    let activeId = 'vortex';
    let currentCleanup = null;
    let currentController = null;
    let filterQuery = '';

    const destroyCurrent = () => {
      if (currentCleanup) {
        try { currentCleanup(); } catch (_) {}
        currentCleanup = null;
      }
      currentController = null;
    };

    function renderSidebar() {
      const q = filterQuery.trim().toLowerCase();
      const filtered = COMPONENTS.filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q) ||
          c.source.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q)
      );

      if (counterEl) {
        counterEl.textContent = `${filtered.length} von ${COMPONENTS.length} Live-Komponenten`;
      }

      const groups = [...new Set(filtered.map((c) => c.group))];
      sidebar.innerHTML = groups
        .map((g) => {
          const items = filtered.filter((c) => c.group === g);
          return `
          <div class="exp-group">
            <div class="exp-group-label">${escapeHtml(g)}</div>
            ${items
              .map(
                (item) => `
              <button type="button" class="exp-nav-btn ${item.id === activeId ? 'active' : ''}" data-exp-id="${item.id}">
                <span>${escapeHtml(item.name)}</span>
                <small>${escapeHtml(item.source.split('·')[0].trim())}</small>
              </button>`
              )
              .join('')}
          </div>`;
        })
        .join('');

      sidebar.querySelectorAll('[data-exp-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectComponent(btn.dataset.expId);
        });
      });
    }

    function renderOverviewGrid() {
      if (!gridWrap) return;
      gridWrap.innerHTML = COMPONENTS.map(
        (c, i) => `
        <article class="exp-ov-card" data-ov-id="${c.id}">
          <div class="exp-ov-top">
            <span class="exp-ov-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="exp-ov-badge">${escapeHtml(c.badge)}</span>
          </div>
          <h4>${escapeHtml(c.name)}</h4>
          <p>${escapeHtml(c.desc)}</p>
          <div class="exp-ov-foot">
            <span>${escapeHtml(c.source)}</span>
            <button type="button" class="exp-ov-open" data-ov-open="${c.id}">Live auf Bühne →</button>
          </div>
        </article>`
      ).join('');

      gridWrap.querySelectorAll('[data-ov-open]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectComponent(btn.dataset.ovOpen);
          if (viewStageBtn) viewStageBtn.click();
          splitWrap?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }

    function selectComponent(id) {
      const comp = COMPONENTS.find((c) => c.id === id) || COMPONENTS[0];
      activeId = comp.id;
      destroyCurrent();

      sidebar.querySelectorAll('[data-exp-id]').forEach((b) => {
        b.classList.toggle('active', b.dataset.expId === activeId);
      });

      if (titleEl) titleEl.textContent = comp.name;
      if (sourceEl) sourceEl.textContent = comp.source;
      if (badgeEl) badgeEl.textContent = comp.badge;
      if (descEl) descEl.textContent = comp.desc;
      if (benefitEl) benefitEl.textContent = comp.benefit;

      if (hueWrap) hueWrap.style.display = comp.hasHue ? 'flex' : 'none';
      if (speedWrap) speedWrap.style.display = comp.hasSpeed ? 'flex' : 'none';
      if (hueRange) hueRange.value = '218';
      if (speedRange) speedRange.value = '55';

      if (addBuilderBtn) {
        addBuilderBtn.dataset.block = comp.builderBlock;
        addBuilderBtn.dataset.compName = comp.name;
      }

      mountStageFor(comp);
    }

    function mountStageFor(comp) {
      const Shaders = window.CaptanShaders;

      if (comp.id === 'vortex') {
        stage.innerHTML = `
          <canvas class="exp-full-canvas" id="expVortexCanvas"></canvas>
          <div class="exp-overlay-copy">
            <span class="exp-pill-glow">● ACETERNITY VORTEX ENGINE · LIVE</span>
            <h3>Bewegung, die im Kopf bleibt.</h3>
            <p>Fahren Sie mit der Maus durch den Partikelstrom oder ändern Sie oben Farbton &amp; Geschwindigkeit in Echtzeit.</p>
            <div class="exp-overlay-btns">
              <button type="button" class="btn btn-primary btn-sm" id="expVortexPulse">Farb-Impuls wechseln</button>
            </div>
          </div>`;
        const cvs = document.getElementById('expVortexCanvas');
        const ctrl = Shaders?.mountVortex(cvs, { particleCount: 560, baseHue: 218, rangeY: 145 });
        currentController = ctrl;
        currentCleanup = () => ctrl && ctrl.destroy();
        const pulseBtn = document.getElementById('expVortexPulse');
        if (pulseBtn) {
          let h = 218;
          pulseBtn.addEventListener('click', () => {
            h = (h + 52) % 360;
            if (hueRange) hueRange.value = String(h);
            ctrl?.update({ baseHue: h });
          });
        }
        return;
      }

      if (comp.id === 'wavy-ribbons') {
        stage.innerHTML = `
          <canvas class="exp-full-canvas" id="expWavyCanvas"></canvas>
          <div class="exp-overlay-copy">
            <span class="exp-pill-glow">● WAVY SIMPLEX SHADER</span>
            <h3>Flüssige Eleganz im Hintergrund.</h3>
            <p>Fünf organische Lichtbänder verleihen ruhigen Premium-Marken spürbare Tiefe ohne Unruhe.</p>
          </div>`;
        const ctrl = Shaders?.mountWavy(document.getElementById('expWavyCanvas'), { baseHue: 218 });
        currentController = ctrl;
        currentCleanup = () => ctrl && ctrl.destroy();
        return;
      }

      if (comp.id === 'collision-beams') {
        stage.innerHTML = `
          <canvas class="exp-full-canvas" id="expBeamsCanvas"></canvas>
          <div class="exp-overlay-copy">
            <span class="exp-pill-glow">● COLLISION BEAMS</span>
            <h3>Energie trifft Präzision.</h3>
            <p>Lichtstrahlen kollidieren physikalisch mit der Bodenlinie und lösen feine Funken-Explosionen aus.</p>
          </div>`;
        const ctrl = Shaders?.mountCollisionBeams(document.getElementById('expBeamsCanvas'), { baseHue: 218 });
        currentController = ctrl;
        currentCleanup = () => ctrl && ctrl.destroy();
        return;
      }

      if (comp.id === 'lamp-spotlight') {
        stage.innerHTML = `
          <div class="exp-lamp-scene" id="expLampScene" style="--lamp-hue: 218;">
            <div class="exp-lamp-cone exp-lamp-left"></div>
            <div class="exp-lamp-cone exp-lamp-right"></div>
            <div class="exp-lamp-bar"></div>
            <div class="exp-lamp-content">
              <span class="exp-pill-glow">● CONIC STAGE SPOTLIGHT</span>
              <h3>Ihr Angebot im Rampenlicht.</h3>
              <p>Reines GPU-CSS ohne JavaScript-Last – maximale Kontrastwirkung für Hero-Sektionen.</p>
            </div>
          </div>`;
        const lamp = document.getElementById('expLampScene');
        currentController = {
          update(next) {
            if (next.baseHue !== undefined && lamp) lamp.style.setProperty('--lamp-hue', String(next.baseHue));
          }
        };
        return;
      }

      if (comp.id === 'meteors-starfield') {
        const meteors = Array.from({ length: 18 }, (_, i) => {
          const left = (i * 19) % 100;
          const delay = ((i * 0.43) % 4).toFixed(2);
          const dur = (2.2 + (i % 4) * 0.7).toFixed(2);
          return `<span class="exp-meteor" style="left:${left}%; animation-delay:${delay}s; animation-duration:${dur}s;"></span>`;
        }).join('');
        stage.innerHTML = `
          <div class="exp-meteor-box">
            ${meteors}
            <div class="exp-meteor-card">
              <span class="exp-pill-glow">● MAGIC UI METEORS</span>
              <h3>Midnight Launch Card</h3>
              <p>Subtile Sternschnuppen erzeugen Premium-Atmosphäre auf dunklen Paket- oder Feature-Karten.</p>
              <span class="btn btn-primary btn-sm">Paket ansehen →</span>
            </div>
          </div>`;
        return;
      }

      if (comp.id === 'comet-3d-foil') {
        stage.innerHTML = `
          <div class="exp-3d-arena">
            <div class="exp-comet-card" id="expCometCard">
              <div class="exp-comet-foil"></div>
              <div class="exp-comet-top"><span>CAPTAN SIGNATURE</span><span>★ 4,9 GOOGLE</span></div>
              <div class="exp-comet-mid">
                <strong>Meisterbetrieb Flagship</strong>
                <p>Bewegen Sie die Maus über die Karte – 3D-Neigung, schwebende Z-Ebenen &amp; Hologramm-Reflex.</p>
              </div>
              <div class="exp-comet-foot"><span>Ladezeit 0,58 s</span><span>DSGVO-konform</span></div>
            </div>
          </div>`;
        const card = document.getElementById('expCometCard');
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--rx', `${((0.5 - py) * 22).toFixed(1)}deg`);
          card.style.setProperty('--ry', `${((px - 0.5) * 22).toFixed(1)}deg`);
          card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        };
        const onLeave = () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        return;
      }

      if (comp.id === 'macbook-3d-scroll') {
        stage.innerHTML = `
          <div class="exp-mac-scene">
            <div class="exp-mac-stage">
              <div class="exp-mac-lid" id="expMacLid">
                <div class="exp-mac-chrome"><span></span><span></span><span></span><em>bycaptan.de</em></div>
                <div class="exp-mac-screen">
                  <span class="exp-pill-glow">LIVE RELAUNCH</span>
                  <h4>Ihr moderner Webauftritt</h4>
                  <div class="exp-mac-grid"><div><strong>0,6 s</strong><small>Speed</small></div><div><strong>99/100</strong><small>SEO</small></div><div><strong>+164 %</strong><small>Anfragen</small></div></div>
                </div>
              </div>
              <div class="exp-mac-base"></div>
            </div>
            <label class="exp-mac-slider">
              <span>Scroll-Fortschritt simulieren: <strong id="expMacPct">68 %</strong></span>
              <input type="range" id="expMacRange" min="0" max="100" value="68" />
            </label>
          </div>`;
        const lid = document.getElementById('expMacLid');
        const rng = document.getElementById('expMacRange');
        const pct = document.getElementById('expMacPct');
        const applyTilt = (v) => {
          const p = Number(v) / 100;
          const rot = 62 * (1 - p);
          const sc = 0.82 + p * 0.18;
          lid.style.transform = `rotateX(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
          pct.textContent = `${v} %`;
        };
        applyTilt(68);
        rng.addEventListener('input', (e) => applyTilt(e.target.value));
        return;
      }

      if (comp.id === 'evervault-cipher') {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#*=<>:';
        const makeText = () =>
          Array.from({ length: 1100 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
        stage.innerHTML = `
          <div class="exp-ever-card" id="expEverCard">
            <div class="exp-ever-matrix" id="expEverMatrix">${makeText()}</div>
            <div class="exp-ever-center">
              <span class="exp-ever-orb">DSGVO<br />&amp; SSL</span>
              <small>Maus über das Feld bewegen</small>
            </div>
          </div>`;
        const card = document.getElementById('expEverCard');
        const mat = document.getElementById('expEverMatrix');
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
          mat.textContent = makeText();
        });
        return;
      }

      if (comp.id === 'crystal-loupe') {
        stage.innerHTML = `
          <div class="exp-loupe-scene" id="expLoupeScene">
            <div class="exp-loupe-artwork">
              <div class="exp-loupe-hdr"><span>ATELIER KRAFT · STUTTGART</span><span>48°46'N · 09°10'E</span></div>
              <h4>Architektur-Präzision bis ins kleinste Pixel.</h4>
              <div class="exp-loupe-cols">
                <div><strong>01 / Entwurf</strong><p>Klare Raster, feine Haarlinien und harmonische Typografie-Kontraste.</p></div>
                <div><strong>02 / Materialität</strong><p>Bewegen Sie die Maus hierüber – die optische Lupe zoomt 2,2-fach hinein.</p></div>
              </div>
            </div>
            <div class="exp-loupe-lens" id="expLoupeLens" aria-hidden="true">
              <div class="exp-loupe-zoom" id="expLoupeZoom"></div>
            </div>
          </div>`;
        const scene = document.getElementById('expLoupeScene');
        const lens = document.getElementById('expLoupeLens');
        const zoom = document.getElementById('expLoupeZoom');
        const art = scene.querySelector('.exp-loupe-artwork');
        zoom.innerHTML = art.innerHTML;
        scene.addEventListener('pointermove', (e) => {
          const r = scene.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          lens.style.opacity = '1';
          lens.style.left = `${x - 75}px`;
          lens.style.top = `${y - 75}px`;
          zoom.style.width = `${r.width}px`;
          zoom.style.height = `${r.height}px`;
          zoom.style.transform = `translate(${75 - x * 2}px, ${75 - y * 2}px) scale(2)`;
        });
        scene.addEventListener('pointerleave', () => {
          lens.style.opacity = '0';
        });
        return;
      }

      if (comp.id === 'border-beam-spotlight') {
        stage.innerHTML = `
          <div class="exp-beam-grid">
            <div class="ml-beam-card exp-beam-lg" data-exp-spot>
              <div class="ml-beam-ring"></div>
              <div class="ml-beam-inner">
                <span class="ml-chip-emerald">● BELIEBT · BUSINESS</span>
                <strong style="font-size:1.35rem;">ab 1.290 €</strong>
                <small>Kontinuierlicher Border-Beam + Cursor-Spotlight</small>
              </div>
            </div>
            <div class="ml-beam-card exp-beam-lg" data-exp-spot>
              <div class="ml-beam-ring" style="animation-delay:-2s;"></div>
              <div class="ml-beam-inner">
                <span class="ml-chip-emerald">● FLAGSHIP · SIGNATURE</span>
                <strong style="font-size:1.35rem;">ab 1.890 €</strong>
                <small>Inkl. Vortex-Shader, 3D-Showcase &amp; Local SEO Pro</small>
              </div>
            </div>
          </div>`;
        stage.querySelectorAll('[data-exp-spot]').forEach((el) => {
          el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`);
            el.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`);
          });
        });
        return;
      }

      if (comp.id === 'matter-ballpit') {
        stage.innerHTML = `
          <canvas class="exp-full-canvas" id="expBallpitCanvas"></canvas>
          <div class="exp-canvas-hud">
            <span>Klicken = Impuls · Maus bewegen = Abstoßung</span>
            <button type="button" class="ml-stage-btn" id="expDropBtn">↻ Alle neu fallen lassen</button>
          </div>`;
        const ctrl = Shaders?.mountBallpit(document.getElementById('expBallpitCanvas'), { baseHue: 218 });
        currentController = ctrl;
        currentCleanup = () => ctrl && ctrl.destroy();
        document.getElementById('expDropBtn')?.addEventListener('click', () => ctrl?.drop());
        return;
      }

      if (comp.id === 'dot-globe-3d') {
        stage.innerHTML = `
          <canvas class="exp-full-canvas" id="expGlobeCanvas" style="cursor:grab;"></canvas>
          <div class="exp-canvas-hud">
            <span>● Ziehen zum Drehen · DACH &amp; Region Stuttgart</span>
          </div>`;
        const ctrl = Shaders?.mountGlobe(document.getElementById('expGlobeCanvas'), { baseHue: 218 });
        currentController = ctrl;
        currentCleanup = () => ctrl && ctrl.destroy();
        return;
      }

      if (comp.id === 'macos-dock') {
        stage.innerHTML = `
          <div class="exp-center-demo">
            <span class="exp-pill-glow" id="expDockStatus">Maus über die Schnell-Aktionen bewegen</span>
            <div class="ml-dock exp-dock-lg" id="expDock">
              <button type="button" class="ml-dock-item" data-l="Direkt anrufen (07156...)">☎<span>Anruf</span></button>
              <button type="button" class="ml-dock-item" data-l="WhatsApp Direkt-Chat">💬<span>Chat</span></button>
              <button type="button" class="ml-dock-item" data-l="Google Maps Route">📍<span>Route</span></button>
              <button type="button" class="ml-dock-item" data-l="Online Termin buchen">📅<span>Termin</span></button>
              <button type="button" class="ml-dock-item" data-l="Digitale Preisliste">📋<span>Preise</span></button>
              <button type="button" class="ml-dock-item" data-l="4,9★ Google Bewertungen">★<span>Reviews</span></button>
              <button type="button" class="ml-dock-item" data-l="Kostenloser Website-Check">⚡<span>Check</span></button>
            </div>
          </div>`;
        const dock = document.getElementById('expDock');
        const status = document.getElementById('expDockStatus');
        const items = Array.from(dock.querySelectorAll('.ml-dock-item'));
        dock.addEventListener('pointermove', (e) => {
          items.forEach((b) => {
            const r = b.getBoundingClientRect();
            const d = Math.abs(e.clientX - (r.left + r.width / 2));
            const sc = 1 + Math.max(0, 1 - d / 120) * 0.5;
            const ly = Math.max(0, 1 - d / 120) * -14;
            b.style.transform = `translateY(${ly.toFixed(1)}px) scale(${sc.toFixed(2)})`;
          });
        });
        dock.addEventListener('pointerleave', () => {
          items.forEach((b) => (b.style.transform = 'translateY(0) scale(1)'));
        });
        items.forEach((b) => b.addEventListener('click', () => (status.textContent = `✓ Ausgewählt: ${b.dataset.l}`)));
        return;
      }

      if (comp.id === 'dynamic-island') {
        stage.innerHTML = `
          <div class="exp-center-demo">
            <div class="exp-island" id="expIsland" data-state="compact">
              <div class="exp-island-head">
                <span class="pulse-dot"></span>
                <strong id="expIslandTitle">CAPTAN · Online in Gerlingen</strong>
                <span class="exp-island-tag" id="expIslandTag">0,6 s</span>
              </div>
              <div class="exp-island-extra" id="expIslandExtra"></div>
            </div>
            <div class="exp-state-btns">
              <button type="button" class="ml-stage-btn" data-isl="compact">Kompakt</button>
              <button type="button" class="ml-stage-btn" data-isl="booking">Neuer Termin</button>
              <button type="button" class="ml-stage-btn" data-isl="call">24h Notdienst</button>
              <button type="button" class="ml-stage-btn" data-isl="seo">Google SEO 99/100</button>
            </div>
          </div>`;
        const isl = document.getElementById('expIsland');
        const it = document.getElementById('expIslandTitle');
        const tg = document.getElementById('expIslandTag');
        const ex = document.getElementById('expIslandExtra');
        const states = {
          compact: { t: 'CAPTAN · Online in Gerlingen', tag: '0,6 s', html: '' },
          booking: {
            t: 'Termin bestätigt · Morgen 10:30',
            tag: 'KALENDER',
            html: '<p>Automatische Bestätigung per E-Mail &amp; WhatsApp direkt an Ihren Kunden.</p>'
          },
          call: {
            t: '24/7 Notdienst erreichbar',
            tag: 'SOFORT',
            html: '<p>Ein Fingertipp auf dem Smartphone wählt direkt Ihre Notdienst-Nummer.</p>'
          },
          seo: {
            t: 'Local SEO · Platz 1–3 Potenzial',
            tag: '99/100',
            html: '<p>Saubere Schema.org-Struktur für Gerlingen, Stuttgart, Leonberg &amp; Ditzingen.</p>'
          }
        };
        stage.querySelectorAll('[data-isl]').forEach((b) => {
          b.addEventListener('click', () => {
            const s = states[b.dataset.isl];
            isl.dataset.state = b.dataset.isl;
            it.textContent = s.t;
            tg.textContent = s.tag;
            ex.innerHTML = s.html;
          });
        });
        return;
      }

      if (comp.id === 'stacked-swipe-deck') {
        const reviews = [
          { tag: 'HANDWERK · GERLINGEN', quote: '„Seit dem Relaunch erhalten wir doppelt so viele direkte Bad-Anfragen.“', who: 'Weber Sanitär & Heizung' },
          { tag: 'GASTRONOMIE · STUTTGART', quote: '„Endlich eine mobile Speisekarte ohne PDF-Zoom – Gäste reservieren direkt.“', who: 'Osteria Vela' },
          { tag: 'PRAXIS · LEONBERG', quote: '„Ruhiges, seriöses Design. Neue Patienten buchen ihren Termin in 30 Sekunden.“', who: 'Zahnarztpraxis Dr. Keller' },
          { tag: 'KFZ · LEONBERG', quote: '„Der Service-Preisrechner spart uns täglich 15 Rückfragen am Telefon.“', who: 'Brenner Kfz-Technik' }
        ];
        stage.innerHTML = `
          <div class="exp-center-demo">
            <div class="exp-deck" id="expDeck">
              ${reviews
                .map(
                  (r, i) => `
                <div class="exp-deck-card" data-dpos="${i}">
                  <span class="ml-chip-emerald">★★★★★ · ${r.tag}</span>
                  <h4>${r.quote}</h4>
                  <small>${r.who}</small>
                </div>`
                )
                .join('')}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="expDeckNext">Nächste Karte blättern →</button>
          </div>`;
        const cards = Array.from(stage.querySelectorAll('.exp-deck-card'));
        let off = 0;
        const cycle = () => {
          off = (off + 1) % cards.length;
          cards.forEach((c, i) => (c.dataset.dpos = String((i + off) % cards.length)));
        };
        document.getElementById('expDeckNext')?.addEventListener('click', cycle);
        cards.forEach((c) => c.addEventListener('click', cycle));
        return;
      }

      if (comp.id === 'split-flap-board') {
        const lines = ['WEBSITES MIT CHARAKTER', 'GERLINGEN & STUTTGART ', 'UNTER 0,8 SEKUNDEN    ', 'MEHR KUNDEN VOR ORT   '];
        let idx = 0;
        stage.innerHTML = `
          <div class="exp-center-demo">
            <div class="exp-flap-board" id="expFlapBoard"></div>
            <button type="button" class="btn btn-primary btn-sm" id="expFlapBtn">⚡ Anzeigetafel umklappen</button>
          </div>`;
        const board = document.getElementById('expFlapBoard');
        const renderBoard = (str) => {
          board.innerHTML = str
            .split('')
            .map((ch, i) => `<span class="exp-flap-tile" style="animation-delay:${(i * 0.025).toFixed(3)}s">${ch === ' ' ? '&nbsp;' : escapeHtml(ch)}</span>`)
            .join('');
        };
        renderBoard(lines[0]);
        document.getElementById('expFlapBtn')?.addEventListener('click', () => {
          idx = (idx + 1) % lines.length;
          renderBoard(lines[idx]);
        });
        return;
      }

      if (comp.id === 'multi-node-beam') {
        stage.innerHTML = `
          <div class="exp-beam-graph">
            <svg viewBox="0 0 600 220" class="ml-flow-svg" aria-hidden="true">
              <defs>
                <linearGradient id="expBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#2563EB" stop-opacity="0" />
                  <stop offset="50%" stop-color="#60A5FA" stop-opacity="1" />
                  <stop offset="100%" stop-color="#10B981" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path d="M90,48 C200,48 210,110 300,110" class="ml-flow-base" />
              <path d="M90,110 C200,110 210,110 300,110" class="ml-flow-base" />
              <path d="M90,172 C200,172 210,110 300,110" class="ml-flow-base" />
              <path d="M300,110 C395,110 410,70 510,70" class="ml-flow-base" />
              <path d="M300,110 C395,110 410,150 510,150" class="ml-flow-base" />

              <path d="M90,48 C200,48 210,110 300,110" class="ml-flow-glow" style="stroke:url(#expBeamGrad)" />
              <path d="M90,110 C200,110 210,110 300,110" class="ml-flow-glow ml-flow-d2" style="stroke:url(#expBeamGrad)" />
              <path d="M90,172 C200,172 210,110 300,110" class="ml-flow-glow ml-flow-d3" style="stroke:url(#expBeamGrad)" />
              <path d="M300,110 C395,110 410,70 510,70" class="ml-flow-glow ml-flow-d2" style="stroke:url(#expBeamGrad)" />
              <path d="M300,110 C395,110 410,150 510,150" class="ml-flow-glow ml-flow-d3" style="stroke:url(#expBeamGrad)" />
            </svg>
            <span class="exp-gnode" style="left:14%;top:22%;">Google Suche</span>
            <span class="exp-gnode" style="left:14%;top:50%;">Google Maps</span>
            <span class="exp-gnode" style="left:14%;top:78%;">Instagram</span>
            <span class="exp-gnode exp-gcore" style="left:50%;top:50%;">CAPTAN ENGINE</span>
            <span class="exp-gnode exp-ggreen" style="left:85%;top:32%;">Telefon-Anrufe</span>
            <span class="exp-gnode exp-ggreen" style="left:85%;top:68%;">Online-Termine</span>
          </div>`;
        return;
      }

      if (comp.id === 'tracing-beam') {
        stage.innerHTML = `
          <div class="exp-trace-wrap">
            <div class="exp-trace-rail"><div class="exp-trace-fill" id="expTraceFill" style="height:68%;"></div></div>
            <div class="exp-trace-steps" id="expTraceSteps">
              <div class="exp-tstep active"><span>01</span><div><strong>Kostenlose Ist-Analyse</strong><small>Wir finden Schwachstellen in Mobil-Ansicht, Ladezeit &amp; Local SEO.</small></div></div>
              <div class="exp-tstep active"><span>02</span><div><strong>Interaktiver Design-Entwurf</strong><small>Sie sehen Ihre neue Seite live, bevor eine einzige Rechnung gestellt wird.</small></div></div>
              <div class="exp-tstep active"><span>03</span><div><strong>Feinschliff &amp; Performance</strong><small>Sauberer Code (&lt; 0,8 s), DSGVO-Struktur und Klick-zum-Anrufen.</small></div></div>
              <div class="exp-tstep"><span>04</span><div><strong>Go-Live &amp; Betreuung</strong><small>Domain, SSL und auf Wunsch laufende Pflege aus einer Hand.</small></div></div>
            </div>
            <label class="exp-mac-slider">
              <span>Projekt-Fortschritt testen:</span>
              <input type="range" id="expTraceRng" min="15" max="100" value="68" />
            </label>
          </div>`;
        const fill = document.getElementById('expTraceFill');
        const steps = Array.from(stage.querySelectorAll('.exp-tstep'));
        document.getElementById('expTraceRng')?.addEventListener('input', (e) => {
          const val = Number(e.target.value);
          fill.style.height = `${val}%`;
          steps.forEach((st, idx) => st.classList.toggle('active', val >= (idx + 1) * 24));
        });
        return;
      }

      if (comp.id === 'liquid-glass-tabs') {
        stage.innerHTML = `
          <div class="exp-glass-scene">
            <div class="exp-glass-orb exp-go1"></div>
            <div class="exp-glass-orb exp-go2"></div>
            <div class="exp-glass-panel">
              <div class="ml-morph-bar" id="expGlassBar">
                <div class="ml-morph-pill" id="expGlassPill"></div>
                <button type="button" class="ml-morph-tab active" data-gc="Refraktive Glas-Oberfläche mit chromatischem Rand und höchster Lesbarkeit.">Liquid Glass</button>
                <button type="button" class="ml-morph-tab" data-gc="Butterweicher Feder-Wechsel zwischen Leistungen, Preisen oder Öffnungszeiten.">Spring Tabs</button>
                <button type="button" class="ml-morph-tab" data-gc="Vollständig barrierefrei, 60 FPS und perfekt auf iPhone &amp; Android bedienbar.">Mobile UX</button>
              </div>
              <p class="exp-glass-copy" id="expGlassCopy">Refraktive Glas-Oberfläche mit chromatischem Rand und höchster Lesbarkeit.</p>
            </div>
          </div>`;
        const bar = document.getElementById('expGlassBar');
        const pill = document.getElementById('expGlassPill');
        const copy = document.getElementById('expGlassCopy');
        const tabs = Array.from(bar.querySelectorAll('.ml-morph-tab'));
        const move = (t) => {
          pill.style.width = `${t.offsetWidth}px`;
          pill.style.transform = `translateX(${t.offsetLeft - 4}px)`;
        };
        requestAnimationFrame(() => move(tabs[0]));
        tabs.forEach((t) =>
          t.addEventListener('click', () => {
            tabs.forEach((x) => x.classList.remove('active'));
            t.classList.add('active');
            move(t);
            copy.textContent = t.dataset.gc;
          })
        );
        return;
      }

      if (comp.id === 'live-audit-terminal') {
        stage.innerHTML = `
          <div class="exp-term-box">
            <div class="exp-term-top"><span>captan-audit — https://ihr-betrieb.de</span><button type="button" class="ml-stage-btn" id="expTermRun">▶ Neu prüfen</button></div>
            <div class="exp-term-body" id="expTermBody">
              <div class="exp-tline show"><em>[0.08s]</em> ✓ TLS 1.3 / HTTPS Zertifikat verifiziert</div>
              <div class="exp-tline show"><em>[0.24s]</em> ✓ Largest Contentful Paint (LCP): <strong>0,56 s (99/100)</strong></div>
              <div class="exp-tline show"><em>[0.41s]</em> ✓ Mobile Tap-Targets &amp; Klick-Anruf aktiv</div>
              <div class="exp-tline show"><em>[0.58s]</em> ✓ Schema.org LocalBusiness (Gerlingen / Stuttgart) valide</div>
              <div class="exp-tline show"><em>[0.72s]</em> ✓ DSGVO-Check: 0 unerwünschte Dritt-Tracker erkannt</div>
            </div>
          </div>`;
        const lines = Array.from(stage.querySelectorAll('.exp-tline'));
        document.getElementById('expTermRun')?.addEventListener('click', () => {
          lines.forEach((l) => l.classList.remove('show'));
          lines.forEach((l, i) => setTimeout(() => l.classList.add('show'), 160 * (i + 1)));
        });
      }
    }

    if (hueRange) {
      hueRange.addEventListener('input', (e) => {
        currentController?.update?.({ baseHue: Number(e.target.value) });
      });
    }

    if (speedRange) {
      speedRange.addEventListener('input', (e) => {
        const v = Number(e.target.value) / 50;
        currentController?.update?.({
          baseSpeed: 0.25 * v,
          rangeSpeed: 1.3 * v,
          speed: 0.003 * v,
          speedMult: v
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        filterQuery = e.target.value;
        renderSidebar();
      });
    }

    if (addBuilderBtn) {
      addBuilderBtn.addEventListener('click', () => {
        const blk = addBuilderBtn.dataset.block || 'hero-vortex';
        if (typeof window.addEffectBlockToBuilder === 'function') {
          window.addEffectBlockToBuilder(blk, addBuilderBtn.dataset.compName || '');
        }
      });
    }

    if (viewStageBtn && viewGridBtn && splitWrap && gridWrap) {
      viewStageBtn.addEventListener('click', () => {
        viewStageBtn.classList.add('active');
        viewGridBtn.classList.remove('active');
        splitWrap.hidden = false;
        gridWrap.hidden = true;
      });
      viewGridBtn.addEventListener('click', () => {
        viewGridBtn.classList.add('active');
        viewStageBtn.classList.remove('active');
        splitWrap.hidden = true;
        gridWrap.hidden = false;
      });
    }

    renderSidebar();
    renderOverviewGrid();
    selectComponent('vortex');
  }

  window.CAPTAN_MOTION_DEMOS = COMPONENTS;
  window.initMotionAtelier = initMotionAtelier;
  document.addEventListener('DOMContentLoaded', initMotionAtelier);
})();
