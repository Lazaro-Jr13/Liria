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

  const audio = document.getElementById("birthdayMusic");
  if (!audio) return;
  audio.volume = 0.72;
  const play = () => {
    const attempt = audio.play();
    if (attempt && attempt.catch) attempt.catch(() => {});
  };
  window.addEventListener("load", play, {once:true});
  const unlock = () => {
    play();
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("touchstart", unlock);
    window.removeEventListener("keydown", unlock);
  };
  window.addEventListener("pointerdown", unlock, {once:true});
  window.addEventListener("touchstart", unlock, {once:true,passive:true});
  window.addEventListener("keydown", unlock, {once:true});
})();
