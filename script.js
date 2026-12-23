(() => {
  const audio = document.getElementById("birthdayMusic");
  if (!audio) return;
  audio.volume = 0.72;

  const attemptPlay = () => {
    const result = audio.play();
    if (result && typeof result.catch === "function") result.catch(() => {});
  };

  window.addEventListener("load", attemptPlay, { once: true });

  // Sem botão visível: tenta iniciar quando a pessoa interagir com a página.
  const unlock = () => {
    attemptPlay();
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("touchstart", unlock);
    window.removeEventListener("keydown", unlock);
  };
  window.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("touchstart", unlock, { once: true, passive: true });
  window.addEventListener("keydown", unlock, { once: true });
})();
