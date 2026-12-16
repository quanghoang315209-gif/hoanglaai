(function () {
  const STORAGE_KEY = "gdktpl12_hk1_exam_v1";
  const THEME_KEY = "gdktpl12_hk1_theme";
  const SIDEBAR_KEY = "gdktpl12_hk1_sidebar";
  const MOCK_TIME = 45 * 60;
  const LETTERS = ["A", "B", "C", "D"];

  const btnSidebar = document.getElementById("btn-sidebar");
  const mainGrid = document.getElementById("main-grid");
  const sidebarEl = document.getElementById("sidebar");
  const btnTheme = document.getElementById("btn-theme");
  const modeSelect = document.getElementById("mode-select");
  const btnNewMock = document.getElementById("btn-new-mock");
  const wrongOnlyLabel = document.getElementById("wrong-only-label");
  const wrongOnlyCheck = document.getElementById("wrong-only-toggle");
  const btnSubmit = document.getElementById("btn-submit");
  const btnReset = document.getElementById("btn-reset");
  const timerBox = document.getElementById("timer-box");
  const timerText = document.getElementById("timer-display");
  const listEl = document.getElementById("questions-container");
  const navP1Wrap = document.getElementById("nav-part1-wrap");
  const navP2Wrap = document.getElementById("nav-part2-wrap");
  const navP1 = document.getElementById("nav-part1");
  const navP2 = document.getElementById("nav-part2");
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");
  const resultBox = document.getElementById("result-banner");
  const btnTop = document.getElementById("btn-scroll-top");

  let timerId = null;
  let state = normalizeState(loadState() || newState("all"));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function makeOptionOrders() {
    const map = {};
    EXAM_DATA.part1.forEach((q) => {
      map[q.id] = shuffle([0, 1, 2, 3]);
    });
    return map;
  }

  function pickMockP1Ids() {
    const picked = [];
    ["s1", "s2", "s3", "s4"].forEach((sec) => {
      const ids = EXAM_DATA.part1.filter((q) => q.section === sec).map((q) => q.id);
      picked.push(...shuffle(ids).slice(0, 6));
    });
    return shuffle(picked);
  }

  function pickMockP2Ids() {
    const picked = [];
    ["s1", "s2", "s3", "s4"].forEach((sec) => {
      const ids = EXAM_DATA.part2.filter((q) => q.section === sec).map((q) => q.id);
      picked.push(...shuffle(ids).slice(0, 1));
    });
    return shuffle(picked);
  }

  function newState(mode) {
    return {
      mode: mode,
      wrongOnly: false,
      submitted: false,
      elapsedSec: 0,
      mockIdsP1: pickMockP1Ids(),
      mockIdsP2: pickMockP2Ids(),
      orderP1: shuffle(EXAM_DATA.part1.map((q) => q.id)),
      orderP2: shuffle(EXAM_DATA.part2.map((q) => q.id)),
      optionOrderP1: makeOptionOrders(),
      answersP1: {},
      answersP2: {},
      flagged: {}
    };
  }

  function normalizeState(s) {
    if (!Array.isArray(s.mockIdsP1) || s.mockIdsP1.length !== 24) {
      s.mockIdsP1 = pickMockP1Ids();
    }
    if (!Array.isArray(s.mockIdsP2) || s.mockIdsP2.length !== 4) {
      s.mockIdsP2 = pickMockP2Ids();
    }
    if (!Array.isArray(s.orderP1) || s.orderP1.length !== EXAM_DATA.part1.length) {
      s.orderP1 = shuffle(EXAM_DATA.part1.map((q) => q.id));
    }
    if (!Array.isArray(s.orderP2) || s.orderP2.length !== EXAM_DATA.part2.length) {
      s.orderP2 = shuffle(EXAM_DATA.part2.map((q) => q.id));
    }
    if (!s.optionOrderP1) {
      s.optionOrderP1 = makeOptionOrders();
    }
    return s;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getQuestions() {
    let p1 = [];
    let p2 = [];

    if (state.mode === "all") {
      p1 = EXAM_DATA.part1.slice();
      p2 = EXAM_DATA.part2.slice();
    } else if (state.mode === "mock") {
      const m1 = new Set(state.mockIdsP1);
      const m2 = new Set(state.mockIdsP2);
      p1 = EXAM_DATA.part1.filter((q) => m1.has(q.id));
      p2 = EXAM_DATA.part2.filter((q) => m2.has(q.id));
    } else if (state.mode === "s1" || state.mode === "s2" || state.mode === "s3" || state.mode === "s4") {
      p1 = EXAM_DATA.part1.filter((q) => q.section === state.mode);
    } else if (state.mode === "p2") {
      p2 = EXAM_DATA.part2.slice();
    }

    const r1 = new Map(state.orderP1.map((id, i) => [id, i]));
    const r2 = new Map(state.orderP2.map((id, i) => [id, i]));
    p1.sort((a, b) => (r1.get(a.id) ?? 0) - (r1.get(b.id) ?? 0));
    p2.sort((a, b) => (r2.get(a.id) ?? 0) - (r2.get(b.id) ?? 0));

    return { p1, p2 };
  }

  function countP2Correct(q) {
    const ans = state.answersP2[q.id] || {};
    let n = 0;
    q.items.forEach((it) => {
      if (ans[it.label] === it.answer) n++;
    });
    return n;
  }

  function p2Done(q) {
    const ans = state.answersP2[q.id] || {};
    return q.items.every((it) => typeof ans[it.label] === "boolean");
  }

  function p2Point(correctCount) {
    if (correctCount === 1) return 0.1;
    if (correctCount === 2) return 0.25;
    if (correctCount === 3) return 0.5;
    if (correctCount === 4) return 1.0;
    return 0;
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimer() {
    if (state.mode === "mock") {
      const rem = Math.max(0, MOCK_TIME - state.elapsedSec);
      timerText.textContent = fmtTime(rem);
      timerBox.classList.toggle("warning", rem <= 300 && !state.submitted);
    } else {
      timerText.textContent = fmtTime(state.elapsedSec);
      timerBox.classList.remove("warning");
    }
  }

  function startTimer() {
    clearInterval(timerId);
    updateTimer();
    if (state.submitted) return;
    timerId = setInterval(() => {
      state.elapsedSec++;
      if (state.mode === "mock" && state.elapsedSec >= MOCK_TIME) {
        state.elapsedSec = MOCK_TIME;
        updateTimer();
        submitExam(true);
        return;
      }
      updateTimer();
      if (state.elapsedSec % 5 === 0) saveState();
    }, 1000);
  }

  function render() {
    modeSelect.value = state.mode;
    wrongOnlyCheck.checked = state.wrongOnly;
    btnNewMock.classList.toggle("hidden", state.mode !== "mock");
    wrongOnlyLabel.classList.toggle("hidden", !state.submitted);
    btnSubmit.disabled = state.submitted;
    btnSubmit.textContent = state.submitted ? "Đã nộp bài" : "Nộp bài";

    const { p1, p2 } = getQuestions();
    renderList(p1, p2);
    renderNav(p1, p2);
    renderProgress(p1, p2);
    renderResult(p1, p2);
  }

  function renderList(p1, p2) {
    listEl.innerHTML = "";

    if (p1.length > 0) {
      const bar = document.createElement("div");
      bar.className = "section-bar";
      bar.innerHTML = `<h2>Phần I. Trắc nghiệm nhiều phương án lựa chọn</h2><span>${p1.length} câu</span>`;
      listEl.appendChild(bar);

      p1.forEach((q, idx) => {
        const show = state.submitted;
        const answered = typeof state.answersP1[q.id] === "number";
        const ok = answered && state.answersP1[q.id] === q.answer;
        if (state.submitted && state.wrongOnly && ok) return;

        const card = document.createElement("article");
        let cardCls = "q-card";
        let statusHtml = "";
        if (show) {
          if (ok) {
            cardCls += " is-correct";
            statusHtml = `<span class="status-tag status-ok">Đúng</span>`;
          } else if (answered) {
            cardCls += " is-wrong";
            statusHtml = `<span class="status-tag status-err">Sai</span>`;
          } else {
            cardCls += " is-skip";
            statusHtml = `<span class="status-tag status-skip">Chưa làm</span>`;
          }
        }
        card.className = cardCls;
        card.id = `q-p1-${q.id}`;

        const fKey = `p1-${q.id}`;
        const flagged = !!state.flagged[fKey];
        const num = idx + 1;
        const optOrder = state.optionOrderP1[q.id] || [0, 1, 2, 3];
        const correctDisp = optOrder.indexOf(q.answer);
        const pickedDisp = answered ? optOrder.indexOf(state.answersP1[q.id]) : -1;

        let explainHtml = "";
        if (show && !ok && q.explanation) {
          const title = answered
            ? `Chưa đúng — Bạn chọn ${LETTERS[pickedDisp]}, đáp án đúng là ${LETTERS[correctDisp]}`
            : `Chưa làm — Đáp án đúng là ${LETTERS[correctDisp]}`;
          const rightLine = `<div class="explain-line"><strong>Đáp án đúng:</strong> ${LETTERS[correctDisp]}. ${esc(q.options[q.answer])}</div>`;
          const guideLine = `<div class="explain-line"><strong>Hướng dẫn giải:</strong> ${esc(q.explanation)}</div>`;
          explainHtml = `
            <div class="explain ${answered ? "" : "is-skip"}">
              <div class="explain-title">${title}</div>
              ${rightLine}
              ${guideLine}
            </div>
          `;
        }

        card.innerHTML = `
          <div class="q-head">
            <div class="q-info">
              <span class="q-num">Câu ${num}</span>
              <span class="tag">${esc(q.level)}</span>
              ${statusHtml}
            </div>
            <button type="button" class="flag-btn ${flagged ? "flagged" : ""}">${flagged ? "Đã đánh dấu" : "Đánh dấu"}</button>
          </div>
          <div class="q-text">${esc(q.question)}</div>
          <div class="options">
            ${optOrder
              .map((origIdx, dispIdx) => {
                const picked = state.answersP1[q.id] === origIdx;
                let cls = "opt";
                if (picked) cls += " selected";
                let note = "";
                if (show) {
                  cls += " locked";
                  if (origIdx === q.answer) {
                    cls += " correct";
                    note = picked
                      ? `<span class="opt-note ok">(Bạn chọn đúng)</span>`
                      : `<span class="opt-note ok">(Đáp án đúng)</span>`;
                  } else if (picked) {
                    cls += " wrong";
                    note = `<span class="opt-note err">(Bạn chọn)</span>`;
                  }
                }
                return `
                  <label class="${cls}">
                    <input type="radio" name="p1-${q.id}" value="${origIdx}" ${picked ? "checked" : ""} ${state.submitted ? "disabled" : ""}>
                    <span class="opt-letter">${LETTERS[dispIdx]}.</span>
                    <span class="opt-body">${esc(q.options[origIdx])}${note}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
          ${explainHtml}
        `;

        card.querySelectorAll(`input[name="p1-${q.id}"]`).forEach((inp) => {
          inp.addEventListener("change", () => {
            if (state.submitted) return;
            state.answersP1[q.id] = Number(inp.value);
            saveState();
            render();
          });
        });

        card.querySelector(".flag-btn").addEventListener("click", () => {
          state.flagged[fKey] = !state.flagged[fKey];
          saveState();
          render();
        });

        listEl.appendChild(card);
      });
    }

    if (p2.length > 0) {
      const bar = document.createElement("div");
      bar.className = "section-bar";
      bar.innerHTML = `<h2>Phần II. Trắc nghiệm Đúng / Sai</h2><span>${p2.length} câu (${p2.length * 4} ý)</span>`;
      listEl.appendChild(bar);

      p2.forEach((q, idx) => {
        const ans = state.answersP2[q.id] || {};
        const okCount = countP2Correct(q);
        const ansCount = q.items.filter((it) => typeof ans[it.label] === "boolean").length;
        if (state.submitted && state.wrongOnly && okCount === 4) return;

        const card = document.createElement("article");
        let cardCls = "q-card";
        let statusHtml = "";
        if (state.submitted) {
          if (ansCount === 0) {
            cardCls += " is-skip";
            statusHtml = `<span class="status-tag status-skip">Chưa làm</span>`;
          } else if (okCount === 4) {
            cardCls += " is-correct";
            statusHtml = `<span class="status-tag status-ok">Đúng 4/4</span>`;
          } else {
            cardCls += " is-wrong";
            statusHtml = `<span class="status-tag status-err">Đúng ${okCount}/4</span>`;
          }
        }
        card.className = cardCls;
        card.id = `q-p2-${q.id}`;

        const fKey = `p2-${q.id}`;
        const flagged = !!state.flagged[fKey];
        const num = idx + 1;

        card.innerHTML = `
          <div class="q-head">
            <div class="q-info">
              <span class="q-num">Câu ${num}</span>
              <span class="tag">Đ/S</span>
              ${statusHtml}
            </div>
            <button type="button" class="flag-btn ${flagged ? "flagged" : ""}">${flagged ? "Đã đánh dấu" : "Đánh dấu"}</button>
          </div>
          <div class="q-text">${esc(q.stem)}</div>
          <div class="tf-list">
            ${q.items
              .map((it) => {
                const val = ans[it.label];
                const hasVal = typeof val === "boolean";
                const itemOk = hasVal && val === it.answer;
                const show = state.submitted;
                let rowCls = "tf-row";
                let note = "";
                let explainLine = "";
                if (show) {
                  if (itemOk) {
                    rowCls += " correct";
                    note = `<span class="opt-note ok">(Đúng)</span>`;
                  } else {
                    rowCls += hasVal ? " wrong" : " skip";
                    const ansText = it.answer ? "Đúng" : "Sai";
                    note = hasVal
                      ? `<span class="opt-note err">(Sai — Đáp án đúng: ${ansText})</span>`
                      : `<span class="opt-note">(Chưa chọn — Đáp án đúng: ${ansText})</span>`;
                    if (it.explain) {
                      explainLine = `<div class="tf-explain"><strong>Hướng dẫn:</strong> ${esc(it.explain)}</div>`;
                    }
                  }
                }
                return `
                  <div class="${rowCls}">
                    <div>
                      <strong>${it.label})</strong> ${esc(it.text)}${note}
                      ${explainLine}
                    </div>
                    <div class="tf-btns">
                      <button type="button" class="tf-btn ${val === true ? "active-true" : ""}" data-item="${it.label}" data-val="true" ${state.submitted ? "disabled" : ""}>Đúng</button>
                      <button type="button" class="tf-btn ${val === false ? "active-false" : ""}" data-item="${it.label}" data-val="false" ${state.submitted ? "disabled" : ""}>Sai</button>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        `;

        card.querySelectorAll(".tf-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (state.submitted) return;
            const label = btn.getAttribute("data-item");
            const val = btn.getAttribute("data-val") === "true";
            if (!state.answersP2[q.id]) state.answersP2[q.id] = {};
            state.answersP2[q.id][label] = val;
            saveState();
            render();
          });
        });

        card.querySelector(".flag-btn").addEventListener("click", () => {
          state.flagged[fKey] = !state.flagged[fKey];
          saveState();
          render();
        });

        listEl.appendChild(card);
      });
    }

    if (listEl.children.length === 0) {
      listEl.innerHTML = `<div class="q-card">Không có câu nào sai hoặc chưa làm.</div>`;
    }
  }

  function renderNav(p1, p2) {
    navP1Wrap.classList.toggle("hidden", p1.length === 0);
    navP2Wrap.classList.toggle("hidden", p2.length === 0);

    navP1.innerHTML = "";
    p1.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-btn";
      btn.textContent = idx + 1;
      if (state.submitted) {
        if (typeof state.answersP1[q.id] === "number") {
          btn.classList.add(state.answersP1[q.id] === q.answer ? "correct" : "wrong");
        }
      } else if (state.flagged[`p1-${q.id}`]) {
        btn.classList.add("flagged");
      } else if (typeof state.answersP1[q.id] === "number") {
        btn.classList.add("answered");
      }
      btn.addEventListener("click", () => {
        const el = document.getElementById(`q-p1-${q.id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      navP1.appendChild(btn);
    });

    navP2.innerHTML = "";
    p2.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-btn";
      btn.textContent = idx + 1;
      if (state.submitted) {
        const hasAny = q.items.some((it) => typeof (state.answersP2[q.id] || {})[it.label] === "boolean");
        if (hasAny) {
          btn.classList.add(countP2Correct(q) === 4 ? "correct" : "wrong");
        }
      } else if (state.flagged[`p2-${q.id}`]) {
        btn.classList.add("flagged");
      } else if (p2Done(q)) {
        btn.classList.add("answered");
      }
      btn.addEventListener("click", () => {
        const el = document.getElementById(`q-p2-${q.id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      navP2.appendChild(btn);
    });
  }

  function renderProgress(p1, p2) {
    const total = p1.length + p2.length;
    let done = 0;
    p1.forEach((q) => {
      if (typeof state.answersP1[q.id] === "number") done++;
    });
    p2.forEach((q) => {
      if (p2Done(q)) done++;
    });
    progressText.textContent = `${done}/${total}`;
    progressBar.style.width = `${total > 0 ? Math.round((done / total) * 100) : 0}%`;
  }

  function renderResult(p1, p2) {
    if (!state.submitted) {
      resultBox.classList.add("hidden");
      return;
    }
    resultBox.classList.remove("hidden");

    const p1Ok = p1.filter((q) => state.answersP1[q.id] === q.answer).length;
    let p2OkItems = 0;
    let p2Raw = 0;
    p2.forEach((q) => {
      const c = countP2Correct(q);
      p2OkItems += c;
      p2Raw += p2Point(c);
    });

    let total10 = 0;
    let p1Pts = 0;
    let p2Pts = 0;
    if (p1.length > 0 && p2.length > 0) {
      p1Pts = (p1Ok / p1.length) * 6.0;
      p2Pts = (p2Raw / p2.length) * 4.0;
      total10 = p1Pts + p2Pts;
    } else if (p1.length > 0) {
      p1Pts = (p1Ok / p1.length) * 10.0;
      total10 = p1Pts;
    } else if (p2.length > 0) {
      p2Pts = (p2Raw / p2.length) * 10.0;
      total10 = p2Pts;
    }

    document.getElementById("score-total").textContent = total10.toFixed(2);
    document.getElementById("stat-p1").textContent = `${p1Ok} / ${p1.length}`;
    document.getElementById("stat-p1-pts").textContent = p1Pts.toFixed(2);
    document.getElementById("stat-p2").textContent = `${p2OkItems} / ${p2.length * 4} ý`;
    document.getElementById("stat-p2-pts").textContent = p2Pts.toFixed(2);
    document.getElementById("stat-time").textContent = fmtTime(state.elapsedSec);

    const totalQ = p1.length + p2.length;
    const doneQ =
      p1.filter((q) => typeof state.answersP1[q.id] === "number").length +
      p2.filter((q) => p2Done(q)).length;
    document.getElementById("stat-progress").textContent = `Đã làm ${doneQ}/${totalQ} câu`;
    let subtitle = "Đã chấm xong phần đang chọn (quy đổi thang 10).";
    if (state.mode === "mock") {
      subtitle = "Đề thi thử chuẩn (Phần I: 24 câu = 6,0đ + Phần II: 4 câu = 4,0đ).";
    } else if (state.mode === "all") {
      subtitle = "Thang điểm 10 (Phần I: 6,0đ + Phần II: 4,0đ).";
    }
    document.getElementById("result-subtitle").textContent = subtitle;
  }

  function submitExam(auto) {
    if (state.submitted) return;
    if (!auto) {
      const { p1, p2 } = getQuestions();
      const total = p1.length + p2.length;
      const done =
        p1.filter((q) => typeof state.answersP1[q.id] === "number").length +
        p2.filter((q) => p2Done(q)).length;
      if (done < total && !confirm(`Bạn mới làm ${done}/${total} câu. Nộp bài luôn?`)) {
        return;
      }
    }
    state.submitted = true;
    clearInterval(timerId);
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    btnTheme.textContent = dark ? "Nền sáng" : "Nền tối";
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch (e) {}
  }

  function applySidebar(show) {
    sidebarEl.classList.toggle("hidden", !show);
    mainGrid.classList.toggle("sidebar-hidden", !show);
    btnSidebar.textContent = show ? "Ẩn danh sách" : "Danh sách câu";
    try {
      localStorage.setItem(SIDEBAR_KEY, show ? "1" : "0");
    } catch (e) {}
  }

  btnTheme.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  btnSidebar.addEventListener("click", () => {
    const isHidden = sidebarEl.classList.contains("hidden");
    applySidebar(isHidden);
  });

  modeSelect.addEventListener("change", () => {
    const nextMode = modeSelect.value;
    if (
      !state.submitted &&
      (Object.keys(state.answersP1).length > 0 || Object.keys(state.answersP2).length > 0) &&
      !confirm("Đổi nội dung sẽ làm mới bài đang làm. Tiếp tục?")
    ) {
      modeSelect.value = state.mode;
      return;
    }
    state = newState(nextMode);
    saveState();
    render();
    startTimer();
  });

  btnNewMock.addEventListener("click", () => {
    if (
      !state.submitted &&
      (Object.keys(state.answersP1).length > 0 || Object.keys(state.answersP2).length > 0) &&
      !confirm("Tạo đề thi thử ngẫu nhiên mới sẽ xóa bài đang làm. Tiếp tục?")
    ) {
      return;
    }
    state = newState("mock");
    saveState();
    render();
    startTimer();
  });

  wrongOnlyCheck.addEventListener("change", () => {
    state.wrongOnly = wrongOnlyCheck.checked;
    saveState();
    render();
  });

  btnSubmit.addEventListener("click", () => submitExam(false));

  btnReset.addEventListener("click", () => {
    if (!confirm("Làm lại từ đầu?")) return;
    state = newState(state.mode);
    saveState();
    render();
    startTimer();
  });

  window.addEventListener("scroll", () => {
    btnTop.classList.toggle("hidden", window.scrollY < 400);
  });

  btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  applySidebar(localStorage.getItem(SIDEBAR_KEY) === "1");
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  render();
  startTimer();
})();
