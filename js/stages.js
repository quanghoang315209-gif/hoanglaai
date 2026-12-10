window.CosmicStages = (function () {
  let cakeFwId = null;

  function renderBalloons(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";

    const specs = [
      { left: "6%", top: "24%", color: "radial-gradient(circle at 30% 30%, #fff1f6, #f472b6)", delay: "0s" },
      { left: "13%", top: "54%", color: "radial-gradient(circle at 30% 30%, #fbcfe8, #db2777)", delay: "1.2s" },
      { left: "86%", top: "28%", color: "radial-gradient(circle at 30% 30%, #ffe4ee, #ec4899)", delay: "0.7s" },
      { left: "92%", top: "58%", color: "radial-gradient(circle at 30% 30%, #f9a8d4, #be185d)", delay: "1.8s" },
      { left: "78%", top: "74%", color: "radial-gradient(circle at 30% 30%, #fda4af, #e11d48)", delay: "0.4s" }
    ];

    specs.forEach((b) => {
      const el = document.createElement("div");
      el.className = "balloon";
      el.style.left = b.left;
      el.style.top = b.top;
      el.style.background = b.color;
      el.style.animationDelay = b.delay;
      container.appendChild(el);
    });
  }

  function renderCalendar() {
    const cfg = window.BIRTHDAY_CONFIG;
    const month = Number(cfg.birthdayMonth) || 12;
    const year = Number(cfg.birthdayYear) || 2026;
    const highlightDay = Number(cfg.birthdayDay) || 10;

    document.getElementById("calRecipientName").textContent = (cfg.recipientName || "Hà Phương").toUpperCase();
    document.getElementById("calShortWish").textContent = cfg.shortWish || "";
    document.getElementById("calendarMonthLabel").textContent = `Tháng ${month}`;

    const grid = document.getElementById("calendarGrid");
    grid.innerHTML = "";
    const firstDayJs = new Date(year, month - 1, 1).getDay();
    const offset = (firstDayJs + 6) % 7;
    const daysInMonth = new Date(year, month, 0).getDate();

    for (let i = 0; i < offset; i++) {
      const empty = document.createElement("span");
      empty.className = "cal-cell empty";
      grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement("span");
      cell.className = "cal-cell" + (d === highlightDay ? " special" : "");
      cell.textContent = String(d);
      grid.appendChild(cell);
    }
  }

  function mountCalendar(onGoCake) {
    renderBalloons("calBalloons");
    renderCalendar();

    const cfg = window.BIRTHDAY_CONFIG;
    const letter = cfg.letter || {};
    const modal = document.getElementById("letterModal");

    document.getElementById("letterEyebrow").textContent = `✦ ${letter.eyebrow || "Thư Chúc Mừng Sinh Nhật"} ✦`;
    document.getElementById("letterTitle").textContent = letter.title || `Đôi Lời Gửi Đến ${cfg.recipientName}`;
    document.getElementById("letterContent").textContent = letter.body || "";

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.getElementById("openLetterBtn").onclick = () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    };

    document.getElementById("closeLetterBtn").onclick = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };

    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }
    };

    document.getElementById("toCakeBtn").onclick = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      onGoCake();
    };
  }

  function startCakeFireworks(intensityRef) {
    stopCakeFireworks();
    const canvas = document.getElementById("cakeFireworksCanvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const sparks = [];
    const colors = ["#fbcfe8", "#f472b6", "#fda4af", "#ffe4ee", "#ffffff"];

    function spawnBurst() {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.14 + Math.random() * 0.42);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = intensityRef.celebrate ? 34 : 18;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
        const speed = 1.2 + Math.random() * (intensityRef.celebrate ? 4.2 : 2.5);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.015 + Math.random() * 0.015,
          color
        });
      }
    }

    function onResize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", onResize);

    let tick = 0;
    function loop() {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      const interval = intensityRef.celebrate ? 22 : 68;
      if (tick % interval === 0) {
        spawnBurst();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.035;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      cakeFwId = requestAnimationFrame(loop);
    }

    loop();
  }

  function stopCakeFireworks() {
    if (cakeFwId) {
      cancelAnimationFrame(cakeFwId);
      cakeFwId = null;
    }
  }

  function mountCake(onComplete) {
    renderBalloons("cakeBalloons");
    const cfg = window.BIRTHDAY_CONFIG;
    document.getElementById("cakeRecipientName").textContent = (cfg.recipientName || "Hà Phương").toUpperCase();
    document.getElementById("cakeSubWish").textContent = cfg.cakeSubWish || "";
    document.getElementById("afterBlowMsg").textContent = cfg.afterBlowMessage || "";

    const cakeEl = document.getElementById("birthdayCake");
    const blowBtn = document.getElementById("blowBtn");
    const blowText = document.getElementById("blowBtnText");
    const promptEl = document.getElementById("cakePrompt");
    const wishCard = document.getElementById("wishSentCard");

    cakeEl.classList.remove("blowing", "blown");
    blowBtn.classList.remove("hidden");
    promptEl.classList.remove("hidden");
    wishCard.classList.add("hidden");
    blowText.textContent = "Hãy nhấn và giữ để thổi nến";

    const intensityRef = { celebrate: false };
    startCakeFireworks(intensityRef);

    let progress = 0;
    let holding = false;
    let finished = false;
    let holdTimer = null;

    function stopHold() {
      if (finished) return;
      holding = false;
      cakeEl.classList.remove("blowing");
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = null;
      }
      if (progress < 100) {
        progress = 0;
        blowText.textContent = "Hãy nhấn và giữ để thổi nến";
      }
    }

    function completeBlow() {
      finished = true;
      holding = false;
      if (holdTimer) {
        clearInterval(holdTimer);
        holdTimer = null;
      }
      cakeEl.classList.remove("blowing");
      cakeEl.classList.add("blown");
      blowBtn.classList.add("hidden");
      promptEl.classList.add("hidden");
      wishCard.classList.remove("hidden");
      intensityRef.celebrate = true;

      setTimeout(() => {
        stopCakeFireworks();
        onComplete();
      }, 2800);
    }

    function startHold(e) {
      e.preventDefault();
      if (finished || holding) return;
      holding = true;
      cakeEl.classList.add("blowing");

      holdTimer = setInterval(() => {
        progress = Math.min(100, progress + 4);
        blowText.textContent = `Đang thổi nến... (${progress}%)`;
        if (progress >= 100) {
          completeBlow();
        }
      }, 45);
    }

    blowBtn.onpointerdown = startHold;
    blowBtn.onpointerup = stopHold;
    blowBtn.onpointerleave = stopHold;
    blowBtn.onpointercancel = stopHold;
  }

  return {
    mountCalendar,
    mountCake,
    stopCakeFireworks
  };
})();
