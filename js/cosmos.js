window.CosmosBg = (function () {
  let bgAnimId = null;
  let flowerAnimId = null;

  function startBackground() {
    stopBackground();
    const canvas = document.getElementById("cosmosBgCanvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.03
    }));

    const drifters = Array.from({ length: 22 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.22 + Math.random() * 0.44,
      vy: 0.25 + Math.random() * 0.45,
      size: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      rotV: (Math.random() - 0.5) * 0.025,
      color: Math.random() > 0.45 ? "rgba(255,228,238,0.65)" : "rgba(249,168,212,0.72)"
    }));

    const constellationPts = [
      { rx: 0.78, ry: 0.14 },
      { rx: 0.83, ry: 0.11 },
      { rx: 0.88, ry: 0.13 },
      { rx: 0.91, ry: 0.19 },
      { rx: 0.85, ry: 0.22 },
      { rx: 0.79, ry: 0.20 },
      { rx: 0.74, ry: 0.25 }
    ];

    let angle = 0;

    function onResize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", onResize);

    function drawSpiralGalaxy() {
      const gx = width * 0.16;
      const gy = height * 0.18;

      const grad = ctx.createRadialGradient(gx, gy, 2, gx, gy, 76);
      grad.addColorStop(0, "rgba(255, 228, 238, 0.55)");
      grad.addColorStop(0.32, "rgba(244, 114, 182, 0.28)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, 76, 0, Math.PI * 2);
      ctx.fill();

      for (let arm = 0; arm < 2; arm++) {
        for (let i = 0; i < 34; i++) {
          const t = i * 0.22;
          const r = i * 1.85;
          const theta = t + arm * Math.PI + angle * 0.35;
          const x = gx + Math.cos(theta) * r;
          const y = gy + Math.sin(theta) * r * 0.65;
          ctx.fillStyle = i < 12 ? "rgba(255, 240, 245, 0.65)" : "rgba(249, 168, 212, 0.5)";
          ctx.fillRect(x, y, 1.8, 1.8);
        }
      }
    }

    function drawConstellation() {
      ctx.save();
      ctx.strokeStyle = "rgba(251, 207, 232, 0.26)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      constellationPts.forEach((p, idx) => {
        const x = p.rx * width;
        const y = p.ry * height;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      constellationPts.forEach((p) => {
        const x = p.rx * width;
        const y = p.ry * height;
        ctx.fillStyle = "#ffe4ee";
        ctx.beginPath();
        ctx.arc(x, y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    function loop() {
      ctx.clearRect(0, 0, width, height);
      angle += 0.004;

      drawSpiralGalaxy();
      drawConstellation();

      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const d of drifters) {
        d.x += d.vx;
        d.y += d.vy;
        d.rot += d.rotV;
        if (d.y > height + 20) {
          d.y = -20;
          d.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, d.size * 0.48, d.size * 0.78, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      bgAnimId = requestAnimationFrame(loop);
    }

    loop();
  }

  function stopBackground() {
    if (bgAnimId) {
      cancelAnimationFrame(bgAnimId);
      bgAnimId = null;
    }
  }

  function startIntro(onExplore) {
    stopIntro();
    const canvas = document.getElementById("flowerCanvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const titleWrap = document.getElementById("introTitleWrap");
    const exploreBtn = document.getElementById("exploreBtn");
    titleWrap.classList.remove("visible");
    exploreBtn.classList.add("hidden");
    const dots = [];
    const layers = 8;
    for (let l = 1; l <= layers; l++) {
      const petals = 6 + l * 2;
      const ptsPerLayer = 28 + l * 10;
      for (let i = 0; i < ptsPerLayer; i++) {
        const theta = (i / ptsPerLayer) * Math.PI * 2;
        const petalWave = 0.72 + 0.28 * Math.cos(theta * petals);
        const radius = l * 23 * petalWave;
        dots.push({
          baseTheta: theta,
          radius,
          layer: l,
          size: 1.5 + (l % 3) * 0.65,
          color: l <= 2 ? "#fff1f6" : l % 2 === 0 ? "#f9a8d4" : "#fbcfe8"
        });
      }
    }

    const startTime = performance.now();
    let titleShown = false;

    function onResize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", onResize);

    exploreBtn.onclick = () => {
      stopIntro();
      onExplore();
    };

    function loop(now) {
      const t = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 - (titleShown ? 30 : 0);
      const bloom = Math.min(1, t / 2.6);
      const easeBloom = 1 - Math.pow(1 - bloom, 3);
      const disperse = t > 3.5 ? Math.min(1, (t - 3.5) / 1.4) : 0;
      const coreAlpha = Math.max(0.08, 0.7 * (1 - disperse * 0.7));
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 90 + disperse * 140);
      coreGrad.addColorStop(0, `rgba(255, 241, 246, ${coreAlpha})`);
      coreGrad.addColorStop(0.45, `rgba(244, 114, 182, ${coreAlpha * 0.5})`);
      coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 90 + disperse * 140, 0, Math.PI * 2);
      ctx.fill();

      for (const d of dots) {
        const layerDelay = (d.layer - 1) * 0.08;
        const localProgress = Math.max(0, Math.min(1, (easeBloom - layerDelay) / (1 - layerDelay)));
        const r = d.radius * localProgress + disperse * (110 + d.layer * 18);
        const angle = d.baseTheta + t * (0.28 - d.layer * 0.015) + disperse * 0.8;
        const x = cx + Math.cos(angle) * r * (1 + disperse * 0.45);
        const y = cy + Math.sin(angle) * r * (1 - disperse * 0.28);

        ctx.fillStyle = d.color;
        ctx.globalAlpha = Math.max(0.18, localProgress * (1 - disperse * 0.45));
        ctx.beginPath();
        ctx.arc(x, y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (t > 3.6 && !titleShown) {
        titleShown = true;
        titleWrap.classList.add("visible");
        setTimeout(() => {
          exploreBtn.classList.remove("hidden");
        }, 700);
      }

      flowerAnimId = requestAnimationFrame(loop);
    }

    flowerAnimId = requestAnimationFrame(loop);
  }

  function stopIntro() {
    if (flowerAnimId) {
      cancelAnimationFrame(flowerAnimId);
      flowerAnimId = null;
    }
  }

  return {
    startBackground,
    stopBackground,
    startIntro,
    stopIntro
  };
})();
