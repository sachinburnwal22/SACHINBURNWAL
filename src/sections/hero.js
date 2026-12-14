import * as THREE from 'three';
import gsap from 'gsap';
import { PROFILE, WORK_FILMS } from '../data/portfolio.js';

export function renderTopbar() {
  return `
    <header class="topbar" aria-label="Primary navigation">
      <a href="#hero" class="wordmark" data-nav="hero">
        ${PROFILE.firstName}<span class="wordmark-dot" aria-hidden="true"></span>
      </a>
      <nav class="topnav" aria-label="Sections">
        <button type="button" data-nav="about">About</button>
        <button type="button" data-nav="work">Work</button>
        <button type="button" data-nav="projects">Projects</button>
        <button type="button" data-nav="skills">Skills</button>
        <button type="button" data-nav="journey">Journey</button>
        <button type="button" data-nav="contact">Contact</button>
      </nav>
      <a class="resume-link" href="${PROFILE.resume}" target="_blank" rel="noreferrer">Resume ↗</a>
    </header>
  `;
}

export function renderHero() {
  return `
    <section id="hero" class="hero sink-target" aria-label="Hero">
      <video
        id="hero-bg-video"
        class="hero-bg-video"
        src="/hero-bg.mp4"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        aria-hidden="true"
      ></video>
      <canvas id="hero-ring-canvas" class="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero-shade" aria-hidden="true"></div>

      <div class="hero-portrait-wrap">
        <img
          src="/sachin-hero.jpg"
          alt="Portrait of ${PROFILE.fullName}"
          class="hero-portrait"
          decoding="async"
        />
      </div>

      <div class="hero-left">
        <p class="mono-label hero-kicker">Hi, I'm ${PROFILE.firstName}</p>
        <h1 class="hero-title">
          <span class="line-mask"><span class="line-inner">${PROFILE.roleLine1}</span></span>
          <span class="line-mask"><span class="line-inner"><em>${PROFILE.roleLine2}</em></span></span>
        </h1>
        <button type="button" class="hero-cta" data-nav="work">
          <span class="hero-cta-icon" aria-hidden="true">↓</span>
          <span>See my work</span>
        </button>
      </div>

      <div class="hero-right">
        <p class="hero-quote">
          ${PROFILE.quote.before}<strong>${PROFILE.quote.highlight1}</strong>${PROFILE.quote.middle}<strong>${PROFILE.quote.highlight2}</strong>${PROFILE.quote.after}
        </p>
        <p class="script-sig hero-sig">${PROFILE.fullName}</p>
      </div>
    </section>
  `;
}

export function initHero(reducedMotion) {
  const heroEl = document.getElementById('hero');
  const canvas = document.getElementById('hero-ring-canvas');
  const bgVideo = document.getElementById('hero-bg-video');

  if (bgVideo) {
    if (reducedMotion) {
      bgVideo.pause();
    } else {
      bgVideo.play().catch(() => {});
    }
  }

  if (reducedMotion) {
    gsap.set(heroEl, { opacity: 1 });
    gsap.set('.hero-title .line-inner', { y: '0%' });
    gsap.set('.hero-cta, .hero-right', { opacity: 1, y: 0 });
  } else {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(heroEl, { opacity: 1, duration: 0.7 })
      .to('.hero-title .line-inner', { y: '0%', duration: 0.9, stagger: 0.12 }, 0.15)
      .to('.hero-cta', { opacity: 1, y: 0, duration: 0.75 }, 0.45)
      .to('.hero-right', { opacity: 1, y: 0, duration: 0.75 }, 0.55);
  }

  // Three.js horizontal cylinder ring of curved screens
  if (!canvas || reducedMotion) return () => {};

  const isMobile = window.innerWidth < 900;
  const screenCount = isMobile ? 5 : 8;
  const radius = isMobile ? 6.2 : 8.2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0.15, 1.4);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !isMobile,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const ringGroup = new THREE.Group();
  ringGroup.position.y = 0.25;
  scene.add(ringGroup);

  const loader = new THREE.TextureLoader();
  const planeTextures = [];
  const arcSpan = (Math.PI * 2) / screenCount;
  const screenArc = arcSpan * 0.68;
  const screenHeight = isMobile ? 2.15 : 2.85;

  const films = WORK_FILMS.slice(0, screenCount);

  films.forEach((film, idx) => {
    const geom = new THREE.CylinderGeometry(
      radius,
      radius,
      screenHeight,
      20,
      1,
      true,
      -screenArc / 2,
      screenArc
    );
    // Flip normals inward so camera inside cylinder sees the front
    geom.scale(-1, 1, 1);

    const tex = loader.load(film.image);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(0.84, 0.84);
    planeTextures.push({ tex, phase: idx * 0.9 });

    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      color: new THREE.Color('#b9ccee'),
    });

    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.y = idx * arcSpan;
    ringGroup.add(mesh);
  });

  let isHeroVisible = true;
  let rafId = 0;
  const clock = new THREE.Clock();

  const observer = new IntersectionObserver(
    (entries) => {
      isHeroVisible = entries[0]?.isIntersecting ?? true;
      if (bgVideo) {
        if (isHeroVisible) bgVideo.play().catch(() => {});
        else bgVideo.pause();
      }
    },
    { threshold: 0.02 }
  );
  observer.observe(heroEl);

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', onResize);

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (!isHeroVisible) return;

    const dt = clock.getDelta();
    const elapsed = clock.elapsedTime;
    ringGroup.rotation.y += dt * 0.095;

    // Slow pan UV offset simulating 1.35x looping screen recordings
    for (let i = 0; i < planeTextures.length; i++) {
      const item = planeTextures[i];
      const t = elapsed * 0.14 + item.phase;
      item.tex.offset.x = (Math.sin(t) * 0.5 + 0.5) * 0.14;
      item.tex.offset.y = (Math.cos(t * 0.7) * 0.5 + 0.5) * 0.12;
    }

    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(rafId);
    observer.disconnect();
    window.removeEventListener('resize', onResize);
    renderer.dispose();
  };
}
