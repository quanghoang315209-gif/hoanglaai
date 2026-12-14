(function () {
  const STORAGE_KEY = "tin12_hk1_exam_state_v2";
  const THEME_KEY = "tin12_hk1_theme";
  const SIDEBAR_KEY = "tin12_hk1_sidebar";
  const MOCK_TIME = 45 * 60;
  const LETTERS = ["A", "B", "C", "D"];

  const btnSidebar = document.getElementById("btn-sidebar");
  const mainGrid = document.getElementById("main-grid");
  const sidebarEl = document.getElementById("sidebar");
  const btnTheme = document.getElementById("btn-theme");
  const modeSelect = document.getElementById("mode-select");
  const levelSelect = document.getElementById("level-select");
  const levelGroup = document.getElementById("level-filter-group");
  const wrongOnlyLabel = document.getElementById("wrong-only-label");
  const wrongOnlyCheck = document.getElementById("wrong-only-toggle");
  const btnNewMock = document.getElementById("btn-new-mock");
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

  function pickIds(arr, count) {
    return shuffle(arr.map((q) => q.id))
      .slice(0, count)
      .sort((a, b) => a - b);
  }

  function newState(mode, prefs) {
    const p = prefs || {};
    return {
      mode: mode,
      levelFilter: p.levelFilter || "ALL",
      wrongOnly: false,
      submitted: false,
      elapsedSec: 0,
      mockIdsP1: pickIds(EXAM_DATA.part1, 24),
      mockIdsP2: pickIds(EXAM_DATA.part2, 4),
      orderP1: shuffle(EXAM_DATA.part1.map((q) => q.id)),
      orderP2: shuffle(EXAM_DATA.part2.map((q) => q.id)),
      optionOrderP1: makeOptionOrders(),
      answersP1: {},
      answersP2: {},
      flagged: {}
    };
  }

  function normalizeState(s) {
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

  function colorTag(tagStr) {
    const m = tagStr.match(/^(&lt;\/?[a-zA-Z!][a-zA-Z0-9-]*)([\s\S]*?)(\/?&gt;)$/);
    if (!m) return `<span class="tok-tag">${tagStr}</span>`;
    const attrs = m[2].replace(
      /(\s+[a-zA-Z_-]+)(=)(&quot;[^&]*?&quot;)/g,
      '<span class="tok-attr">$1</span>$2<span class="tok-val">$3</span>'
    );
    return `<span class="tok-tag">${m[1]}</span>${attrs}<span class="tok-tag">${m[3]}</span>`;
  }

  function highlightCode(raw) {
    return esc(raw).replace(
      /(&lt;!--[\s\S]*?--&gt;|&lt;\/?[a-zA-Z!][\s\S]*?&gt;)/g,
      (m) => (m.startsWith("&lt;!--") ? `<span class="tok-comment">${m}</span>` : colorTag(m))
    );
  }

  function formatText(text) {
    const raw = String(text);
    const re = /(<!--[\s\S]*?-->|<\/?[a-zA-Z!][^>]*>|\bmailto:[a-zA-Z0-9.@_-]+|\b[a-zA-Z_-]+="[^"]*")/g;
    let out = "";
    let pos = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      out += esc(raw.slice(pos, m.index));
      out += `<code class="inline-code">${highlightCode(m[0])}</code>`;
      pos = re.lastIndex;
    }
    out += esc(raw.slice(pos));
    return out;
  }

  function getQuestions() {
    let p1 = [];
    let p2 = [];

    if (state.mode === "all") {
      p1 = EXAM_DATA.part1.slice();
      p2 = EXAM_DATA.part2.slice();
    } else if (state.mode === "mock") {
      const s1 = new Set(state.mockIdsP1);
      const s2 = new Set(state.mockIdsP2);
      p1 = EXAM_DATA.part1.filter((q) => s1.has(q.id));
      p2 = EXAM_DATA.part2.filter((q) => s2.has(q.id));
    } else if (state.mode === "part1") {
      p1 = EXAM_DATA.part1.slice();
    } else if (state.mode === "part2") {
      p2 = EXAM_DATA.part2.slice();
    }

    if (state.mode !== "mock" && state.levelFilter !== "ALL") {
      p1 = p1.filter((q) => q.level === state.levelFilter);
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
    levelSelect.value = state.levelFilter;
    wrongOnlyCheck.checked = state.wrongOnly;

    levelGroup.classList.toggle("hidden", state.mode === "mock" || state.mode === "part2");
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
      bar.innerHTML = `<h2>Phần I. Trắc nghiệm nhiều lựa chọn</h2><span>${p1.length} câu</span>`;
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
          const prefix = answered
            ? `Sai (bạn chọn ${LETTERS[pickedDisp]} — đáp án đúng là ${LETTERS[correctDisp]})`
            : `Chưa làm (đáp án đúng là ${LETTERS[correctDisp]})`;
          explainHtml = `<div class="explain ${answered ? "" : "is-skip"}"><strong>${prefix}:</strong> ${formatText(q.explanation)}</div>`;
        }

        card.innerHTML = `
          <div class="q-head">
            <div class="q-info">
              <span class="q-num">Câu ${num}</span>
              <span class="tag">${q.level}</span>
              ${statusHtml}
            </div>
            <button type="button" class="flag-btn ${flagged ? "flagged" : ""}">${flagged ? "Đã đánh dấu" : "Đánh dấu"}</button>
          </div>
          <div class="q-text">${formatText(q.question)}</div>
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
                    <span class="opt-body">${formatText(q.options[origIdx])}${note}</span>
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
          <div class="q-text">${formatText(q.stem)}</div>
          ${q.code ? `<pre class="q-code"><code>${highlightCode(q.code)}</code></pre>` : ""}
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
                    if (hasVal) rowCls += " wrong";
                    const ansText = it.answer ? "Đúng" : "Sai";
                    note = hasVal
                      ? `<span class="opt-note err">(Sai — Đáp án: ${ansText})</span>`
                      : `<span class="opt-note">(Chưa chọn — Đáp án: ${ansText})</span>`;
                    if (it.explain) {
                      explainLine = `<div class="tf-explain"><strong>Lý do:</strong> ${formatText(it.explain)}</div>`;
                    }
                  }
                }
                return `
                  <div class="${rowCls}">
                    <div>
                      <strong>${it.label})</strong> ${formatText(it.text)}${note}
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
      listEl.innerHTML = `<div class="q-card">Không có câu hỏi nào phù hợp với bộ lọc.</div>`;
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
    document.getElementById("result-subtitle").textContent =
      state.mode === "mock"
        ? "Tính điểm theo thang chuẩn (6đ Trắc nghiệm + 4đ Đúng/Sai)."
        : "Đã chấm xong các câu hỏi đang hiển thị.";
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

  btnTheme.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  modeSelect.addEventListener("change", () => {
    const nextMode = modeSelect.value;
    if (
      !state.submitted &&
      (Object.keys(state.answersP1).length > 0 || Object.keys(state.answersP2).length > 0) &&
      !confirm("Đổi chế độ sẽ làm mới bài đang làm. Tiếp tục?")
    ) {
      modeSelect.value = state.mode;
      return;
    }
    state = newState(nextMode, state);
    saveState();
    render();
    startTimer();
  });

  levelSelect.addEventListener("change", () => {
    state.levelFilter = levelSelect.value;
    saveState();
    render();
  });

  wrongOnlyCheck.addEventListener("change", () => {
    state.wrongOnly = wrongOnlyCheck.checked;
    saveState();
    render();
  });

  btnNewMock.addEventListener("click", () => {
    if (!confirm("Tạo đề thi thử mới?")) return;
    state = newState("mock", state);
    saveState();
    render();
    startTimer();
  });

  btnSubmit.addEventListener("click", () => submitExam(false));

  btnReset.addEventListener("click", () => {
    if (!confirm("Làm lại từ đầu?")) return;
    state = newState(state.mode, state);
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

  function applySidebar(show) {
    sidebarEl.classList.toggle("hidden", !show);
    mainGrid.classList.toggle("sidebar-hidden", !show);
    btnSidebar.textContent = show ? "Ẩn danh sách" : "Danh sách câu";
    try {
      localStorage.setItem(SIDEBAR_KEY, show ? "1" : "0");
    } catch (e) {}
  }

  btnSidebar.addEventListener("click", () => {
    const isHidden = sidebarEl.classList.contains("hidden");
    applySidebar(isHidden);
  });

  applySidebar(localStorage.getItem(SIDEBAR_KEY) === "1");
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  render();
  startTimer();
})();
