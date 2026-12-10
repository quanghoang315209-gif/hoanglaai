window.ClockIntro = (function () {
  let timer = null;

  function formatVietnameseDate(dateObj) {
    const days = [
      "Chủ Nhật",
      "Thứ Hai",
      "Thứ Ba",
      "Thứ Tư",
      "Thứ Năm",
      "Thứ Sáu",
      "Thứ Bảy"
    ];
    const dayName = days[dateObj.getDay()];
    const d = dateObj.getDate();
    const m = dateObj.getMonth() + 1;
    const y = dateObj.getFullYear();
    return `${dayName}, Ngày ${d} Tháng ${m}, Năm ${y}`;
  }

  function setClockText(slots, timeStr) {
    const chars = timeStr.split("");
    chars.forEach((ch, idx) => {
      const el = slots[idx];
      if (!el) return;
      if (el.textContent !== ch) {
        el.textContent = ch;
        el.classList.remove("rolling");
        void el.offsetWidth;
        el.classList.add("rolling");
      }
    });
  }

  function start(onComplete) {
    stop();
    const cfg = window.BIRTHDAY_CONFIG;
    const bDay = Number(cfg.birthdayDay) || 11;
    const bMonth = Number(cfg.birthdayMonth) || 12;
    const bYear = Number(cfg.birthdayYear) || 2026;

    const targetDate = new Date(bYear, bMonth - 1, bDay);
    const prevDate = new Date(bYear, bMonth - 1, bDay - 1);

    const dateWrap = document.getElementById("clockDateWrap");
    const dateText = document.getElementById("clockDateText");
    const clockBox = document.getElementById("clockBox");
    const bdayPop = document.getElementById("clockBdayPop");
    const bdayName = document.getElementById("clockBdayName");
    const slots = document.querySelectorAll("#clockDigits .digit-slot");

    dateWrap.classList.remove("circled");
    clockBox.classList.remove("hide-out");
    bdayPop.classList.remove("show");
    bdayName.textContent = (cfg.recipientName || "HÀ PHƯƠNG").toUpperCase();
    dateText.textContent = formatVietnameseDate(prevDate);

    const sequence = [
      "23:52",
      "23:53",
      "23:54",
      "23:55",
      "23:56",
      "23:57",
      "23:58",
      "23:59",
      "00:00"
    ];

    let step = 0;
    setClockText(slots, sequence[0]);

    timer = setInterval(() => {
      step += 1;
      if (step < sequence.length) {
        setClockText(slots, sequence[step]);

        if (sequence[step] === "00:00") {
          clearInterval(timer);
          timer = null;
          setTimeout(() => {
            dateText.textContent = formatVietnameseDate(targetDate);
            dateWrap.classList.add("circled");
            clockBox.classList.add("hide-out");
            bdayPop.classList.add("show");

            setTimeout(() => {
              onComplete();
            }, 2200);
          }, 420);
        }
      }
    }, 520);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  return { start, stop };
})();
