import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CORE_PROJECTS } from '../data/portfolio.js';

export function curveTopSvg(fillColor) {
  return `
    <div class="curve-top" aria-hidden="true">
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0,260 Q720,-40 1440,260 L1440,260 L0,260 Z" fill="${fillColor}" />
      </svg>
    </div>
  `;
}

function renderMockBody(project) {
  if (project.mockType === 'agroinsight') {
    return `
      <div class="mock-row" data-mock-beat="0">
        <span><strong>Crop &amp; Soil Input</strong> · Region &amp; Moisture Metrics</span>
        <span class="mock-badge">Analyzing</span>
      </div>
      <div class="mock-row" data-mock-beat="1">
        <span><strong>AgroInsight Engine</strong> · Weather &amp; Nutrient Correlation</span>
        <span class="mock-badge mock-badge--dark">Live Telemetry</span>
      </div>
      <div class="mock-row" data-mock-beat="2">
        <div class="mock-ring-wrap" style="width:100%;">
          <div class="mock-ring">96%</div>
          <div>
            <div style="font-weight:600;">Crop Health &amp; Advisory Ready</div>
            <div style="font-size:12px; color:#9a9ca3;">Actionable irrigation &amp; yield insights generated</div>
          </div>
        </div>
      </div>
    `;
  }
  if (project.mockType === 'resume') {
    return `
      <div class="mock-row" data-mock-beat="0">
        <span><strong>User Prompt</strong> · "Full-Stack &amp; AI Engineer"</span>
        <span class="mock-badge">JWT Auth</span>
      </div>
      <div class="mock-row" data-mock-beat="1">
        <span><strong>Google Gemini API</strong> · ATS Keyword Synthesis</span>
        <span class="mock-badge mock-badge--dark">MongoDB Saved</span>
      </div>
      <div class="mock-row" data-mock-beat="2">
        <div class="mock-ring-wrap" style="width:100%;">
          <div class="mock-ring">92%</div>
          <div>
            <div style="font-weight:600;">ATS Compatibility Score</div>
            <div style="font-size:12px; color:#9a9ca3;">Structured sections &amp; role keywords matched</div>
          </div>
        </div>
      </div>
    `;
  }
  return `
    <div class="mock-row" data-mock-beat="0">
      <span><strong>Voice Input</strong> · "Help, share my location"</span>
      <span class="mock-badge">120+ Dialects</span>
    </div>
    <div class="mock-row" data-mock-beat="1">
      <span><strong>SARATHISWAR NLP</strong> · Intent &amp; Speech Synthesis</span>
      <span class="mock-badge mock-badge--dark">Android + Web</span>
    </div>
    <div class="mock-row" data-mock-beat="2">
      <div class="mock-ring-wrap" style="width:100%;">
        <div class="mock-ring">GPS</div>
        <div>
          <div style="font-weight:600;">Emergency Location Shared</div>
          <div style="font-size:12px; color:#9a9ca3;">Real-time coordinates dispatched via voice trigger</div>
        </div>
      </div>
    </div>
  `;
}

export function renderCoreProjects() {
  const tabsHtml = CORE_PROJECTS.map(
    (p, idx) => `
      <button type="button" class="project-tab ${idx === 0 ? 'is-active' : ''}" data-proj-tab="${idx}">
        <span>0${idx + 1}</span> ${p.name}
      </button>
    `
  ).join('');

  return `
    <section id="projects" class="projects-section curve-rise sink-target" aria-label="Core projects">
      ${curveTopSvg('#07080c')}

      <div class="projects-top">
        <div class="section-label">Core projects</div>
        <div class="projects-top-row">
          <span class="mono-label" style="color:var(--white-dim);">Selected builds</span>
          <div class="projects-counter" id="proj-counter">01 <span>/ 03</span></div>
        </div>
      </div>

      <div class="projects-stage" id="proj-stage">
        <div class="project-left" id="proj-left">
          <p class="mono-label project-kind" id="proj-kind"></p>
          <h2 class="project-name" id="proj-name"></h2>
          <p class="project-hook" id="proj-hook"></p>

          <div class="project-beats" id="proj-beats"></div>

          <div class="project-dots" id="proj-dots">
            <span class="project-dot is-active"></span>
            <span class="project-dot"></span>
            <span class="project-dot"></span>
          </div>

          <p class="mono-label project-stack" id="proj-stack"></p>

          <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
            <a class="project-github-btn" id="proj-github" href="#" target="_blank" rel="noreferrer">
              <span>View on GitHub</span>
              <span class="project-github-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="project-github-btn" id="proj-live" href="#" target="_blank" rel="noreferrer" style="display:none;">
              <span>Live Demo</span>
              <span class="project-github-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="project-right" id="proj-right">
          <div class="browser-glow" aria-hidden="true"></div>
          <div class="browser-window">
            <div class="browser-bar">
              <div class="traffic-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <div class="browser-url" id="proj-url"></div>
            </div>
            <div class="browser-body" id="proj-mock-body"></div>
          </div>
        </div>
      </div>

      <div class="projects-tabs" id="proj-tabs">${tabsHtml}</div>
    </section>
  `;
}

export function initCoreProjects(reducedMotion, lenis) {
  const section = document.getElementById('projects');
  const counterEl = document.getElementById('proj-counter');
  const leftEl = document.getElementById('proj-left');
  const rightEl = document.getElementById('proj-right');
  const kindEl = document.getElementById('proj-kind');
  const nameEl = document.getElementById('proj-name');
  const hookEl = document.getElementById('proj-hook');
  const beatsEl = document.getElementById('proj-beats');
  const dots = Array.from(document.querySelectorAll('#proj-dots .project-dot'));
  const stackEl = document.getElementById('proj-stack');
  const githubEl = document.getElementById('proj-github');
  const liveEl = document.getElementById('proj-live');
  const urlEl = document.getElementById('proj-url');
  const mockBody = document.getElementById('proj-mock-body');
  const tabs = Array.from(document.querySelectorAll('#proj-tabs .project-tab'));

  let currentProj = -1;
  let currentBeat = -1;

  const setProject = (pIdx, animateSwap = true) => {
    if (pIdx === currentProj) return;
    const isUp = pIdx > currentProj && currentProj !== -1;
    currentProj = pIdx;
    const p = CORE_PROJECTS[pIdx];

    const applyContent = () => {
      counterEl.innerHTML = `0${pIdx + 1} <span>/ 03</span>`;
      kindEl.textContent = p.kind;
      nameEl.textContent = p.name;
      hookEl.textContent = p.hook;
      stackEl.textContent = p.stack.join(' · ');
      githubEl.href = p.github;
      if (p.live) {
        liveEl.href = p.live;
        liveEl.style.display = 'inline-flex';
      } else {
        liveEl.style.display = 'none';
      }
      urlEl.textContent = p.url;
      beatsEl.innerHTML = p.beats
        .map(
          (b, i) => `
          <div class="project-beat ${i === 0 ? 'is-active' : ''}">
            <p class="mono-label project-beat-cap">${b.caption}</p>
            <p class="project-beat-text">${b.text}</p>
          </div>
        `
        )
        .join('');
      mockBody.innerHTML = renderMockBody(p);
      tabs.forEach((t, idx) => t.classList.toggle('is-active', idx === pIdx));
      currentBeat = -1;
      setBeat(0);
    };

    if (!animateSwap || reducedMotion) {
      applyContent();
      return;
    }

    gsap.to([leftEl, rightEl], {
      y: isUp ? -24 : 24,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        applyContent();
        gsap.fromTo(
          [leftEl, rightEl],
          { y: isUp ? 32 : -32, rotateX: isUp ? 6 : -6, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, duration: 0.38, ease: 'power3.out' }
        );
      },
    });
  };

  const setBeat = (bIdx) => {
    if (bIdx === currentBeat) return;
    currentBeat = bIdx;
    const beatEls = beatsEl.querySelectorAll('.project-beat');
    beatEls.forEach((el, idx) => el.classList.toggle('is-active', idx === bIdx));
    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === bIdx));
    const mockRows = mockBody.querySelectorAll('.mock-row');
    mockRows.forEach((row, idx) => row.classList.toggle('is-lit', idx <= bIdx));
  };

  setProject(0, false);
  setBeat(2);

  if (reducedMotion) {
    tabs.forEach((tab, idx) =>
      tab.addEventListener('click', () => {
        setProject(idx, false);
        setBeat(2);
      })
    );
    return null;
  }

  setBeat(0);

  const st = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: '+=450%',
    pin: true,
    scrub: 0.5,
    anticipatePin: 1,
    onUpdate: (self) => {
      const total = CORE_PROJECTS.length;
      const scaled = Math.min(total - 0.0001, self.progress * total);
      const pIdx = Math.floor(scaled);
      const localP = scaled - pIdx;
      const bIdx = Math.min(2, Math.floor(localP * 3));
      setProject(pIdx, true);
      setBeat(bIdx);
    },
  });

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      if (!st) return;
      const targetScroll = st.start + (st.end - st.start) * ((idx + 0.12) / CORE_PROJECTS.length);
      if (lenis) {
        lenis.scrollTo(targetScroll, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    });
  });

  return st;
}
