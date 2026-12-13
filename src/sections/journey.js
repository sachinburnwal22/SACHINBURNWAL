import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY } from '../data/portfolio.js';
import { curveTopSvg } from './projects.js';

export function renderJourney() {
  const cx = 190;
  const cy = 190;
  const r = 152;
  const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027];

  let ticksSvg = '';
  const totalTicks = (years.length - 1) * 4;
  for (let i = 0; i <= totalTicks; i++) {
    const angle = (-90 + (i / totalTicks) * 300) * (Math.PI / 180);
    const isYear = i % 4 === 0;
    const r1 = r - (isYear ? 12 : 6);
    const r2 = r + (isYear ? 4 : 0);
    const x1 = cx + Math.cos(angle) * r1;
    const y1 = cy + Math.sin(angle) * r1;
    const x2 = cx + Math.cos(angle) * r2;
    const y2 = cy + Math.sin(angle) * r2;
    ticksSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(255,255,255,${isYear ? '0.85' : '0.35'})" stroke-width="${isYear ? 2 : 1}" />`;

    if (isYear) {
      const lr = r + 24;
      const lx = cx + Math.cos(angle) * lr;
      const ly = cy + Math.sin(angle) * lr;
      ticksSvg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="rgba(255,255,255,0.88)" font-family="Space Mono, monospace" font-size="10" text-anchor="middle" dominant-baseline="middle">${years[i / 4]}</text>`;
    }
  }

  const circumference = 2 * Math.PI * r;

  return `
    <section id="journey" class="journey-section curve-rise sink-target" aria-label="Journey">
      ${curveTopSvg('#4f88d8')}

      <div>
        <div class="section-label section-label--blue">Journey</div>
        <h2 class="journey-title">Education and <em>experience</em></h2>
      </div>

      <div class="journey-grid">
        <div class="journey-dial-wrap">
          <svg class="journey-dial-svg" viewBox="0 0 380 380" aria-hidden="true">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
            <circle
              id="journey-arc"
              cx="${cx}"
              cy="${cy}"
              r="${r}"
              fill="none"
              stroke="#ffffff"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-dasharray="${circumference.toFixed(2)}"
              stroke-dashoffset="${circumference.toFixed(2)}"
              transform="rotate(-90 ${cx} ${cy})"
            />
            ${ticksSvg}
            <g id="journey-hand" transform="rotate(0 ${cx} ${cy})">
              <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r + 18}" stroke="#0a0b0f" stroke-width="3" stroke-linecap="round" />
              <circle cx="${cx}" cy="${cy}" r="7" fill="#0a0b0f" />
            </g>
          </svg>
          <div class="journey-dial-year" id="journey-year">${JOURNEY[0].year}</div>
        </div>

        <div class="journey-copy" id="journey-copy">
          <p class="mono-label journey-period" id="journey-period">${JOURNEY[0].period}</p>
          <h3 class="journey-milestone-title" id="journey-m-title">${JOURNEY[0].title}</h3>
          <p class="journey-place" id="journey-place">${JOURNEY[0].place}</p>
          <p class="journey-line" id="journey-line">${JOURNEY[0].line}</p>
        </div>
      </div>
    </section>
  `;
}

export function initJourney(reducedMotion) {
  const section = document.getElementById('journey');
  const arc = document.getElementById('journey-arc');
  const hand = document.getElementById('journey-hand');
  const yearEl = document.getElementById('journey-year');
  const copyEl = document.getElementById('journey-copy');
  const periodEl = document.getElementById('journey-period');
  const titleEl = document.getElementById('journey-m-title');
  const placeEl = document.getElementById('journey-place');
  const lineEl = document.getElementById('journey-line');

  const r = 152;
  const circumference = 2 * Math.PI * r;
  let activeIdx = 0;

  const setMilestone = (idx, animate = true) => {
    if (idx === activeIdx) return;
    activeIdx = idx;
    const m = JOURNEY[idx];
    const apply = () => {
      yearEl.textContent = m.year;
      periodEl.textContent = m.period;
      titleEl.textContent = m.title;
      placeEl.textContent = m.place;
      lineEl.textContent = m.line;
    };
    if (!animate || reducedMotion) {
      apply();
      return;
    }
    gsap.to(copyEl, {
      opacity: 0,
      y: 8,
      duration: 0.16,
      onComplete: () => {
        apply();
        gsap.to(copyEl, { opacity: 1, y: 0, duration: 0.28 });
      },
    });
  };

  if (reducedMotion) {
    setMilestone(JOURNEY.length - 2, false);
    return null;
  }

  const state = { p: 0 };
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: `+=${JOURNEY.length * 60}%`,
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
    },
  });

  tl.to(state, {
    p: 1,
    ease: 'none',
    onUpdate: () => {
      const deg = state.p * 300;
      hand.setAttribute('transform', `rotate(${deg.toFixed(1)} 190 190)`);
      const dashOffset = circumference * (1 - (deg / 360));
      arc.setAttribute('stroke-dashoffset', dashOffset.toFixed(2));
      const idx = Math.min(JOURNEY.length - 1, Math.floor(state.p * JOURNEY.length));
      setMilestone(idx, true);
    },
  });

  return tl.scrollTrigger;
}
