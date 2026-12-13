import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT, DOOR_COUNTERS, PROFILE } from '../data/portfolio.js';

export function renderDoorAndAbout() {
  const countersHtml = DOOR_COUNTERS.map(
    (c, idx) => `
      <div class="door-counter door-counter--${c.pos}" data-counter-idx="${idx}">
        <div class="door-counter-num">
          <span class="counter-val" data-target="${c.value}" data-decimals="${c.decimals}">0</span>${c.suffix}
        </div>
        <div class="door-counter-line"></div>
        <div class="mono-label">${c.label}</div>
      </div>
    `
  ).join('');

  const factsHtml = ABOUT.facts
    .map(
      (f) => `
      <div>
        <div class="mono-label about-fact-label">${f.label}</div>
        <div class="about-fact-val">${f.value}</div>
      </div>
    `
    )
    .join('');

  return `
    <section id="about" class="door-section sink-target" aria-label="Why me and About">
      <!-- About sits inside the doorway -->
      <div class="about-portal" id="about-portal">
        <div class="about-inner">
          <div class="about-arch-frame">
            <div class="about-arch-stage">
              <div class="about-arch-mask">
                <img src="/sachin-about.jpg" alt="${PROFILE.fullName}" loading="lazy" decoding="async" />
              </div>
              <div class="about-inset-card">
                <img src="/sachin-profile.jpg" alt="${PROFILE.fullName} side profile" loading="lazy" decoding="async" />
              </div>
            </div>
            <p class="mono-label about-caption">${ABOUT.portraitCaption}</p>
          </div>
          <div class="about-copy">
            <div class="section-label section-label--dark">About me</div>
            <h2 class="about-statement">
              ${ABOUT.statementBefore}<em>${ABOUT.statementAccent}</em>${ABOUT.statementAfter}
            </h2>
            <p class="about-para">${ABOUT.paragraph}</p>
            <div class="about-facts">${factsHtml}</div>
          </div>
        </div>
      </div>

      <!-- Blazer-blue panel that shrinks into the arch and splits into 3D doors -->
      <div class="door-blue-panel" id="door-blue-panel">
        <div class="door-grid-bg" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
        <div class="door-why-outline" aria-hidden="true">WHY</div>

        <div class="door-counters">${countersHtml}</div>

        <div class="door-stage">
          <div class="door-arch-shell" id="door-arch-shell">
            <div class="door-leaves">
              <div class="door-leaf door-leaf--left" id="door-leaf-left"></div>
              <div class="door-leaf door-leaf--right" id="door-leaf-right"></div>
            </div>
            <div class="door-front-copy" id="door-front-copy">
              <span class="mono-label">Why me</span>
              <h2>Code that earns <em>real results</em></h2>
              <p>Production MERN systems, generative AI workflows, and measurable impact.</p>
              <span class="script-sig">${PROFILE.fullName}</span>
            </div>
          </div>
        </div>

        <p class="mono-label door-hint" id="door-hint">Scroll to open the door</p>
      </div>
    </section>
  `;
}

export function initDoorAndAbout(reducedMotion) {
  const section = document.getElementById('about');
  const bluePanel = document.getElementById('door-blue-panel');
  const archShell = document.getElementById('door-arch-shell');
  const leafLeft = document.getElementById('door-leaf-left');
  const leafRight = document.getElementById('door-leaf-right');
  const frontCopy = document.getElementById('door-front-copy');
  const hint = document.getElementById('door-hint');
  const aboutPortal = document.getElementById('about-portal');
  const counterEls = section.querySelectorAll('.door-counter');
  const valEls = section.querySelectorAll('.counter-val');

  if (reducedMotion) {
    // Static accessible layout: show About directly
    gsap.set(bluePanel, { opacity: 0, pointerEvents: 'none' });
    gsap.set(aboutPortal, { opacity: 1, scale: 1 });
    aboutPortal.classList.add('is-interactive');
    return null;
  }

  // Initial state: blue panel starts full-screen, arch copy starts subtle
  gsap.set(archShell, { scale: 1.9, borderRadius: '0px' });
  gsap.set(frontCopy, { opacity: 0 });
  gsap.set(counterEls, { opacity: 0, y: 18 });

  const counterState = { p: 0 };

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=500%',
      pin: true,
      scrub: 0.75,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (self.progress > 0.42 && self.progress < 0.85) {
          aboutPortal.classList.add('is-interactive');
        } else {
          aboutPortal.classList.remove('is-interactive');
        }
      },
    },
  });

  // 1. Shrink full blue panel into centered tall rounded arch + reveal counters
  tl.to(archShell, {
    scale: 1,
    borderRadius: '220px 220px 14px 14px',
    duration: 1.4,
    ease: 'power2.inOut',
  })
    .to(frontCopy, { opacity: 1, duration: 0.8 }, '-=0.7')
    .to(counterEls, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, '-=0.8')
    .to(
      counterState,
      {
        p: 1,
        duration: 1.0,
        ease: 'power1.out',
        onUpdate: () => {
          valEls.forEach((el) => {
            const target = parseFloat(el.dataset.target || '0');
            const dec = parseInt(el.dataset.decimals || '0', 10);
            const cur = target * counterState.p;
            el.textContent = dec > 0 ? cur.toFixed(dec) : Math.round(cur).toString();
          });
        },
      },
      '<'
    );

  // 2. Swing open the two 3D door leaves and walk into ABOUT
  tl.to(hint, { opacity: 0, duration: 0.3 })
    .to(frontCopy, { opacity: 0, duration: 0.4 }, '<')
    .to(counterEls, { opacity: 0, duration: 0.4 }, '<')
    .to(leafLeft, { rotateY: -108, filter: 'brightness(0.42)', duration: 1.2, ease: 'power2.inOut' }, '-=0.1')
    .to(leafRight, { rotateY: 108, filter: 'brightness(0.42)', duration: 1.2, ease: 'power2.inOut' }, '<')
    .to(archShell, { scale: 3.4, duration: 1.3, ease: 'power2.in' }, '-=0.9')
    .to(bluePanel, { opacity: 0, duration: 0.7 }, '-=0.55')
    .to(aboutPortal, { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, '-=1.0');

  // 3. Hold About briefly for reading
  tl.to({}, { duration: 1.1 });

  // 4. Exit: narrow back into arch, swing doors closed, fade into dark
  tl.to(aboutPortal, { opacity: 0, scale: 0.8, duration: 0.9, ease: 'power2.in' })
    .to(bluePanel, { opacity: 1, duration: 0.5 }, '-=0.6')
    .to(archShell, { scale: 1, duration: 1.0, ease: 'power2.out' }, '-=0.5')
    .to(leafLeft, { rotateY: 0, filter: 'brightness(1)', duration: 0.9, ease: 'power2.inOut' }, '-=0.6')
    .to(leafRight, { rotateY: 0, filter: 'brightness(1)', duration: 0.9, ease: 'power2.inOut' }, '<')
    .to(bluePanel, { opacity: 0, duration: 0.7, ease: 'power2.in' });

  return tl.scrollTrigger;
}
