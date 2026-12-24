(() => {
  // Pequenos corações a cair suavemente pelo ecrã.
  const rain = document.getElementById("heartRain");
  if (rain && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const makeHeart = () => {
      const heart = document.createElement("span");
      heart.className = "falling-heart";
      heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = (12 + Math.random() * 13) + "px";
      heart.style.animationDuration = (7 + Math.random() * 6) + "s";
      heart.style.setProperty("--drift", (Math.random() * 100 - 50) + "px");
      rain.appendChild(heart);
      window.setTimeout(() => heart.remove(), 14000);
    };
    for (let i = 0; i < 7; i++) window.setTimeout(makeHeart, i * 450);
    window.setInterval(makeHeart, 850);
  }

  // Pequenos pontos de luz a cintilar discretamente no fundo.
  const sparkleLayer = document.createElement("div");
  sparkleLayer.className = "sparkle-layer";
  sparkleLayer.setAttribute("aria-hidden", "true");
  document.body.appendChild(sparkleLayer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 34; i++) {
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      sparkle.style.left = (Math.random() * 100) + "vw";
      sparkle.style.top = (Math.random() * 100) + "vh";
      sparkle.style.setProperty("--duration", (3.5 + Math.random() * 5) + "s");
      sparkle.style.setProperty("--delay", (-Math.random() * 8) + "s");
      sparkleLayer.appendChild(sparkle);
    }
  }

  // A música começa na primeira interação, respeitando o bloqueio de autoplay dos telemóveis.
  const audio = document.getElementById("birthdayMusic");
  if (!audio) return;

  audio.volume = 0.72;
  let musicStarted = false;

  const startMusic = () => {
    if (musicStarted) return;

    const playback = audio.play();
    if (playback && typeof playback.then === "function") {
      playback.then(() => {
        musicStarted = true;
        document.removeEventListener("pointerdown", startMusic, true);
        document.removeEventListener("touchend", startMusic, true);
        document.removeEventListener("click", startMusic, true);
        document.removeEventListener("keydown", startMusic, true);
      }).catch(() => {
        // Mantém os ouvintes activos para tentar novamente no próximo toque.
      });
    }
  };

  document.addEventListener("pointerdown", startMusic, true);
  document.addEventListener("touchend", startMusic, {capture: true, passive: true});
  document.addEventListener("click", startMusic, true);
  document.addEventListener("keydown", startMusic, true);
})();
