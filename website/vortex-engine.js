/* ==========================================================================
   CAPTAN — 60fps Simplex-Noise Vortex, Shader, Collision Beams, 3D Globe &
   2D Physics Engine (Zero External Dependencies · DSGVO-Safe · Auto-Pausing)
   Inspired by Aceternity UI Vortex/Wavy/Beams, Magic UI Cobe Globe, React Bits
   ========================================================================== */

(function () {
  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fast deterministic 3D Simplex-like Smooth Gradient Noise
  const PERM = new Uint8Array(512);
  (function initPerm() {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    let seed = 1337;
    for (let i = 255; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = seed % (i + 1);
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
  })();

  function fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }
  function lerp(a, b, t) {
    return a + t * (b - a);
  }
  function grad3(hash, x, y, z) {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }
  function noise3D(x, y, z) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    z -= Math.floor(z);
    const u = fade(x);
    const v = fade(y);
    const w = fade(z);
    const A = PERM[X] + Y;
    const AA = PERM[A] + Z;
    const AB = PERM[A + 1] + Z;
    const B = PERM[X + 1] + Y;
    const BA = PERM[B] + Z;
    const BB = PERM[B + 1] + Z;
    return lerp(
      lerp(
        lerp(grad3(PERM[AA], x, y, z), grad3(PERM[BA], x - 1, y, z), u),
        lerp(grad3(PERM[AB], x, y - 1, z), grad3(PERM[BB], x - 1, y - 1, z), u),
        v
      ),
      lerp(
        lerp(grad3(PERM[AA + 1], x, y, z - 1), grad3(PERM[BA + 1], x - 1, y, z - 1), u),
        lerp(grad3(PERM[AB + 1], x, y - 1, z - 1), grad3(PERM[BB + 1], x - 1, y - 1, z - 1), u),
        v
      ),
      w
    );
  }

  function setupCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    let w = 800;
    let h = 480;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(260, Math.round(rect.width || canvas.parentElement?.clientWidth || 800));
      h = Math.max(180, Math.round(rect.height || canvas.parentElement?.clientHeight || 480));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    return { ctx, resize, getW: () => w, getH: () => h };
  }

  function createVisibilityGuard(el) {
    let visible = true;
    let obs = null;
    if ('IntersectionObserver' in window && el) {
      obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            visible = e.isIntersecting;
          });
        },
        { threshold: 0.01 }
      );
      obs.observe(el);
    }
    return {
      isVisible: () => visible,
      disconnect: () => obs && obs.disconnect()
    };
  }

  /* ========================================================================
     1. ACETERNITY-GRADE SIMPLEX-NOISE GLOWING PARTICLE VORTEX
     ======================================================================== */
  function mountVortex(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {} };
    const cfg = {
      particleCount: opts.particleCount || 520,
      baseHue: opts.baseHue ?? 218,
      hueRange: opts.hueRange ?? 78,
      rangeY: opts.rangeY ?? 135,
      baseSpeed: opts.baseSpeed ?? 0.35,
      rangeSpeed: opts.rangeSpeed ?? 1.45,
      baseRadius: opts.baseRadius ?? 1.1,
      rangeRadius: opts.rangeRadius ?? 2.1,
      bgColor: opts.bgColor || '#08090D'
    };

    const { ctx, resize, getW, getH } = setupCanvas(canvas);
    const guard = createVisibilityGuard(canvas);
    let rafId = 0;
    let tick = 0;
    let destroyed = false;
    let pointer = { x: -9999, y: -9999, active: false };
    let particles = [];

    const spawn = () => {
      const w = getW();
      const h = getH();
      return {
        x: Math.random() * w,
        y: h * 0.5 + (Math.random() - 0.5) * 2 * cfg.rangeY,
        vx: 0,
        vy: 0,
        life: 0,
        ttl: 55 + Math.random() * 145,
        speed: cfg.baseSpeed + Math.random() * cfg.rangeSpeed,
        radius: cfg.baseRadius + Math.random() * cfg.rangeRadius,
        hueOffset: Math.random() * cfg.hueRange
      };
    };

    const rebuildParticles = () => {
      particles = [];
      for (let i = 0; i < cfg.particleCount; i++) {
        const p = spawn();
        p.life = Math.random() * p.ttl;
        particles.push(p);
      }
    };
    rebuildParticles();

    // Prime canvas dark
    ctx.fillStyle = cfg.bgColor;
    ctx.fillRect(0, 0, getW(), getH());

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onResize = () => {
      resize();
      ctx.fillStyle = cfg.bgColor;
      ctx.fillRect(0, 0, getW(), getH());
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);

    const drawFrame = () => {
      if (destroyed) return;
      const w = getW();
      const h = getH();
      if (guard.isVisible()) {
        tick++;
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(8, 9, 13, 0.16)';
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = 'lighter';
        const steps = prefersReduced() ? 18 : 1;
        for (let s = 0; s < steps; s++) {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const n = noise3D(p.x * 0.0014, p.y * 0.0014, tick * 0.00055) * 4.2 * Math.PI;
            let tvx = Math.cos(n) * p.speed;
            let tvy = Math.sin(n) * p.speed;

            if (pointer.active) {
              const dx = p.x - pointer.x;
              const dy = p.y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 130 && dist > 1) {
                const force = (1 - dist / 130) * 2.2;
                tvx += (-dy / dist) * force + (dx / dist) * force * 0.35;
                tvy += (dx / dist) * force + (dy / dist) * force * 0.35;
              }
            }

            p.vx = lerp(p.vx, tvx, 0.45);
            p.vy = lerp(p.vy, tvy, 0.45);
            const nx = p.x + p.vx;
            const ny = p.y + p.vy;

            const halfTtl = p.ttl * 0.5;
            const alpha = Math.max(0, 1 - Math.abs(p.life - halfTtl) / halfTtl) * 0.82;
            const hue = (cfg.baseHue + p.hueOffset) % 360;

            ctx.lineCap = 'round';
            ctx.lineWidth = p.radius;
            ctx.strokeStyle = `hsla(${hue.toFixed(0)}, 96%, 64%, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(nx, ny);
            ctx.stroke();

            p.x = nx;
            p.y = ny;
            p.life++;

            if (p.life > p.ttl || p.x < -12 || p.x > w + 12 || p.y < -12 || p.y > h + 12) {
              particles[i] = spawn();
            }
          }
          if (prefersReduced()) tick += 4;
        }
        ctx.globalCompositeOperation = 'source-over';
      }
      if (!prefersReduced()) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    // Warm up 16 frames immediately so initial paint already shows rich luminous vortex trails
    for (let k = 0; k < 14; k++) {
      tick++;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const n = noise3D(p.x * 0.0014, p.y * 0.0014, tick * 0.00055) * 4.2 * Math.PI;
        p.vx = lerp(p.vx, Math.cos(n) * p.speed, 0.5);
        p.vy = lerp(p.vy, Math.sin(n) * p.speed, 0.5);
        p.x += p.vx;
        p.y += p.vy;
      }
    }
    drawFrame();

    return {
      update(next) {
        if (next.baseHue !== undefined) cfg.baseHue = Number(next.baseHue);
        if (next.baseSpeed !== undefined) cfg.baseSpeed = Number(next.baseSpeed);
        if (next.rangeSpeed !== undefined) cfg.rangeSpeed = Number(next.rangeSpeed);
        if (next.particleCount !== undefined && Number(next.particleCount) !== cfg.particleCount) {
          cfg.particleCount = Number(next.particleCount);
          rebuildParticles();
        }
        particles.forEach((p) => {
          p.speed = cfg.baseSpeed + Math.random() * cfg.rangeSpeed;
        });
      },
      destroy() {
        destroyed = true;
        cancelAnimationFrame(rafId);
        guard.disconnect();
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerleave', onLeave);
        window.removeEventListener('resize', onResize);
      }
    };
  }

  /* ========================================================================
     2. WAVY SIMPLEX SILK RIBBONS (Aceternity Wavy Background)
     ======================================================================== */
  function mountWavy(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {} };
    const cfg = {
      baseHue: opts.baseHue ?? 215,
      speed: opts.speed ?? 0.0032,
      waveCount: opts.waveCount ?? 5
    };
    const { ctx, resize, getW, getH } = setupCanvas(canvas);
    const guard = createVisibilityGuard(canvas);
    let rafId = 0;
    let nt = 0;
    let destroyed = false;
    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    const render = () => {
      if (destroyed) return;
      if (guard.isVisible()) {
        const w = getW();
        const h = getH();
        nt += prefersReduced() ? 0 : cfg.speed;
        ctx.fillStyle = '#08090D';
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.filter = 'blur(26px)';
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < cfg.waveCount; i++) {
          ctx.beginPath();
          ctx.lineWidth = 44;
          const hue = (cfg.baseHue + i * 24) % 360;
          ctx.strokeStyle = `hsla(${hue}, 92%, 58%, 0.42)`;
          for (let x = 0; x <= w; x += 14) {
            const y = noise3D(x / 520, i * 0.42, nt) * (h * 0.28) + h * 0.52;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
      if (!prefersReduced()) rafId = requestAnimationFrame(render);
    };
    render();

    return {
      update(next) {
        if (next.baseHue !== undefined) cfg.baseHue = Number(next.baseHue);
        if (next.speed !== undefined) cfg.speed = Number(next.speed);
      },
      destroy() {
        destroyed = true;
        cancelAnimationFrame(rafId);
        guard.disconnect();
        window.removeEventListener('resize', onResize);
      }
    };
  }

  /* ========================================================================
     3. BACKGROUND BEAMS WITH COLLISION EXPLOSIONS (Aceternity Beams)
     ======================================================================== */
  function mountCollisionBeams(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {} };
    const cfg = {
      baseHue: opts.baseHue ?? 218,
      beamCount: opts.beamCount ?? 11,
      speedMult: opts.speedMult ?? 1
    };
    const { ctx, resize, getW, getH } = setupCanvas(canvas);
    const guard = createVisibilityGuard(canvas);
    let rafId = 0;
    let destroyed = false;
    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    const makeBeam = () => ({
      x: Math.random() * getW(),
      y: -Math.random() * getH(),
      len: 70 + Math.random() * 110,
      speed: (4.2 + Math.random() * 4.5),
      width: 1.5 + Math.random() * 1.5,
      hueOff: Math.random() * 55
    });

    let beams = Array.from({ length: cfg.beamCount }, makeBeam);
    let sparks = [];

    const render = () => {
      if (destroyed) return;
      if (guard.isVisible()) {
        const w = getW();
        const h = getH();
        const floorY = h - 22;

        ctx.fillStyle = 'rgba(8, 9, 13, 0.32)';
        ctx.fillRect(0, 0, w, h);

        // Floor glow line
        ctx.strokeStyle = `hsla(${cfg.baseHue}, 85%, 58%, 0.25)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, floorY);
        ctx.lineTo(w, floorY);
        ctx.stroke();

        ctx.globalCompositeOperation = 'lighter';
        beams.forEach((b, idx) => {
          b.y += prefersReduced() ? 0 : b.speed * cfg.speedMult;
          const grad = ctx.createLinearGradient(b.x, b.y - b.len, b.x, b.y);
          const hue = (cfg.baseHue + b.hueOff) % 360;
          grad.addColorStop(0, `hsla(${hue}, 95%, 60%, 0)`);
          grad.addColorStop(0.75, `hsla(${hue}, 95%, 65%, 0.7)`);
          grad.addColorStop(1, `hsla(${hue}, 100%, 88%, 1)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = b.width;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y - b.len);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (b.y >= floorY) {
            for (let k = 0; k < 14; k++) {
              const angle = -Math.PI * Math.random();
              const spd = 1.4 + Math.random() * 4.2;
              sparks.push({
                x: b.x,
                y: floorY,
                vx: Math.cos(angle) * spd,
                vy: Math.sin(angle) * spd,
                life: 1,
                hue
              });
            }
            beams[idx] = makeBeam();
            beams[idx].y = -40 - Math.random() * 140;
          }
        });

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.14;
          s.life -= 0.032;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `hsla(${s.hue}, 100%, 76%, ${s.life.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 1.8 * s.life + 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
      }
      if (!prefersReduced()) rafId = requestAnimationFrame(render);
    };
    render();

    return {
      update(next) {
        if (next.baseHue !== undefined) cfg.baseHue = Number(next.baseHue);
        if (next.speedMult !== undefined) cfg.speedMult = Number(next.speedMult);
      },
      destroy() {
        destroyed = true;
        cancelAnimationFrame(rafId);
        guard.disconnect();
        window.removeEventListener('resize', onResize);
      }
    };
  }

  /* ========================================================================
     4. INTERACTIVE 3D DOT-GLOBE (Magic UI / Cobe Archetype — DACH Focus)
     ======================================================================== */
  function mountGlobe(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {} };
    const cfg = { baseHue: opts.baseHue ?? 218, speed: opts.speed ?? 0.006 };
    const { ctx, resize, getW, getH } = setupCanvas(canvas);
    const guard = createVisibilityGuard(canvas);
    let rafId = 0;
    let destroyed = false;
    let phi = 0.25;
    let theta = 0.42;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    // Generate Fibonacci sphere dots
    const dots = [];
    const N = 460;
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = ga * i;
      dots.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }

    const markers = [
      { label: 'Gerlingen / Stuttgart', lat: 48.78, lon: 9.18, main: true },
      { label: 'München', lat: 48.13, lon: 11.58 },
      { label: 'Zürich', lat: 47.37, lon: 8.54 },
      { label: 'Frankfurt', lat: 50.11, lon: 8.68 },
      { label: 'Berlin', lat: 52.52, lon: 13.4 }
    ].map((m) => {
      const la = (m.lat * Math.PI) / 180;
      const lo = (m.lon * Math.PI) / 180;
      return {
        ...m,
        pos: [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
      };
    });

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e) => {
      if (!dragging) return;
      phi += (e.clientX - lastX) * 0.008;
      theta = Math.max(-0.9, Math.min(0.9, theta + (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onResize = () => resize();
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', onResize);

    const project = (pt, cx, cy, R) => {
      const [x0, y0, z0] = pt;
      const x1 = x0 * Math.cos(phi) - z0 * Math.sin(phi);
      const z1 = x0 * Math.sin(phi) + z0 * Math.cos(phi);
      const y2 = y0 * Math.cos(theta) - z1 * Math.sin(theta);
      const z2 = y0 * Math.sin(theta) + z1 * Math.cos(theta);
      return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
    };

    const render = () => {
      if (destroyed) return;
      if (guard.isVisible()) {
        const w = getW();
        const h = getH();
        const cx = w / 2;
        const cy = h / 2;
        const R = Math.min(w, h) * 0.37;
        if (!dragging && !prefersReduced()) phi += cfg.speed;

        ctx.clearRect(0, 0, w, h);
        const halo = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * 1.25);
        halo.addColorStop(0, `hsla(${cfg.baseHue}, 90%, 56%, 0.16)`);
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);

        dots.forEach((d) => {
          const p = project(d, cx, cy, R);
          const depth = (p.z + 1) * 0.5;
          ctx.fillStyle = `hsla(${cfg.baseHue}, 85%, 72%, ${(0.12 + depth * 0.72).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.1 + depth * 1.35, 0, Math.PI * 2);
          ctx.fill();
        });

        markers.forEach((m) => {
          const p = project(m.pos, cx, cy, R);
          if (p.z > -0.15) {
            ctx.fillStyle = m.main ? '#10B981' : '#60A5FA';
            ctx.beginPath();
            ctx.arc(p.x, p.y, m.main ? 5.5 : 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = m.main ? 'rgba(16,185,129,0.5)' : 'rgba(96,165,250,0.4)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, m.main ? 10.5 : 7, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#F6F5F1';
            ctx.font = '600 11px "JetBrains Mono", monospace';
            ctx.fillText(m.label, p.x + 12, p.y + 4);
          }
        });
      }
      if (!prefersReduced()) rafId = requestAnimationFrame(render);
    };
    render();

    return {
      update(next) {
        if (next.baseHue !== undefined) cfg.baseHue = Number(next.baseHue);
        if (next.speed !== undefined) cfg.speed = Number(next.speed);
      },
      destroy() {
        destroyed = true;
        cancelAnimationFrame(rafId);
        guard.disconnect();
        canvas.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('resize', onResize);
      }
    };
  }

  /* ========================================================================
     5. 2D MATTER-PHYSICS BALLPIT & INTERACTIVE TAGS
     ======================================================================== */
  function mountBallpit(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {}, drop: () => {} };
    const cfg = { baseHue: opts.baseHue ?? 218, gravity: opts.gravity ?? 0.34 };
    const { ctx, resize, getW, getH } = setupCanvas(canvas);
    const guard = createVisibilityGuard(canvas);
    let rafId = 0;
    let destroyed = false;
    const pointer = { x: -999, y: -999, active: false };
    const labels = [
      'Vortex Shader', 'Local SEO', '0,6 s Load', 'DSGVO-Sicher',
      '3D Motion', 'Mobile-First', '99/100 Speed', 'WhatsApp CTA',
      'Schema.org', 'Bento UI', 'SSL / HTTPS', 'Festpreis'
    ];
    let bodies = [];

    const spawnAll = () => {
      const w = getW();
      bodies = labels.map((text, i) => ({
        text,
        w: 64 + text.length * 6.4,
        h: 34,
        x: 24 + ((i * 96) % Math.max(180, w - 160)),
        y: 16 + (i % 4) * 24,
        vx: (Math.random() - 0.5) * 4.5,
        vy: Math.random() * 2,
        hueOff: i * 22
      }));
    };
    spawnAll();

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    const onClick = () => {
      bodies.forEach((b) => {
        b.vy = -7 - Math.random() * 5;
        b.vx = (Math.random() - 0.5) * 8;
      });
    };
    const onResize = () => resize();
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);

    const step = () => {
      if (destroyed) return;
      if (guard.isVisible()) {
        const w = getW();
        const h = getH();
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          if (!prefersReduced()) {
            b.vy += cfg.gravity;
            if (pointer.active) {
              const cx = b.x + b.w / 2;
              const cy = b.y + b.h / 2;
              const dx = cx - pointer.x;
              const dy = cy - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 110 && dist > 1) {
                b.vx += (dx / dist) * 1.45;
                b.vy += (dy / dist) * 1.45;
              }
            }
            b.x += b.vx;
            b.y += b.vy;
            if (b.x < 10) { b.x = 10; b.vx = Math.abs(b.vx) * 0.72; }
            if (b.x + b.w > w - 10) { b.x = w - 10 - b.w; b.vx = -Math.abs(b.vx) * 0.72; }
            if (b.y + b.h > h - 14) {
              b.y = h - 14 - b.h;
              b.vy = -b.vy * 0.54;
              b.vx *= 0.94;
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
                  const tv = b.vx; b.vx = o.vx * 0.75; o.vx = tv * 0.75;
                } else {
                  const push = oy * 0.5;
                  b.y += dy > 0 ? push : -push;
                  o.y -= dy > 0 ? push : -push;
                  const tv = b.vy; b.vy = o.vy * 0.55; o.vy = tv * 0.55;
                }
              }
            }
          } else {
            b.y = h - 52 - Math.floor(i / 4) * 44;
          }

          const hue = (cfg.baseHue + b.hueOff) % 360;
          ctx.fillStyle = `hsla(${hue}, 78%, 48%, 0.92)`;
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, b.w, b.h, 17);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '600 12px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(b.text, b.x + b.w / 2, b.y + b.h / 2 + 0.5);
        }
      }
      if (!prefersReduced()) rafId = requestAnimationFrame(step);
    };
    step();

    return {
      update(next) {
        if (next.baseHue !== undefined) cfg.baseHue = Number(next.baseHue);
        if (next.gravity !== undefined) cfg.gravity = Number(next.gravity);
      },
      drop: spawnAll,
      destroy() {
        destroyed = true;
        cancelAnimationFrame(rafId);
        guard.disconnect();
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerleave', onLeave);
        canvas.removeEventListener('click', onClick);
        window.removeEventListener('resize', onResize);
      }
    };
  }

  /* ========================================================================
     6. HERO AMBIENT SHADER CONTROLLER (Vortex / Wavy / Beams / Lamp)
     ======================================================================== */
  function initHeroShader() {
    const canvas = document.getElementById('heroVortexCanvas');
    const heroEl = document.getElementById('top');
    const btns = document.querySelectorAll('#heroShaderSwitch .hs-btn');
    if (!canvas || !heroEl) return;

    let activeInstance = null;

    const switchMode = (mode) => {
      if (activeInstance) {
        activeInstance.destroy();
        activeInstance = null;
      }
      heroEl.dataset.heroShader = mode;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (mode === 'vortex') {
        activeInstance = mountVortex(canvas, {
          particleCount: 540,
          baseHue: 218,
          hueRange: 70,
          rangeY: 165,
          baseSpeed: 0.3,
          rangeSpeed: 1.35
        });
      } else if (mode === 'wavy') {
        activeInstance = mountWavy(canvas, { baseHue: 212, speed: 0.0028, waveCount: 5 });
      } else if (mode === 'beams') {
        activeInstance = mountCollisionBeams(canvas, { baseHue: 218, beamCount: 12, speedMult: 1.0 });
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        switchMode(btn.dataset.shader);
      });
    });

    switchMode('vortex');
  }

  window.CaptanShaders = {
    mountVortex,
    mountWavy,
    mountCollisionBeams,
    mountGlobe,
    mountBallpit,
    initHeroShader
  };

  document.addEventListener('DOMContentLoaded', initHeroShader);
})();
