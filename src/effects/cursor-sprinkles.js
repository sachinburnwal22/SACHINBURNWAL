const COLORS = ['#84afe5', '#8fbaf0', '#a3c4f1', '#4f88d8', '#ffffff'];

export function initCursorSprinkles(reducedMotion) {
  if (reducedMotion) return () => {};
  if (window.matchMedia('(pointer: coarse)').matches) return () => {};

  const canvas = document.createElement('canvas');
  canvas.id = 'cursor-sprinkles';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '150',
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  let rafId = 0;
  let lastSpawn = 0;

  const spawn = (x, y, count = 2, burst = false) => {
    for (let i = 0; i < count; i++) {
      if (particles.length > 90) particles.shift();
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.2 + Math.random() * 2.8 : 0.35 + Math.random() * 1.1;
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.8 : 0.25),
        size: 1.4 + Math.random() * 2.2,
        life: 1,
        decay: 0.022 + Math.random() * 0.02,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        isSpark: Math.random() > 0.65,
      });
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const onMove = (e) => {
    const now = performance.now();
    if (now - lastSpawn < 18) return;
    lastSpawn = now;
    spawn(e.clientX, e.clientY, 2, false);
  };

  const onDown = (e) => {
    spawn(e.clientX, e.clientY, 10, true);
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });

  function tick() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035; // gentle gravity
      p.vx *= 0.985;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;

      if (p.isSpark) {
        // 4-point tiny diamond sprinkle
        const s = p.size * 1.35 * p.life;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - s);
        ctx.lineTo(p.x + s * 0.55, p.y);
        ctx.lineTo(p.x, p.y + s);
        ctx.lineTo(p.x - s * 0.55, p.y);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerdown', onDown);
    canvas.remove();
  };
}
