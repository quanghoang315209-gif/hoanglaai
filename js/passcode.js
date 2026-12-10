window.PasscodeScreen = (function () {
  let code = "";
  let isLocked = false;
  let animId = null;

  let drawLoop = null;

  function initParticles() {
    const canvas = document.getElementById("lockParticles");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const symbols = ["✦", "✨", "✿", "•", "⋆"];
    const colors = ["#f472b6", "#c084fc", "#fde047", "#fda4af", "#a78bfa"];
    const items = Array.from({ length: 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 10 + Math.random() * 12,
      speedY: 0.35 + Math.random() * 0.75,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.02,
      alpha: 0.25 + Math.random() * 0.55,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);

    drawLoop = function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of items) {
        p.y -= p.speedY;
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.35;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.font = `${p.size}px sans-serif`;
        ctx.fillText(p.symbol, p.x, p.y);
        ctx.restore();
      }
      animId = requestAnimationFrame(drawLoop);
    };

    animId = requestAnimationFrame(drawLoop);
  }

  function renderDots(isError) {
    const dots = document.querySelectorAll("#passcodeDots .dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < code.length);
      dot.classList.toggle("error", Boolean(isError && idx < code.length));
    });
  }

  function resetInput() {
    code = "";
    renderDots(false);
  }

  function handleSuccess(onUnlock) {
    isLocked = true;
    const lockIcon = document.getElementById("lockIcon");
    const iconWrap = lockIcon.parentElement;
    lockIcon.className = "fa-solid fa-lock-open";
    iconWrap.classList.add("unlocked");
    document.getElementById("passcodeError").textContent = "Mở khóa thành công! 🎉";

    setTimeout(() => {
      if (animId) cancelAnimationFrame(animId);
      onUnlock();
    }, 450);
  }

  function handleWrong() {
    isLocked = true;
    renderDots(true);
    const card = document.getElementById("passcodeCard");
    const errorEl = document.getElementById("passcodeError");
    errorEl.textContent = "Mã bí mật chưa đúng, thử lại nha!";
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");

    setTimeout(() => {
      resetInput();
      isLocked = false;
    }, 520);
  }

  function pushDigit(digit, onUnlock) {
    if (isLocked || code.length >= 4) return;
    document.getElementById("passcodeError").textContent = "";
    code += digit;
    renderDots(false);

    if (code.length === 4) {
      const target = String(window.BIRTHDAY_CONFIG.passcode || "1234");
      if (code === target) {
        handleSuccess(onUnlock);
      } else {
        handleWrong();
      }
    }
  }

  function popDigit() {
    if (isLocked || code.length === 0) return;
    code = code.slice(0, -1);
    renderDots(false);
  }

  function mount(onUnlock) {
    const hintEl = document.getElementById("passcodeHint");
    if (window.BIRTHDAY_CONFIG.passcodeHint) {
      hintEl.innerHTML = `<i class="fa-regular fa-lightbulb"></i> ${window.BIRTHDAY_CONFIG.passcodeHint}`;
    }

    initParticles();

    document.querySelectorAll("#keypad .key-btn[data-key]").forEach((btn) => {
      btn.addEventListener("click", () => pushDigit(btn.dataset.key, onUnlock));
    });

    document.getElementById("keyDelete").addEventListener("click", popDigit);

    window.addEventListener("keydown", (e) => {
      const lockPage = document.getElementById("page-lock");
      if (!lockPage.classList.contains("active")) return;
      if (/^[0-9]$/.test(e.key)) {
        pushDigit(e.key, onUnlock);
      } else if (e.key === "Backspace") {
        popDigit();
      }
    });
  }

  function reset() {
    isLocked = false;
    code = "";
    renderDots(false);
    document.getElementById("passcodeError").textContent = "";
    const lockIcon = document.getElementById("lockIcon");
    lockIcon.className = "fa-solid fa-lock";
    lockIcon.parentElement.classList.remove("unlocked");
    if (animId) cancelAnimationFrame(animId);
    if (drawLoop) animId = requestAnimationFrame(drawLoop);
  }

  return { mount, reset };
})();
