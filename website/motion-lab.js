/* ==========================================================================
   CAPTAN — Aceternity Animated Tabs · 8 Curated High-Craft Capabilities
   Restrained Monochrome Showcase · Sliding Indicator · Studio Builder Bridge
   ========================================================================== */

(function () {
  const CAPABILITIES = [
    {
      id: 'spotlight-beams',
      label: 'Spotlight & Beams',
      source: 'Aceternity UI · Spotlight & Background Beams',
      badge: 'SVG · 0 KB Runtime',
      builderBlock: 'hero-lamp',
      desc: 'Feine architektonische Lichtkegel und animierte Bézier-Strahlen lenken den Blick auf Ihre Kernaussage, ohne Textlesbarkeit oder Ladezeit zu beeinträchtigen.'
    },
    {
      id: 'glowing-bento',
      label: 'Glowing Border',
      source: 'Aceternity UI · Glowing Effect',
      badge: 'Cursor Proximity · 1px Rim',
      builderBlock: 'content-bento',
      desc: 'Ein präziser 1px-Lichtsaum reagiert fließend auf die Mausposition über benachbarte Karten hinweg – bekannt aus Linear, Vercel und modernen Premium-Studios.'
    },
    {
      id: 'card-3d',
      label: '3D Card Effect',
      source: 'Aceternity UI · 3D Card Effect',
      badge: 'CSS Perspective · translateZ',
      builderBlock: 'motion-3d-card',
      desc: 'Kontrollierte Tiefenwirkung mit schwebenden Z-Ebenen: Typografie, Kennzahlen und CTA heben sich bei Interaktion spürbar von der Oberfläche ab.'
    },
    {
      id: 'vortex-canvas',
      label: 'Simplex Vortex',
      source: 'Aceternity UI · Vortex Engine',
      badge: '60 FPS · Ice-Silver Flow',
      builderBlock: 'hero-vortex',
      desc: 'Organischer 3D-Simplex-Noise-Partikelstrom in zurückhaltendem Silber- und Eisblau-Spektrum, der sanft auf den Mauszeiger reagiert.'
    },
    {
      id: 'dach-globe',
      label: '3D DACH-Globus',
      source: 'Magic UI · Cobe 3D Globe',
      badge: 'Frei drehbar · Standort-Pins',
      builderBlock: 'contact-map',
      desc: 'Interaktiver 3D-Punkte-Globus mit Standort-Markierungen für Gerlingen, Stuttgart, München und Zürich – ideal für regionale und überregionale Präsenz.'
    },
    {
      id: 'magnetic-dock',
      label: 'Magnetic Dock',
      source: 'Apple / Aceternity · Floating Dock',
      badge: 'Gaussian Proximity',
      builderBlock: 'contact-dock',
      desc: 'Kompakte Schnell-Aktionsleiste für Anruf, WhatsApp, Google-Route und Terminbuchung, deren Symbole sich bei Mausnähe geschmeidig vergrößern.'
    },
    {
      id: 'split-flap',
      label: 'Split-Flap Text',
      source: 'Aceternity · Flip Words & Board',
      badge: 'Mechanische Typografie',
      builderBlock: 'hero-split',
      desc: 'Präzise umklappende Anzeigetafel für prägnante Markenbotschaften, Leistungsversprechen oder Standort-Hinweise.'
    },
    {
      id: 'live-audit',
      label: 'Live-Audit Trace',
      source: 'Editorial Diagnostic Trace',
      badge: 'Lighthouse · SSL · DSGVO',
      builderBlock: 'content-stats',
      desc: 'Klare technische Echtzeit-Ausgabe für Ladezeit, HTTPS-Sicherheit, Schema.org und Barrierefreiheit – Substanz statt leerer Werbeversprechen.'
    }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initCapabilityTabs() {
    const tabBar = document.getElementById('capabilityTabs');
    const indicator = document.getElementById('capabilityIndicator');
    const stage = document.getElementById('capabilityStage');
    const sourceEl = document.getElementById('capSource');
    const titleEl = document.getElementById('capTitle');
    const badgeEl = document.getElementById('capBadge');
    const descEl = document.getElementById('capDesc');
    const addBtn = document.getElementById('capAddToBuilder');

    if (!tabBar || !stage) return;

    let activeId = CAPABILITIES[0].id;
    let cleanup = null;

    // Render tab buttons keeping indicator as first child
    CAPABILITIES.forEach((cap, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `atab-btn${idx === 0 ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.dataset.capId = cap.id;
      btn.textContent = cap.label;
      btn.addEventListener('click', () => selectCapability(cap.id));
      tabBar.appendChild(btn);
    });

    function moveIndicator(btn) {
      if (!indicator || !btn) return;
      indicator.style.width = `${btn.offsetWidth}px`;
      indicator.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
    }

    function destroyStage() {
      if (cleanup) {
        try {
          cleanup();
        } catch (_) {}
        cleanup = null;
      }
    }

    function selectCapability(id) {
      const cap = CAPABILITIES.find((c) => c.id === id) || CAPABILITIES[0];
      activeId = cap.id;
      destroyStage();

      let activeBtn = null;
      tabBar.querySelectorAll('.atab-btn').forEach((b) => {
        const match = b.dataset.capId === cap.id;
        b.classList.toggle('active', match);
        b.setAttribute('aria-selected', String(match));
        if (match) activeBtn = b;
      });
      moveIndicator(activeBtn);

      if (sourceEl) sourceEl.textContent = cap.source;
      if (titleEl) titleEl.textContent = cap.label;
      if (badgeEl) badgeEl.textContent = cap.badge;
      if (descEl) descEl.textContent = cap.desc;
      if (addBtn) {
        addBtn.dataset.block = cap.builderBlock;
        addBtn.dataset.compName = cap.label;
      }

      mountCapability(cap);
    }

    function mountCapability(cap) {
      const Shaders = window.CaptanShaders;

      if (cap.id === 'spotlight-beams') {
        stage.innerHTML = `
          <svg viewBox="0 0 960 400" fill="none" class="cap-full-canvas" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="capSpotGrad" cx="35%" cy="18%" r="65%">
                <stop offset="0%" stop-color="#E6CF9C" stop-opacity="0.16" />
                <stop offset="45%" stop-color="#C9A96E" stop-opacity="0.06" />
                <stop offset="100%" stop-color="#08080A" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="capBeamGradGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#C9A96E" stop-opacity="0" />
                <stop offset="50%" stop-color="#E6CF9C" stop-opacity="0.72" />
                <stop offset="100%" stop-color="#C9A96E" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="capBeamGradCyan" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stop-color="#5EF2FF" stop-opacity="0" />
                <stop offset="50%" stop-color="#5EF2FF" stop-opacity="0.52" />
                <stop offset="100%" stop-color="#5EF2FF" stop-opacity="0" />
              </linearGradient>
            </defs>
            <rect width="960" height="400" fill="url(#capSpotGrad)" />
            <path d="M-40 110 C 220 40, 520 260, 1000 130" class="beam-base" />
            <path d="M-40 220 C 280 140, 600 330, 1000 220" class="beam-base" />
            <path d="M-40 310 C 310 240, 660 370, 1000 300" class="beam-base" />
            <path d="M-40 110 C 220 40, 520 260, 1000 130" class="beam-anim b1" stroke="url(#capBeamGradGold)" />
            <path d="M-40 220 C 280 140, 600 330, 1000 220" class="beam-anim b2" stroke="url(#capBeamGradCyan)" />
          </svg>
          <div class="cap-overlay">
            <h4>Architektonisches Licht.</h4>
            <p>Champagne-Gold SVG-Spotlight kombiniert mit feinen Gold- &amp; Cyan-Strahlen – null Ablenkung von Ihrer Kernbotschaft.</p>
          </div>`;
        return;
      }

      if (cap.id === 'glowing-bento') {
        stage.innerHTML = `
          <div class="cap-glow-pair" data-glow-group>
            <div class="cap-glow-box" data-glow-card>
              <span>01 / PROXIMITY LIGHT</span>
              <strong>Präziser 1px-Lichtsaum</strong>
              <p>Bewegen Sie den Mauszeiger über beide Karten – der Rahmen leuchtet exakt entlang Ihrer Cursor-Position.</p>
            </div>
            <div class="cap-glow-box" data-glow-card>
              <span>02 / HAIRLINE DEPTH</span>
              <strong>Kein Neon-Overkill</strong>
              <p>Kontrollierter Weiß-Eisblau-Kontrast auf Obsidian-Oberflächen, inspiriert von Linear &amp; Aceternity UI.</p>
            </div>
          </div>`;
        if (typeof window.bindGlowGroups === 'function') {
          window.bindGlowGroups(stage);
        }
        return;
      }

      if (cap.id === 'card-3d') {
        stage.innerHTML = `
          <div class="cap-3d-wrap">
            <div class="cap-3d-card" id="cap3dCard">
              <span class="cap-source" data-3d-lift="16">CAPTAN · 3D PERSPECTIVE</span>
              <strong data-3d-lift="28">Räumliche Tiefe per Mausbewegung</strong>
              <p data-3d-lift="18">Überschrift, Kennzahlen und Aktion heben sich auf eigenen Z-Ebenen ab – butterweich ohne WebGL-Last.</p>
              <div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:0.76rem; color:#A1A1AA; padding-top:12px; border-top:1px solid rgba(255,255,255,0.1);" data-3d-lift="22">
                <span>0,58 s LCP</span>
                <span style="color:#FAFAFA;">99 / 100 SEO</span>
              </div>
            </div>
          </div>`;
        const card = document.getElementById('cap3dCard');
        const lifts = card.querySelectorAll('[data-3d-lift]');
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--rx', `${((0.5 - py) * 16).toFixed(1)}deg`);
          card.style.setProperty('--ry', `${((px - 0.5) * 16).toFixed(1)}deg`);
          lifts.forEach((el) => {
            el.style.transform = `translateZ(${el.getAttribute('data-3d-lift') || 18}px)`;
          });
        };
        const onLeave = () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
          lifts.forEach((el) => {
            el.style.transform = 'translateZ(0px)';
          });
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanup = () => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        };
        return;
      }

      if (cap.id === 'vortex-canvas') {
        stage.innerHTML = `
          <canvas class="cap-full-canvas" id="capVortexCvs"></canvas>
          <div class="cap-overlay">
            <h4>Simplex-Noise Vortex.</h4>
            <p>Bewegen Sie den Cursor durch das Partikelfeld – zurückhaltende Eisblau- und Silberströme bei konstanten 60 FPS.</p>
          </div>`;
        const ctrl = Shaders?.mountVortex(document.getElementById('capVortexCvs'), {
          particleCount: 400,
          baseHue: 38,
          hueRange: 18,
          rangeY: 115
        });
        cleanup = () => ctrl && ctrl.destroy();
        return;
      }

      if (cap.id === 'dach-globe') {
        stage.innerHTML = `
          <canvas class="cap-full-canvas" id="capGlobeCvs" style="cursor:grab;"></canvas>
          <div style="position:absolute; bottom:16px; left:20px; z-index:2; font-family:var(--font-mono); font-size:0.74rem; color:#A1A1AA; pointer-events:none;">
            Ziehen zum Drehen · Gerlingen · Stuttgart · München · Zürich
          </div>`;
        const ctrl = Shaders?.mountGlobe(document.getElementById('capGlobeCvs'), { baseHue: 38 });
        cleanup = () => ctrl && ctrl.destroy();
        return;
      }

      if (cap.id === 'magnetic-dock') {
        stage.innerHTML = `
          <div style="display:flex; flex-direction:column; align-items:center; gap:24px;">
            <span id="capDockLabel" style="font-family:var(--font-mono); font-size:0.78rem; color:#A1A1AA;">
              Maus über das Dock bewegen oder Aktion anklicken
            </span>
            <div class="cap-dock" id="capDock">
              <button type="button" class="cap-dock-btn" data-info="Direkt anrufen · 07156 / 000 000">☎<span>Anruf</span></button>
              <button type="button" class="cap-dock-btn" data-info="WhatsApp Direkt-Anfrage starten">💬<span>Chat</span></button>
              <button type="button" class="cap-dock-btn" data-info="Google Maps Route nach Gerlingen">📍<span>Route</span></button>
              <button type="button" class="cap-dock-btn" data-info="Online-Termin in 30 Sekunden">📅<span>Termin</span></button>
              <button type="button" class="cap-dock-btn" data-info="Transparente Leistungsübersicht">📋<span>Preise</span></button>
              <button type="button" class="cap-dock-btn" data-info="4,9★ Google-Bewertungen ansehen">★<span>Trust</span></button>
            </div>
          </div>`;
        const dock = document.getElementById('capDock');
        const lbl = document.getElementById('capDockLabel');
        const btns = Array.from(dock.querySelectorAll('.cap-dock-btn'));
        const onMove = (e) => {
          btns.forEach((b) => {
            const r = b.getBoundingClientRect();
            const dist = Math.abs(e.clientX - (r.left + r.width / 2));
            const scale = 1 + Math.max(0, 1 - dist / 120) * 0.44;
            const lift = Math.max(0, 1 - dist / 120) * -12;
            b.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(2)})`;
          });
        };
        const onLeave = () => {
          btns.forEach((b) => {
            b.style.transform = 'translateY(0) scale(1)';
          });
        };
        dock.addEventListener('pointermove', onMove);
        dock.addEventListener('pointerleave', onLeave);
        btns.forEach((b) => {
          b.addEventListener('click', () => {
            if (lbl) lbl.textContent = `Ausgewählt: ${b.dataset.info}`;
          });
        });
        cleanup = () => {
          dock.removeEventListener('pointermove', onMove);
          dock.removeEventListener('pointerleave', onLeave);
        };
        return;
      }

      if (cap.id === 'split-flap') {
        const phrases = ['WEBSITES MIT CHARAKTER', 'GERLINGEN & STUTTGART ', 'LADEZEIT UNTER 0,8 S  ', 'DSGVO & LOCAL SEO PRO '];
        let idx = 0;
        stage.innerHTML = `
          <div style="display:flex; flex-direction:column; align-items:center; gap:24px;">
            <div class="cap-flap-board" id="capFlapBoard"></div>
            <button type="button" class="btn btn-hairline-dark btn-sm" id="capFlapNext">Nächste Botschaft umklappen ↻</button>
          </div>`;
        const board = document.getElementById('capFlapBoard');
        const renderFlap = (text) => {
          board.innerHTML = text
            .split('')
            .map((ch, i) => `<span class="cap-flap-tile" style="animation-delay:${(i * 0.022).toFixed(3)}s">${ch === ' ' ? '&nbsp;' : escapeHtml(ch)}</span>`)
            .join('');
        };
        renderFlap(phrases[0]);
        document.getElementById('capFlapNext')?.addEventListener('click', () => {
          idx = (idx + 1) % phrases.length;
          renderFlap(phrases[idx]);
        });
        return;
      }

      if (cap.id === 'live-audit') {
        const lines = [
          ['00:01', 'DNS & TLS 1.3 Verbindung prüfen ......... OK (42 ms)'],
          ['00:02', 'Largest Contentful Paint (Mobil 4G) ..... 0,58 s'],
          ['00:03', 'Cumulative Layout Shift (CLS) ........... 0,000'],
          ['00:04', 'Schema.org LocalBusiness & FAQPage ...... Valid'],
          ['00:05', 'DSGVO Tracking-Check .................... 0 Fremd-Cookies'],
          ['00:06', 'Ergebnis: 99 / 100 Lighthouse Performance ✓']
        ];
        stage.innerHTML = `
          <div class="cap-term">
            <div class="cap-term-bar">
              <span>captan-audit · bycaptan.de</span>
              <button type="button" id="capTermReplay" style="border:none; background:transparent; color:#FAFAFA; font-family:var(--font-mono); font-size:0.74rem; cursor:pointer;">↻ Neu prüfen</button>
            </div>
            <div class="cap-term-body" id="capTermBody"></div>
          </div>`;
        const body = document.getElementById('capTermBody');
        let timers = [];
        const runTrace = () => {
          timers.forEach((t) => clearTimeout(t));
          timers = [];
          body.innerHTML = lines
            .map(([ts, msg]) => `<div class="cap-tline"><em>${ts}</em>${escapeHtml(msg)}</div>`)
            .join('');
          const nodes = body.querySelectorAll('.cap-tline');
          nodes.forEach((el, i) => {
            timers.push(setTimeout(() => el.classList.add('show'), 140 + i * 210));
          });
        };
        runTrace();
        document.getElementById('capTermReplay')?.addEventListener('click', runTrace);
        cleanup = () => timers.forEach((t) => clearTimeout(t));
      }
    }

    addBtn?.addEventListener('click', () => {
      if (typeof window.addEffectBlockToBuilder === 'function') {
        window.addEffectBlockToBuilder(addBtn.dataset.block || 'hero-vortex', addBtn.dataset.compName || '');
      }
    });

    window.addEventListener('resize', () => {
      const currentBtn = tabBar.querySelector('.atab-btn.active');
      if (currentBtn) moveIndicator(currentBtn);
    });

    // Initial mount
    selectCapability(CAPABILITIES[0].id);
    requestAnimationFrame(() => {
      const firstBtn = tabBar.querySelector('.atab-btn.active');
      if (firstBtn) moveIndicator(firstBtn);
    });
  }

  document.addEventListener('DOMContentLoaded', initCapabilityTabs);
})();
