(() => {
  const music = document.getElementById("birthdayMusic");
  if (!music) return;

  music.volume = 0.75;

  const startMusic = () => {
    const playAttempt = music.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => {
        // Os navegadores podem bloquear áudio automático.
        // A música será tentada novamente no primeiro toque/clique/tecla,
        // sem mostrar qualquer botão ou controlo na página.
      });
    }
  };

  window.addEventListener("load", startMusic, { once: true });

  const unlockMusic = () => {
    startMusic();
    window.removeEventListener("pointerdown", unlockMusic);
    window.removeEventListener("touchstart", unlockMusic);
    window.removeEventListener("keydown", unlockMusic);
  };

  window.addEventListener("pointerdown", unlockMusic, { once: true });
  window.addEventListener("touchstart", unlockMusic, { once: true, passive: true });
  window.addEventListener("keydown", unlockMusic, { once: true });
})();
