window.FireworksShow = (function () {
  let animId = null;

  function samplePoints(drawFn, width, height, step) {
    const off = document.createElement("canvas");
    off.width = width;
    off.height = height;
    const octx = off.getContext("2d");
    drawFn(octx, width, height);

    const data = octx.getImageData(0, 0, width, height).data;
    const pts = [];
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        if (data[(y * width + x) * 4 + 3] > 128) {
          pts.push({ x, y });
        }
      }
    }
    return pts;
  }

  function makeTextDrawer(lines) {
    return function (ctx, w, h) {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const maxLineLen = Math.max(...lines.map((l) => l.length));
      let fontSize = Math.min(w * (maxLineLen <= 6 ? 0.22 : 0.12), h * 0.16);
      ctx.font = `900 ${fontSize}px "Be Vietnam Pro", Arial, sans-serif`;

      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      if (widest > w * 0.82) {
        fontSize = fontSize * ((w * 0.82) / widest);
        ctx.font = `900 ${fontSize}px "Be Vietnam Pro", Arial, sans-serif`;
      }

      const lineH = fontSize * 1.12;
      const startY = h * 0.52 - ((lines.length - 1) * lineH) / 2;
      lines.forEach((line, idx) => {
        ctx.fillText(line, w / 2, startY + idx * lineH);
      });
    };
  }

  function drawStarTarget(ctx, w, h) {
    const cx = w / 2;
    const cy = h * 0.52;
    const outerR = Math.min(w, h) * 0.22;
    const innerR = outerR * 0.45;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  function start(onNext) {
    stop();
    const sceneEl = document.getElementById("scene-fireworks");
    const canvas = document.getElementById("grandFireworksCanvas");
    const ctx = canvas.getContext("2d");
    const toastEl = document.getElementById("fwToast");
    const nextBtn = document.getElementById("toGalleryBtn");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const cfg = window.BIRTHDAY_CONFIG;
    const nameUpper = (cfg.recipientName || "Hà Phương").toUpperCase();
    const dayStr = `${cfg.birthdayDay || 11}/${cfg.birthdayMonth || 12}`;

    const morphStages = [
      { draw: makeTextDrawer([dayStr]), holdMs: 2000 },
      { draw: makeTextDrawer(["HAPPY", "BIRTHDAY"]), holdMs: 2400 },
      { draw: makeTextDrawer([nameUpper]), holdMs: 2200 },
      { draw: makeTextDrawer(["CHÚC MỪNG", "SINH NHẬT"]), holdMs: 2300 },
      { draw: drawStarTarget, holdMs: 1900 }
    ];

    const step = width < 640 ? 3 : 5;
    const morphColors = ["#ffffff", "#ffe4ee", "#fbcfe8", "#f9a8d4"];
    const fwColors = ["#f472b6", "#fbcfe8", "#fde047", "#38bdf8", "#fb7185", "#ffffff"];

    const toastMessages = [
      "Cười thật nhiều nha, nụ cười của bạn đáng giá lắm 😊",
      "Chúc Hà Phương sinh nhật 11/12 thật vui vẻ nha! 🎂",
      "Tuổi mới thật rực rỡ, khỏe mạnh và nhiều may mắn nhé! ✨",
      "Chúc bạn mọi điều tốt đẹp nhất sẽ luôn mỉm cười với bạn! 🎉"
    ];
    let toastIdx = 0;

    let morphParticles = [];
    const fwParticles = [];
    let stageIndex = 0;
    let stageStart = performance.now();

    function applyStage(idx) {
      const st = morphStages[idx];
      const pts = samplePoints(st.draw, width, height, step);
      const count = pts.length;

      while (morphParticles.length < count) {
        morphParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          tx: width / 2,
          ty: height / 2,
          active: false,
          size: width < 640 ? 1.8 : 2.2,
          color: morphColors[Math.floor(Math.random() * morphColors.length)]
        });
      }

      for (let i = 0; i < morphParticles.length; i++) {
        const p = morphParticles[i];
        if (i < count) {
          p.tx = pts[i].x;
          p.ty = pts[i].y;
          p.active = true;
        } else {
          p.active = false;
          p.tx = Math.random() * width;
          p.ty = Math.random() * height;
        }
      }
    }

    function spawnFireworkAt(cx, cy) {
      const primary = fwColors[Math.floor(Math.random() * fwColors.length)];
      const secondary = fwColors[Math.floor(Math.random() * fwColors.length)];
      const count = 58;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = 1.6 + Math.random() * 5.4;
        fwParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.055,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: 2 + Math.random() * 1.6,
          color: i % 3 === 0 ? secondary : primary
        });
      }
    }

    function showNextToast() {
      toastEl.textContent = toastMessages[toastIdx % toastMessages.length];
      toastIdx += 1;
      toastEl.classList.remove("hidden");
    }

    function onScenePointerDown(e) {
      if (e.target.closest("button")) return;
      spawnFireworkAt(e.clientX, e.clientY);
      showNextToast();
    }

    nextBtn.onclick = (e) => {
      e.stopPropagation();
      sceneEl.removeEventListener("pointerdown", onScenePointerDown);
      stop();
      onNext();
    };

    sceneEl.addEventListener("pointerdown", onScenePointerDown);

    function onResize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      applyStage(stageIndex);
    }
    window.addEventListener("resize", onResize);

    toastEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    let completedCycle = false;
    applyStage(0);
    setTimeout(() => {
      if (animId) spawnFireworkAt(width * 0.78, height * 0.3);
    }, 650);

    let tick = 0;
    function loop(now) {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      if (now - stageStart > morphStages[stageIndex].holdMs + 650) {
        if (stageIndex === morphStages.length - 1 && !completedCycle) {
          completedCycle = true;
          nextBtn.classList.remove("hidden");
        }
        stageIndex = (stageIndex + 1) % morphStages.length;
        stageStart = now;
        for (const p of morphParticles) {
          p.vx += (Math.random() - 0.5) * 16;
          p.vy += (Math.random() - 0.5) * 16;
        }
        applyStage(stageIndex);
      }
      for (let i = 0; i < morphParticles.length; i++) {
        const p = morphParticles[i];
        if (!p.active) continue;
        p.vx += (p.tx - p.x) * 0.085;
        p.vy += (p.ty - p.y) * 0.085;
        p.vx *= 0.78;
        p.vy *= 0.78;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      if (tick % 28 === 0) {
        spawnFireworkAt(width * (0.12 + Math.random() * 0.76), height * (0.14 + Math.random() * 0.42));
      }
      for (let i = fwParticles.length - 1; i >= 0; i--) {
        const f = fwParticles[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vy += f.gravity;
        f.vx *= 0.985;
        f.life -= f.decay;
        if (f.life <= 0) {
          fwParticles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.min(1, f.life);
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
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
