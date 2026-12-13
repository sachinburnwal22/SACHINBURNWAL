import { PROFILE } from '../data/portfolio.js';
import { curveTopSvg } from './projects.js';

export function renderContact() {
  const year = new Date().getFullYear();
  return `
    <section id="contact" class="contact-section curve-rise" aria-label="Contact">
      ${curveTopSvg('#07080c')}

      <div class="contact-center">
        <div class="contact-avatar">
          <img src="/sachin-profile.jpg" alt="${PROFILE.fullName}" loading="lazy" decoding="async" />
        </div>
        <div class="section-label" style="justify-content:center; max-width:260px;">Contact</div>
        <h2 class="contact-heading">
          Have an idea? <em>Let's build it calmly.</em>
        </h2>
        <button type="button" class="contact-email-pill" id="copy-email-btn">
          ${PROFILE.email}
        </button>
        <div class="contact-links mono-label">
          <a href="${PROFILE.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="${PROFILE.linkedin}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="${PROFILE.resume}" target="_blank" rel="noreferrer">Resume ↗</a>
        </div>
        <p class="script-sig contact-sig">${PROFILE.fullName}</p>
      </div>

      <footer class="contact-footer mono-label">
        <span>© ${year} ${PROFILE.fullName}</span>
        <span id="local-time">${PROFILE.location} · --:--:-- IST</span>
        <button type="button" data-nav="hero">Back to top ↑</button>
      </footer>
    </section>

    <div class="toast" id="copy-toast" role="status" aria-live="polite">
      Email copied to clipboard
    </div>
  `;
}

export function initContact() {
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('copy-toast');
  const timeEl = document.getElementById('local-time');

  let toastTimer = 0;
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Fallback if clipboard blocked
    }
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2200);
  });

  const updateClock = () => {
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-IN', {
        timeZone: PROFILE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      timeEl.textContent = `${PROFILE.location} · ${fmt} IST`;
    } catch {
      timeEl.textContent = PROFILE.location;
    }
  };
  updateClock();
  const intervalId = setInterval(updateClock, 1000);
  return () => clearInterval(intervalId);
}
