(() => {
  const LETTERS = ["A", "B", "C", "D", "E"];
  const STORAGE_KEY = "guvenlik_sinav_state_v1";

  let saved = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.bookmarks) parsed.bookmarks = [];
        if (!parsed.doneLabs) parsed.doneLabs = [];
        return parsed;
      }
    } catch {}
    return { theme: "dark", solvedIds: [], wrongIds: [], bookmarks: [], doneLabs: [] };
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
    streak: 0,
    examAnswers: {}, // { qIndex: chosenIdx }
    secondsLeft: 0
  };

  const $ = (id) => document.getElementById(id);
  const screenHome = $("screen-home");
  const screenQuiz = $("screen-quiz");
  const screenResult = $("screen-result");
  const screenCisco = $("screen-cisco");
  const screenStudy = $("screen-study");
  const screenFlash = $("screen-flash");
  const screenSubnet = $("screen-subnet");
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
    screenCisco.classList.toggle("hidden", name !== "cisco");
    screenStudy.classList.toggle("hidden", name !== "study");
    if (screenFlash) screenFlash.classList.toggle("hidden", name !== "flash");
    if (screenSubnet) screenSubnet.classList.toggle("hidden", name !== "subnet");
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
    $("bookmark-count-badge").textContent = saved.bookmarks.length;
    $("btn-bookmarks").disabled = saved.bookmarks.length === 0;

    const topicList = $("topic-list");
    topicList.innerHTML = "";
    TOPICS.forEach((t) => {
      const list =
        t.id === "all"
          ? QUESTIONS
          : QUESTIONS.filter((q) => q.topic === t.id);
      const count = list.length;
      const done = list.filter((q) => saved.solvedIds.includes(q.id)).length;
      const pct = count ? Math.round((done / count) * 100) : 0;

      const btn = document.createElement("button");
      btn.className = "topic-btn";
      btn.innerHTML = `
        <div class="topic-row-top">
          <span>${t.name}</span>
          <span class="count-pill">${done}/${count} · %${pct}</span>
        </div>
        <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${pct}%"></div></div>
      `;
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

    // Yıldız (Favori) & 50/50 & Seri durumu
    const isStarred = saved.bookmarks.includes(q.id);
    const starBtn = $("btn-star");
    starBtn.textContent = isStarred ? "★" : "☆";
    starBtn.classList.toggle("starred", isStarred);

    const btn5050 = $("btn-5050");
    btn5050.classList.toggle("hidden", isExam);
    btn5050.disabled = false;

    const streakEl = $("quiz-streak");
    if (!isExam && (session.streak || 0) >= 2) {
      streakEl.textContent = `🔥 ${session.streak}`;
      streakEl.classList.remove("hidden");
    } else {
      streakEl.classList.add("hidden");
    }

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
      const answeredCount = Object.keys(session.examAnswers).length;
      $("quiz-progress-text").textContent = `${session.index + 1} / ${total} (${answeredCount} cevaplı)`;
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
      const answeredCount = Object.keys(session.examAnswers).length;
      $("quiz-progress-text").textContent = `${session.index + 1} / ${session.questions.length} (${answeredCount} cevaplı)`;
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
      session.streak = (session.streak || 0) + 1;
      if (!saved.solvedIds.includes(q.id)) saved.solvedIds.push(q.id);
      saved.wrongIds = saved.wrongIds.filter((id) => id !== q.id);
    } else {
      session.bad++;
      session.streak = 0;
      session.sessionWrongIds.push(q.id);
      if (!saved.wrongIds.includes(q.id)) saved.wrongIds.push(q.id);
    }

    $("btn-5050").disabled = true;
    const streakEl = $("quiz-streak");
    if (session.streak >= 2) {
      streakEl.textContent = `🔥 ${session.streak}`;
      streakEl.classList.remove("hidden");
    } else {
      streakEl.classList.add("hidden");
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
      if (session.mode === "exam") {
        const blank = session.questions.length - Object.keys(session.examAnswers).length;
        if (blank > 0 && !confirm(`${blank} adet boş sorun var. Yine de sınavı bitirmek istiyor musun?`)) {
          return;
        }
        finishExam();
      } else {
        showResult();
      }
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
    const reviewWrap = $("result-review-wrap");
    const reviewList = $("result-review-list");
    reviewList.innerHTML = "";

    if (session.sessionWrongIds.length > 0) {
      retryBtn.classList.remove("hidden");
      retryBtn.textContent = `🔁 Bu Testteki Yanlışları Tekrar Çöz (${session.sessionWrongIds.length})`;
      reviewWrap.classList.remove("hidden");
      const wrongQs = QUESTIONS.filter((q) => session.sessionWrongIds.includes(q.id));
      wrongQs.forEach((q) => {
        const div = document.createElement("div");
        div.className = "review-item";
        div.innerHTML = `
          <div class="review-q">${q.q}</div>
          <div class="review-ans">✓ Doğru: ${LETTERS[q.answer]}) ${q.options[q.answer]}</div>
          <div class="review-exp">${q.exp || ""}</div>
        `;
        reviewList.appendChild(div);
      });
    } else {
      retryBtn.classList.add("hidden");
      reviewWrap.classList.add("hidden");
    }

    showScreen("result");
  }

  $("btn-study-mode").addEventListener("click", () => openStudyMode());
  $("btn-exam-mode").addEventListener("click", () => startExamMode());
  $("btn-cisco-lab").addEventListener("click", () => openCiscoLab());
  $("btn-retry-wrong").addEventListener("click", () => startWrongQuiz());
  $("btn-bookmarks").addEventListener("click", () => {
    if (saved.bookmarks.length === 0) return;
    let list = QUESTIONS.filter((q) => saved.bookmarks.includes(q.id));
    if ($("chk-shuffle").checked) list = shuffle(list);
    topbarTitle.textContent = "Kayıtlı Sorular";
    session = {
      mode: "topic",
      topicId: "bookmarks",
      questions: list,
      index: 0,
      ok: 0,
      bad: 0,
      streak: 0,
      sessionWrongIds: [],
      answered: false,
      examAnswers: {},
      secondsLeft: 0
    };
    showScreen("quiz");
    renderQuestion();
  });

  $("btn-weakest").addEventListener("click", () => {
    const realTopics = TOPICS.filter((t) => t.id !== "all");
    let weakest = realTopics[0];
    let minScore = Infinity;
    realTopics.forEach((t) => {
      const list = QUESTIONS.filter((q) => q.topic === t.id);
      const done = list.filter((q) => saved.solvedIds.includes(q.id)).length;
      const pct = list.length ? done / list.length : 1;
      if (pct < minScore) {
        minScore = pct;
        weakest = t;
      }
    });
    startTopicQuiz(weakest.id);
  });

  $("btn-star").addEventListener("click", () => {
    const q = session.questions[session.index];
    if (!q) return;
    if (saved.bookmarks.includes(q.id)) {
      saved.bookmarks = saved.bookmarks.filter((id) => id !== q.id);
    } else {
      saved.bookmarks.push(q.id);
    }
    saveState();
    const isStarred = saved.bookmarks.includes(q.id);
    $("btn-star").textContent = isStarred ? "★" : "☆";
    $("btn-star").classList.toggle("starred", isStarred);
  });

  $("btn-5050").addEventListener("click", () => {
    if (session.answered || session.mode === "exam") return;
    const q = session.questions[session.index];
    const wrongIndices = [0, 1, 2, 3, 4].filter((i) => i !== q.answer);
    const toEliminate = shuffle(wrongIndices).slice(0, 2);
    const buttons = $("options-list").querySelectorAll(".option-btn");
    toEliminate.forEach((idx) => {
      if (buttons[idx]) buttons[idx].classList.add("eliminated");
    });
    $("btn-5050").disabled = true;
  });

  // Klavye kısayolları (A-E / 1-5 ve Enter)
  document.addEventListener("keydown", (e) => {
    if (screenQuiz.classList.contains("hidden")) return;
    const key = e.key.toLowerCase();
    const map = { a: 0, b: 1, c: 2, d: 3, e: 4, "1": 0, "2": 1, "3": 2, "4": 3, "5": 4 };
    if (key in map) {
      const buttons = $("options-list").querySelectorAll(".option-btn");
      const btn = buttons[map[key]];
      if (btn && !btn.disabled && !btn.classList.contains("eliminated")) {
        selectOption(map[key]);
      }
    } else if (key === "enter" && !$("btn-next").classList.contains("hidden")) {
      $("btn-next").click();
    }
  });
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

  // ================= CISCO KOMUT PRATİĞİ (GERÇEKÇİ IOS CLI) =================
  const CISCO_LABS = [
    {
      id: "vlan",
      title: "1. VLAN",
      device: "Cisco 2960 Switch — VLAN & Port Atama",
      boot: "Cisco IOS Software, C2960 Software (C2960-LANBASEK9-M)\nSwitch is ready. (User EXEC Mode)",
      infoTitle: "Blok 1 · VLAN Özeti & Ping Kuralı",
      infoText: "User EXEC (>) -> Privileged (#) -> Global Config (config)# sırasıyla ilerle. Aynı VLAN'daki PC'ler ping atabilir; farklı VLAN'dakiler Router olmadan ping atamaz!",
      steps: [
        {
          prompt: "Switch>",
          task: "Adım 1/11: Kullanıcı modundan (>) Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch#",
          task: "Adım 2/11: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 3/11: Switch'in adını 'SWITCH' yap.",
          hint: "hostname SWITCH",
          match: (c) => /^(host|hostname)\s+switch$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config)#",
          task: "Adım 4/11: VLAN 10 oluştur.",
          hint: "vlan 10",
          match: (c) => /^vlan\s+10$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config-vlan)#",
          task: "Adım 5/11: VLAN 10'un adını 'VLAN10' yap.",
          hint: "name VLAN10",
          match: (c) => /^name\s+\S+$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config-vlan)#",
          task: "Adım 6/11: Bir üst moda (config)# çık.",
          hint: "exit",
          match: (c) => /^exit$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config)#",
          task: "Adım 7/11: FastEthernet 0/1 arayüzüne gir.",
          hint: "interface fastethernet 0/1",
          match: (c) => /^(int|interface)\s+(fa|fastethernet)\s*0\/1$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config-if)#",
          task: "Adım 8/11: Portu erişim (access) moduna al.",
          hint: "switchport mode access",
          match: (c) => /^(sw|switchport)\s+mode\s+(acc|access)$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config-if)#",
          task: "Adım 9/11: Portu VLAN 10'a üye yap.",
          hint: "switchport access vlan 10",
          match: (c) => /^(sw|switchport)\s+(acc|access)\s+vlan\s+10$/.test(c),
          reply: ""
        },
        {
          prompt: "SWITCH(config-if)#",
          task: "Adım 10/11: Doğrudan Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "SWITCH#",
          task: "Adım 11/11: VLAN tablosunu doğrula (show vlan brief).",
          hint: "show vlan brief",
          match: (c) => /^(sh|show)\s+vlan(\s+(br|brief))?$/.test(c),
          reply: "VLAN Name        Status    Ports\n---- ----------- --------- -----------------\n1    default     active    Fa0/2, Fa0/3...\n10   VLAN10      active    Fa0/1"
        }
      ]
    },
    {
      id: "router",
      title: "2. Router IP",
      device: "Cisco 1941 Router (R1) — Gig0/0 & Serial0/1/0",
      boot: "Cisco IOS Software, C1900 Software (C1900-UNIVERSALK9-M)\nRouter is ready. (User EXEC Mode)",
      infoTitle: "Blok 1 · Router Arayüzü (R1 Topolojisi)",
      infoText: "Router portları varsayılan olarak kapalıdır (administratively down). IP verdikten sonra 'no shutdown' yazmadan port açılmaz!",
      steps: [
        {
          prompt: "Router>",
          task: "Adım 1/11: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "Router#",
          task: "Adım 2/11: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "Router(config)#",
          task: "Adım 3/11: Router adını 'R1' yap.",
          hint: "hostname R1",
          match: (c) => /^(host|hostname)\s+r1$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config)#",
          task: "Adım 4/11: GigabitEthernet 0/0 arayüzüne gir.",
          hint: "interface gigabitethernet 0/0",
          match: (c) => /^(int|interface)\s+(g|gi|gig|gigabitethernet)\s*0\/0$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-if)#",
          task: "Adım 5/11: IP 192.168.5.1 ve maske 255.255.255.0 ata.",
          hint: "ip address 192.168.5.1 255.255.255.0",
          match: (c) => /^ip\s+(add|address)\s+192\.168\.5\.1\s+255\.255\.255\.0$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-if)#",
          task: "Adım 6/11: GigabitEthernet 0/0 portunu aç.",
          hint: "no shutdown",
          match: (c) => /^no\s+(sh|shut|shutdown)$/.test(c),
          reply: "%LINK-5-CHANGED: Interface GigabitEthernet0/0, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up"
        },
        {
          prompt: "R1(config-if)#",
          task: "Adım 7/11: Arayüzden bir üst moda çık.",
          hint: "exit",
          match: (c) => /^exit$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config)#",
          task: "Adım 8/11: Serial 0/1/0 arayüzüne gir.",
          hint: "interface serial 0/1/0",
          match: (c) => /^(int|interface)\s+(s|se|ser|serial)\s*0\/1\/0$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-if)#",
          task: "Adım 9/11: Serial porta IP 10.1.1.1 ve maske 255.255.255.252 (veya .0) ata.",
          hint: "ip address 10.1.1.1 255.255.255.252",
          match: (c) => /^ip\s+(add|address)\s+10\.1\.1\.1\s+255\.255\.255\.(252|0)$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-if)#",
          task: "Adım 10/11: Serial 0/1/0 portunu aç.",
          hint: "no shutdown",
          match: (c) => /^no\s+(sh|shut|shutdown)$/.test(c),
          reply: "%LINK-5-CHANGED: Interface Serial0/1/0, changed state to up"
        },
        {
          prompt: "R1(config-if)#",
          task: "Adım 11/11: Moddan çıkmadan 'do sh ip int br' ile arayüzleri kontrol et.",
          hint: "do sh ip int br",
          match: (c) => /^do\s+(sh|show)\s+ip\s+(int|interface)\s+(br|brief)$/.test(c),
          reply: "Interface          IP-Address   OK? Method Status Protocol\nGigabitEthernet0/0 192.168.5.1  YES manual up     up\nSerial0/1/0        10.1.1.1     YES manual up     up"
        }
      ]
    },
    {
      id: "portsec",
      title: "3. Port Sec",
      device: "Cisco 2960 Switch — Port Security & Kayıt",
      boot: "Cisco IOS Software, C2960 Software (C2960-LANBASEK9-M)\nSwitch is ready. (User EXEC Mode)",
      infoTitle: "Blok 1 · Port Security & 3 İhlal Modu",
      infoText: "Shutdown: Portu kapatır (err-disabled, varsayılan). Restrict: Trafiği keser + log/uyarı üretir. Protect: Trafiği sessizce keser, uyarı vermez.",
      steps: [
        {
          prompt: "Switch>",
          task: "Adım 1/10: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch#",
          task: "Adım 2/10: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 3/10: FastEthernet 0/1 arayüzüne gir.",
          hint: "int fa0/1",
          match: (c) => /^(int|interface)\s+(fa|fastethernet)\s*0\/1$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 4/10: Port Security öncesi portu access moduna al.",
          hint: "switchport mode access",
          match: (c) => /^(sw|switchport)\s+mode\s+(acc|access)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 5/10: Port Security özelliğini aktif et.",
          hint: "switchport port-security",
          match: (c) => /^(sw|switchport)\s+port-security$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 6/10: Maksimum MAC adresi sayısını 2 yap.",
          hint: "switchport port-security maximum 2",
          match: (c) => /^(sw|switchport)\s+port-security\s+(max|maximum)\s+2$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 7/10: Bağlanan MAC adreslerini otomatik öğren (sticky).",
          hint: "switchport port-security mac-address sticky",
          match: (c) => /^(sw|switchport)\s+port-security\s+mac-address\s+sticky$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 8/10: İhlal modunu 'shutdown' (veya restrict/protect) yap.",
          hint: "switchport port-security violation shutdown",
          match: (c) => /^(sw|switchport)\s+port-security\s+violation\s+(shutdown|restrict|protect)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 9/10: Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "Switch#",
          task: "Adım 10/11: Fa0/1 Port Security detaylarını ve ihlal sayacını gör.",
          hint: "show port-security interface fa0/1",
          match: (c) => /^(sh|show)\s+port-security(\s+(int|interface)\s+(fa|fastethernet)\s*0\/1)?$/.test(c),
          reply: "Port Security : Enabled | Port Status : Secure-up\nViolation Mode : Shutdown | Maximum MAC Addresses : 2\nSecurity Violation Count : 0"
        },
        {
          prompt: "Switch#",
          task: "Adım 11/11: Yapılandırmayı NVRAM'e kaydet (copy run start veya wr).",
          hint: "copy running-config startup-config",
          match: (c) => /^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(c),
          reply: "Destination filename [startup-config]? \nBuilding configuration...\n[OK]"
        }
      ]
    },
    {
      id: "static",
      title: "4. Static",
      device: "R1 CLI — Blok 2: Static Routing (10. Hafta)",
      boot: "Cisco IOS Software, C1900 Software — Hostname: R1\nGig0/0: 192.168.5.1/24 (up) | Se0/1/0: 10.1.1.1/24 (up)",
      infoTitle: "Blok 2 · Static Routing (C / L / S & do komutu)",
      infoText: "ip route [hedef_ağ] [maske] [next_hop]. show ip route'ta C=Connected, L=Local (/32), S=Static [1/0] görünür.",
      steps: [
        {
          prompt: "R1>",
          task: "Adım 1/7: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "R1#",
          task: "Adım 2/7: Önce mevcut yönlendirme tablosunu (C ve L) gör.",
          hint: "show ip route",
          match: (c) => /^(sh|show)\s+ip\s+route$/.test(c),
          reply: "Codes: L - local, C - connected, S - static, R - RIP, D - EIGRP\nC    10.1.1.0/24 is directly connected, Serial0/1/0\nL    10.1.1.1/32 is directly connected, Serial0/1/0\nC    192.168.5.0/24 is directly connected, GigabitEthernet0/0\nL    192.168.5.1/32 is directly connected, GigabitEthernet0/0"
        },
        {
          prompt: "R1#",
          task: "Adım 3/7: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "R1(config)#",
          task: "Adım 4/7: 192.168.10.0/24 ağına 10.1.1.2 üzerinden statik rota yaz.",
          hint: "ip route 192.168.10.0 255.255.255.0 10.1.1.2",
          match: (c) => /^ip\s+route\s+192\.168\.10\.0\s+255\.255\.255\.0\s+10\.1\.1\.2$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config)#",
          task: "Adım 5/7: Ayrıcalıklı Mod'a (#) dön (exit veya end).",
          hint: "exit",
          match: (c) => /^(exit|end)$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "R1#",
          task: "Adım 6/7: Statik rotanın (S [1/0]) eklendiğini doğrula.",
          hint: "show ip route",
          match: (c) => /^(sh|show)\s+ip\s+route$/.test(c),
          reply: "C    10.1.1.0/24 is directly connected, Serial0/1/0\nC    192.168.5.0/24 is directly connected, GigabitEthernet0/0\nS    192.168.10.0/24 [1/0] via 10.1.1.2"
        },
        {
          prompt: "R1#",
          task: "Adım 7/7: Ayarları kalıcı olarak kaydet (copy run start veya wr).",
          hint: "copy running-config startup-config",
          match: (c) => /^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(c),
          reply: "Building configuration...\n[OK]"
        }
      ]
    },
    {
      id: "rip",
      title: "5. RIP",
      device: "Router CLI — Blok 2: RIPv2 Yönlendirme",
      boot: "Cisco IOS Software, C1900 Software — RIPv2 Lab\nRouter is ready. (User EXEC Mode)",
      infoTitle: "Blok 2 · RIP (Distance-Vector · Harf: R · AD: 120)",
      infoText: "Distance-vector protokolüdür. Metrik olarak hop count (atlama sayısı) kullanır. Maksimum 15 hop destekler (16 ulaşılamazdır).",
      steps: [
        {
          prompt: "Router>",
          task: "Adım 1/8: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "Router#",
          task: "Adım 2/8: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "Router(config)#",
          task: "Adım 3/8: RIP yönlendirme protokolünü başlat.",
          hint: "router rip",
          match: (c) => /^router\s+rip$/.test(c),
          reply: ""
        },
        {
          prompt: "Router(config-router)#",
          task: "Adım 4/8: RIP versiyon 2'yi seç.",
          hint: "version 2",
          match: (c) => /^(ver|version)\s+2$/.test(c),
          reply: ""
        },
        {
          prompt: "Router(config-router)#",
          task: "Adım 5/8: 192.168.1.0 ağını RIP'e duyur.",
          hint: "network 192.168.1.0",
          match: (c) => /^(net|network)\s+192\.168\.1\.0$/.test(c),
          reply: ""
        },
        {
          prompt: "Router(config-router)#",
          task: "Adım 6/8: Otomatik özetlemeyi kapat (no auto-summary).",
          hint: "no auto-summary",
          match: (c) => /^no\s+auto(-summary)?$/.test(c),
          reply: ""
        },
        {
          prompt: "Router(config-router)#",
          task: "Adım 7/8: Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "Router#",
          task: "Adım 8/8: RIP rotasını (R [120/1]) görüntüle.",
          hint: "show ip route",
          match: (c) => /^(sh|show)\s+ip\s+route$/.test(c),
          reply: "R    192.168.2.0/24 [120/1] via 10.0.0.2, 00:00:12, Serial0/1/0"
        }
      ]
    },
    {
      id: "eigrp",
      title: "6. EIGRP",
      device: "R1 CLI — Blok 2: EIGRP + Wildcard + Show",
      boot: "Cisco IOS Software, C1900 Software — Hostname: R1\nGig0/0: 192.168.5.1/24 (up) | Se0/1/0: 10.1.1.1/30 (up)",
      infoTitle: "Blok 2 · EIGRP (DUAL · Harf: D · Metrik/AD: 90)",
      infoText: "Cisco'nun gelişmiş distance-vector protokolüdür (bant genişliği + gecikme, hızlı yakınsama). İki Router'da AS numarası aynı olmalı. show ip route'ta 'D' ve 90 görünür.",
      steps: [
        {
          prompt: "R1>",
          task: "Adım 1/10: Kullanıcı modundan (>) Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "R1#",
          task: "Adım 2/10: Küresel yapılandırma moduna geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "R1(config)#",
          task: "Adım 3/10: AS numarası 1 ile EIGRP başlat.",
          hint: "router eigrp 1",
          match: (c) => /^router\s+eigrp\s+1$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-router)#",
          task: "Adım 4/10: 192.168.5.0/24 ağını wildcard mask (0.0.0.255) ile duyur.",
          hint: "network 192.168.5.0 0.0.0.255",
          match: (c) => /^(net|network)\s+192\.168\.5\.0\s+0\.0\.0\.255$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-router)#",
          task: "Adım 5/10: Serial 10.1.1.0/30 ağını wildcard mask (0.0.0.3) ile duyur.",
          hint: "network 10.1.1.0 0.0.0.3",
          match: (c) => /^(net|network)\s+10\.1\.1\.0\s+0\.0\.0\.3$/.test(c),
          reply: "%DUAL-5-NBRCHANGE: IP-EIGRP 1: Neighbor 10.1.1.2 (Serial0/1/0) is up: new adjacency"
        },
        {
          prompt: "R1(config-router)#",
          task: "Adım 6/10: Doğrudan Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "R1#",
          task: "Adım 7/10: Yönlendirme tablosunu (D / 90) görüntüle.",
          hint: "show ip route",
          match: (c) => /^(sh|show)\s+ip\s+route$/.test(c),
          reply: "Codes: L - local, C - connected, S - static, D - EIGRP\nC    10.1.1.0/30 is directly connected, Serial0/1/0\nC    192.168.5.0/24 is directly connected, GigabitEthernet0/0\nD    192.168.10.0/24 [90/2172416] via 10.1.1.2, 00:00:08, Serial0/1/0"
        },
        {
          prompt: "R1#",
          task: "Adım 8/10: EIGRP komşuluklarını kontrol et.",
          hint: "show ip eigrp neighbors",
          match: (c) => /^(sh|show)\s+ip\s+eigrp\s+(nei|neighbors)$/.test(c),
          reply: "IP-EIGRP neighbors for process 1\nH   Address    Interface   Hold Uptime   SRTT\n0   10.1.1.2   Se0/1/0     12   00:00:15 10"
        },
        {
          prompt: "R1#",
          task: "Adım 9/10: EIGRP topoloji tablosunu incele.",
          hint: "show ip eigrp topology",
          match: (c) => /^(sh|show)\s+ip\s+eigrp\s+(top|topology)$/.test(c),
          reply: "IP-EIGRP Topology Table for AS 1\nP 192.168.10.0/24, 1 successors, FD is 2172416\n        via 10.1.1.2 (2172416/28160), Serial0/1/0"
        },
        {
          prompt: "R1#",
          task: "Adım 10/10: Yapılandırmayı NVRAM'e kaydet (copy run start veya wr).",
          hint: "copy running-config startup-config",
          match: (c) => /^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(c),
          reply: "Destination filename [startup-config]? \nBuilding configuration...\n[OK]"
        }
      ]
    },
    {
      id: "ospf",
      title: "7. OSPF",
      device: "R1 CLI — Blok 2: OSPF (Area 0 · Harf: O · AD: 110)",
      boot: "Cisco IOS Software, C1900 Software — Hostname: R1\nGig0/0: 192.168.5.1/24 (up) | Se0/1/0: 10.1.1.1/30 (up)",
      infoTitle: "Blok 2 · OSPF (Link-State · Harf: O · AD: 110)",
      infoText: "Açık standart Link-State protokolüdür (Dijkstra SPF). Metrik olarak maliyet (Cost / bant genişliği) kullanır. Tek alanlı ağlarda mutlaka 'area 0' yazılır!",
      steps: [
        {
          prompt: "R1>",
          task: "Adım 1/9: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "R1#",
          task: "Adım 2/9: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "R1(config)#",
          task: "Adım 3/9: Process ID 1 ile OSPF başlat.",
          hint: "router ospf 1",
          match: (c) => /^router\s+ospf\s+1$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-router)#",
          task: "Adım 4/9: 192.168.5.0/24 ağını wildcard (0.0.0.255) ile area 0'a ekle.",
          hint: "network 192.168.5.0 0.0.0.255 area 0",
          match: (c) => /^(net|network)\s+192\.168\.5\.0\s+0\.0\.0\.255\s+area\s+0$/.test(c),
          reply: ""
        },
        {
          prompt: "R1(config-router)#",
          task: "Adım 5/9: 10.1.1.0/30 ağını wildcard (0.0.0.3) ile area 0'a ekle.",
          hint: "network 10.1.1.0 0.0.0.3 area 0",
          match: (c) => /^(net|network)\s+10\.1\.1\.0\s+0\.0\.0\.3\s+area\s+0$/.test(c),
          reply: "%OSPF-5-ADJCHG: Process 1, Nbr 10.1.1.2 on Serial0/1/0 from LOADING to FULL, Loading Done"
        },
        {
          prompt: "R1(config-router)#",
          task: "Adım 6/9: Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "R1#",
          task: "Adım 7/9: Yönlendirme tablosunda OSPF rotasını (O [110/65]) gör.",
          hint: "show ip route",
          match: (c) => /^(sh|show)\s+ip\s+route$/.test(c),
          reply: "O    192.168.10.0/24 [110/65] via 10.1.1.2, 00:00:10, Serial0/1/0"
        },
        {
          prompt: "R1#",
          task: "Adım 8/9: OSPF komşularını kontrol et (show ip ospf neighbor).",
          hint: "show ip ospf neighbor",
          match: (c) => /^(sh|show)\s+ip\s+ospf\s+(nei|neighbor|neighbors)$/.test(c),
          reply: "Neighbor ID  Pri  State    Dead Time  Address   Interface\n10.1.1.2     0    FULL/ -  00:00:34   10.1.1.2  Serial0/1/0"
        },
        {
          prompt: "R1#",
          task: "Adım 9/9: Ayarları kaydet (wr veya copy run start).",
          hint: "wr",
          match: (c) => /^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(c),
          reply: "Building configuration...\n[OK]"
        }
      ]
    },
    {
      id: "sec",
      title: "8. Şifre/Güv",
      device: "Cisco Switch — Temel Cihaz Güvenliği (Parola & Banner)",
      boot: "Cisco IOS Software, C2960 Software — Security Lab\nSwitch is ready. (User EXEC Mode)",
      infoTitle: "Temel Switch/Router Güvenliği",
      infoText: "enable secret (MD5 şifreli), service password-encryption (açık parolaları gizler), banner motd (uyarı mesajı), line console 0 (fiziksel konsol), line vty 0 4 (uzaktan Telnet/SSH).",
      steps: [
        {
          prompt: "Switch>",
          task: "Adım 1/11: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch#",
          task: "Adım 2/11: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 3/11: Ayrıcalıklı moda MD5 şifreli 'cisco' parolası koy.",
          hint: "enable secret cisco",
          match: (c) => /^enable\s+secret\s+\S+$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 4/11: Tüm düz metin parolaları şifreleme servisini aç.",
          hint: "service password-encryption",
          match: (c) => /^service\s+password-encryption$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 5/11: Giriş uyarı mesajı (banner motd #Yetkisiz Giris Yasak#) ekle.",
          hint: "banner motd #Yetkisiz Giris Yasak#",
          match: (c) => /^banner\s+motd\s+\S.+/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 6/11: Fiziksel konsol hattına (line console 0) gir.",
          hint: "line console 0",
          match: (c) => /^line\s+(con|console)\s+0$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-line)#",
          task: "Adım 7/11: Konsol parolasını '1234' yap.",
          hint: "password 1234",
          match: (c) => /^(pass|password)\s+\S+$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-line)#",
          task: "Adım 8/11: Parola sormayı etkinleştir (login).",
          hint: "login",
          match: (c) => /^login$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-line)#",
          task: "Adım 9/11: Uzaktan erişim (Telnet/SSH) hatlarına (line vty 0 4) geç.",
          hint: "line vty 0 4",
          match: (c) => /^line\s+vty\s+0\s+(4|15)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-line)#",
          task: "Adım 10/11: Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "Switch#",
          task: "Adım 11/11: Ayarları kaydet (wr veya copy run start).",
          hint: "wr",
          match: (c) => /^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(c),
          reply: "Building configuration...\n[OK]"
        }
      ]
    },
    {
      id: "trunk",
      title: "9. Trunk",
      device: "Cisco 2960 Switch — Trunk Port (VLAN Taşıma)",
      boot: "Cisco IOS Software, C2960 Software — Trunk Lab\nSwitch is ready. (User EXEC Mode)",
      infoTitle: "Trunk Port Özeti (Switch-to-Switch)",
      infoText: "Access port tek VLAN taşır (PC bağlantısı). Trunk port ise iki Switch veya Switch-Router arasında birden fazla VLAN'ı (802.1Q etiketleme ile) taşır!",
      steps: [
        {
          prompt: "Switch>",
          task: "Adım 1/8: Ayrıcalıklı Mod'a (#) geç.",
          hint: "enable",
          match: (c) => /^(en|ena|enable)$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch#",
          task: "Adım 2/8: Küresel Yapılandırma Modu'na geç.",
          hint: "conf t",
          match: (c) => /^(conf|configure)\s+(t|terminal)$/.test(c),
          reply: "Enter configuration commands, one per line.  End with CNTL/Z."
        },
        {
          prompt: "Switch(config)#",
          task: "Adım 3/8: Diğer Switch'e bağlı FastEthernet 0/24 portuna gir.",
          hint: "int fa0/24",
          match: (c) => /^(int|interface)\s+(fa|fastethernet)\s*0\/24$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 4/8: Portu Trunk moduna al.",
          hint: "switchport mode trunk",
          match: (c) => /^(sw|switchport)\s+mode\s+trunk$/.test(c),
          reply: "%LINEPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/24, changed state to up"
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 5/8: Trunk üzerinden VLAN 10,20,30 geçişine izin ver.",
          hint: "switchport trunk allowed vlan 10,20,30",
          match: (c) => /^(sw|switchport)\s+trunk\s+allowed\s+vlan\s+10,20,30$/.test(c),
          reply: ""
        },
        {
          prompt: "Switch(config-if)#",
          task: "Adım 6/8: Ayrıcalıklı Mod'a (#) dön.",
          hint: "end",
          match: (c) => /^end$/.test(c),
          reply: "%SYS-5-CONFIG_I: Configured from console by console"
        },
        {
          prompt: "Switch#",
          task: "Adım 7/8: Trunk portlarını doğrula (show interfaces trunk).",
          hint: "show interfaces trunk",
          match: (c) => /^(sh|show)\s+(int|interfaces?)\s+trunk$/.test(c),
          reply: "Port   Mode  Encapsulation  Status    Native vlan\nFa0/24 on    802.1q         trunking  1\nVlans allowed on trunk: 10,20,30"
        },
        {
          prompt: "Switch#",
          task: "Adım 8/8: Ayarları kaydet (wr veya copy run start).",
          hint: "wr",
          match: (c) => /^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(c),
          reply: "Building configuration...\n[OK]"
        }
      ]
    },
    {
      id: "pccmd",
      title: "10. PC & ARP",
      device: "PC Command Prompt — DHCP, ARP, Ping & NAT Lab (Ekle)",
      boot: "Packet Tracer PC Command Line 1.0\nEkle Labları: ipconfig, arp -a/-d, ping & Broadcast analizi",
      infoTitle: "PC Komutları & ARP/NAT Özeti",
      infoText: "arp -a tabloyu gösterir, arp -d temizler (boşken Hedef MAC: FFFF.FFFF.FFFF broadcast!). ipconfig /renew yeni DHCP IP alır. Router'da MAC değişir, IPv4 değişmez!",
      steps: [
        {
          prompt: "C:\\>",
          task: "Adım 1/6: PC'nin IP, Maske ve Varsayılan Ağ Geçidini gör.",
          hint: "ipconfig",
          match: (c) => /^ipconfig$/.test(c),
          reply: "IPv4 Address: 192.168.5.126\nSubnet Mask : 255.255.255.0\nDefault Gateway: 192.168.5.1"
        },
        {
          prompt: "C:\\>",
          task: "Adım 2/6: MAC (Physical) adresi dahil tüm ağ detaylarını gör.",
          hint: "ipconfig /all",
          match: (c) => /^ipconfig\s+\/all$/.test(c),
          reply: "Physical Address: 0060.7036.2849\nDHCP Enabled: Yes | IPv4: 192.168.5.126"
        },
        {
          prompt: "C:\\>",
          task: "Adım 3/6: DHCP sunucusundan yeni IP adresi iste.",
          hint: "ipconfig /renew",
          match: (c) => /^ipconfig\s+\/renew$/.test(c),
          reply: "DHCP Request OK -> New IPv4 Address: 192.168.5.127"
        },
        {
          prompt: "C:\\>",
          task: "Adım 4/6: Mevcut ARP (IP-MAC) önbelleğini görüntüle.",
          hint: "arp -a",
          match: (c) => /^arp\s+-a$/.test(c),
          reply: "Internet Address  Physical Address  Type\n192.168.5.1       00D0.BA8E.741A    dynamic"
        },
        {
          prompt: "C:\\>",
          task: "Adım 5/6: ARP önbelleğini temizle (sonraki ping FFFF.FFFF.FFFF broadcast yollar).",
          hint: "arp -d",
          match: (c) => /^arp\s+-d$/.test(c),
          reply: "ARP cache cleared. (Sonraki istek broadcast ARP gönderecek!)"
        },
        {
          prompt: "C:\\>",
          task: "Adım 6/6: Varsayılan ağ geçidine (192.168.5.1) ping atıp doğrula.",
          hint: "ping 192.168.5.1",
          match: (c) => /^ping\s+192\.168\.5\.1$/.test(c),
          reply: "Reply from 192.168.5.1: bytes=32 time<1ms TTL=128 (4/4 Received!)"
        }
      ]
    }
  ];

  let activeLabIdx = 0;
  let activeStepIdx = 0;
  let cmdHistory = [];
  let historyPos = -1;

  function ciscoAutoComplete() {
    if (window.__ciscoSandboxActive) {
      if (window.__sandboxTab) window.__sandboxTab();
      return;
    }
    const lab = CISCO_LABS[activeLabIdx];
    if (activeStepIdx >= lab.steps.length) return;
    const target = lab.steps[activeStepIdx].hint.split(" (")[0].trim();
    const inputEl = $("cisco-input");
    const cur = inputEl.value.trim();

    if (!cur) {
      // Boşsa ilk kelimeyi tamamla
      inputEl.value = target.split(" ")[0] + " ";
      inputEl.focus();
      return;
    }

    const curTokens = cur.toLowerCase().split(/\s+/);
    const targetTokens = target.split(/\s+/);
    const lastIdx = curTokens.length - 1;

    if (lastIdx < targetTokens.length) {
      const prefix = curTokens[lastIdx];
      const expected = targetTokens[lastIdx];
      if (expected.toLowerCase().startsWith(prefix)) {
        const completed = targetTokens.slice(0, lastIdx + 1).join(" ");
        inputEl.value = lastIdx < targetTokens.length - 1 ? completed + " " : completed;
      } else {
        // Kullanıcının yazdığı eşleşmiyorsa sonraki beklenen kelimeye kadar tamamla
        inputEl.value = targetTokens.slice(0, Math.min(curTokens.length, targetTokens.length)).join(" ");
      }
    } else {
      inputEl.value = target;
    }
    inputEl.focus();
  }

  $("btn-cisco-tab").addEventListener("click", () => ciscoAutoComplete());

  $("cisco-input").addEventListener("focus", () => {
    setTimeout(() => {
      $("cisco-form").scrollIntoView({ behavior: "smooth", block: "center" });
    }, 250);
  });

  $("cisco-input").addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      ciscoAutoComplete();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyPos > 0) {
        historyPos--;
        $("cisco-input").value = cmdHistory[historyPos];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPos < cmdHistory.length - 1) {
        historyPos++;
        $("cisco-input").value = cmdHistory[historyPos];
      } else {
        historyPos = cmdHistory.length;
        $("cisco-input").value = "";
      }
    }
  });

  // Her senaryo için o senaryoya özel akıllı mobil tuş takımı (karışık + öğretici)
  const LAB_CHIPS = {
    vlan: ["enable", "conf t", "hostname", "SWITCH", "vlan", "10", "name", "VLAN10", "int fa0/1", "switchport", "mode", "access", "show vlan brief", "exit", "end"],
    router: ["enable", "conf t", "hostname", "R1", "int g0/0", "int se0/1/0", "ip address", "192.168.5.1", "255.255.255.0", "10.1.1.1", "255.255.255.252", "no shutdown", "do sh ip int br", "exit"],
    portsec: ["enable", "conf t", "int fa0/1", "switchport", "mode access", "port-security", "maximum 2", "mac-address sticky", "violation", "shutdown", "show port-security interface fa0/1", "end", "wr"],
    static: ["enable", "conf t", "ip route", "192.168.10.0", "255.255.255.0", "10.1.1.2", "show ip route", "exit", "wr"],
    rip: ["enable", "conf t", "router rip", "version 2", "network", "192.168.1.0", "no auto-summary", "show ip route", "end"],
    eigrp: ["enable", "conf t", "router eigrp 1", "network", "192.168.5.0", "0.0.0.255", "10.1.1.0", "0.0.0.3", "show ip route", "show ip eigrp", "neighbors", "topology", "end", "wr"],
    ospf: ["enable", "conf t", "router ospf 1", "network", "192.168.5.0", "0.0.0.255", "10.1.1.0", "0.0.0.3", "area 0", "show ip route", "show ip ospf neighbor", "end", "wr"],
    sec: ["enable", "conf t", "enable secret cisco", "service password-encryption", "banner motd #Yetkisiz Giris Yasak#", "line console 0", "password 1234", "login", "line vty 0 4", "end", "wr"],
    trunk: ["enable", "conf t", "int fa0/24", "switchport mode trunk", "switchport trunk allowed vlan 10,20,30", "show interfaces trunk", "end", "wr"],
    pccmd: ["ipconfig", "/all", "/renew", "arp", "-a", "-d", "ping", "192.168.5.1"]
  };

  let ciscoHardMode = false;

  $("btn-cisco-mode-learn").addEventListener("click", () => {
    window.__ciscoSandboxActive = false;
    ciscoHardMode = false;
    $("btn-cisco-mode-learn").classList.add("active");
    $("btn-cisco-mode-hard").classList.remove("active");
    $("btn-cisco-mode-sandbox").classList.remove("active");
    window.AppBridge.exitSandboxToLab();
  });

  $("btn-cisco-mode-hard").addEventListener("click", () => {
    window.__ciscoSandboxActive = false;
    ciscoHardMode = true;
    $("btn-cisco-mode-hard").classList.add("active");
    $("btn-cisco-mode-learn").classList.remove("active");
    $("btn-cisco-mode-sandbox").classList.remove("active");
    window.AppBridge.exitSandboxToLab();
  });

  function renderCiscoChips() {
    const wrap = $("cisco-chips");
    if (!wrap) return;
    wrap.innerHTML = "";
    const lab = CISCO_LABS[activeLabIdx];

    // Senaryo bittiyse tek tıkla sıradaki senaryoya geç butonu göster
    if (activeStepIdx >= lab.steps.length) {
      wrap.classList.remove("hidden");
      if (activeLabIdx < CISCO_LABS.length - 1) {
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "cisco-chip chip-next";
        nextBtn.textContent = `Sıradaki Senaryoya Geç: ${CISCO_LABS[activeLabIdx + 1].title} →`;
        nextBtn.addEventListener("click", () => {
          activeLabIdx++;
          renderCiscoTabs();
          loadCiscoLab(activeLabIdx);
        });
        wrap.appendChild(nextBtn);
      }
      return;
    }

    // Zor Sınav Modunda tuş takımını gizle (tamamen ezberden yaz)
    if (ciscoHardMode) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");

    const chips = LAB_CHIPS[lab.id] || [];
    chips.forEach((txt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cisco-chip";
      b.textContent = txt;
      b.addEventListener("click", () => {
        const inp = $("cisco-input");
        if (inp.disabled) return;
        const cur = inp.value.trim();
        inp.value = cur ? `${cur} ${txt}` : txt;
        inp.focus();
      });
      wrap.appendChild(b);
    });

    // Tek tıkla son kelimeyi silme tuşu
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "cisco-chip chip-del";
    delBtn.textContent = "⌫ Sil";
    delBtn.addEventListener("click", () => {
      const inp = $("cisco-input");
      const parts = inp.value.trim().split(/\s+/);
      parts.pop();
      inp.value = parts.join(" ");
      inp.focus();
    });
    wrap.appendChild(delBtn);
  }

  function openCiscoLab() {
    topbarTitle.textContent = "Cisco CLI Pratiği";
    showScreen("cisco");
    renderCiscoTabs();
    loadCiscoLab(activeLabIdx);
  }

  function renderCiscoTabs() {
    const tabsEl = $("cisco-tabs");
    tabsEl.innerHTML = "";
    CISCO_LABS.forEach((lab, idx) => {
      const b = document.createElement("button");
      const isDone = (saved.doneLabs || []).includes(lab.id);
      b.className = "cisco-tab" + (idx === activeLabIdx ? " active" : "") + (isDone ? " done" : "");
      b.textContent = (isDone ? "✓ " : "") + lab.title;
      b.addEventListener("click", () => {
        activeLabIdx = idx;
        renderCiscoTabs();
        loadCiscoLab(idx);
      });
      tabsEl.appendChild(b);
    });
  }

  function loadCiscoLab(idx) {
    const lab = CISCO_LABS[idx];
    activeStepIdx = 0;
    $("cisco-info-card").innerHTML = `<strong>${lab.infoTitle}</strong>${lab.infoText}`;
    $("cisco-term-title").textContent = lab.device;
    const bootText = lab.boot || `--- ${lab.device} ---`;
    $("cisco-log").innerHTML = `<div class="log-line-sys">${bootText}</div>`;
    $("cisco-feedback").classList.add("hidden");
    $("cisco-input").disabled = false;
    $("cisco-input").value = "";
    updateCiscoStep();
  }

  function updateCiscoStep() {
    const lab = CISCO_LABS[activeLabIdx];
    const fb = $("cisco-feedback");
    renderCiscoChips();
    if (activeStepIdx >= lab.steps.length) {
      if (!saved.doneLabs.includes(lab.id)) {
        saved.doneLabs.push(lab.id);
        saveState();
        renderCiscoTabs();
      }
      $("cisco-task").textContent = "🎉 Bu senaryodaki tüm komutları doğru yazdın!";
      $("cisco-prompt").textContent = "Tamamlandı ✓";
      $("cisco-input").disabled = true;
      fb.className = "terminal-feedback done";
      fb.textContent = "Harika! Aşağıdan sıradaki senaryoya geçebilirsin.";
      return;
    }
    const st = lab.steps[activeStepIdx];
    $("cisco-prompt").textContent = st.prompt;
    $("cisco-task").textContent = st.task;
  }

  $("cisco-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (window.__ciscoSandboxActive) return;
    const lab = CISCO_LABS[activeLabIdx];
    if (activeStepIdx >= lab.steps.length) return;
    const st = lab.steps[activeStepIdx];
    const raw = $("cisco-input").value.trim();
    // iOS akıllı tire (– —) karakterlerini normal tireye (-) çevir
    const norm = raw
      .replace(/[–—]/g, "-")
      .toLowerCase()
      .replace(/\s+/g, " ");
    const fb = $("cisco-feedback");

    if (!norm) return;

    const log = $("cisco-log");

    if (norm === "clear" || norm === "cls") {
      log.innerHTML = `<div class="log-line-sys">${lab.boot || lab.device}</div>`;
      $("cisco-input").value = "";
      return;
    }

    // '?' yardım desteği (Cisco CLI gibi)
    if (norm === "?" || norm.endsWith("?")) {
      log.innerHTML += `<div class="log-line-cmd">${st.prompt} ${raw}</div>`;
      log.innerHTML += `<div class="log-line-out">  Beklenen komut: ${st.hint}</div>`;
      log.scrollTop = log.scrollHeight;
      $("cisco-input").value = raw.replace(/\?$/, "");
      return;
    }

    cmdHistory.push(raw);
    historyPos = cmdHistory.length;

    if (st.match(norm)) {
      log.innerHTML += `<div class="log-line-ok">${st.prompt} ${raw}</div>`;
      if (st.reply) {
        log.innerHTML += `<div class="log-line-out">${st.reply}</div>`;
      }
      log.scrollTop = log.scrollHeight;
      $("cisco-input").value = "";
      fb.classList.add("hidden");
      activeStepIdx++;
      updateCiscoStep();
    } else {
      log.innerHTML += `<div class="log-line-cmd">${st.prompt} ${raw}</div>`;
      log.innerHTML += `<div class="log-line-err">% Invalid input detected at '^' marker.</div>`;
      log.scrollTop = log.scrollHeight;
      $("cisco-input").value = "";
      fb.className = "terminal-feedback err";
      fb.textContent = `❌ Yanlış komut. 'Tab' ile tamamlayabilir veya 'İpucu Göster'e basabilirsin.`;
    }
  });

  $("btn-cisco-hint").addEventListener("click", () => {
    const lab = CISCO_LABS[activeLabIdx];
    if (activeStepIdx >= lab.steps.length) return;
    const st = lab.steps[activeStepIdx];
    const fb = $("cisco-feedback");
    fb.className = "terminal-feedback hint";
    fb.textContent = `💡 İpucu: ${st.hint}`;
    $("cisco-input").focus();
  });

  $("btn-cisco-reset").addEventListener("click", () => {
    if (window.__ciscoSandboxActive && window.__resetSandbox) {
      window.__resetSandbox();
      return;
    }
    loadCiscoLab(activeLabIdx);
  });
  $("btn-cisco-quiz").addEventListener("click", () => startTopicQuiz("cisco"));

  // ================= GÖRSEL ÖĞRENME DİYAGRAMLARI (OFFLINE SVG) =================
  const STUDY_VISUALS = [
    {
      keywords: "osi tcp ip port mac katman fiziksel taşıma ağ veri bağlantısı",
      title: "📊 Görsel 1 · OSI 7 Katman & Paket Başlıkları",
      caption: "Hafızaya kazı: L4 = PORT (Taşıma), L3 = IP (Ağ / Router), L2 = MAC (Veri Bağlantısı / Switch), L1 = Sinyal/Kablo (Hub).",
      svg: `<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="220" rx="12" fill="#0b1222"/>
        <g font-family="system-ui,sans-serif" font-size="11" font-weight="700">
          <rect x="14" y="12" width="240" height="24" rx="6" fill="#6366f1"/><text x="24" y="28" fill="#fff">7. Uygulama (HTTP, DNS, FTP)</text>
          <rect x="14" y="40" width="240" height="24" rx="6" fill="#7c3aed"/><text x="24" y="56" fill="#fff">6. Sunum (.jpeg, Şifreleme)</text>
          <rect x="14" y="68" width="240" height="24" rx="6" fill="#8b5cf6"/><text x="24" y="84" fill="#fff">5. Oturum (Bağlantı Kur/Bitir)</text>
          <rect x="14" y="96" width="240" height="24" rx="6" fill="#2563eb"/><text x="24" y="112" fill="#fff">4. Taşıma → PORT + Parçalama</text>
          <rect x="14" y="124" width="240" height="24" rx="6" fill="#0d9488"/><text x="24" y="140" fill="#fff">3. Ağ → IP Adresi + Router</text>
          <rect x="14" y="152" width="240" height="24" rx="6" fill="#059669"/><text x="24" y="168" fill="#fff">2. Veri Bağlantısı → MAC + Switch</text>
          <rect x="14" y="180" width="240" height="24" rx="6" fill="#475569"/><text x="24" y="196" fill="#fff">1. Fiziksel → Bakır/Fiber/RF (Hub)</text>

          <rect x="272" y="12" width="234" height="80" rx="8" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="1.5"/>
          <text x="389" y="48" text-anchor="middle" fill="#c4b5fd" font-size="12">TCP/IP: Uygulama</text>
          <text x="389" y="66" text-anchor="middle" fill="#94a3b8" font-size="10">(OSI 5 + 6 + 7 Birleşik)</text>

          <rect x="272" y="96" width="234" height="24" rx="6" fill="#172554" stroke="#3b82f6"/>
          <text x="389" y="112" text-anchor="middle" fill="#93c5fd">TCP/IP: Taşıma (TCP / UDP)</text>

          <rect x="272" y="124" width="234" height="24" rx="6" fill="#042f2e" stroke="#14b8a6"/>
          <text x="389" y="140" text-anchor="middle" fill="#5eead4">TCP/IP: İnternet (IP)</text>

          <rect x="272" y="152" width="234" height="52" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="1.5"/>
          <text x="389" y="176" text-anchor="middle" fill="#6ee7b7" font-size="12">TCP/IP: Ağ Erişimi</text>
          <text x="389" y="193" text-anchor="middle" fill="#94a3b8" font-size="10">(OSI 1 + 2 Birleşik)</text>
        </g>
      </svg>`
    },
    {
      keywords: "vlan trunk access ping switch cisco 802.1q",
      title: "🔀 Görsel 2 · VLAN, Trunk & Ping Kuralı",
      caption: "Aynı VLAN'daki PC0 ve PC1 birbirine Ping atar ✓. Farklı VLAN'daki PC2'ye Router olmadan Ping atılamaz ✗. Switch-Switch arası Trunk (802.1Q) kullanılır.",
      svg: `<svg viewBox="0 0 520 175" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="175" rx="12" fill="#0b1222"/>
        <g font-family="system-ui,sans-serif" font-weight="700">
          <!-- Switch 1 -->
          <rect x="145" y="18" width="110" height="36" rx="8" fill="#0d9488"/>
          <text x="200" y="40" text-anchor="middle" fill="#fff" font-size="12">SWITCH 1</text>
          <!-- Switch 2 -->
          <rect x="375" y="18" width="110" height="36" rx="8" fill="#0d9488"/>
          <text x="430" y="40" text-anchor="middle" fill="#fff" font-size="12">SWITCH 2</text>
          <!-- Trunk Line -->
          <line x1="255" y1="36" x2="375" y2="36" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="6 3"/>
          <text x="315" y="28" text-anchor="middle" fill="#fbbf24" font-size="10">TRUNK (802.1Q)</text>
          <text x="315" y="51" text-anchor="middle" fill="#94a3b8" font-size="9">VLAN 10,20,30</text>
          <!-- Access lines -->
          <line x1="170" y1="54" x2="75" y2="105" stroke="#3b82f6" stroke-width="2"/>
          <line x1="200" y1="54" x2="200" y2="105" stroke="#3b82f6" stroke-width="2"/>
          <line x1="230" y1="54" x2="340" y2="105" stroke="#ec4899" stroke-width="2"/>
          <!-- PCs -->
          <rect x="25" y="105" width="100" height="44" rx="8" fill="#172554" stroke="#3b82f6" stroke-width="1.5"/>
          <text x="75" y="124" text-anchor="middle" fill="#fff" font-size="11">PC0 (Fa0/1)</text>
          <text x="75" y="140" text-anchor="middle" fill="#60a5fa" font-size="10">VLAN 10 · Access</text>

          <rect x="150" y="105" width="100" height="44" rx="8" fill="#172554" stroke="#3b82f6" stroke-width="1.5"/>
          <text x="200" y="124" text-anchor="middle" fill="#fff" font-size="11">PC1 (Fa0/2)</text>
          <text x="200" y="140" text-anchor="middle" fill="#60a5fa" font-size="10">VLAN 10 · Access</text>

          <rect x="290" y="105" width="110" height="44" rx="8" fill="#4a044e" stroke="#ec4899" stroke-width="1.5"/>
          <text x="345" y="124" text-anchor="middle" fill="#fff" font-size="11">PC2 (Fa0/3)</text>
          <text x="345" y="140" text-anchor="middle" fill="#f472b6" font-size="10">VLAN 20 · Access</text>

          <!-- Ping arrows -->
          <text x="137" y="166" text-anchor="middle" fill="#4ade80" font-size="10">✓ PC0 ↔ PC1 Ping OK</text>
          <text x="275" y="166" text-anchor="middle" fill="#f87171" font-size="10">✗ PC1 ↔ PC2 Ping YOK</text>
        </g>
      </svg>`
    },
    {
      keywords: "routing yönlendirme static rip eigrp ospf ad metrik 90 110 120 hop",
      title: "🌐 Görsel 3 · Yönlendirme Protokolleri Kıyas (AD & Kod)",
      caption: "Yönetim Mesafesi (AD) ne kadar KÜÇÜKSE Router o yola o kadar çok güvenir! Static (1) > EIGRP (90) > OSPF (110) > RIP (120).",
      svg: `<svg viewBox="0 0 520 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="165" rx="12" fill="#0b1222"/>
        <g font-family="system-ui,sans-serif" font-size="11" font-weight="700">
          <rect x="14" y="14" width="492" height="30" rx="7" fill="#172554" stroke="#3b82f6"/>
          <text x="26" y="33" fill="#60a5fa">S · STATIC</text>
          <text x="140" y="33" fill="#fff">AD: 1</text>
          <text x="215" y="33" fill="#cbd5e1" font-size="10">Elle yazılır · Küçük ağlar · Otomatik güncellenmez</text>

          <rect x="14" y="51" width="492" height="30" rx="7" fill="#042f2e" stroke="#14b8a6"/>
          <text x="26" y="70" fill="#2dd4bf">D · EIGRP</text>
          <text x="140" y="70" fill="#fff">AD: 90</text>
          <text x="215" y="70" fill="#cbd5e1" font-size="10">Cisco · Bant genişliği+Gecikme · Çok hızlı yakınsama</text>

          <rect x="14" y="88" width="492" height="30" rx="7" fill="#2e1065" stroke="#8b5cf6"/>
          <text x="26" y="107" fill="#c4b5fd">O · OSPF</text>
          <text x="140" y="107" fill="#fff">AD: 110</text>
          <text x="215" y="107" fill="#cbd5e1" font-size="10">Link-State · Cost (Maliyet) · Area 0 · Açık standart</text>

          <rect x="14" y="125" width="492" height="30" rx="7" fill="#450a0a" stroke="#ef4444"/>
          <text x="26" y="144" fill="#fca5a5">R · RIP</text>
          <text x="140" y="144" fill="#fff">AD: 120</text>
          <text x="215" y="144" fill="#cbd5e1" font-size="10">Distance-Vector · Hop Count · Max 15 Hop (16 erişilmez)</text>
        </g>
      </svg>`
    },
    {
      keywords: "firewall waf ids ips dlp vpn güvenlik katman savunma",
      title: "🛡️ Görsel 4 · Kurumsal Ağ Savunma Hattı",
      caption: "Trafik sırayla Firewall/WAF'tan geçer → IPS aktif olarak engeller (IDS sadece loglar) → DLP hassas verinin (Rest/Use/Motion) dışarı sızmasını önler.",
      svg: `<svg viewBox="0 0 520 135" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="135" rx="12" fill="#0b1222"/>
        <g font-family="system-ui,sans-serif" font-weight="700" text-anchor="middle">
          <rect x="12" y="38" width="76" height="56" rx="10" fill="#334155"/>
          <text x="50" y="63" fill="#fff" font-size="11">İnternet</text>
          <text x="50" y="80" fill="#94a3b8" font-size="9">VPN Tüneli</text>

          <text x="99" y="70" fill="#64748b" font-size="14">→</text>

          <rect x="110" y="38" width="90" height="56" rx="10" fill="#dc2626"/>
          <text x="155" y="63" fill="#fff" font-size="11">Firewall/WAF</text>
          <text x="155" y="80" fill="#fecaca" font-size="9">NAT · HTTP · DPI</text>

          <text x="211" y="70" fill="#64748b" font-size="14">→</text>

          <rect x="222" y="20" width="92" height="44" rx="8" fill="#2563eb"/>
          <text x="268" y="40" fill="#fff" font-size="11">IPS (Aktif)</text>
          <text x="268" y="55" fill="#bfdbfe" font-size="9">Paketi Engeller</text>

          <rect x="222" y="72" width="92" height="44" rx="8" fill="#1e293b" stroke="#38bdf8"/>
          <text x="268" y="92" fill="#38bdf8" font-size="11">IDS (Pasif)</text>
          <text x="268" y="107" fill="#94a3b8" font-size="9">İzler + Loglar</text>

          <text x="325" y="70" fill="#64748b" font-size="14">→</text>

          <rect x="336" y="38" width="80" height="56" rx="10" fill="#0d9488"/>
          <text x="376" y="63" fill="#fff" font-size="11">Switch</text>
          <text x="376" y="80" fill="#ccfbf1" font-size="9">VLAN · PortSec</text>

          <text x="427" y="70" fill="#64748b" font-size="14">→</text>

          <rect x="438" y="38" width="70" height="56" rx="10" fill="#7c3aed"/>
          <text x="473" y="63" fill="#fff" font-size="11">DLP</text>
          <text x="473" y="80" fill="#ddd6fe" font-size="9">Sızıntı Önle</text>
        </g>
      </svg>`
    }
  ];

  // ================= HIZLI ÖZET & EZBER KARTLARI =================
  const STUDY_DATA = [
    {
      title: "1. Hafta · OSI, Topoloji & Cihazlar",
      items: [
        ["Taşıma Katmanı", "Veriyi parçalar/sıralar, kaynak-hedef PORT ekler."],
        ["Ağ Katmanı", "Yönlendirme yapar, kaynak-hedef IP adresi ekler."],
        ["Veri Bağlantısı", "Kaynak-hedef MAC adresi ekler, bitlere dönüştürür."],
        ["Hub vs Switch", "Hub: Half-duplex, CSMA/CD, tüm portlara yollar. Switch: Full-duplex, MAC tablosu kullanır."],
        ["UTM", "Firewall + Antivirüs + Web Filtreleme + Hotspot tek cihazda."]
      ]
    },
    {
      title: "2. Hafta · STS (Saldırı Tespit Sistemleri)",
      items: [
        ["Snort", "4 modül, 3 mod (Sniffer, Logger, NIDS), Hibrit mimari, IDPS/NIDS."],
        ["SELKS", "Debian üzerine: Suricata, Elasticsearch, Logstash, Kibana, Scirius."],
        ["KFSensor", "Windows tabanlı Honeypot IDS, .txt log tutar."],
        ["Gerçek Zamanlı Olmayanlar", "Haystack, Tripwire, FIRE."],
        ["Dağıtık Mimariler", "Emerald, Ossec (HIDS), DIDS."]
      ]
    },
    {
      title: "3. Hafta · Firewall, IDS/IPS & WAF",
      items: [
        ["IDS vs IPS", "IDS pasiftir (tespit + log); IPS aktiftir (engeller, paketi bırakır)."],
        ["IPS 3 Gereksinim", "Performans, Hız, Doğruluk."],
        ["Devre Düzeyi (Circuit)", "TCP tokalaşmasını gözlemler, sanal devre kurar."],
        ["NGFW", "Derin paket incelemesi (DPI) + Durum denetimi + IPS/Antivirüs."],
        ["WAF", "HTTP trafiğini analiz eder; Hat içi, Endpoint veya Bulut olarak dağıtılır."]
      ]
    },
    {
      title: "4. Hafta · Pentest & Zafiyet Araçları",
      items: [
        ["NMAP / Wireshark", "NMAP: Ağ & port tarama. Wireshark: Grafik arayüzle paket analizi."],
        ["Aircrack-NG", "802.11a/b/g kablosuz ağlarda WEP ve WPA/WPA2-PSK kırıcı."],
        ["SET / BeEF", "SET: Sosyal mühendislik İsviçre çakısı. BeEF: Web tarayıcı odaklı."],
        ["Burp Suite / W3AF / SQLmap", "Burp: HTTP/S proxy. W3AF: Web zafiyet tarayıcı. SQLmap: SQL Injection."]
      ]
    },
    {
      title: "5-6. Hafta · Veri Sızıntısı & DLP",
      items: [
        ["INFOWATCH 2017", "%69,8 ağ üzerinden | %60,5 içeriden | %64,8 kişisel veriler."],
        ["3 Veri Durumu", "Data-at-Rest (Durağan), Data-in-Use (Kullanımda), Data-in-Motion (Hareketli)."],
        ["Bağlam vs İçerik", "Bağlam: Meta veri (zaman/boyut/alıcı). İçerik: Regex (TCKN/Kart), Hash, TF/IDF."],
        ["DLP 4 Zorluk", "Şifreleme, Erişim kontrolü, Uyarlama/güncelleme, İnsan faktörü."]
      ]
    },
    {
      title: "7. Hafta · VPN & Şifreleme",
      items: [
        ["VPN Protokolleri", "PPTP: 128-bit en eski/zayıf. IKEv2: MS+Cisco hızlı. L2TP: IPsec/yavaş. OpenVPN: Açık kaynak."],
        ["Simetrik (Tek Anahtar)", "Hızlıdır, en büyük sorunu anahtar dağıtımıdır. Örnek: DES, AES (2001), Blowfish (4KB RAM)."],
        ["Asimetrik (Açık+Özel)", "DH (1976, sadece anahtar değişimi), RSA (1977, asal sayılar, e-imza)."],
        ["Hash (Özet)", "Anahtarsızdır; bütünlük denetimi ve şifre saklamada kullanılır."]
      ]
    },
    {
      title: "KVKK (6698 Sayılı Kanun)",
      items: [
        ["Kanun & Tarih", "6698 sayılı kanun, 7 Nisan 2016 Resmî Gazete."],
        ["Özel Nitelikli Veriler", "Sağlık, cinsel hayat, biyometrik, genetik, din, ırk, siyasi düşünce (Ad/adres DEĞİL)."],
        ["Süreler", "Veri sorumlusuna başvuru cevabı: en geç 30 gün. Kurula şikayet: 30 gün / her halde 60 gün."],
        ["Kurul & Sicil", "9 üye, 4 yıl görev süresi. Veri sorumluları sicili: VERBİS."]
      ]
    },
    {
      title: "Cisco · Blok 1 & Blok 2 Kilit Tablo",
      items: [
        ["VLAN & Ping", "vlan 10 -> name -> int fa0/1 -> switchport mode access -> switchport access vlan 10. Farklı VLAN'lar ping atamaz!"],
        ["Router Portu", "int g0/0 -> ip address ... ... -> no shutdown (yazılmazsa port kapalı kalır!)."],
        ["Port Security 3 Mod", "Shutdown (kapatır, varsayılan) | Restrict (keser+uyarır) | Protect (sessizce keser)."],
        ["Yönlendirme Kıyas", "Static (S, AD:1) | RIP (R, AD:120, max 15 hop) | OSPF (O, AD:110) | EIGRP (D, AD:90, hızlı yakınsama)."]
      ]
    }
  ];

  function renderStudyCards(filterText = "") {
    const q = filterText.trim().toLowerCase();

    // Görselleri çiz (arama varsa eşleşenleri göster)
    const visWrap = $("study-visuals");
    if (visWrap) {
      visWrap.innerHTML = "";
      STUDY_VISUALS.forEach((v) => {
        if (
          q &&
          !v.title.toLowerCase().includes(q) &&
          !v.caption.toLowerCase().includes(q) &&
          !v.keywords.includes(q)
        ) {
          return;
        }
        const div = document.createElement("div");
        div.className = "visual-card";
        div.innerHTML = `<h4>${v.title}</h4>${v.svg}<p class="visual-caption">${v.caption}</p>`;
        visWrap.appendChild(div);
      });
    }

    const container = $("study-cards");
    container.innerHTML = "";

    STUDY_DATA.forEach((sec) => {
      const matchedItems = q
        ? sec.items.filter(
            ([k, v]) =>
              sec.title.toLowerCase().includes(q) ||
              k.toLowerCase().includes(q) ||
              v.toLowerCase().includes(q)
          )
        : sec.items;

      if (matchedItems.length === 0) return;

      const card = document.createElement("div");
      card.className = "study-card";
      const listHtml = matchedItems
        .map(
          ([k, v]) =>
            `<li><b>${k}:</b> <span class="study-val">${v}</span></li>`
        )
        .join("");
      card.innerHTML = `<h3>${sec.title}</h3><ul class="study-list">${listHtml}</ul>`;
      container.appendChild(card);
    });

    container.querySelectorAll(".study-val").forEach((el) => {
      el.addEventListener("click", () => el.classList.toggle("revealed"));
    });
    container.classList.toggle("blur-active", $("chk-blur-mode").checked);
  }

  function openStudyMode() {
    topbarTitle.textContent = "Hızlı Özet & Ezber";
    showScreen("study");
    $("study-search").value = "";
    renderStudyCards("");
  }

  $("study-search").addEventListener("input", (e) => {
    renderStudyCards(e.target.value);
  });

  $("chk-blur-mode").addEventListener("change", (e) => {
    const container = $("study-cards");
    container.classList.toggle("blur-active", e.target.checked);
    if (e.target.checked) {
      container.querySelectorAll(".study-val").forEach((el) => el.classList.remove("revealed"));
    }
  });

  // ================= PWA YÜKLEME & ÇEVRİMDIŞI (OFFLINE) =================
  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = $("btn-install-pwa");
    if (btn) btn.classList.remove("hidden");
  });

  $("btn-install-pwa").addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === "accepted") {
      $("btn-install-pwa").classList.add("hidden");
    }
    deferredInstallPrompt = null;
  });

  function registerCocoOffline() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/coco/sw.js", { scope: "/coco/" })
      .then((reg) => {
        if (reg.active || reg.installing || reg.waiting) {
          const badge = $("offline-badge");
          if (badge) badge.classList.remove("hidden");
        }
      })
      .catch(() => {});
  }

  applyTheme(saved.theme || "dark");

  // ================= PIN KİLİT SİSTEMİ =================
  const PIN_HASH = "2026";
  const PIN_KEY = "coco_unlocked_v1";
  let pinFails = 0;

  // Extras modülü için güvenli köprü
  window.AppBridge = {
    showScreen,
    setTitle: (t) => { topbarTitle.textContent = t; },
    exitSandboxToLab: () => {
      $("cisco-tabs").classList.remove("hidden");
      $("btn-cisco-hint").classList.toggle("hidden", ciscoHardMode);
      loadCiscoLab(activeLabIdx);
    },
    isSandbox: () => window.__ciscoSandboxActive === true
  };

  function unlockApp() {
    $("pin-gate").classList.add("hidden");
    $("app-root").classList.remove("hidden");
    registerCocoOffline();
    showScreen("home");
  }

  if (localStorage.getItem(PIN_KEY) === "1") {
    unlockApp();
  } else {
    $("pin-input").focus();
    $("pin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("pin-input").value.trim();
      if (val === PIN_HASH) {
        localStorage.setItem(PIN_KEY, "1");
        unlockApp();
      } else {
        pinFails++;
        $("pin-input").value = "";
        const err = $("pin-err");
        err.classList.remove("hidden");
        if (pinFails >= 3) {
          err.textContent = "3 hatalı deneme! Yönlendiriliyorsun...";
          setTimeout(() => { window.location.replace("/"); }, 900);
        } else {
          err.textContent = `Hatalı şifre! (${3 - pinFails} hak kaldı)`;
        }
      }
    });
  }
})();
