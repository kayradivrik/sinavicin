(() => {
  const LETTERS = ["A", "B", "C", "D", "E"];
  const STORAGE_KEY = "guvenlik_sinav_state_v1";

  let saved = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { theme: "dark", solvedIds: [], wrongIds: [] };
  }
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }

  let timerHandle = null;
  let session = {
    mode: "topic", // "topic" | "wrong" | "exam"
    topicId: "all",
    questions: [],
    index: 0,
    ok: 0,
    bad: 0,
    sessionWrongIds: [],
    answered: false,
    examAnswers: {}, // { qIndex: chosenIdx }
    secondsLeft: 0
  };

  const $ = (id) => document.getElementById(id);
  const screenHome = $("screen-home");
  const screenQuiz = $("screen-quiz");
  const screenResult = $("screen-result");
  const homeBtn = $("home-btn");
  const topbarTitle = $("topbar-title");
  const themeToggle = $("theme-toggle");
  const themeColorMeta = $("theme-color-meta");

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    themeColorMeta.setAttribute("content", theme === "dark" ? "#0b1120" : "#ffffff");
    saved.theme = theme;
    saveState();
  }

  themeToggle.addEventListener("click", () => {
    applyTheme(saved.theme === "dark" ? "light" : "dark");
  });

  function showScreen(name) {
    if (name !== "quiz") stopTimer();
    screenHome.classList.toggle("hidden", name !== "home");
    screenQuiz.classList.toggle("hidden", name !== "quiz");
    screenResult.classList.toggle("hidden", name !== "result");
    homeBtn.classList.toggle("hidden", name === "home");
    if (name === "home") {
      topbarTitle.textContent = "Güvenlik Sınav";
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  homeBtn.addEventListener("click", () => {
    if (session.mode === "exam" && !screenQuiz.classList.contains("hidden")) {
      if (!confirm("Deneme sınavından çıkmak istediğine emin misin?")) return;
    }
    showScreen("home");
  });

  function renderHome() {
    $("stat-total").textContent = QUESTIONS.length;
    $("stat-solved").textContent = saved.solvedIds.length;
    $("stat-wrong").textContent = saved.wrongIds.length;
    $("wrong-count-badge").textContent = saved.wrongIds.length;
    $("btn-retry-wrong").disabled = saved.wrongIds.length === 0;

    const topicList = $("topic-list");
    topicList.innerHTML = "";
    TOPICS.forEach((t) => {
      const count =
        t.id === "all"
          ? QUESTIONS.length
          : QUESTIONS.filter((q) => q.topic === t.id).length;

      const btn = document.createElement("button");
      btn.className = "topic-btn";
      btn.innerHTML = `<span>${t.name}</span><span class="count-pill">${count} soru</span>`;
      btn.addEventListener("click", () => startTopicQuiz(t.id));
      topicList.appendChild(btn);
    });
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startTopicQuiz(topicId) {
    let list =
      topicId === "all"
        ? [...QUESTIONS]
        : QUESTIONS.filter((q) => q.topic === topicId);

    if ($("chk-shuffle").checked) list = shuffle(list);

    const topicObj = TOPICS.find((t) => t.id === topicId);
    topbarTitle.textContent = topicObj ? topicObj.short : "Sınav";

    session = {
      mode: "topic",
      topicId,
      questions: list,
      index: 0,
      ok: 0,
      bad: 0,
      sessionWrongIds: [],
      answered: false,
      examAnswers: {},
      secondsLeft: 0
    };
    showScreen("quiz");
    renderQuestion();
  }

  function startWrongQuiz(specificIds = null) {
    const ids = specificIds || saved.wrongIds;
    let list = QUESTIONS.filter((q) => ids.includes(q.id));
    if (list.length === 0) return;
    if ($("chk-shuffle").checked) list = shuffle(list);

    topbarTitle.textContent = "Yanlışları Tekrar";
    session = {
      mode: "wrong",
      topicId: "wrong",
      questions: list,
      index: 0,
      ok: 0,
      bad: 0,
      sessionWrongIds: [],
      answered: false,
      examAnswers: {},
      secondsLeft: 0
    };
    showScreen("quiz");
    renderQuestion();
  }

  function startExamMode() {
    const list = shuffle(QUESTIONS).slice(0, 25);
    topbarTitle.textContent = "Deneme Sınavı";
    session = {
      mode: "exam",
      topicId: "exam",
      questions: list,
      index: 0,
      ok: 0,
      bad: 0,
      sessionWrongIds: [],
      answered: false,
      examAnswers: {},
      secondsLeft: 25 * 60
    };
    showScreen("quiz");
    updateTimerDisplay();
    stopTimer();
    timerHandle = setInterval(() => {
      session.secondsLeft--;
      updateTimerDisplay();
      if (session.secondsLeft <= 0) {
        stopTimer();
        finishExam();
      }
    }, 1000);
    renderQuestion();
  }

  function updateTimerDisplay() {
    const m = Math.floor(session.secondsLeft / 60);
    const s = session.secondsLeft % 60;
    $("quiz-timer").textContent = `⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuestion() {
    const q = session.questions[session.index];
    const isExam = session.mode === "exam";
    session.answered = false;

    const total = session.questions.length;
    $("quiz-progress-text").textContent = `${session.index + 1} / ${total}`;
    $("quiz-progress-bar").style.width = `${((session.index + 1) / total) * 100}%`;

    $("quiz-timer").classList.toggle("hidden", !isExam);
    $("quiz-score-wrap").classList.toggle("hidden", isExam);
    $("q-ok").textContent = session.ok;
    $("q-bad").textContent = session.bad;

    const topicObj = TOPICS.find((t) => t.id === q.topic);
    $("quiz-topic-pill").textContent = topicObj ? topicObj.short : q.topic;
    $("question-text").textContent = q.q;

    const optionsList = $("options-list");
    optionsList.innerHTML = "";

    const prevChoice = session.examAnswers[session.index];

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (isExam && prevChoice === idx) btn.classList.add("selected");
      btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => selectOption(idx));
      optionsList.appendChild(btn);
    });

    $("explanation-box").classList.add("hidden");

    if (isExam) {
      $("btn-prev").classList.toggle("hidden", session.index === 0);
      $("btn-next").classList.remove("hidden");
      $("btn-next").textContent =
        session.index === total - 1 ? "Sınavı Bitir ✓" : "Sonraki →";
    } else {
      $("btn-prev").classList.add("hidden");
      $("btn-next").classList.add("hidden");
      $("btn-next").textContent =
        session.index === total - 1 ? "Sonucu Gör →" : "Sonraki Soru →";
    }
  }

  function selectOption(chosenIdx) {
    const q = session.questions[session.index];
    const buttons = $("options-list").querySelectorAll(".option-btn");

    if (session.mode === "exam") {
      session.examAnswers[session.index] = chosenIdx;
      buttons.forEach((b, idx) => b.classList.toggle("selected", idx === chosenIdx));
      return;
    }

    if (session.answered) return;
    session.answered = true;

    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.answer) b.classList.add("correct");
      if (idx === chosenIdx && chosenIdx !== q.answer) b.classList.add("wrong");
    });

    if (chosenIdx === q.answer) {
      session.ok++;
      if (!saved.solvedIds.includes(q.id)) saved.solvedIds.push(q.id);
      saved.wrongIds = saved.wrongIds.filter((id) => id !== q.id);
    } else {
      session.bad++;
      session.sessionWrongIds.push(q.id);
      if (!saved.wrongIds.includes(q.id)) saved.wrongIds.push(q.id);
    }

    saveState();
    $("q-ok").textContent = session.ok;
    $("q-bad").textContent = session.bad;

    if (q.exp) {
      $("explanation-text").textContent = q.exp;
      $("explanation-box").classList.remove("hidden");
    }
    $("btn-next").classList.remove("hidden");
  }

  function finishExam() {
    stopTimer();
    session.ok = 0;
    session.bad = 0;
    session.sessionWrongIds = [];

    session.questions.forEach((q, idx) => {
      const chosen = session.examAnswers[idx];
      if (chosen === q.answer) {
        session.ok++;
        if (!saved.solvedIds.includes(q.id)) saved.solvedIds.push(q.id);
        saved.wrongIds = saved.wrongIds.filter((id) => id !== q.id);
      } else {
        session.bad++;
        session.sessionWrongIds.push(q.id);
        if (!saved.wrongIds.includes(q.id)) saved.wrongIds.push(q.id);
      }
    });
    saveState();
    showResult();
  }

  $("btn-prev").addEventListener("click", () => {
    if (session.index > 0) {
      session.index--;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $("btn-next").addEventListener("click", () => {
    if (session.index < session.questions.length - 1) {
      session.index++;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      if (session.mode === "exam") finishExam();
      else showResult();
    }
  });

  function showResult() {
    const total = session.questions.length;
    const pct = Math.round((session.ok / total) * 100);
    $("result-percent").textContent = `%${pct}`;
    $("result-detail").textContent = `${session.ok} Doğru, ${session.bad} Yanlış/Boş (Toplam ${total} soru)`;
    $("result-emoji").textContent = pct >= 85 ? "🏆" : pct >= 60 ? "💪" : "📚";
    $("result-title").textContent =
      pct >= 85 ? "Sınava Hazırsın!" : pct >= 60 ? "Gayet İyi Gidiyor!" : "Yanlışları Tekrar Et!";

    const retryBtn = $("btn-result-retry-wrong");
    if (session.sessionWrongIds.length > 0) {
      retryBtn.classList.remove("hidden");
      retryBtn.textContent = `🔁 Bu Testteki Yanlışları Tekrar Çöz (${session.sessionWrongIds.length})`;
    } else {
      retryBtn.classList.add("hidden");
    }

    showScreen("result");
  }

  $("btn-exam-mode").addEventListener("click", () => startExamMode());
  $("btn-retry-wrong").addEventListener("click", () => startWrongQuiz());
  $("btn-result-retry-wrong").addEventListener("click", () =>
    startWrongQuiz(session.sessionWrongIds)
  );
  $("btn-result-restart").addEventListener("click", () => {
    if (session.mode === "wrong") startWrongQuiz();
    else if (session.mode === "exam") startExamMode();
    else startTopicQuiz(session.topicId);
  });
  $("btn-result-home").addEventListener("click", () => showScreen("home"));

  $("btn-reset").addEventListener("click", () => {
    if (confirm("Tüm doğru/yanlış kayıtların sıfırlansın mı?")) {
      saved.solvedIds = [];
      saved.wrongIds = [];
      saveState();
      renderHome();
    }
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  applyTheme(saved.theme || "dark");
  showScreen("home");
})();
