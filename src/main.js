import './styles/main.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { renderTopbar, renderHero, initHero } from './sections/hero.js';
import { renderDoorAndAbout, initDoorAndAbout } from './sections/door.js';
import { renderWork, initWork } from './sections/work.js';
import { renderCoreProjects, initCoreProjects } from './sections/projects.js';
import { renderSkills, initSkills } from './sections/skills.js';
import { renderJourney, initJourney } from './sections/journey.js';
import { renderRecognition, initRecognition } from './sections/recognition.js';
import { renderContact, initContact } from './sections/contact.js';
import { initCursorSprinkles } from './effects/cursor-sprinkles.js';
import { renderBgmPlayer, initBgmPlayer } from './effects/bgm-player.js';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const app = document.getElementById('app');
app.innerHTML = [
  renderTopbar(),
  '<main id="portfolio-main">',
  renderHero(),
  renderDoorAndAbout(),
  renderWork(),
  renderCoreProjects(),
  renderSkills(),
  renderJourney(),
  renderRecognition(),
  renderContact(),
  '</main>',
  renderBgmPlayer(),
].join('');

// Smooth scrolling with Lenis wired into GSAP ScrollTrigger
let lenis = null;
if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// Initialize all sections
initHero(reducedMotion);
const doorST = initDoorAndAbout(reducedMotion);
const workST = initWork(reducedMotion);
const projectsST = initCoreProjects(reducedMotion, lenis);
const skillsST = initSkills(reducedMotion);
const journeyST = initJourney(reducedMotion);
const recognitionST = initRecognition(reducedMotion);
initContact();
initCursorSprinkles(reducedMotion);
initBgmPlayer();

// Section-to-section sink back (scale 0.92, darken) as each curved section rises
if (!reducedMotion) {
  const risingSections = document.querySelectorAll('.curve-rise');
  risingSections.forEach((sec) => {
    const prev = sec.previousElementSibling;
    if (!prev || !prev.classList.contains('sink-target')) return;
    gsap.to(prev, {
      scale: 0.92,
      filter: 'brightness(0.58)',
      ease: 'none',
      scrollTrigger: {
        trigger: sec,
        start: 'top bottom',
        end: 'top top',
        scrub: true,
      },
    });
  });
}

// Menu links jump to the exact right point inside each pinned section
const getSectionTargetY = (key) => {
  if (key === 'hero') return 0;
  if (key === 'about' && doorST) {
    // Jump directly into the open About state inside the Door timeline
    return doorST.start + (doorST.end - doorST.start) * 0.56;
  }
  if (key === 'work' && workST) return workST.start + 10;
  if (key === 'projects' && projectsST) return projectsST.start + 10;
  if (key === 'skills' && skillsST) return skillsST.start + 10;
  if (key === 'journey' && journeyST) return journeyST.start + 10;
  if (key === 'recognition' && recognitionST) return recognitionST.start + 10;

  const el = document.getElementById(key);
  if (!el) return 0;
  return el.getBoundingClientRect().top + window.scrollY;
};

document.querySelectorAll('[data-nav]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const key = btn.getAttribute('data-nav');
    const targetY = getSectionTargetY(key);
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  });
});

ScrollTrigger.refresh();
