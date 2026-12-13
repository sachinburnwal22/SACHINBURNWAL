export function renderBgmPlayer() {
  return `
    <div class="bgm-player is-playing" id="bgm-player" aria-label="Background music">
      <button type="button" class="bgm-btn" id="bgm-toggle" aria-label="Pause background music" title="Play / Pause BGM">
        <span class="bgm-bars" aria-hidden="true">
          <i></i><i></i><i></i>
        </span>
        <span class="bgm-icon" id="bgm-icon">▶</span>
      </button>
      <span class="mono-label bgm-track-label" id="bgm-label">Rolex BGM · On</span>
    </div>
  `;
}

export function initBgmPlayer() {
  const playerEl = document.getElementById('bgm-player');
  const toggleBtn = document.getElementById('bgm-toggle');
  const iconEl = document.getElementById('bgm-icon');
  const labelEl = document.getElementById('bgm-label');

  const audio = new Audio('/rolex-bgm.mp3');
  audio.loop = true;
  audio.volume = 0.36;
  audio.preload = 'auto';

  let isPlaying = false;
  let userPaused = false;

  const updateUI = (waitingForGesture = false) => {
    const active = isPlaying && !userPaused;
    playerEl.classList.toggle('is-playing', active || (!userPaused && waitingForGesture));
    iconEl.textContent = active || (!userPaused && waitingForGesture) ? '❚❚' : '▶';
    toggleBtn.setAttribute('aria-label', active ? 'Pause background music' : 'Play background music');
    if (userPaused) {
      labelEl.textContent = 'Rolex BGM · Off';
    } else if (waitingForGesture && !isPlaying) {
      labelEl.textContent = 'Rolex BGM · Tap to unmute';
    } else {
      labelEl.textContent = 'Rolex BGM · On';
    }
  };

  const removeUnlockListeners = () => {
    window.removeEventListener('pointerdown', unlockOnFirstGesture, true);
    window.removeEventListener('touchstart', unlockOnFirstGesture, true);
    window.removeEventListener('wheel', unlockOnFirstGesture, true);
    window.removeEventListener('keydown', unlockOnFirstGesture, true);
    window.removeEventListener('click', unlockOnFirstGesture, true);
  };

  const startPlayback = async () => {
    try {
      audio.muted = false;
      await audio.play();
      isPlaying = true;
      updateUI(false);
      removeUnlockListeners();
      return true;
    } catch {
      isPlaying = false;
      updateUI(true);
      return false;
    }
  };

  const stopPlayback = () => {
    audio.pause();
    isPlaying = false;
    updateUI(false);
  };

  async function unlockOnFirstGesture() {
    if (userPaused) {
      removeUnlockListeners();
      return;
    }
    await startPlayback();
  }

  toggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying || (!userPaused && !audio.paused)) {
      userPaused = true;
      removeUnlockListeners();
      stopPlayback();
    } else {
      userPaused = false;
      startPlayback();
    }
  });

  // Attempt immediate unmuted playback; if browser autoplay policy blocks it,
  // unlock immediately on any first gesture (click, tap, scroll/wheel, keydown).
  startPlayback().then((started) => {
    if (!started && !userPaused) {
      window.addEventListener('pointerdown', unlockOnFirstGesture, { capture: true, passive: true });
      window.addEventListener('touchstart', unlockOnFirstGesture, { capture: true, passive: true });
      window.addEventListener('wheel', unlockOnFirstGesture, { capture: true, passive: true });
      window.addEventListener('keydown', unlockOnFirstGesture, { capture: true, passive: true });
      window.addEventListener('click', unlockOnFirstGesture, { capture: true, passive: true });
    }
  });

  return () => {
    removeUnlockListeners();
    audio.pause();
  };
}
