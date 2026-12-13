export function renderBgmPlayer() {
  return `
    <div class="bgm-player" id="bgm-player" aria-label="Background music">
      <button type="button" class="bgm-btn" id="bgm-toggle" aria-label="Pause background music" title="Play / Pause BGM">
        <span class="bgm-bars" aria-hidden="true">
          <i></i><i></i><i></i>
        </span>
        <span class="bgm-icon" id="bgm-icon">▶</span>
      </button>
      <span class="mono-label bgm-track-label">Rolex BGM</span>
    </div>
  `;
}

export function initBgmPlayer() {
  const playerEl = document.getElementById('bgm-player');
  const toggleBtn = document.getElementById('bgm-toggle');
  const iconEl = document.getElementById('bgm-icon');

  const audio = new Audio('/rolex-bgm.mp3');
  audio.loop = true;
  audio.volume = 0.36;
  audio.preload = 'auto';

  let isPlaying = false;
  let userPaused = false;

  const updateUI = () => {
    playerEl.classList.toggle('is-playing', isPlaying);
    iconEl.textContent = isPlaying ? '❚❚' : '▶';
    toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
  };

  const startPlayback = async () => {
    try {
      await audio.play();
      isPlaying = true;
      updateUI();
      return true;
    } catch {
      isPlaying = false;
      updateUI();
      return false;
    }
  };

  const stopPlayback = () => {
    audio.pause();
    isPlaying = false;
    updateUI();
  };

  toggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) {
      userPaused = true;
      stopPlayback();
    } else {
      userPaused = false;
      startPlayback();
    }
  });

  const unlockOnFirstGesture = async () => {
    if (userPaused || isPlaying) {
      removeUnlockListeners();
      return;
    }
    const ok = await startPlayback();
    if (ok) removeUnlockListeners();
  };

  const removeUnlockListeners = () => {
    window.removeEventListener('pointerdown', unlockOnFirstGesture);
    window.removeEventListener('keydown', unlockOnFirstGesture);
  };

  updateUI();
  startPlayback().then((started) => {
    if (!started && !userPaused) {
      window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
      window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });
    }
  });

  return () => {
    removeUnlockListeners();
    audio.pause();
  };
}
