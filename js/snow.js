/* =========================================================
   Neu suau sobre canvas
   S'adapta al mòbil, respecta "prefers-reduced-motion"
   i s'atura quan la pestanya no és visible.
   ========================================================= */

(() => {
  "use strict";

  const canvas = document.getElementById("snow");
  if (!canvas) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    canvas.remove();
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;
  let lastTime = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildFlakes();
  }

  function buildFlakes() {
    const count = Math.round(Math.min(150, Math.max(45, (width * height) / 14000)));
    flakes = [];
    for (let i = 0; i < count; i += 1) {
      const gold = Math.random() > 0.82;
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: gold ? Math.random() * 1.4 + 0.7 : Math.random() * 2.2 + 0.6,
        speed: Math.random() * 0.35 + 0.12,
        drift: Math.random() * 0.5 - 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.45 + 0.18,
        gold
      });
    }
  }

  function draw(time) {
    const delta = Math.min(48, time - lastTime || 16);
    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    for (const flake of flakes) {
      flake.phase += 0.008 * (delta / 16);
      flake.y += flake.speed * (delta / 16) * 1.35;
      flake.x += Math.sin(flake.phase) * 0.35 + flake.drift * 0.4;

      if (flake.y > height + 8) {
        flake.y = -8;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + 8) flake.x = -8;
      if (flake.x < -8) flake.x = width + 8;

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = flake.gold
        ? `rgba(239, 213, 154, ${flake.alpha + 0.15})`
        : `rgba(255, 248, 240, ${flake.alpha})`;
      ctx.fill();

      if (flake.gold) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(239, 213, 154, 0.07)";
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (rafId == null) {
      lastTime = 0;
      rafId = requestAnimationFrame(draw);
    }
  }

  function stop() {
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener("resize", () => {
    window.clearTimeout(resize._timer);
    resize._timer = window.setTimeout(resize, 180);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  resize();
  start();
})();
