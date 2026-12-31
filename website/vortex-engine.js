/* ==========================================================================
   CAPTAN — 60fps Simplex-Noise Vortex, 3D DACH Dot-Globe & Shaders
   Refined Monochrome Ice-Silver / Sapphire Palette · Zero Dependencies
   Auto-pausing via IntersectionObserver · Respects prefers-reduced-motion
   ========================================================================== */

(function () {
  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Deterministic 3D Smooth Gradient Noise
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
    let h = 420;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(260, Math.round(rect.width || canvas.parentElement?.clientWidth || 800));
      h = Math.max(180, Math.round(rect.height || canvas.parentElement?.clientHeight || 420));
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
     1. REFINED MONOCHROME / ICE-BLUE SIMPLEX-NOISE VORTEX
     ======================================================================== */
  function mountVortex(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {} };
    const cfg = {
      particleCount: opts.particleCount || 420,
      baseHue: opts.baseHue ?? 214,
      hueRange: opts.hueRange ?? 24,
      rangeY: opts.rangeY ?? 120,
      baseSpeed: opts.baseSpeed ?? 0.3,
      rangeSpeed: opts.rangeSpeed ?? 1.15,
      baseRadius: opts.baseRadius ?? 0.9,
      rangeRadius: opts.rangeRadius ?? 1.6,
      bgColor: opts.bgColor || '#08080A'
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
        ttl: 60 + Math.random() * 140,
        speed: cfg.baseSpeed + Math.random() * cfg.rangeSpeed,
        radius: cfg.baseRadius + Math.random() * cfg.rangeRadius,
        hueOffset: Math.random() * cfg.hueRange,
        isSilver: Math.random() < 0.48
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
        ctx.fillStyle = 'rgba(8, 8, 10, 0.18)';
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = 'lighter';
        const steps = prefersReduced() ? 14 : 1;
        for (let s = 0; s < steps; s++) {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const n = noise3D(p.x * 0.0014, p.y * 0.0014, tick * 0.0005) * 4.0 * Math.PI;
            let tvx = Math.cos(n) * p.speed;
            let tvy = Math.sin(n) * p.speed;

            if (pointer.active) {
              const dx = p.x - pointer.x;
              const dy = p.y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 130 && dist > 1) {
                const force = (1 - dist / 130) * 1.9;
                tvx += (-dy / dist) * force + (dx / dist) * force * 0.3;
                tvy += (dx / dist) * force + (dy / dist) * force * 0.3;
              }
            }

            p.vx = lerp(p.vx, tvx, 0.45);
            p.vy = lerp(p.vy, tvy, 0.45);
            const nx = p.x + p.vx;
            const ny = p.y + p.vy;

            const halfTtl = p.ttl * 0.5;
            const alpha = Math.max(0, 1 - Math.abs(p.life - halfTtl) / halfTtl) * 0.62;
            const hue = (cfg.baseHue + p.hueOffset) % 360;
            const sat = p.isSilver ? 18 : 68;
            const light = p.isSilver ? 84 : 74;

            ctx.lineCap = 'round';
            ctx.lineWidth = p.radius;
            ctx.strokeStyle = `hsla(${hue.toFixed(0)}, ${sat}%, ${light}%, ${alpha.toFixed(3)})`;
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

    for (let k = 0; k < 12; k++) {
      tick++;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const n = noise3D(p.x * 0.0014, p.y * 0.0014, tick * 0.0005) * 4.0 * Math.PI;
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
     2. INTERACTIVE 3D DACH DOT-GLOBE (MONOCHROME EDITORIAL PALETTE)
     ======================================================================== */
  function mountGlobe(canvas, opts = {}) {
    if (!canvas) return { update: () => {}, destroy: () => {} };
    const cfg = { baseHue: opts.baseHue ?? 214, speed: opts.speed ?? 0.0045 };
    const { ctx, resize, getW, getH } = setupCanvas(canvas);
    const guard = createVisibilityGuard(canvas);
    let rafId = 0;
    let destroyed = false;
    let phi = 0.22;
    let theta = 0.44;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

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
        const halo = ctx.createRadialGradient(cx, cy, R * 0.25, cx, cy, R * 1.25);
        halo.addColorStop(0, 'rgba(147, 197, 253, 0.10)');
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);

        dots.forEach((d) => {
          const p = project(d, cx, cy, R);
          const depth = (p.z + 1) * 0.5;
          ctx.fillStyle = `rgba(228, 228, 231, ${(0.08 + depth * 0.55).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.0 + depth * 1.25, 0, Math.PI * 2);
          ctx.fill();
        });

        markers.forEach((m) => {
          const p = project(m.pos, cx, cy, R);
          if (p.z > -0.15) {
            ctx.fillStyle = m.main ? '#22C55E' : '#93C5FD';
            ctx.beginPath();
            ctx.arc(p.x, p.y, m.main ? 4.8 : 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = m.main ? 'rgba(34,197,94,0.45)' : 'rgba(147,197,253,0.35)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(p.x, p.y, m.main ? 9.5 : 6.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#FAFAFA';
            ctx.font = '500 11px "JetBrains Mono", monospace';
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

  window.CaptanShaders = {
    mountVortex,
    mountGlobe
  };
})();
