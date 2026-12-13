import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS } from '../data/portfolio.js';
import { curveTopSvg } from './projects.js';

export function renderSkills() {
  return `
    <section id="skills" class="skills-section curve-rise sink-target" aria-label="Skills">
      ${curveTopSvg('#ffffff')}

      <div class="section-label section-label--dark">Skills &amp; stack</div>
      <div class="skills-head">
        <h2 class="skills-title">The stack, in your hands</h2>
        <div class="skills-meta">
          <div class="skills-legend">
            <span><i class="legend-dot legend-dot--black"></i> Languages</span>
            <span><i class="legend-dot legend-dot--blue"></i> Frameworks &amp; AI</span>
            <span><i class="legend-dot legend-dot--white"></i> Tools &amp; Cloud</span>
          </div>
          <p class="mono-label skills-hint">Push them around, or pick one up</p>
        </div>
      </div>

      <div class="skills-arena" id="skills-arena"></div>
    </section>
  `;
}

export function initSkills(reducedMotion) {
  const section = document.getElementById('skills');
  const arena = document.getElementById('skills-arena');
  if (!arena) return null;

  const isMobile = window.innerWidth < 900;
  let width = arena.clientWidth || window.innerWidth - 96;
  let height = arena.clientHeight || window.innerHeight * 0.62;

  // Size balls so they fill roughly half the arena area
  const area = width * height;
  const targetBallArea = (area * 0.46) / SKILLS.length;
  const baseRadius = Math.max(isMobile ? 28 : 34, Math.min(isMobile ? 42 : 54, Math.sqrt(targetBallArea / Math.PI)));

  const balls = SKILLS.map((skill, idx) => {
    const r = baseRadius * (0.9 + ((idx % 4) * 0.06));
    const el = document.createElement('div');
    el.className = `skill-ball skill-ball--${skill.tone}`;
    el.style.width = `${r * 2}px`;
    el.style.height = `${r * 2}px`;
    el.style.fontSize = r < 34 ? '11px' : '13px';
    el.textContent = skill.name;
    arena.appendChild(el);

    const cols = Math.max(4, Math.floor(width / (r * 2.3)));
    const col = idx % cols;
    const row = Math.floor(idx / cols);

    return {
      el,
      r,
      x: Math.min(width - r - 8, Math.max(r + 8, (col + 0.5) * (width / cols) + (Math.random() - 0.5) * 14)),
      y: reducedMotion ? height - r - 12 - row * (r * 1.95) : -r * 2 - row * (r * 2.1),
      vx: (Math.random() - 0.5) * 80,
      vy: 0,
      dragging: false,
    };
  });

  const renderBalls = () => {
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      b.el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
    }
  };

  if (reducedMotion) {
    renderBalls();
    return null;
  }

  let pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
  let draggedBall = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;

  const getLocalCoords = (e) => {
    const rect = arena.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  arena.addEventListener('pointerdown', (e) => {
    const pos = getLocalCoords(e);
    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      const dx = pos.x - b.x;
      const dy = pos.y - b.y;
      if (dx * dx + dy * dy <= b.r * b.r) {
        draggedBall = b;
        b.dragging = true;
        b.vx = 0;
        b.vy = 0;
        dragOffsetX = dx;
        dragOffsetY = dy;
        lastPointerX = pos.x;
        lastPointerY = pos.y;
        arena.setPointerCapture(e.pointerId);
        break;
      }
    }
  });

  arena.addEventListener('pointermove', (e) => {
    const pos = getLocalCoords(e);
    pointer.vx = (pos.x - pointer.x) * 18;
    pointer.vy = (pos.y - pointer.y) * 18;
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.active = true;

    if (draggedBall) {
      draggedBall.x = pos.x - dragOffsetX;
      draggedBall.y = pos.y - dragOffsetY;
      draggedBall.vx = (pos.x - lastPointerX) * 32;
      draggedBall.vy = (pos.y - lastPointerY) * 32;
      lastPointerX = pos.x;
      lastPointerY = pos.y;
    }
  });

  const releaseDrag = () => {
    if (draggedBall) {
      draggedBall.dragging = false;
      draggedBall = null;
    }
  };
  arena.addEventListener('pointerup', releaseDrag);
  arena.addEventListener('pointercancel', releaseDrag);
  arena.addEventListener('pointerleave', () => {
    pointer.active = false;
    releaseDrag();
  });

  let isVisible = false;
  let hasDropped = false;
  let rafId = 0;
  let lastTime = performance.now();
  let accumulator = 0;
  const FIXED_DT = 1 / 60;
  const GRAVITY = 1350;
  const BOUNCE = 0.56;

  const stepPhysics = (dt) => {
    width = arena.clientWidth || width;
    height = arena.clientHeight || height;

    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      if (b.dragging) continue;

      b.vy += GRAVITY * dt;
      b.vx *= 0.992;
      b.vy *= 0.995;

      // Cursor push
      if (pointer.active) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const pushR = b.r + 36;
        if (dist > 0.01 && dist < pushR) {
          const force = ((pushR - dist) / pushR) * 1100;
          b.vx += (dx / dist) * force * dt + pointer.vx * 0.04;
          b.vy += (dy / dist) * force * dt + pointer.vy * 0.04;
        }
      }

      b.x += b.vx * dt;
      b.y += b.vy * dt;

      // Wall & floor bounce
      if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * BOUNCE;
      } else if (b.x + b.r > width) {
        b.x = width - b.r;
        b.vx = -Math.abs(b.vx) * BOUNCE;
      }
      if (b.y + b.r > height) {
        b.y = height - b.r;
        b.vy = -Math.abs(b.vy) * BOUNCE;
        if (Math.abs(b.vy) < 22) b.vy = 0;
      }
      if (hasDropped && b.y - b.r < 0 && b.vy < 0) {
        b.y = b.r;
        b.vy = Math.abs(b.vy) * BOUNCE;
      }
    }

    // Circle-to-circle collision with 6 iterations
    for (let iter = 0; iter < 6; iter++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i];
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.r + b.r + 2;
          const distSq = dx * dx + dy * dy;
          if (distSq < minDist * minDist && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;
            if (!a.dragging && !b.dragging) {
              a.x -= nx * overlap * 0.5;
              a.y -= ny * overlap * 0.5;
              b.x += nx * overlap * 0.5;
              b.y += ny * overlap * 0.5;
            } else if (a.dragging) {
              b.x += nx * overlap;
              b.y += ny * overlap;
            } else {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
            }

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal < 0) {
              const impulse = -(1 + 0.48) * velAlongNormal * 0.5;
              if (!a.dragging) {
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
              }
              if (!b.dragging) {
                b.vx += impulse * nx;
                b.vy += impulse * ny;
              }
            }
          }
        }
      }
    }
  };

  const loop = (now) => {
    rafId = requestAnimationFrame(loop);
    if (!isVisible) {
      lastTime = now;
      return;
    }
    const frameDt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    accumulator += frameDt;
    while (accumulator >= FIXED_DT) {
      stepPhysics(FIXED_DT);
      accumulator -= FIXED_DT;
    }
    renderBalls();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? false;
      if (isVisible && !hasDropped) {
        hasDropped = true;
        lastTime = performance.now();
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(section);
  rafId = requestAnimationFrame(loop);

  const st = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: '+=100%',
    pin: true,
    anticipatePin: 1,
  });

  return st;
}
