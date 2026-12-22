/* ==========================================================================
   CAPTAN — Interaktives UI/UX & Motion-Atelier (16 Live Playgrounds)
   Clean-Room 60fps Vanilla HTML/CSS/Canvas/SVG — 0 KB External Bloat, DSGVO-Safe
   Inspired by: Aceternity UI, Magic UI, Spell UI, SmoothUI, Cult UI, Planes,
   Craftwork, Park UI, AffectUI, Lenis, GSAP, Motion, Matter.js, Three.js,
   Paper.js, Theatre.js, Barba.js, Swiper, Anime.js & Lottie.
   ========================================================================== */

(function () {
  const MOTION_DEMOS = [
    {
      id: 'beam-spotlight',
      name: 'Border-Beam & Cursor-Spotlight',
      category: 'Anti-Slop UI',
      source: 'Magic UI · Aceternity',
      perf: '60 FPS · CSS/GPU',
      priceAdd: 0,
      benefit: 'Lenkt den Blick sofort auf Ihr Hauptpaket oder Ihren Termin-Button.',
      stageHtml: `
        <div class="ml-beam-card" data-ml-spotlight>
          <div class="ml-beam-ring" aria-hidden="true"></div>
          <div class="ml-beam-inner">
            <span class="ml-chip-emerald">● LIVE-SPOTLIGHT</span>
            <strong>Business Flagship</strong>
            <small>Bewegen Sie die Maus über diese Fläche</small>
          </div>
        </div>`
    },
    {
      id: 'tilt-glare-3d',
      name: '3D Parallax & Holographic Glare',
      category: '3D & Physik',
      source: 'Aceternity Comet · SmoothUI Foil',
      perf: '60 FPS · 3D GPU',
      priceAdd: 180,
      benefit: 'Verleiht Referenzkarten, Produkt-Showcases und Gutscheinen spürbare Tiefe.',
      stageHtml: `
        <div class="ml-tilt-wrap">
          <div class="ml-tilt-card" data-ml-tilt>
            <div class="ml-tilt-glare" aria-hidden="true"></div>
            <div class="ml-tilt-top"><span>CAPTAN 3D</span><span>★ 4,9</span></div>
            <div class="ml-tilt-mid"><strong>Meisterbetrieb</strong><small>Z-Tiefe &amp; Lichtreflex</small></div>
          </div>
        </div>`
    },
    {
      id: 'matter-gravity',
      name: '2D Physik & Gravity-Tags',
      category: '3D & Physik',
      source: 'Matter.js Physik-Archetyp',
      perf: 'Canvas 2D · Interaktiv',
      priceAdd: 180,
      benefit: 'Spielerische Leistungs-Badges, die Kunden aktiv anklicken und länger auf der Seite halten.',
      stageHtml: `
        <div class="ml-canvas-box">
          <canvas class="ml-canvas" id="mlMatterCanvas" aria-label="Interaktive Physik-Badges"></canvas>
          <button type="button" class="ml-stage-btn" id="mlMatterDrop">↻ Neu fallen lassen</button>
        </div>`
    },
    {
      id: 'magnetic-dock',
      name: 'Spring Magnetic Action-Dock',
      category: 'Conversion-UX',
      source: 'Magic UI Dock · Motion.dev',
      perf: '60 FPS · Spring UX',
      priceAdd: 0,
      benefit: 'Direkte Schnellleiste für Anruf, WhatsApp, Route und Online-Termin auf jedem Gerät.',
      stageHtml: `
        <div class="ml-dock-stage">
          <div class="ml-dock" id="mlDock" role="group" aria-label="Schnellzugriff Dock">
            <button type="button" class="ml-dock-item" data-label="Anruf">☎<span>Anruf</span></button>
            <button type="button" class="ml-dock-item" data-label="WhatsApp">💬<span>Chat</span></button>
            <button type="button" class="ml-dock-item" data-label="Maps">📍<span>Route</span></button>
            <button type="button" class="ml-dock-item" data-label="Termin">📅<span>Termin</span></button>
            <button type="button" class="ml-dock-item" data-label="Angebot">⚡<span>Check</span></button>
          </div>
          <small class="ml-dock-hint" id="mlDockHint">Maus über die Symbole führen</small>
        </div>`
    },
    {
      id: 'kinetic-scramble',
      name: 'Hyper-Text Scramble & Split-Flap',
      category: 'Motion & Scroll',
      source: 'Spell UI · Magic UI · Typed.js',
      perf: '60 FPS · Zero-Deps',
      priceAdd: 0,
      benefit: 'Moderne Hero-Überschriften, die sich sofort von austauschbaren Baukasten-Seiten abheben.',
      stageHtml: `
        <div class="ml-scramble-stage">
          <span class="ml-mono-mini">KLICK ODER HOVER</span>
          <div class="ml-scramble-text" id="mlScrambleText">MEHR KUNDEN VOR ORT</div>
          <button type="button" class="ml-stage-btn" id="mlScrambleBtn">⚡ Neu decodieren</button>
        </div>`
    },
    {
      id: 'animated-beam',
      name: 'Animated Conversion-Beam',
      category: 'Conversion-UX',
      source: 'Magic UI Animated Beam',
      perf: 'SVG GPU · 2 KB',
      priceAdd: 0,
      benefit: 'Macht komplexe Abläufe (Google-Suche → Website → Anfrage) auf einen Blick verständlich.',
      stageHtml: `
        <div class="ml-beam-flow">
          <svg viewBox="0 0 320 120" class="ml-flow-svg" aria-hidden="true">
            <defs>
              <linearGradient id="mlPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#2563EB" stop-opacity="0" />
                <stop offset="50%" stop-color="#60A5FA" stop-opacity="1" />
                <stop offset="100%" stop-color="#10B981" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path d="M52,32 C110,32 110,60 160,60" class="ml-flow-base" />
            <path d="M52,88 C110,88 110,60 160,60" class="ml-flow-base" />
            <path d="M160,60 C210,60 215,60 268,60" class="ml-flow-base" />
            <path d="M52,32 C110,32 110,60 160,60" class="ml-flow-glow" />
            <path d="M52,88 C110,88 110,60 160,60" class="ml-flow-glow ml-flow-d2" />
            <path d="M160,60 C210,60 215,60 268,60" class="ml-flow-glow ml-flow-d3" />
          </svg>
          <span class="ml-node ml-n1">Google</span>
          <span class="ml-node ml-n2">Maps</span>
          <span class="ml-node ml-n-core">CAPTAN</span>
          <span class="ml-node ml-n3">Anfrage</span>
        </div>`
    },
    {
      id: 'number-ticker',
      name: 'Spring Number-Ticker',
      category: 'Conversion-UX',
      source: 'AffectUI · Magic UI · Ola',
      perf: 'Tabular-Nums · Eased',
      priceAdd: 0,
      benefit: 'Zählt Kennzahlen wie Bewertungen, Jahre Erfahrung oder Ladezeiten flüssig hoch.',
      stageHtml: `
        <div class="ml-ticker-stage">
          <div class="ml-ticker-row">
            <div><strong id="mlTick1">+164 %</strong><small>Mehr Anfragen</small></div>
            <div><strong id="mlTick2">0,58 s</strong><small>Ladezeit</small></div>
            <div><strong id="mlTick3">99/100</strong><small>PageSpeed</small></div>
          </div>
          <button type="button" class="ml-stage-btn" id="mlTickReplay">↻ Zähler starten</button>
        </div>`
    },
    {
      id: 'card-stack-3d',
      name: '3D Stacked Review-Deck',
      category: 'Anti-Slop UI',
      source: 'Swiper · SmoothUI · Cult UI',
      perf: 'Touch & Click Ready',
      priceAdd: 0,
      benefit: 'Präsentiert Kundenstimmen und Referenzen kompakt im interaktiven 3D-Kartenstapel.',
      stageHtml: `
        <div class="ml-stack-stage" id="mlCardStack">
          <div class="ml-stack-card" data-pos="0">
            <span class="ml-chip-emerald">★★★★★ GOOGLE</span>
            <strong>„Seit dem Relaunch klingelt das Telefon doppelt so oft.“</strong>
            <small>Handwerksbetrieb · Gerlingen</small>
          </div>
          <div class="ml-stack-card" data-pos="1">
            <span class="ml-chip-emerald">★★★★★ GOOGLE</span>
            <strong>„Endlich mobil lesbare Speisekarte ohne PDF-Zoom.“</strong>
            <small>Gastronomie · Stuttgart-West</small>
          </div>
          <div class="ml-stack-card" data-pos="2">
            <span class="ml-chip-emerald">★★★★★ GOOGLE</span>
            <strong>„In 7 Tagen online – seriös, schnell und ohne Stress.“</strong>
            <small>Arztpraxis · Leonberg</small>
          </div>
          <button type="button" class="ml-stage-btn ml-stack-btn" id="mlStackNext">Nächste Karte →</button>
        </div>`
    },
    {
      id: 'morph-tabs',
      name: 'Dynamic Island & Morph-Tabs',
      category: 'Anti-Slop UI',
      source: 'SmoothUI Island · Motion layoutId',
      perf: 'Spring Pill · Fluid',
      priceAdd: 0,
      benefit: 'Wechselt Preise, Öffnungszeiten oder Leistungen mit butterweichem Indikator ohne Seitenreload.',
      stageHtml: `
        <div class="ml-morph-stage">
          <div class="ml-morph-bar" id="mlMorphBar">
            <div class="ml-morph-pill" id="mlMorphPill" aria-hidden="true"></div>
            <button type="button" class="ml-morph-tab active" data-copy="Individuelles Design ohne Templates – exakt auf Ihre Region zugeschnitten.">Design</button>
            <button type="button" class="ml-morph-tab" data-copy="Unter 0,8 s Ladezeit auf 4G-Smartphones dank sauberem Code.">Speed</button>
            <button type="button" class="ml-morph-tab" data-copy="Strukturierte LocalBusiness-Daten für Google Maps &amp; Region Stuttgart.">Local SEO</button>
          </div>
          <p class="ml-morph-out" id="mlMorphOut">Individuelles Design ohne Templates – exakt auf Ihre Region zugeschnitten.</p>
        </div>`
    },
    {
      id: 'vector-wave',
      name: 'Interaktives Vektor-Wellenfeld',
      category: '3D & Physik',
      source: 'Paper.js · p5.js · Two.js',
      perf: 'Canvas 2D · 60 FPS',
      priceAdd: 180,
      benefit: 'Architektonischer Hintergrund, der dezent auf den Mauszeiger reagiert statt statisch zu wirken.',
      stageHtml: `
        <div class="ml-canvas-box">
          <canvas class="ml-canvas" id="mlWaveCanvas" aria-label="Interaktives Vektor-Wellenfeld"></canvas>
          <span class="ml-canvas-tag">Maus bewegen → Feld verformt sich</span>
        </div>`
    },
    {
      id: 'timeline-scrub',
      name: 'Timeline-Keyframe Scrubber',
      category: 'Motion & Scroll',
      source: 'Theatre.js · GSAP ScrollTrigger',
      perf: 'Scroll-Sync Ready',
      priceAdd: 180,
      benefit: 'Choreografiert Produkt-Enthüllungen präzise synchron zum Scrollen Ihrer Besucher.',
      stageHtml: `
        <div class="ml-scrub-stage">
          <div class="ml-scrub-preview">
            <div class="ml-scrub-box" id="mlScrubBox">
              <span class="ml-chip-emerald">KEYFRAME</span>
              <strong>Hero Reveal</strong>
            </div>
          </div>
          <div class="ml-scrub-ctrl">
            <span id="mlScrubTime">0.65 s</span>
            <input type="range" id="mlScrubRange" min="0" max="100" value="65" aria-label="Timeline Keyframe testen" />
          </div>
        </div>`
    },
    {
      id: 'view-transition',
      name: 'App-View Page-Transition',
      category: 'Motion & Scroll',
      source: 'Barba.js · View Transitions API',
      perf: 'Instant Swap · Smooth',
      priceAdd: 180,
      benefit: 'Unterseiten wechseln nahtlos wie in einer nativen App – ohne weißes Flackern.',
      stageHtml: `
        <div class="ml-vt-stage">
          <div class="ml-vt-bar">
            <span class="ml-vt-url" id="mlVtUrl">bycaptan.de/start</span>
            <button type="button" class="ml-vt-switch" id="mlVtToggle">Seite wechseln ⇄</button>
          </div>
          <div class="ml-vt-body" id="mlVtBody">
            <strong>Startseite · Übersicht</strong>
            <small>Nahtloser Übergang mit sanftem Blur-Morph</small>
          </div>
        </div>`
    },
    {
      id: 'live-audit-trace',
      name: 'Live-Audit Status-Trace',
      category: 'Conversion-UX',
      source: 'AffectUI · Cult UI Terminal',
      perf: 'Staggered Reveal',
      priceAdd: 0,
      benefit: 'Zeigt technische Qualität (SSL, Speed, DSGVO, SEO) transparent als vertrauensbildenden Live-Check.',
      stageHtml: `
        <div class="ml-trace-stage">
          <div class="ml-trace-list" id="mlTraceList">
            <div class="ml-trace-row show"><span>✓</span> HTTPS / SSL-Zertifikat aktiv <em>12 ms</em></div>
            <div class="ml-trace-row show"><span>✓</span> Mobile LCP &lt; 0,8 s erreicht <em>99/100</em></div>
            <div class="ml-trace-row show"><span>✓</span> Schema.org LocalBusiness OK <em>Valid</em></div>
            <div class="ml-trace-row show"><span>✓</span> DSGVO ohne Dritt-Tracker <em>Sauber</em></div>
          </div>
          <button type="button" class="ml-stage-btn" id="mlTraceRun">▶ Check abspielen</button>
        </div>`
    },
    {
      id: 'webgl-wireframe',
      name: '3D Wireframe & Aurora-Mesh',
      category: '3D & Physik',
      source: 'Three.js · PixiJS · Lume',
      perf: '3D Projection · 60 FPS',
      priceAdd: 180,
      benefit: 'Beeindruckendes 3D-Hero-Objekt für Tech-, Architektur-, Kfz- oder Premium-Marken.',
      stageHtml: `
        <div class="ml-canvas-box ml-aurora-bg">
          <canvas class="ml-canvas" id="mlCubeCanvas" aria-label="3D Wireframe Objekt"></canvas>
          <span class="ml-canvas-tag">3D-Rotation folgt dem Zeiger</span>
        </div>`
    },
    {
      id: 'svg-micro-morph',
      name: 'Vektor Micro-Icon Draw',
      category: 'Motion & Scroll',
      source: 'Lottie · Anime.js · Spell UI',
      perf: 'SVG Stroke · < 1 KB',
      priceAdd: 0,
      benefit: 'Feine gezeichnete Häkchen, Icons und Unterschriften, die Qualität im Detail signalisieren.',
      stageHtml: `
        <div class="ml-svg-stage" id="mlSvgStage">
          <svg viewBox="0 0 220 84" class="ml-draw-svg" aria-hidden="true">
            <rect x="16" y="14" width="52" height="52" rx="14" class="ml-draw-path" />
            <path d="M31 41 L39 49 L55 31" class="ml-draw-path ml-draw-accent" />
            <path d="M92 52 C102 22, 114 22, 120 46 C126 64, 138 24, 152 44 C162 56, 178 30, 202 38" class="ml-draw-path ml-draw-sig" />
          </svg>
          <button type="button" class="ml-stage-btn" id="mlSvgReplay">✎ Neu zeichnen</button>
        </div>`
    },
    {
      id: 'dual-marquee-shimmer',
      name: 'Dual-Marquee & Shimmer-CTA',
      category: 'Anti-Slop UI',
      source: 'Magic UI · Craftwork · Spell Flow',
      perf: 'CSS Infinite · Zero JS',
      priceAdd: 0,
      benefit: 'Endlose Vertrauensleiste für Städte/Leistungen plus glänzender Haupt-CTA mit hoher Klickrate.',
      stageHtml: `
        <div class="ml-shimmer-stage">
          <div class="ml-mini-marq">
            <div class="ml-mini-track">
              <span>Gerlingen</span><span>Stuttgart</span><span>Leonberg</span><span>Ditzingen</span><span>Ludwigsburg</span>
              <span>Gerlingen</span><span>Stuttgart</span><span>Leonberg</span><span>Ditzingen</span><span>Ludwigsburg</span>
            </div>
          </div>
          <span class="ml-shimmer-btn">Kostenlose Analyse sichern →</span>
        </div>`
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
    const grid = document.getElementById('motionGrid');
    const counter = document.getElementById('motionCounter');
    const catPills = document.querySelectorAll('#motionCatPills .ml-pill');
    const searchInput = document.getElementById('motionSearch');
    const section = document.getElementById('motion-studio');
    if (!grid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeCat = 'Alle';
    let query = '';
    let isSectionVisible = true;
    let activeCleanup = [];

    function clearRunners() {
      activeCleanup.forEach((fn) => {
        try {
          fn();
        } catch (_) {}
      });
      activeCleanup = [];
    }

    if (section && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            isSectionVisible = en.isIntersecting;
          });
        },
        { threshold: 0.02 }
      );
      obs.observe(section);
    }

    function render() {
      clearRunners();
      const q = query.trim().toLowerCase();
      const filtered = MOTION_DEMOS.filter((d) => {
        const matchCat = activeCat === 'Alle' || d.category === activeCat;
        const matchQ =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.source.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.benefit.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (counter) {
        counter.textContent = `${filtered.length} von ${MOTION_DEMOS.length} Live-Effekten`;
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="ml-empty">Kein passender UI-Effekt gefunden – wählen Sie „Alle (16)“ oder beschreiben Sie Ihren Wunsch direkt im Konfigurator.</div>';
        return;
      }

      grid.innerHTML = filtered
        .map(
          (d) => `
        <article class="ml-card" data-ml-id="${d.id}">
          <div class="ml-stage">${d.stageHtml}</div>
          <div class="ml-body">
            <div class="ml-meta">
              <span class="ml-cat">${escapeHtml(d.category)}</span>
              <span class="ml-perf">${escapeHtml(d.perf)}</span>
            </div>
            <h3>${escapeHtml(d.name)}</h3>
            <p class="ml-benefit">${escapeHtml(d.benefit)}</p>
            <div class="ml-foot">
              <span class="ml-source">${escapeHtml(d.source)}</span>
              <button type="button" class="ml-pick-btn" data-pick-motion="${escapeHtml(d.name)}" data-pick-price="${d.priceAdd}">
                In Konfigurator →
              </button>
            </div>
          </div>
        </article>`
        )
        .join('');

      wireInteractivePlaygrounds();
    }

    function wireInteractivePlaygrounds() {
      // 1. Border-Beam Spotlight
      grid.querySelectorAll('[data-ml-spotlight]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`);
          el.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`);
        });
      });

      // 2. 3D Parallax & Glare Card
      grid.querySelectorAll('[data-ml-tilt]').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--rx', `${((0.5 - py) * 18).toFixed(1)}deg`);
          card.style.setProperty('--ry', `${((px - 0.5) * 18).toFixed(1)}deg`);
          card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      });

      // 3. Matter.js-Style 2D Gravity & Collision Canvas
      const matterCanvas = document.getElementById('mlMatterCanvas');
      const matterDropBtn = document.getElementById('mlMatterDrop');
      if (matterCanvas) {
        const ctx = matterCanvas.getContext('2d');
        const labels = ['Local SEO', '0,6 s', 'SSL', 'DSGVO', 'Mobile', '99/100'];
        const colors = ['#2563EB', '#10B981', '#0EA5E9', '#6366F1', '#EA580C', '#1D4ED8'];
        let bodies = [];
        let cw = 300;
        let ch = 152;
        let rafId = 0;

        const resize = () => {
          const rect = matterCanvas.getBoundingClientRect();
          cw = Math.max(240, Math.round(rect.width || 300));
          ch = Math.max(140, Math.round(rect.height || 152));
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          matterCanvas.width = cw * dpr;
          matterCanvas.height = ch * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const spawnBodies = () => {
          bodies = labels.map((text, i) => ({
            text,
            color: colors[i % colors.length],
            w: 58 + text.length * 4.5,
            h: 26,
            x: 24 + ((i * 58) % Math.max(120, cw - 90)),
            y: 12 + (i % 3) * 14,
            vx: (Math.random() - 0.5) * 2.4,
            vy: Math.random() * 1.2
          }));
        };

        resize();
        spawnBodies();

        const step = () => {
          if (isSectionVisible) {
            ctx.clearRect(0, 0, cw, ch);
            for (let i = 0; i < bodies.length; i++) {
              const b = bodies[i];
              if (!prefersReduced) {
                b.vy += 0.32;
                b.x += b.vx;
                b.y += b.vy;
                if (b.x < 6) { b.x = 6; b.vx = Math.abs(b.vx) * 0.72; }
                if (b.x + b.w > cw - 6) { b.x = cw - 6 - b.w; b.vx = -Math.abs(b.vx) * 0.72; }
                if (b.y + b.h > ch - 30) {
                  b.y = ch - 30 - b.h;
                  b.vy = -b.vy * 0.52;
                  b.vx *= 0.92;
                  if (Math.abs(b.vy) < 0.45) b.vy = 0;
                }
                for (let j = i + 1; j < bodies.length; j++) {
                  const o = bodies[j];
                  const dx = (b.x + b.w / 2) - (o.x + o.w / 2);
                  const dy = (b.y + b.h / 2) - (o.y + o.h / 2);
                  const ox = (b.w + o.w) / 2 - Math.abs(dx);
                  const oy = (b.h + o.h) / 2 - Math.abs(dy);
                  if (ox > 0 && oy > 0) {
                    if (ox < oy) {
                      const push = ox * 0.5;
                      b.x += dx > 0 ? push : -push;
                      o.x -= dx > 0 ? push : -push;
                      const tv = b.vx; b.vx = o.vx * 0.7; o.vx = tv * 0.7;
                    } else {
                      const push = oy * 0.5;
                      b.y += dy > 0 ? push : -push;
                      o.y -= dy > 0 ? push : -push;
                      const tv = b.vy; b.vy = o.vy * 0.5; o.vy = tv * 0.5;
                    }
                  }
                }
              } else {
                b.y = ch - 38 - Math.floor(i / 3) * 32;
              }
              ctx.fillStyle = b.color;
              ctx.beginPath();
              ctx.roundRect(b.x, b.y, b.w, b.h, 13);
              ctx.fill();
              ctx.fillStyle = '#FFFFFF';
              ctx.font = '600 11px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(b.text, b.x + b.w / 2, b.y + b.h / 2 + 0.5);
            }
          }
          if (!prefersReduced) rafId = requestAnimationFrame(step);
        };
        step();

        matterCanvas.addEventListener('click', () => {
          bodies.forEach((b) => {
            b.vy = -5.5 - Math.random() * 3.5;
            b.vx = (Math.random() - 0.5) * 4.2;
          });
        });
        if (matterDropBtn) matterDropBtn.addEventListener('click', spawnBodies);
        activeCleanup.push(() => cancelAnimationFrame(rafId));
      }

      // 4. Magnetic Spring Action-Dock
      const dock = document.getElementById('mlDock');
      const dockHint = document.getElementById('mlDockHint');
      if (dock) {
        const items = Array.from(dock.querySelectorAll('.ml-dock-item'));
        dock.addEventListener('pointermove', (e) => {
          items.forEach((btn) => {
            const r = btn.getBoundingClientRect();
            const dist = Math.abs(e.clientX - (r.left + r.width / 2));
            const scale = 1 + Math.max(0, 1 - dist / 95) * 0.38;
            const lift = Math.max(0, 1 - dist / 95) * -9;
            btn.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(2)})`;
          });
        });
        dock.addEventListener('pointerleave', () => {
          items.forEach((btn) => { btn.style.transform = 'translateY(0) scale(1)'; });
        });
        items.forEach((btn) => {
          btn.addEventListener('click', () => {
            if (dockHint) dockHint.textContent = `Aktion gewählt: ${btn.dataset.label} ✓`;
          });
        });
      }

      // 5. Kinetic Text Scramble
      const scrambleEl = document.getElementById('mlScrambleText');
      const scrambleBtn = document.getElementById('mlScrambleBtn');
      if (scrambleEl) {
        const phrases = ['MEHR KUNDEN VOR ORT', 'UNTER 0,8 SEKUNDEN', 'DESIGN OHNE TEMPLATE', 'STARKES LOCAL SEO'];
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#';
        let pIdx = 0;
        let intervalId = 0;

        const runScramble = () => {
          clearInterval(intervalId);
          pIdx = (pIdx + 1) % phrases.length;
          const target = phrases[pIdx];
          if (prefersReduced) {
            scrambleEl.textContent = target;
            return;
          }
          let step = 0;
          intervalId = setInterval(() => {
            scrambleEl.textContent = target
              .split('')
              .map((ch, i) => {
                if (ch === ' ') return ' ';
                if (i < step) return target[i];
                return chars[Math.floor(Math.random() * chars.length)];
              })
              .join('');
            step += 0.65;
            if (step >= target.length) {
              clearInterval(intervalId);
              scrambleEl.textContent = target;
            }
          }, 28);
        };

        scrambleEl.addEventListener('pointerenter', runScramble);
        if (scrambleBtn) scrambleBtn.addEventListener('click', runScramble);
        activeCleanup.push(() => clearInterval(intervalId));
      }

      // 7. Rolling Number Ticker
      const tickBtn = document.getElementById('mlTickReplay');
      const t1 = document.getElementById('mlTick1');
      const t2 = document.getElementById('mlTick2');
      const t3 = document.getElementById('mlTick3');
      if (tickBtn && t1 && t2 && t3) {
        let tickRaf = 0;
        const animateTickers = () => {
          cancelAnimationFrame(tickRaf);
          const start = performance.now();
          const dur = prefersReduced ? 1 : 950;
          const frame = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const ease = 1 - Math.pow(1 - p, 3);
            t1.textContent = `+${Math.round(164 * ease)} %`;
            t2.textContent = `${(1.8 - 1.22 * ease).toFixed(2).replace('.', ',')} s`;
            t3.textContent = `${Math.round(42 + 57 * ease)}/100`;
            if (p < 1) tickRaf = requestAnimationFrame(frame);
          };
          tickRaf = requestAnimationFrame(frame);
        };
        tickBtn.addEventListener('click', animateTickers);
        activeCleanup.push(() => cancelAnimationFrame(tickRaf));
      }

      // 8. 3D Stacked Review Deck
      const stackWrap = document.getElementById('mlCardStack');
      const stackBtn = document.getElementById('mlStackNext');
      if (stackWrap && stackBtn) {
        const cards = Array.from(stackWrap.querySelectorAll('.ml-stack-card'));
        let offset = 0;
        const cycleStack = () => {
          offset = (offset + 1) % cards.length;
          cards.forEach((c, idx) => {
            c.dataset.pos = String((idx + offset) % cards.length);
          });
        };
        stackBtn.addEventListener('click', cycleStack);
        cards.forEach((c) => c.addEventListener('click', cycleStack));
      }

      // 9. Morphing Spring Tabs
      const morphBar = document.getElementById('mlMorphBar');
      const morphPill = document.getElementById('mlMorphPill');
      const morphOut = document.getElementById('mlMorphOut');
      if (morphBar && morphPill) {
        const tabs = Array.from(morphBar.querySelectorAll('.ml-morph-tab'));
        const movePill = (tab) => {
          morphPill.style.width = `${tab.offsetWidth}px`;
          morphPill.style.transform = `translateX(${tab.offsetLeft - 4}px)`;
        };
        if (tabs[0]) requestAnimationFrame(() => movePill(tabs[0]));
        tabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            tabs.forEach((x) => x.classList.remove('active'));
            tab.classList.add('active');
            movePill(tab);
            if (morphOut) morphOut.textContent = tab.dataset.copy;
          });
        });
      }

      // 10. Generative Vector Wave Field Canvas
      const waveCanvas = document.getElementById('mlWaveCanvas');
      if (waveCanvas) {
        const ctx = waveCanvas.getContext('2d');
        let cw = 300;
        let ch = 152;
        let mx = 150;
        let my = 76;
        let phase = 0;
        let waveRaf = 0;

        const rect = waveCanvas.getBoundingClientRect();
        cw = Math.max(240, Math.round(rect.width || 300));
        ch = Math.max(140, Math.round(rect.height || 152));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        waveCanvas.width = cw * dpr;
        waveCanvas.height = ch * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        waveCanvas.addEventListener('pointermove', (e) => {
          const r = waveCanvas.getBoundingClientRect();
          mx = e.clientX - r.left;
          my = e.clientY - r.top;
        });

        const drawWave = () => {
          if (isSectionVisible) {
            ctx.clearRect(0, 0, cw, ch);
            phase += prefersReduced ? 0 : 0.035;
            for (let row = 0; row < 6; row++) {
              const baseY = 24 + row * 21;
              ctx.beginPath();
              ctx.strokeStyle = row === 2 ? 'rgba(59,130,246,0.9)' : 'rgba(147,197,253,0.28)';
              ctx.lineWidth = row === 2 ? 1.8 : 1;
              for (let x = 0; x <= cw; x += 10) {
                const dist = Math.hypot(x - mx, baseY - my);
                const pull = Math.max(0, 1 - dist / 95) * 18;
                const y = baseY + Math.sin(x * 0.035 + phase + row * 0.6) * 5 - pull;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
              }
              ctx.stroke();
            }
          }
          if (!prefersReduced) waveRaf = requestAnimationFrame(drawWave);
        };
        drawWave();
        activeCleanup.push(() => cancelAnimationFrame(waveRaf));
      }

      // 11. Timeline Keyframe Scrubber
      const scrubRange = document.getElementById('mlScrubRange');
      const scrubBox = document.getElementById('mlScrubBox');
      const scrubTime = document.getElementById('mlScrubTime');
      if (scrubRange && scrubBox && scrubTime) {
        const updateScrub = (val) => {
          const t = Number(val) / 100;
          scrubTime.textContent = `${(t * 1.2).toFixed(2)} s`;
          const ty = (1 - t) * 26;
          const sc = 0.84 + t * 0.16;
          const rot = (1 - t) * -6;
          scrubBox.style.transform = `translateY(${ty.toFixed(1)}px) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
          scrubBox.style.opacity = String(0.25 + t * 0.75);
        };
        updateScrub(scrubRange.value);
        scrubRange.addEventListener('input', (e) => updateScrub(e.target.value));
      }

      // 12. App-Like View Transition
      const vtToggle = document.getElementById('mlVtToggle');
      const vtUrl = document.getElementById('mlVtUrl');
      const vtBody = document.getElementById('mlVtBody');
      if (vtToggle && vtUrl && vtBody) {
        let onSecond = false;
        vtToggle.addEventListener('click', () => {
          vtBody.classList.add('is-swapping');
          setTimeout(() => {
            onSecond = !onSecond;
            vtUrl.textContent = onSecond ? 'bycaptan.de/leistungen' : 'bycaptan.de/start';
            vtBody.innerHTML = onSecond
              ? '<strong>Leistungen · Local SEO</strong><small>Kein weißes Laden – fließender App-Wechsel</small>'
              : '<strong>Startseite · Übersicht</strong><small>Nahtloser Übergang mit sanftem Blur-Morph</small>';
            vtBody.classList.remove('is-swapping');
          }, 160);
        });
      }

      // 13. Live Audit Trace
      const traceList = document.getElementById('mlTraceList');
      const traceRun = document.getElementById('mlTraceRun');
      if (traceList && traceRun) {
        const rows = Array.from(traceList.querySelectorAll('.ml-trace-row'));
        traceRun.addEventListener('click', () => {
          rows.forEach((r) => r.classList.remove('show'));
          rows.forEach((r, idx) => {
            setTimeout(() => r.classList.add('show'), 140 * (idx + 1));
          });
        });
      }

      // 14. 3D Wireframe Icosahedron Canvas
      const cubeCanvas = document.getElementById('mlCubeCanvas');
      if (cubeCanvas) {
        const ctx = cubeCanvas.getContext('2d');
        const rect = cubeCanvas.getBoundingClientRect();
        const cw = Math.max(240, Math.round(rect.width || 300));
        const ch = Math.max(140, Math.round(rect.height || 152));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cubeCanvas.width = cw * dpr;
        cubeCanvas.height = ch * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const phi = (1 + Math.sqrt(5)) / 2;
        const verts = [
          [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
          [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
          [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
        ];
        const edges = [];
        for (let i = 0; i < verts.length; i++) {
          for (let j = i + 1; j < verts.length; j++) {
            const d = Math.hypot(
              verts[i][0] - verts[j][0],
              verts[i][1] - verts[j][1],
              verts[i][2] - verts[j][2]
            );
            if (d < 2.1) edges.push([i, j]);
          }
        }

        let ax = 0.4;
        let ay = 0.6;
        let vx = 0.008;
        let vy = 0.013;
        let cubeRaf = 0;

        cubeCanvas.addEventListener('pointermove', (e) => {
          const r = cubeCanvas.getBoundingClientRect();
          vx = ((e.clientY - r.top) / r.height - 0.5) * 0.05;
          vy = ((e.clientX - r.left) / r.width - 0.5) * 0.06;
        });

        const draw3D = () => {
          if (isSectionVisible) {
            ctx.clearRect(0, 0, cw, ch);
            if (!prefersReduced) {
              ax += vx;
              ay += vy;
            }
            const cx = Math.cos(ax); const sx = Math.sin(ax);
            const cy = Math.cos(ay); const sy = Math.sin(ay);
            const proj = verts.map(([x, y, z]) => {
              const x1 = x * cy - z * sy;
              const z1 = x * sy + z * cy;
              const y2 = y * cx - z1 * sx;
              const z2 = y * sx + z1 * cx;
              const scale = 135 / (4.4 - z2);
              return [cw / 2 + x1 * scale, ch / 2 + y2 * scale, z2];
            });
            ctx.lineWidth = 1.25;
            edges.forEach(([a, b]) => {
              const depth = (proj[a][2] + proj[b][2]) / 4 + 0.5;
              ctx.strokeStyle = `rgba(96, 165, 250, ${Math.max(0.22, Math.min(0.95, depth)).toFixed(2)})`;
              ctx.beginPath();
              ctx.moveTo(proj[a][0], proj[a][1]);
              ctx.lineTo(proj[b][0], proj[b][1]);
              ctx.stroke();
            });
            proj.forEach(([px, py]) => {
              ctx.fillStyle = '#93C5FD';
              ctx.beginPath();
              ctx.arc(px, py, 2.2, 0, Math.PI * 2);
              ctx.fill();
            });
          }
          if (!prefersReduced) cubeRaf = requestAnimationFrame(draw3D);
        };
        draw3D();
        activeCleanup.push(() => cancelAnimationFrame(cubeRaf));
      }

      // 15. SVG Stroke Micro-Icon Draw
      const svgStage = document.getElementById('mlSvgStage');
      const svgBtn = document.getElementById('mlSvgReplay');
      if (svgStage && svgBtn) {
        const triggerDraw = () => {
          svgStage.classList.remove('is-drawing');
          void svgStage.offsetWidth;
          svgStage.classList.add('is-drawing');
        };
        svgBtn.addEventListener('click', triggerDraw);
        svgStage.addEventListener('pointerenter', triggerDraw);
        setTimeout(triggerDraw, 150);
      }

      // Wire "In Konfigurator ->" buttons
      grid.querySelectorAll('[data-pick-motion]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const title = btn.dataset.pickMotion;
          const priceAdd = Number(btn.dataset.pickPrice || 0);
          if (typeof window.applyMotionEffectToConfigurator === 'function') {
            window.applyMotionEffectToConfigurator(title, priceAdd);
          }
        });
      });
    }

    catPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        catPills.forEach((x) => x.classList.remove('active'));
        pill.classList.add('active');
        activeCat = pill.dataset.mlCat;
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value;
        render();
      });
    }

    render();
  }

  window.CAPTAN_MOTION_DEMOS = MOTION_DEMOS;
  window.initMotionAtelier = initMotionAtelier;
  document.addEventListener('DOMContentLoaded', initMotionAtelier);
})();
