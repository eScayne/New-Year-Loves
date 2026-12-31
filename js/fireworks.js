(() => {
  const canvas = document.querySelector("#fireworks-bg");
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let width = 0;
  let height = 0;
  let animationId = null;
  let lastLaunch = 0;
  let rockets = [];
  let particles = [];
  let stars = [];

  const colors = ["#ff4f9a", "#ff83b8", "#ffd1e5", "#f3d59b", "#ffffff", "#d99aff"];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = window.visualViewport;
    width = Math.max(
      document.documentElement.clientWidth,
      window.innerWidth,
      viewport ? viewport.width : 0
    );
    height = Math.max(
      document.documentElement.clientHeight,
      window.innerHeight,
      viewport ? viewport.height : 0
    );
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(110, Math.floor((width * height) / 10000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025
    }));
  }

  function launchRocket() {
    const margin = width * 0.12;
    rockets.push({
      x: margin + Math.random() * (width - margin * 2),
      y: height + 10,
      targetY: height * (0.12 + Math.random() * 0.38),
      speed: 4 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      trail: []
    });
  }

  function explode(x, y, color) {
    const count = width < 600 ? 35 : 65;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.009,
        radius: 1 + Math.random() * 1.5,
        color: Math.random() > 0.2
          ? color
          : colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function drawStars() {
    stars.forEach((star) => {
      star.phase += star.speed;
      ctx.globalAlpha = 0.25 + Math.abs(Math.sin(star.phase)) * 0.75;
      ctx.fillStyle = "#ffdce9";
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawRockets() {
    rockets = rockets.filter((rocket) => {
      rocket.y -= rocket.speed;
      rocket.trail.push({ x: rocket.x, y: rocket.y });
      if (rocket.trail.length > 8) rocket.trail.shift();

      rocket.trail.forEach((point, index) => {
        ctx.globalAlpha = (index / rocket.trail.length) * 0.5;
        ctx.fillStyle = rocket.color;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 12;
      ctx.shadowColor = rocket.color;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(rocket.x, rocket.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      if (rocket.y <= rocket.targetY) {
        explode(rocket.x, rocket.y, rocket.color);
        return false;
      }
      return true;
    });
  }

  function drawParticles() {
    particles = particles.filter((particle) => particle.alpha > 0.02);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.025;
      particle.vx *= 0.99;
      particle.vy *= 0.99;
      particle.alpha -= particle.decay;

      ctx.globalAlpha = Math.max(0, particle.alpha);
      ctx.fillStyle = particle.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  function animate(time) {
    ctx.clearRect(0, 0, width, height);
    drawStars();

    const interval = width < 600 ? 1900 : 1300;
    if (time - lastLaunch > interval) {
      launchRocket();
      if (Math.random() > 0.65) launchRocket();
      lastLaunch = time;
    }

    drawRockets();
    drawParticles();
    animationId = window.requestAnimationFrame(animate);
  }

  function start() {
    if (!reducedMotion.matches && !document.hidden && animationId === null) {
      animationId = window.requestAnimationFrame(animate);
    }
  }

  function stop() {
    if (animationId !== null) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resize, { passive: true });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) stop();
    else start();
  });
  start();
})();
