window.MeadowScene = (function () {
  let animId = null;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r},${g},${b})`;
  }

  function start(onNext) {
    stop();
    const sceneEl = document.getElementById("scene-meadow");
    const canvas = document.getElementById("meadowCanvas");
    const ctx = canvas.getContext("2d");

    const titleEl = document.getElementById("meadowTitle");
    const subEl = document.getElementById("meadowSub");
    const wishBox = document.getElementById("meadowWishBox");
    const wishText = document.getElementById("meadowWishText");
    const seedBtn = document.getElementById("plantSeedBtn");
    const nextBtn = document.getElementById("toFireworksBtn");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const cfg = window.BIRTHDAY_CONFIG;
    titleEl.textContent = "Có một điều bất ngờ...";
    subEl.textContent = "Chạm vào nút bên dưới để gieo hạt giống ✨";
    subEl.classList.remove("hidden");
    wishBox.classList.add("hidden");
    wishText.textContent =
      cfg.shortWish ||
      "Chúc Hà Phương sinh nhật 11/12 thật vui vẻ, luôn rạng rỡ và gặp thật nhiều may mắn nhé!";
    seedBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");

    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.65,
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2
    }));

    const clouds = Array.from({ length: 6 }, (_, i) => ({
      x: (i / 6) * 1.15 - 0.05,
      y: 0.14 + (i % 3) * 0.08,
      scale: 0.75 + (i % 3) * 0.25,
      speed: 0.004 + (i % 2) * 0.002
    }));

    const flowerColors = [
      ["#f43f5e", "#fda4af"],
      ["#f472b6", "#fbcfe8"],
      ["#fb923c", "#fed7aa"],
      ["#facc15", "#fef08a"],
      ["#a855f7", "#e9d5ff"],
      ["#38bdf8", "#bae6fd"],
      ["#ec4899", "#f9a8d4"]
    ];

    const flowerCount = width < 640 ? 18 : 26;
    const flowers = Array.from({ length: flowerCount }, (_, i) => {
      const pair = flowerColors[i % flowerColors.length];
      const isHero = i % 4 === 1 || i === Math.floor(flowerCount * 0.65);
      return {
        rx: 0.04 + (i / Math.max(1, flowerCount - 1)) * 0.92 + (Math.random() - 0.5) * 0.025,
        stemH: isHero ? 145 + Math.random() * 65 : 70 + Math.random() * 85,
        size: isHero ? 32 + Math.random() * 14 : 16 + Math.random() * 12,
        type: i % 3,
        isHero,
        color: pair[0],
        inner: pair[1],
        delay: isHero ? 0.35 + Math.random() * 0.8 : 0.15 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      };
    });

    const butterflies = Array.from({ length: 8 }, (_, i) => ({
      x: (0.08 + i * 0.11) * width,
      y: height * (0.48 + (i % 3) * 0.1),
      vx: (i % 2 === 0 ? 1 : -1) * (0.6 + Math.random() * 0.55),
      phase: Math.random() * Math.PI * 2,
      scale: 0.9 + (i % 3) * 0.2,
      color: ["#fde047", "#f472b6", "#38bdf8", "#fb923c"][i % 4],
      accent: ["#fef08a", "#fbcfe8", "#bae6fd", "#fed7aa"][i % 4]
    }));

    const birds = Array.from({ length: 7 }, (_, i) => ({
      x: -width * 0.15 - i * 42,
      y: height * (0.18 + (i % 3) * 0.055),
      vx: 1.05 + (i % 2) * 0.2,
      phase: i * 0.7,
      scale: 0.8 + (i % 3) * 0.18
    }));

    const lanterns = Array.from({ length: 10 }, (_, i) => ({
      x: (0.08 + i * 0.09) * width,
      y: height * (0.85 + Math.random() * 0.3),
      vy: 0.45 + Math.random() * 0.35,
      sway: Math.random() * Math.PI * 2,
      scale: 0.65 + Math.random() * 0.45
    }));

    const confetti = [];
    const burstParticles = [];

    function spawnBurst(cx, cy, count) {
      const cols = ["#f472b6", "#fde047", "#fb7185", "#38bdf8", "#a855f7", "#ffffff"];
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.5 + Math.random() * 4.5;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1.5,
          g: 0.07,
          life: 1,
          decay: 0.014 + Math.random() * 0.01,
          size: 3.5 + Math.random() * 4,
          color: cols[i % cols.length]
        });
      }
    }

    let planted = false;
    let plantStartMs = 0;
    let cakeShown = false;
    let wishShown = false;
    let nextShown = false;

    seedBtn.onclick = (e) => {
      e.stopPropagation();
      if (planted) return;
      planted = true;
      plantStartMs = performance.now();
      seedBtn.classList.add("hidden");
      subEl.classList.add("hidden");
      titleEl.textContent = "Điều kỳ diệu đang nở...";
      spawnBurst(width / 2, height * 0.78, 36);
    };

    nextBtn.onclick = (e) => {
      e.stopPropagation();
      sceneEl.removeEventListener("pointerdown", onPointer);
      stop();
      onNext();
    };

    function onPointer(e) {
      if (e.target.closest("button")) return;
      spawnBurst(e.clientX, e.clientY, 20);
    }
    sceneEl.addEventListener("pointerdown", onPointer);

    function onResize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", onResize);

    function drawCloud(cx, cy, sc, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#ffffff";
      [
        [0, 0, 34],
        [-28, 8, 25],
        [30, 8, 26],
        [-12, -12, 24],
        [16, -10, 22]
      ].forEach(([ox, oy, r]) => {
        ctx.beginPath();
        ctx.arc(cx + ox * sc, cy + oy * sc, r * sc, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    function drawFlower(f, t, elapsedPlant) {
      const grow = Math.max(0, Math.min(1, (elapsedPlant - f.delay) / 1.4));
      if (grow <= 0) return;

      const baseX = f.rx * width;
      const baseY = height * 0.88 - Math.sin(f.rx * Math.PI) * 28;
      const sway = Math.sin(t * 1.8 + f.phase) * 7 * grow;
      const topX = baseX + sway;
      const topY = baseY - f.stemH * grow;

      ctx.save();
      ctx.strokeStyle = f.isHero ? "#16a34a" : "#22c55e";
      ctx.lineWidth = f.isHero ? 4.6 : 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(baseX + sway * 0.3, (baseY + topY) / 2, topX, topY);
      ctx.stroke();

      if (grow > 0.35) {
        ctx.fillStyle = "#4ade80";
        ctx.beginPath();
        ctx.ellipse(baseX - 9, baseY - f.stemH * grow * 0.38, 10, 4.5, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(baseX + 9, baseY - f.stemH * grow * 0.45, 10, 4.5, 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const bloom = Math.max(0, Math.min(1, (grow - 0.45) / 0.55));
      if (bloom > 0) {
        const rad = f.size * bloom;
        ctx.translate(topX, topY);
        if (f.type === 0) {
          const petals = f.isHero ? 8 : 6;
          for (let p = 0; p < petals; p++) {
            const ang = (p / petals) * Math.PI * 2 + t * 0.2;
            ctx.fillStyle = p % 2 === 0 ? f.color : f.inner;
            ctx.beginPath();
            ctx.ellipse(
              Math.cos(ang) * rad * 0.56,
              Math.sin(ang) * rad * 0.56,
              rad * 0.5,
              rad * 0.34,
              ang,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
          if (f.isHero) {
            for (let p = 0; p < petals; p++) {
              const ang = (p / petals) * Math.PI * 2 + 0.35 + t * 0.2;
              ctx.fillStyle = f.inner;
              ctx.beginPath();
              ctx.ellipse(
                Math.cos(ang) * rad * 0.32,
                Math.sin(ang) * rad * 0.32,
                rad * 0.28,
                rad * 0.18,
                ang,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.32, 0, Math.PI * 2);
          ctx.fill();
        } else if (f.type === 1) {
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.moveTo(-rad * 0.65, 0);
          ctx.quadraticCurveTo(-rad * 0.75, -rad * 1.1, -rad * 0.25, -rad * 0.65);
          ctx.quadraticCurveTo(0, -rad * 1.25, rad * 0.25, -rad * 0.65);
          ctx.quadraticCurveTo(rad * 0.75, -rad * 1.1, rad * 0.65, 0);
          ctx.quadraticCurveTo(0, rad * 0.55, -rad * 0.65, 0);
          ctx.fill();
        } else {
          for (let p = 0; p < 8; p++) {
            const ang = (p / 8) * Math.PI * 2;
            ctx.fillStyle = f.inner;
            ctx.beginPath();
            ctx.ellipse(
              Math.cos(ang) * rad * 0.6,
              Math.sin(ang) * rad * 0.6,
              rad * 0.42,
              rad * 0.2,
              ang,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.36, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawCake(cx, cy, scale, t) {
      if (scale <= 0) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      ctx.fillStyle = "#fff1f6";
      ctx.beginPath();
      ctx.ellipse(0, 42, 74, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f9a8d4";
      ctx.fillRect(-56, 6, 112, 34);
      ctx.fillStyle = "#fbcfe8";
      ctx.fillRect(-40, -24, 80, 32);

      ctx.fillStyle = "#ffffff";
      for (let x = -52; x <= 44; x += 16) {
        ctx.beginPath();
        ctx.arc(x + 6, 8, 8, 0, Math.PI);
        ctx.fill();
      }
      for (let x = -36; x <= 28; x += 16) {
        ctx.beginPath();
        ctx.arc(x + 6, -22, 7, 0, Math.PI);
        ctx.fill();
      }

      [-24, 0, 24].forEach((cxOff, idx) => {
        ctx.fillStyle = "#fde68a";
        ctx.fillRect(cxOff - 3.5, -48, 7, 24);
        const flick = Math.sin(t * 14 + idx) * 2;
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.ellipse(cxOff + flick * 0.3, -55, 5, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.ellipse(cxOff + flick * 0.2, -54, 2.6, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }

    const initTime = performance.now();
    function loop(now) {
      const t = Math.max(0, (now - initTime) / 1000);
      const elapsedPlant = planted ? Math.max(0, (now - plantStartMs) / 1000) : 0;
      const dayT = planted ? Math.min(1, elapsedPlant / 3.4) : 0;

      const skyTop = lerpColor([24, 34, 96], [134, 198, 248], dayT);
      const skyMid = lerpColor([48, 62, 138], [247, 204, 224], dayT);
      const skyBot = lerpColor([72, 92, 168], [254, 236, 178], dayT);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, skyTop);
      skyGrad.addColorStop(0.55, skyMid);
      skyGrad.addColorStop(1, skyBot);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      if (dayT < 0.85) {
        ctx.save();
        for (const s of stars) {
          const a = (1 - dayT / 0.85) * (0.35 + 0.55 * Math.sin(t * 2 + s.phase));
          ctx.fillStyle = `rgba(255,255,255,${Math.max(0, a).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (dayT < 0.9) {
        ctx.save();
        ctx.globalAlpha = 1 - dayT / 0.9;
        const mx = width * 0.14;
        const my = height * 0.2;
        const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 52);
        mg.addColorStop(0, "#fef08a");
        mg.addColorStop(0.55, "rgba(254,240,138,0.35)");
        mg.addColorStop(1, "rgba(254,240,138,0)");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef9c3";
        ctx.beginPath();
        ctx.arc(mx, my, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (dayT > 0.25) {
        const sunA = Math.min(1, (dayT - 0.25) / 0.75);
        ctx.save();
        ctx.globalAlpha = sunA;
        const sx = width * 0.82;
        const sy = lerp(height * 0.55, height * 0.24, sunA);
        const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 95);
        sg.addColorStop(0, "#fffbeb");
        sg.addColorStop(0.35, "rgba(253,224,71,0.55)");
        sg.addColorStop(1, "rgba(253,224,71,0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, 95, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(sx, sy, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      clouds.forEach((c) => {
        c.x += c.speed * 0.08;
        if (c.x > 1.2) c.x = -0.2;
        drawCloud(c.x * width, c.y * height, c.scale, lerp(0.28, 0.82, dayT));
      });

      if (planted && elapsedPlant > 3.6) {
        for (const l of lanterns) {
          l.y -= l.vy;
          l.sway += 0.02;
          if (l.y < -40) {
            l.y = height * 0.92;
            l.x = (0.08 + Math.random() * 0.84) * width;
          }
          const lx = l.x + Math.sin(l.sway) * 14;
          ctx.save();
          ctx.translate(lx, l.y);
          ctx.scale(l.scale, l.scale);
          const lg = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
          lg.addColorStop(0, "rgba(254,240,138,0.85)");
          lg.addColorStop(1, "rgba(251,146,60,0)");
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(0, 0, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fb923c";
          ctx.fillRect(-8, -11, 16, 18);
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(-5, -7, 10, 11);
          ctx.restore();
        }
      }

      const hillBack = lerpColor([34, 88, 62], [74, 158, 86], dayT);
      const hillFront = lerpColor([26, 72, 48], [62, 138, 72], dayT);

      ctx.fillStyle = hillBack;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.82);
      ctx.quadraticCurveTo(width * 0.25, height * 0.72, width * 0.52, height * 0.78);
      ctx.quadraticCurveTo(width * 0.78, height * 0.84, width, height * 0.75);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = hillFront;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.86);
      ctx.quadraticCurveTo(width * 0.5, height * 0.79, width, height * 0.86);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      if (!planted) {
        const pulse = 1 + Math.sin(t * 4) * 0.14;
        const sx = width / 2;
        const sy = height * 0.81;
        const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 36 * pulse);
        sg.addColorStop(0, "#fef08a");
        sg.addColorStop(0.45, "rgba(250,204,21,0.45)");
        sg.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, 36 * pulse, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const sortedFlowers = flowers.slice().sort((a, b) => Number(a.isHero) - Number(b.isHero));
        sortedFlowers.forEach((f) => drawFlower(f, t, elapsedPlant));

        if (elapsedPlant > 1.5) {
          for (const bd of birds) {
            bd.x += bd.vx;
            const by = bd.y + Math.sin(t * 2 + bd.phase) * 8;
            if (bd.x > width + 60) {
              bd.x = -50;
            }
            const flap = Math.sin(t * 7.5 + bd.phase) * 7;
            ctx.save();
            ctx.translate(bd.x, by);
            ctx.scale(bd.scale, bd.scale);
            ctx.strokeStyle = dayT > 0.5 ? "#334155" : "#e2e8f0";
            ctx.lineWidth = 2.2;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-12, flap);
            ctx.quadraticCurveTo(-5, -5 - flap * 0.3, 0, 0);
            ctx.quadraticCurveTo(5, -5 - flap * 0.3, 12, flap);
            ctx.stroke();
            ctx.restore();
          }
        }

        if (elapsedPlant > 1.6) {
          for (const b of butterflies) {
            b.x += b.vx;
            b.y += Math.sin(t * 4.2 + b.phase) * 0.7;
            if (b.x > width + 30) b.x = -30;
            if (b.x < -30) b.x = width + 30;
            const wing = 4.5 + Math.abs(Math.sin(t * 15 + b.phase)) * 6.5;
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.scale(b.scale, b.scale);
            ctx.fillStyle = b.color;
            ctx.beginPath();
            ctx.ellipse(-4.5, -2.5, wing, 5.2, -0.35, 0, Math.PI * 2);
            ctx.ellipse(4.5, -2.5, wing, 5.2, 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = b.accent;
            ctx.beginPath();
            ctx.ellipse(-3.5, 3.5, wing * 0.75, 3.8, 0.35, 0, Math.PI * 2);
            ctx.ellipse(3.5, 3.5, wing * 0.75, 3.8, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#3f2e3e";
            ctx.fillRect(-1, -5, 2, 10);
            ctx.restore();
          }
        }

        if (elapsedPlant > 3.2 && !cakeShown) {
          cakeShown = true;
          titleEl.textContent = "Happy Birthday!";
          spawnBurst(width / 2, height * 0.52, 48);
          for (let i = 0; i < 42; i++) {
            confetti.push({
              x: Math.random() * width,
              y: -20 - Math.random() * height * 0.5,
              vy: 1.2 + Math.random() * 1.4,
              vx: (Math.random() - 0.5) * 0.8,
              size: 4 + Math.random() * 4,
              color: ["#f472b6", "#fde047", "#38bdf8", "#fb7185", "#a855f7"][i % 5]
            });
          }
        }

        if (elapsedPlant > 3.4) {
          const cakeScale = Math.min(1, (elapsedPlant - 3.4) / 0.7);
          drawCake(width / 2, height * 0.77, cakeScale * (width < 640 ? 0.84 : 1), t);
        }

        if (elapsedPlant > 4.2 && !wishShown) {
          wishShown = true;
          wishBox.classList.remove("hidden");
        }

        if (elapsedPlant > 6.4 && !nextShown) {
          nextShown = true;
          nextBtn.classList.remove("hidden");
        }

        for (const c of confetti) {
          c.y += c.vy;
          c.x += c.vx + Math.sin(t * 2 + c.y * 0.02) * 0.4;
          if (c.y > height + 16) {
            c.y = -16;
            c.x = Math.random() * width;
          }
          ctx.fillStyle = c.color;
          ctx.fillRect(c.x, c.y, c.size, c.size * 0.65);
        }
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.life -= p.decay;
        if (p.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(loop);
    }

    animId = requestAnimationFrame(loop);
  }

  function stop() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  return { start, stop };
})();
