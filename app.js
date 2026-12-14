(function () {
  const STORAGE_KEY = "tin12_hk1_exam_state_v1";
  const MOCK_DURATION_SEC = 45 * 60;
  const LETTERS = ["A", "B", "C", "D"];

  // Elements
  const modeSelect = document.getElementById("mode-select");
  const levelSelect = document.getElementById("level-select");
  const levelFilterGroup = document.getElementById("level-filter-group");
  const instantModeCheckbox = document.getElementById("instant-mode");
  const wrongOnlyLabel = document.getElementById("wrong-only-label");
  const wrongOnlyToggle = document.getElementById("wrong-only-toggle");
  const btnNewMock = document.getElementById("btn-new-mock");
  const btnSubmit = document.getElementById("btn-submit");
  const btnReset = document.getElementById("btn-reset");
  const timerBox = document.querySelector(".timer-box");
  const timerDisplay = document.getElementById("timer-display");
  const questionsContainer = document.getElementById("questions-container");
  const navPart1Wrap = document.getElementById("nav-part1-wrap");
  const navPart2Wrap = document.getElementById("nav-part2-wrap");
  const navPart1 = document.getElementById("nav-part1");
  const navPart2 = document.getElementById("nav-part2");
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");
  const resultBanner = document.getElementById("result-banner");
  const btnScrollTop = document.getElementById("btn-scroll-top");

  let timerInterval = null;

  let state = loadState() || createInitialState("all");

  function createInitialState(mode) {
    return {
      mode: mode,
      levelFilter: "ALL",
      instantMode: false,
      wrongOnly: false,
      submitted: false,
      elapsedSec: 0,
      mockIdsP1: pickRandomIds(EXAM_DATA.part1, 24),
      mockIdsP2: pickRandomIds(EXAM_DATA.part2, 4),
      answersP1: {}, // { [id]: 0..3 }
      answersP2: {}, // { [id]: { a: bool, b: bool, c: bool, d: bool } }
      flagged: {}    // { "p1-1": true, "p2-3": true }
    };
  }

  function pickRandomIds(arr, count) {
    const copy = arr.map((q) => q.id);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count).sort((a, b) => a - b);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(text) {
    const raw = String(text);
    const tokenRegex = /(<!--[\s\S]*?-->|<\/?[a-zA-Z!][^>]*>|\bmailto:[a-zA-Z0-9.@_-]+|\b[a-zA-Z_-]+="[^"]*")/g;
    let out = "";
    let lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(raw)) !== null) {
      out += escapeHtml(raw.slice(lastIndex, match.index));
      out += `<code class="inline-code">${escapeHtml(match[0])}</code>`;
      lastIndex = tokenRegex.lastIndex;
    }
    out += escapeHtml(raw.slice(lastIndex));
    return out;
  }

  function getActiveQuestions() {
    let p1 = [];
    let p2 = [];

    if (state.mode === "all") {
      p1 = EXAM_DATA.part1;
      p2 = EXAM_DATA.part2;
    } else if (state.mode === "mock") {
      const p1Set = new Set(state.mockIdsP1);
      const p2Set = new Set(state.mockIdsP2);
      p1 = EXAM_DATA.part1.filter((q) => p1Set.has(q.id));
      p2 = EXAM_DATA.part2.filter((q) => p2Set.has(q.id));
    } else if (state.mode === "part1") {
      p1 = EXAM_DATA.part1;
    } else if (state.mode === "part2") {
      p2 = EXAM_DATA.part2;
    }

    if (state.mode !== "mock" && state.levelFilter !== "ALL") {
      p1 = p1.filter((q) => q.level === state.levelFilter);
    }

    return { p1, p2 };
  }

  function isP1Correct(q) {
    return state.answersP1[q.id] === q.answer;
  }

  function countP2CorrectItems(q) {
    const ans = state.answersP2[q.id] || {};
    let count = 0;
    q.items.forEach((item) => {
      if (ans[item.label] === item.answer) count++;
    });
    return count;
  }

  function isP2AllAnswered(q) {
    const ans = state.answersP2[q.id] || {};
    return q.items.every((item) => typeof ans[item.label] === "boolean");
  }

  function getP2QuestionPoints(correctCount) {
    if (correctCount === 1) return 0.1;
    if (correctCount === 2) return 0.25;
    if (correctCount === 3) return 0.5;
    if (correctCount === 4) return 1.0;
    return 0;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    if (state.submitted) return;
    timerInterval = setInterval(() => {
      state.elapsedSec++;
      if (state.mode === "mock" && state.elapsedSec >= MOCK_DURATION_SEC) {
        state.elapsedSec = MOCK_DURATION_SEC;
        updateTimerUI();
        submitExam(true);
        return;
      }
      updateTimerUI();
      if (state.elapsedSec % 5 === 0) saveState();
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerUI() {
    if (state.mode === "mock") {
      const rem = Math.max(0, MOCK_DURATION_SEC - state.elapsedSec);
      timerDisplay.textContent = formatTime(rem);
      timerBox.classList.toggle("warning", rem <= 300 && !state.submitted);
    } else {
      timerDisplay.textContent = formatTime(state.elapsedSec);
      timerBox.classList.remove("warning");
    }
  }

  function renderAll() {
    modeSelect.value = state.mode;
    levelSelect.value = state.levelFilter;
    instantModeCheckbox.checked = state.instantMode;
    wrongOnlyToggle.checked = state.wrongOnly;

    levelFilterGroup.classList.toggle(
      "hidden",
      state.mode === "mock" || state.mode === "part2"
    );
    btnNewMock.classList.toggle("hidden", state.mode !== "mock");
    wrongOnlyLabel.classList.toggle("hidden", !state.submitted);
    btnSubmit.disabled = state.submitted;
    btnSubmit.textContent = state.submitted ? "Đã nộp bài" : "Nộp bài";

    const { p1, p2 } = getActiveQuestions();
    renderQuestions(p1, p2);
    renderNavigator(p1, p2);
    updateProgress(p1, p2);
    renderResultBanner(p1, p2);
  }

  function renderQuestions(p1, p2) {
    questionsContainer.innerHTML = "";

    if (p1.length > 0) {
      const head1 = document.createElement("div");
      head1.className = "section-heading";
      head1.innerHTML = `<h2>PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN</h2><span>${p1.length} câu</span>`;
      questionsContainer.appendChild(head1);

      p1.forEach((q, idx) => {
        const answered = typeof state.answersP1[q.id] === "number";
        const showFeedback = state.submitted || (state.instantMode && answered);
        const correct = isP1Correct(q);

        if (state.submitted && state.wrongOnly && correct) {
          return;
        }

        const card = document.createElement("article");
        card.className = "question-card";
        card.id = `q-p1-${q.id}`;
        if (showFeedback) {
          card.classList.add(correct ? "is-correct" : "is-wrong");
        }

        const flagKey = `p1-${q.id}`;
        const isFlagged = !!state.flagged[flagKey];
        const displayNum = state.mode === "mock" ? idx + 1 : q.id;

        card.innerHTML = `
          <div class="q-header">
            <div class="q-meta">
              <span class="q-num">Câu ${displayNum}</span>
              <span class="badge badge-${q.level}">${q.level}</span>
            </div>
            <button type="button" class="flag-btn ${isFlagged ? "flagged" : ""}" data-flag="${flagKey}">
              ${isFlagged ? "★ Đã đánh dấu" : "☆ Đánh dấu"}
            </button>
          </div>
          <div class="q-text">${formatInlineCode(q.question)}</div>
          <div class="options-list">
            ${q.options
              .map((opt, optIdx) => {
                const isSelected = state.answersP1[q.id] === optIdx;
                let cls = "option-item";
                if (isSelected) cls += " selected";
                if (showFeedback) {
                  if (optIdx === q.answer) cls += " correct";
                  else if (isSelected && optIdx !== q.answer) cls += " wrong";
                }
                return `
                  <label class="${cls}">
                    <input type="radio" name="p1-${q.id}" value="${optIdx}" ${
                      isSelected ? "checked" : ""
                    } ${state.submitted ? "disabled" : ""}>
                    <span class="option-letter">${LETTERS[optIdx]}.</span>
                    <span>${formatInlineCode(opt)}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
          ${
            showFeedback && q.explanation
              ? `<div class="explanation-box"><strong>Đáp án ${LETTERS[q.answer]}:</strong> ${formatInlineCode(q.explanation)}</div>`
              : ""
          }
        `;

        card.querySelectorAll(`input[name="p1-${q.id}"]`).forEach((input) => {
          input.addEventListener("change", () => {
            if (state.submitted) return;
            state.answersP1[q.id] = Number(input.value);
            saveState();
            renderAll();
          });
        });

        card.querySelector(".flag-btn").addEventListener("click", () => {
          state.flagged[flagKey] = !state.flagged[flagKey];
          saveState();
          renderAll();
        });

        questionsContainer.appendChild(card);
      });
    }

    if (p2.length > 0) {
      const head2 = document.createElement("div");
      head2.className = "section-heading";
      head2.innerHTML = `<h2>PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI</h2><span>${p2.length} câu (${p2.length * 4} ý)</span>`;
      questionsContainer.appendChild(head2);

      p2.forEach((q, idx) => {
        const ans = state.answersP2[q.id] || {};
        const correctCount = countP2CorrectItems(q);

        if (state.submitted && state.wrongOnly && correctCount === 4) {
          return;
        }

        const card = document.createElement("article");
        card.className = "question-card";
        card.id = `q-p2-${q.id}`;
        if (state.submitted) {
          card.classList.add(correctCount === 4 ? "is-correct" : "is-wrong");
        }

        const flagKey = `p2-${q.id}`;
        const isFlagged = !!state.flagged[flagKey];
        const displayNum = state.mode === "mock" ? idx + 1 : q.id;

        card.innerHTML = `
          <div class="q-header">
            <div class="q-meta">
              <span class="q-num">Câu ${displayNum}</span>
              <span class="badge badge-TH">Đúng / Sai</span>
            </div>
            <button type="button" class="flag-btn ${isFlagged ? "flagged" : ""}" data-flag="${flagKey}">
              ${isFlagged ? "★ Đã đánh dấu" : "☆ Đánh dấu"}
            </button>
          </div>
          <div class="q-text">${formatInlineCode(q.stem)}</div>
          ${q.code ? `<pre class="q-code"><code>${escapeHtml(q.code)}</code></pre>` : ""}
          <div class="tf-list">
            ${q.items
              .map((item) => {
                const userVal = ans[item.label];
                const hasVal = typeof userVal === "boolean";
                const showRowFeedback = state.submitted || (state.instantMode && hasVal);
                let rowCls = "tf-row";
                if (showRowFeedback) {
                  rowCls += userVal === item.answer ? " correct" : " wrong";
                }
                return `
                  <div class="${rowCls}">
                    <div class="tf-text">
                      <strong>${item.label})</strong> ${formatInlineCode(item.text)}
                      ${
                        showRowFeedback
                          ? ` <span style="font-weight:700;color:${
                              userVal === item.answer ? "var(--success)" : "var(--danger)"
                            }">(${item.answer ? "Đúng" : "Sai"})</span>`
                          : ""
                      }
                    </div>
                    <div class="tf-actions">
                      <button type="button" class="tf-btn ${
                        userVal === true ? "active-true" : ""
                      }" data-item="${item.label}" data-val="true" ${
                  state.submitted ? "disabled" : ""
                }>Đúng</button>
                      <button type="button" class="tf-btn ${
                        userVal === false ? "active-false" : ""
                      }" data-item="${item.label}" data-val="false" ${
                  state.submitted ? "disabled" : ""
                }>Sai</button>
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
            renderAll();
          });
        });

        card.querySelector(".flag-btn").addEventListener("click", () => {
          state.flagged[flagKey] = !state.flagged[flagKey];
          saveState();
          renderAll();
        });

        questionsContainer.appendChild(card);
      });
    }

    if (questionsContainer.children.length === 0) {
      questionsContainer.innerHTML = `<div class="question-card"><p style="margin:0;text-align:center;color:var(--text-muted)">Không có câu hỏi nào khớp bộ lọc hiện tại.</p></div>`;
    }
  }

  function renderNavigator(p1, p2) {
    navPart1Wrap.classList.toggle("hidden", p1.length === 0);
    navPart2Wrap.classList.toggle("hidden", p2.length === 0);

    navPart1.innerHTML = "";
    p1.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.textContent = state.mode === "mock" ? idx + 1 : q.id;

      const answered = typeof state.answersP1[q.id] === "number";
      const isFlagged = !!state.flagged[`p1-${q.id}`];

      if (state.submitted) {
        btn.classList.add(isP1Correct(q) ? "correct" : "wrong");
      } else if (isFlagged) {
        btn.classList.add("flagged");
      } else if (answered) {
        btn.classList.add("answered");
      }

      btn.addEventListener("click", () => {
        const el = document.getElementById(`q-p1-${q.id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      navPart1.appendChild(btn);
    });

    navPart2.innerHTML = "";
    p2.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.textContent = state.mode === "mock" ? idx + 1 : q.id;

      const answered = isP2AllAnswered(q);
      const isFlagged = !!state.flagged[`p2-${q.id}`];

      if (state.submitted) {
        btn.classList.add(countP2CorrectItems(q) === 4 ? "correct" : "wrong");
      } else if (isFlagged) {
        btn.classList.add("flagged");
      } else if (answered) {
        btn.classList.add("answered");
      }

      btn.addEventListener("click", () => {
        const el = document.getElementById(`q-p2-${q.id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      navPart2.appendChild(btn);
    });
  }

  function updateProgress(p1, p2) {
    const total = p1.length + p2.length;
    let done = 0;
    p1.forEach((q) => {
      if (typeof state.answersP1[q.id] === "number") done++;
    });
    p2.forEach((q) => {
      if (isP2AllAnswered(q)) done++;
    });
    progressText.textContent = `${done}/${total} đã làm`;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }

  function renderResultBanner(p1, p2) {
    if (!state.submitted) {
      resultBanner.classList.add("hidden");
      return;
    }

    resultBanner.classList.remove("hidden");

    const p1Correct = p1.filter((q) => isP1Correct(q)).length;
    let p2ItemsCorrect = 0;
    let p2RawPoints = 0;
    p2.forEach((q) => {
      const c = countP2CorrectItems(q);
      p2ItemsCorrect += c;
      p2RawPoints += getP2QuestionPoints(c);
    });

    let total10 = 0;
    let p1Pts = 0;
    let p2Pts = 0;

    if (p1.length > 0 && p2.length > 0) {
      // Quy đổi chuẩn: Phần I chiếm 6.0đ (nếu đề mock 24 câu thì 0.25/câu), Phần II chiếm 4.0đ
      p1Pts = (p1Correct / p1.length) * 6.0;
      p2Pts = (p2RawPoints / p2.length) * 4.0;
      total10 = p1Pts + p2Pts;
    } else if (p1.length > 0) {
      p1Pts = (p1Correct / p1.length) * 10.0;
      total10 = p1Pts;
    } else if (p2.length > 0) {
      p2Pts = (p2RawPoints / p2.length) * 10.0;
      total10 = p2Pts;
    }

    document.getElementById("score-total").textContent = total10.toFixed(2);
    document.getElementById("stat-p1").textContent = `${p1Correct} / ${p1.length} câu`;
    document.getElementById("stat-p1-pts").textContent = `${p1Pts.toFixed(2)} điểm`;
    document.getElementById("stat-p2").textContent = `${p2ItemsCorrect} / ${p2.length * 4} ý`;
    document.getElementById("stat-p2-pts").textContent = `${p2Pts.toFixed(2)} điểm`;
    document.getElementById("stat-time").textContent = formatTime(state.elapsedSec);

    const totalQ = p1.length + p2.length;
    const answeredQ =
      p1.filter((q) => typeof state.answersP1[q.id] === "number").length +
      p2.filter((q) => isP2AllAnswered(q)).length;
    document.getElementById("stat-progress").textContent = `Đã làm ${answeredQ}/${totalQ} câu`;
    document.getElementById("result-subtitle").textContent =
      state.mode === "mock"
        ? "Chấm theo thang điểm chuẩn Bộ GD&ĐT (6.0đ Trắc nghiệm + 4.0đ Đúng/Sai)."
        : "Đã chấm xong toàn bộ câu hỏi đang hiển thị.";
  }

  function submitExam(auto = false) {
    if (state.submitted) return;
    if (!auto) {
      const { p1, p2 } = getActiveQuestions();
      const total = p1.length + p2.length;
      const done =
        p1.filter((q) => typeof state.answersP1[q.id] === "number").length +
        p2.filter((q) => isP2AllAnswered(q)).length;
      if (done < total) {
        const ok = confirm(
          `Bạn mới hoàn thành ${done}/${total} câu. Bạn có chắc muốn nộp bài ngay không?`
        );
        if (!ok) return;
      }
    }
    state.submitted = true;
    stopTimer();
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Event listeners
  modeSelect.addEventListener("change", () => {
    const newMode = modeSelect.value;
    if (
      !state.submitted &&
      (Object.keys(state.answersP1).length > 0 || Object.keys(state.answersP2).length > 0)
    ) {
      if (!confirm("Đổi chế độ sẽ làm mới bài làm hiện tại. Tiếp tục?")) {
        modeSelect.value = state.mode;
        return;
      }
    }
    state = createInitialState(newMode);
    saveState();
    renderAll();
    startTimer();
  });

  levelSelect.addEventListener("change", () => {
    state.levelFilter = levelSelect.value;
    saveState();
    renderAll();
  });

  instantModeCheckbox.addEventListener("change", () => {
    state.instantMode = instantModeCheckbox.checked;
    saveState();
    renderAll();
  });

  wrongOnlyToggle.addEventListener("change", () => {
    state.wrongOnly = wrongOnlyToggle.checked;
    saveState();
    renderAll();
  });

  btnNewMock.addEventListener("click", () => {
    if (!confirm("Tạo một đề thi thử ngẫu nhiên mới?")) return;
    state = createInitialState("mock");
    saveState();
    renderAll();
    startTimer();
  });

  btnSubmit.addEventListener("click", () => submitExam(false));

  btnReset.addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ bài làm hiện tại và làm lại từ đầu?")) return;
    const currentMode = state.mode;
    state = createInitialState(currentMode);
    saveState();
    renderAll();
    startTimer();
  });

  window.addEventListener("scroll", () => {
    btnScrollTop.classList.toggle("hidden", window.scrollY < 400);
  });

  btnScrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Init
  renderAll();
  startTimer();
})();
