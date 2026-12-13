import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_FILMS } from '../data/portfolio.js';

export function renderWork() {
  const cardsHtml = WORK_FILMS.map(
    (film, idx) => `
      <article class="work-film-card" data-film-idx="${idx}" aria-label="${film.title}">
        <div class="work-film-frame">
          <img src="${film.image}" alt="${film.title}" loading="lazy" decoding="async" />
        </div>
        <div class="work-film-reflection" aria-hidden="true">
          <img src="${film.image}" alt="" loading="lazy" decoding="async" />
        </div>
      </article>
    `
  ).join('');

  return `
    <section id="work" class="work-section sink-target" aria-label="Selected work">
      <div class="work-glow" aria-hidden="true"></div>
      <div class="work-floor" aria-hidden="true"></div>

      <div class="work-header">
        <div class="section-label">Selected work</div>
        <div class="work-header-row">
          <div class="mono-label work-screening">
            <span class="work-screening-dot" aria-hidden="true"></span>
            Now screening
          </div>
          <div class="work-counter" id="work-counter">01 <span>/ 0${WORK_FILMS.length}</span></div>
        </div>
      </div>

      <div class="work-reel-viewport">
        <div class="work-reel-track" id="work-reel-track">
          ${cardsHtml}
        </div>
      </div>

      <div class="work-footer">
        <div>
          <p class="mono-label work-meta-kind" id="work-kind">${WORK_FILMS[0].kind}</p>
          <h2 class="work-meta-title" id="work-title">${WORK_FILMS[0].title}</h2>
          <p class="work-meta-line" id="work-line">${WORK_FILMS[0].line}</p>
        </div>
        <button type="button" class="work-watch-btn" id="work-watch-btn">
          Watch full screen ↗
        </button>
      </div>
    </section>

    <div class="lightbox" id="work-lightbox" role="dialog" aria-modal="true" aria-label="Full screen project preview">
      <div class="lightbox-inner">
        <div class="lightbox-top">
          <div>
            <p class="mono-label" id="lb-kind" style="color: var(--blue-main);"></p>
            <h3 id="lb-title" style="font-family: var(--font-serif); font-size: 28px; font-weight: 400;"></h3>
          </div>
          <button type="button" class="lightbox-close" id="lb-close">Close ✕</button>
        </div>
        <div class="lightbox-stage">
          <img id="lb-img" src="" alt="" />
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;">
          <p id="lb-line" style="color: var(--white-dim); font-size: 15px;"></p>
          <div style="display:flex; gap:18px; align-items:center;">
            <a id="lb-live" href="#" target="_blank" rel="noreferrer" class="mono-label" style="color: var(--white-pure); display:none;">Live Demo ↗</a>
            <a id="lb-link" href="#" target="_blank" rel="noreferrer" class="mono-label" style="color: var(--blue-light);">Open repository ↗</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initWork(reducedMotion) {
  const section = document.getElementById('work');
  const cards = Array.from(section.querySelectorAll('.work-film-card'));
  const counterEl = document.getElementById('work-counter');
  const kindEl = document.getElementById('work-kind');
  const titleEl = document.getElementById('work-title');
  const lineEl = document.getElementById('work-line');
  const watchBtn = document.getElementById('work-watch-btn');

  const lightbox = document.getElementById('work-lightbox');
  const lbClose = document.getElementById('lb-close');
  const lbKind = document.getElementById('lb-kind');
  const lbTitle = document.getElementById('lb-title');
  const lbLine = document.getElementById('lb-line');
  const lbImg = document.getElementById('lb-img');
  const lbLink = document.getElementById('lb-link');
  const lbLive = document.getElementById('lb-live');

  let activeIdx = 0;

  const openLightbox = (idx) => {
    const film = WORK_FILMS[idx];
    lbKind.textContent = film.kind;
    lbTitle.textContent = film.title;
    lbLine.textContent = film.line;
    lbImg.src = film.image;
    lbImg.alt = film.title;
    lbLink.href = film.link;
    if (film.live) {
      lbLive.href = film.live;
      lbLive.style.display = 'inline-block';
    } else {
      lbLive.style.display = 'none';
    }
    lightbox.classList.add('is-open');
  };

  watchBtn.addEventListener('click', () => openLightbox(activeIdx));
  cards.forEach((card, idx) => card.addEventListener('click', () => openLightbox(idx)));
  lbClose.addEventListener('click', () => lightbox.classList.remove('is-open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('is-open');
  });

  const layoutReel = (scrollPos) => {
    const spacing = Math.min(620, window.innerWidth * 0.72);
    const nearest = Math.max(0, Math.min(WORK_FILMS.length - 1, Math.round(scrollPos)));

    if (nearest !== activeIdx) {
      activeIdx = nearest;
      const film = WORK_FILMS[activeIdx];
      counterEl.innerHTML = `0${activeIdx + 1} <span>/ 0${WORK_FILMS.length}</span>`;
      kindEl.textContent = film.kind;
      titleEl.textContent = film.title;
      lineEl.textContent = film.line;
    }

    cards.forEach((card, idx) => {
      const offset = idx - scrollPos; // 0 = center, + = right, - = left
      const abs = Math.abs(offset);
      const tx = offset * spacing;
      const tz = -Math.min(abs, 2.2) * 190;
      const ry = Math.max(-42, Math.min(42, -offset * 28));
      const scale = Math.max(0.76, 1 - abs * 0.14);
      const opacity = abs > 2.2 ? 0 : Math.max(0.18, 1 - abs * 0.42);

      card.style.transform = `translate(-50%, -50%) translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(10 - Math.round(abs));
    });
  };

  layoutReel(0);

  if (reducedMotion) {
    return null;
  }

  const reelState = { pos: 0 };
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: `+=${WORK_FILMS.length * 65}%`,
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
    },
  });

  tl.to(reelState, {
    pos: WORK_FILMS.length - 1,
    ease: 'none',
    onUpdate: () => layoutReel(reelState.pos),
  });

  return tl.scrollTrigger;
}
