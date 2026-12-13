import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS, CERTIFICATIONS, HACKATHON_GALLERY } from '../data/portfolio.js';
import { curveTopSvg } from './projects.js';

export function renderRecognition() {
  const certsHtml = CERTIFICATIONS.map(
    (c, idx) => `
      <div class="cert-row ${idx === 0 ? 'is-visible is-newest' : ''} ${c.hasGallery ? 'is-clickable' : ''}" data-cert-idx="${idx}">
        <span class="mono-label cert-num">${c.num}</span>
        <div class="cert-row-body">
          <div class="cert-row-top">
            <p class="cert-name">${c.name}</p>
            ${c.hasGallery ? '<span class="mono-label cert-proof-tag">View proof ↗</span>' : ''}
          </div>
          <p class="cert-issuer">${c.issuer}</p>
        </div>
      </div>
    `
  ).join('');

  const thumbsHtml = HACKATHON_GALLERY.map(
    (g, idx) => `
      <button type="button" class="cert-proof-thumb" data-gallery-idx="${idx}" aria-label="${g.caption}">
        <img src="${g.src}" alt="${g.caption}" loading="lazy" decoding="async" />
      </button>
    `
  ).join('');

  return `
    <section id="recognition" class="recognition-section curve-rise sink-target" aria-label="Recognition">
      ${curveTopSvg('#07080c')}

      <div>
        <div class="section-label">Recognition</div>
        <h2 class="recognition-title">The numbers, and <em>the paper</em></h2>
      </div>

      <div class="recognition-grid">
        <div class="ach-left">
          <p class="mono-label ach-counter" id="ach-counter">01 / 0${ACHIEVEMENTS.length} · Achievements</p>
          <div class="ach-number" id="ach-number">${ACHIEVEMENTS[0].number}${ACHIEVEMENTS[0].suffix}</div>
          <p class="ach-caption" id="ach-caption">${ACHIEVEMENTS[0].caption}</p>
          <p class="mono-label ach-sub" id="ach-sub">${ACHIEVEMENTS[0].sub}</p>
          <div class="ach-bar"><div class="ach-bar-fill" id="ach-bar-fill"></div></div>
        </div>

        <div class="cert-right">
          <div class="cert-header">
            <span class="mono-label">Certifications &amp; Honors</span>
            <span class="mono-label" id="cert-counter">1 / ${CERTIFICATIONS.length}</span>
          </div>
          <div class="cert-list" id="cert-list">
            ${certsHtml}
          </div>
          <div class="cert-proof-strip" aria-label="Paranox 2.0 certificate and stage photos">
            <span class="mono-label cert-proof-label">Paranox 2.0 Proof ·</span>
            <div class="cert-proof-thumbs">${thumbsHtml}</div>
          </div>
        </div>
      </div>
    </section>

    <div class="lightbox" id="cert-lightbox" role="dialog" aria-modal="true" aria-label="Hackathon certificate and photos">
      <div class="lightbox-inner">
        <div class="lightbox-top">
          <div>
            <p class="mono-label" style="color: var(--blue-main);">Paranox 2.0 · 1st Prize (Team S5-100)</p>
            <h3 id="clb-counter" style="font-family: var(--font-serif); font-size: 24px; font-weight: 400;">01 / 0${HACKATHON_GALLERY.length}</h3>
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <button type="button" class="lightbox-close" id="clb-prev">← Prev</button>
            <button type="button" class="lightbox-close" id="clb-next">Next →</button>
            <button type="button" class="lightbox-close" id="clb-close">Close ✕</button>
          </div>
        </div>
        <div class="lightbox-stage cert-lightbox-stage">
          <img id="clb-img" src="" alt="" />
        </div>
        <p id="clb-caption" style="color: var(--white-dim); font-size: 15px;"></p>
      </div>
    </div>
  `;
}

export function initRecognition(reducedMotion) {
  const section = document.getElementById('recognition');
  const achCounter = document.getElementById('ach-counter');
  const achNumber = document.getElementById('ach-number');
  const achCaption = document.getElementById('ach-caption');
  const achSub = document.getElementById('ach-sub');
  const achBar = document.getElementById('ach-bar-fill');
  const certCounter = document.getElementById('cert-counter');
  const certRows = Array.from(document.querySelectorAll('#cert-list .cert-row'));

  // Hackathon gallery lightbox
  const certLightbox = document.getElementById('cert-lightbox');
  const clbImg = document.getElementById('clb-img');
  const clbCaption = document.getElementById('clb-caption');
  const clbCounter = document.getElementById('clb-counter');
  const clbPrev = document.getElementById('clb-prev');
  const clbNext = document.getElementById('clb-next');
  const clbClose = document.getElementById('clb-close');
  let galleryIdx = 0;

  const showGallerySlide = (idx) => {
    galleryIdx = (idx + HACKATHON_GALLERY.length) % HACKATHON_GALLERY.length;
    const item = HACKATHON_GALLERY[galleryIdx];
    clbImg.src = item.src;
    clbImg.alt = item.caption;
    clbCaption.textContent = item.caption;
    clbCounter.textContent = `0${galleryIdx + 1} / 0${HACKATHON_GALLERY.length}`;
    certLightbox.classList.add('is-open');
  };

  section.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
    btn.addEventListener('click', () => showGallerySlide(parseInt(btn.dataset.galleryIdx || '0', 10)));
  });
  certRows.forEach((row) => {
    if (row.classList.contains('is-clickable')) {
      row.addEventListener('click', () => showGallerySlide(0));
    }
  });
  clbPrev?.addEventListener('click', () => showGallerySlide(galleryIdx - 1));
  clbNext?.addEventListener('click', () => showGallerySlide(galleryIdx + 1));
  clbClose?.addEventListener('click', () => certLightbox.classList.remove('is-open'));
  certLightbox?.addEventListener('click', (e) => {
    if (e.target === certLightbox) certLightbox.classList.remove('is-open');
  });

  let activeAch = -1;

  const setAchievement = (idx, animate = true) => {
    if (idx === activeAch) return;
    activeAch = idx;
    const item = ACHIEVEMENTS[idx];
    achCounter.textContent = `0${idx + 1} / 0${ACHIEVEMENTS.length} · Achievements`;
    achCaption.textContent = item.caption;
    achSub.textContent = item.sub;
    achBar.style.width = `${((idx + 1) / ACHIEVEMENTS.length) * 100}%`;

    if (!animate || reducedMotion) {
      achNumber.textContent = `${item.decimals > 0 ? item.number.toFixed(item.decimals) : item.number}${item.suffix}`;
      return;
    }

    const obj = { v: 0 };
    gsap.fromTo(achNumber, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
    gsap.to(obj, {
      v: item.number,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => {
        const val = item.decimals > 0 ? obj.v.toFixed(item.decimals) : Math.round(obj.v);
        achNumber.textContent = `${val}${item.suffix}`;
      },
    });
  };

  const setCerts = (count) => {
    const clamped = Math.max(1, Math.min(CERTIFICATIONS.length, count));
    certCounter.textContent = `${clamped} / ${CERTIFICATIONS.length}`;
    certRows.forEach((row, idx) => {
      row.classList.toggle('is-visible', idx < clamped);
      row.classList.toggle('is-newest', idx === clamped - 1);
    });
  };

  if (reducedMotion) {
    setAchievement(0, false);
    setCerts(CERTIFICATIONS.length);
    return null;
  }

  setAchievement(0, false);
  setCerts(1);

  const st = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: `+=${ACHIEVEMENTS.length * 55}%`,
    pin: true,
    scrub: 0.6,
    anticipatePin: 1,
    onUpdate: (self) => {
      const aIdx = Math.min(ACHIEVEMENTS.length - 1, Math.floor(self.progress * ACHIEVEMENTS.length));
      const cCount = Math.min(CERTIFICATIONS.length, Math.floor(self.progress * CERTIFICATIONS.length) + 1);
      setAchievement(aIdx, true);
      setCerts(cCount);
    },
  });

  return st;
}
