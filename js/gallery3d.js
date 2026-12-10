window.Gallery3D = (function () {
  let animId = null;
  const CAT_PALETTE = {
    ".": null,
    B: "#7c2d12",
    O: "#f59e0b",
    L: "#fdba74",
    W: "#fffbeb",
    E: "#3b82f6",
    P: "#fb7185"
  };

  const CAT_FRAMES = [
    [
      "..BB........BB..",
      ".BOOB......BOOB.",
      ".BOOLB....BLOOB.",
      ".BOOOOBBBBOOOOB.",
      "BOOOOOOOOOOOOOOB",
      "BOOOOWWWWWBOOOOB",
      "BOOWEWWWWWEWOOOB",
      "BOOPWWBWWBWWPOOB",
      ".BWWWWWWWWWWWWB.",
      "..BWWWWWWWWWWB..",
      "..BWWWWWWWWWOB..",
      ".BWWWWWWWWWWOB..",
      ".BWWWWWWWWWWOOB.",
      "..BWWWWBBBBWWB..",
      "..BBBB....BBBB..",
      "................"
    ],
    [
      "................",
      "..BB........BB..",
      ".BOOB......BOOB.",
      ".BOOLB....BLOOB.",
      ".BOOOOBBBBOOOOB.",
      "BOOOOOOOOOOOOOOB",
      "BOOOOWWWWWBOOOOB",
      "BOOWEWBBBBWEWOOB",
      "BOOPWBWWWWBWPOOB",
      ".BWWWBWWWWBWWWB.",
      "..BWWWWWWWWWWB..",
      "..BOOWWWWWWWWB..",
      "..BOOWWWWWWWWB..",
      "..BWWBBBBWWWWB..",
      "...BBB....BBBB..",
      "................"
    ]
  ];

  function drawPixelCat(canvas, frameIdx, tiltRad) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = false;

    const safeIdx = ((frameIdx % CAT_FRAMES.length) + CAT_FRAMES.length) % CAT_FRAMES.length;
    const grid = CAT_FRAMES[safeIdx];
    const cell = Math.floor((size * 0.78) / 16);
    const offset = (size - cell * 16) / 2;

    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(tiltRad);
    ctx.translate(-size / 2, -size / 2);

    for (let y = 0; y < 16; y++) {
      const row = grid[y];
      for (let x = 0; x < 16; x++) {
        const color = CAT_PALETTE[row[x]];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(offset + x * cell, offset + y * cell, cell, cell);
      }
    }
    ctx.restore();
  }

  function start(onReplay) {
    stop();
    const cfg = window.BIRTHDAY_CONFIG;
    document.getElementById("orbRecipientName").textContent = `${(cfg.recipientName || "Hà Phương").toUpperCase()} • 11.12`;

    const endingBanner = document.getElementById("finalEndingBanner");
    if (endingBanner && cfg.finalEndingText) {
      endingBanner.textContent = cfg.finalEndingText;
    }

    const catLeft = document.getElementById("catLeftCanvas");
    const catRight = document.getElementById("catRightCanvas");
    drawPixelCat(catLeft, 0, 0);
    drawPixelCat(catRight, 1, 0);

    const viewport = document.getElementById("galleryViewport");
    const cardsLayer = document.getElementById("orbitCardsLayer");
    cardsLayer.innerHTML = "";

    const wishes = cfg.wishes || [];
    const poems = cfg.poems || [];
    const items = [];
    const isMobile = window.innerWidth < 768;

    function randomPos() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const spreadX = isMobile ? w * 0.68 : Math.min(w * 0.9, 860);
      const spreadY = isMobile ? h * 0.42 : Math.min(h * 0.75, 520);
      const offsetY = isMobile ? h * 0.03 : 0;
      return {
        x: (Math.random() - 0.5) * spreadX,
        y: (Math.random() - 0.5) * spreadY + offsetY
      };
    }

    for (let i = 0; i < (isMobile ? 12 : 20); i++) {
      const el = document.createElement("div");
      el.className = "float-wish-item";
      el.textContent = wishes[i % wishes.length];
      cardsLayer.appendChild(el);
      const pos = randomPos();

      items.push({
        el,
        x: pos.x,
        y: pos.y,
        z: -520 + Math.random() * 680,
        speedZ: 1.0 + Math.random() * 1.0
      });
    }

    poems.forEach((poem, idx) => {
      const copies = isMobile ? 1 : 2;
      for (let copy = 0; copy < copies; copy++) {
        const card = document.createElement("div");
        card.className = "float-poem-card";
        card.textContent = poem;
        cardsLayer.appendChild(card);
        const pos = randomPos();

        items.push({
          el: card,
          x: pos.x,
          y: pos.y,
          z: -500 + ((idx * copies + copy) / Math.max(1, poems.length * copies)) * 640,
          speedZ: 0.85 + Math.random() * 0.7
        });
      }
    });

    document.getElementById("replayAllBtn").onclick = () => {
      stop();
      onReplay();
    };

    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let zoom = 1;
    let targetZoom = 1;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    viewport.onpointerdown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    window.onpointermove = (e) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        targetRotY += dx * 0.14;
        targetRotX -= dy * 0.12;
        targetRotX = Math.max(-24, Math.min(24, targetRotX));
        targetRotY = Math.max(-30, Math.min(30, targetRotY));
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        targetRotY = (e.clientX / window.innerWidth - 0.5) * 12;
        targetRotX = (e.clientY / window.innerHeight - 0.5) * -9;
      }
    };

    window.onpointerup = () => {
      isDragging = false;
    };

    viewport.onwheel = (e) => {
      e.preventDefault();
      targetZoom -= e.deltaY * 0.0008;
      targetZoom = Math.max(0.65, Math.min(1.45, targetZoom));
    };

    const startMs = performance.now();
    function loop(now) {
      const t = Math.max(0, (now - startMs) / 1000);
      const frameIdx = Math.floor(t * 4.5) % CAT_FRAMES.length;
      const tilt = Math.sin(t * 6.5) * 0.12;
      drawPixelCat(catLeft, frameIdx, tilt);
      drawPixelCat(catRight, (frameIdx + 1) % CAT_FRAMES.length, -tilt);

      rotX += (targetRotX - rotX) * 0.07;
      rotY += (targetRotY - rotY) * 0.07;
      zoom += (targetZoom - zoom) * 0.1;

      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const fov = 620;
      const radY = (rotY * Math.PI) / 180;
      const cosY = Math.cos(radY);
      const sinY = Math.sin(radY);

      for (const item of items) {
        item.z += item.speedZ;
        if (item.z > 240) {
          item.z = -540;
          const pos = randomPos();
          item.x = pos.x;
          item.y = pos.y;
        }

        const rx = item.x * cosY + item.z * sinY;
        const rz = -item.x * sinY + item.z * cosY;
        const p = (fov / Math.max(140, fov - rz)) * zoom;
        const sx = cx + rx * p;
        const sy = cy + (item.y - rotX * 2.2) * p;

        const opacity =
          item.z < -400
            ? Math.max(0, (item.z + 540) / 140)
            : item.z > 150
              ? Math.max(0, 1 - (item.z - 150) / 90)
              : 1;

        item.el.style.opacity = opacity.toFixed(2);
        item.el.style.zIndex = String(Math.round(rz + 600));
        item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${p.toFixed(3)})`;
      }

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
