/* =====================================================================
   إضافة التحسينات الاحترافية – منهاج الإنجليزية التفاعلي
   تُربط في نهاية index.html عبر: <script src="enhancements.js"></script>
   الميزات:
   1) شهادة الإنجاز الفورية (عند إكمال الوحدة أو الاختبار + زر في الرئيسية والخريطة)
   2) مراجعة سريعة (Flashcards) داخل دفتر الأخطاء وبنك الكلمات الصعبة
   3) نظام الرتب والأوسمة + الهدف اليومي في الشاشة الرئيسية
   4) شريط تقدّم + مؤثرات shake / pulse في الألعاب والاختبارات
===================================================================== */
(function () {
  if (window.__ENHANCEMENTS_LOADED__) return;
  window.__ENHANCEMENTS_LOADED__ = true;

  /* ---------- 1. حقن الأنماط (CSS) ---------- */
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shakeX {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-7px); }
      40% { transform: translateX(7px); }
      60% { transform: translateX(-5px); }
      80% { transform: translateX(5px); }
    }
    @keyframes pulsePop {
      0% { transform: scale(1); }
      45% { transform: scale(1.06); }
      100% { transform: scale(1); }
    }
    .opt-btn.wrong, .match-btn.wrong { animation: shakeX 0.36s ease; }
    .opt-btn.correct, .match-btn.done { animation: pulsePop 0.35s ease; }
    #scoreBadge.pulse-star { animation: pulsePop 0.45s ease; }

    .gamify-card {
      background: linear-gradient(135deg, #f8f0ff, #fff0f7);
      border: 1.5px solid rgba(142, 84, 199, 0.25);
      border-radius: 18px;
      padding: 13px 14px;
      margin-bottom: 14px;
    }
    .rank-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      color: #fff;
      padding: 4px 11px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 800;
    }
    .daily-ring-bar {
      height: 11px;
      background: #ede2f7;
      border-radius: 99px;
      overflow: hidden;
      margin: 7px 0 4px;
    }
    .daily-ring-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--ok));
      border-radius: 99px;
      transition: width 0.4s ease;
    }

    .cert-overlay {
      position: fixed;
      inset: 0;
      background: rgba(28, 16, 40, 0.72);
      z-index: 1500;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
    }
    .cert-box {
      background: #fff;
      width: 100%;
      max-width: 560px;
      border-radius: 22px;
      padding: 18px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
      text-align: center;
    }
    .cert-frame {
      border: 5px double var(--primary);
      border-radius: 16px;
      padding: 22px 16px;
      background: radial-gradient(circle at top right, #fdf2f8, #ffffff 60%, #f5f3ff);
    }
    .cert-name {
      font-size: 24px;
      font-weight: 900;
      color: var(--primary-dark);
      margin: 8px 0;
      border-bottom: 2px dashed var(--accent);
      display: inline-block;
      padding: 0 18px 4px;
    }

    .fc-modal-card {
      background: linear-gradient(145deg, var(--primary-soft), #fff);
      border: 2.5px solid var(--primary);
      border-radius: 20px;
      padding: 36px 18px;
      margin: 12px 0;
      cursor: pointer;
      min-height: 170px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      transition: transform 0.15s ease;
    }
    .fc-modal-card:active { transform: scale(0.98); }

    .quiz-sticky-prog {
      background: #fff;
      border: 1.5px solid var(--primary-soft);
      border-radius: 14px;
      padding: 9px 12px;
      margin-bottom: 10px;
      position: sticky;
      top: 56px;
      z-index: 20;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    }

    @media print {
      body.printing-cert * { visibility: hidden !important; }
      body.printing-cert #certOverlay,
      body.printing-cert #certOverlay .cert-frame,
      body.printing-cert #certOverlay .cert-frame * {
        visibility: visible !important;
      }
      body.printing-cert #certOverlay {
        position: absolute !important;
        inset: 0 !important;
        background: #fff !important;
        padding: 0 !important;
      }
      body.printing-cert .cert-box { box-shadow: none !important; max-width: 100% !important; }
      body.printing-cert .cert-actions { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  /* ---------- 2. حقن نافذتَي الشهادة والمراجعة السريعة ---------- */
  const modalsWrap = document.createElement("div");
  modalsWrap.innerHTML = `
    <div id="certOverlay" class="cert-overlay hidden no-print" onclick="if(event.target===this) closeCertificate()">
      <div class="cert-box">
        <div class="cert-frame">
          <div style="font-size:38px;margin-bottom:4px;">🏆</div>
          <div style="font-size:13px;font-weight:800;color:var(--accent);">منهاج الإنجليزية التفاعلي</div>
          <h2 style="margin:6px 0 4px;color:var(--primary-dark);font-size:22px;">شهادة تقدير وتميّز</h2>
          <div style="font-size:13px;color:var(--muted);">يُشهد بأن الطالب/ة المبدع/ة</div>
          <div class="cert-name" id="certStudentName">اسم الطالب</div>
          <div style="font-size:14px;line-height:1.7;margin:8px 0;color:var(--text);" id="certBodyText">
            قد أتمّ الوحدة بنجاح وتفوّق
          </div>
          <div style="display:flex;justify-content:space-around;font-size:12px;font-weight:800;color:var(--muted);margin-top:16px;padding-top:10px;border-top:1px solid #eadff2;">
            <span id="certDateText">التاريخ: --/--/----</span>
            <span>إشراف: عائشة الحريري ✨</span>
          </div>
        </div>
        <div class="cert-actions" style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" onclick="printCertificate()">🖨️ طباعة / حفظ PDF</button>
          <button type="button" class="btn btn-sm btn-soft" onclick="closeCertificate()">إغلاق ✕</button>
        </div>
      </div>
    </div>

    <div id="fcModalOverlay" class="cert-overlay hidden no-print" onclick="if(event.target===this) closeFlashReview()">
      <div class="cert-box" style="max-width:440px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="color:var(--primary-dark);" id="fcModalTitle">🃏 مراجعة سريعة</strong>
          <span class="badge" style="background:var(--primary-soft);color:var(--primary-dark);" id="fcModalCounter">1 / 1</span>
        </div>
        <div class="daily-ring-bar"><div class="daily-ring-fill" id="fcModalBar" style="width:0%"></div></div>
        <div class="fc-modal-card" onclick="flipFlashReview()">
          <div id="fcCardMain" style="font-size:24px;font-weight:900;color:var(--primary-dark);text-align:center;"></div>
          <div id="fcCardSub" style="font-size:12px;color:var(--muted);margin-top:10px;">اضغط على البطاقة لقلبها</div>
        </div>
        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:10px;">
          <button type="button" class="btn btn-sm" onclick="speakFlashReview(false)">🔊 نطق</button>
          <button type="button" class="btn btn-sm btn-soft" onclick="speakFlashReview(true)">🐢 بطيء</button>
          <button type="button" class="btn btn-sm btn-done" onclick="nextFlashReview()">✅ أتقنتها، التالي</button>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <button type="button" class="btn btn-sm btn-soft" onclick="prevFlashReview()">◀ السابقة</button>
          <button type="button" class="btn btn-sm btn-soft" onclick="closeFlashReview()">إغلاق</button>
          <button type="button" class="btn btn-sm btn-soft" onclick="nextFlashReview()">التالية ▶</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modalsWrap);

  /* ---------- 3. نظام الرتب والأوسمة + الهدف اليومي ---------- */
  const RANKS = [
    { min: 0, name: "مبتدئ متألق", icon: "🌱" },
    { min: 100, name: "مستكشف الكلمات", icon: "🧭" },
    { min: 250, name: "بطل المفردات", icon: "🏅" },
    { min: 500, name: "عبقري القواعد", icon: "🧠" },
    { min: 900, name: "أسطورة الصف", icon: "👑" },
  ];
  const DAILY_TARGET = 50;

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function getDailyStore() {
    try { return JSON.parse(localStorage.getItem("eng_daily_xp_v1") || "{}"); } catch (e) { return {}; }
  }
  function getTodayXP(student) {
    const rec = getDailyStore()[student || "_"];
    return rec && rec.date === getTodayKey() ? rec.xp || 0 : 0;
  }
  function addTodayXP(student, pts) {
    if (!student || !pts) return;
    const s = getDailyStore();
    const today = getTodayKey();
    const cur = s[student] && s[student].date === today ? s[student].xp : 0;
    s[student] = { date: today, xp: cur + pts };
    localStorage.setItem("eng_daily_xp_v1", JSON.stringify(s));
  }
  function getRank(score) {
    let r = RANKS[0];
    for (let i = 0; i < RANKS.length; i++) if (score >= RANKS[i].min) r = RANKS[i];
    return r;
  }

  function renderGamifyPanel() {
    const home = document.getElementById("homeView");
    if (!home || typeof state === "undefined" || !state.student) return;
    let panel = document.getElementById("gamifyPanelBox");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "gamifyPanelBox";
      panel.className = "gamify-card";
      home.insertBefore(panel, home.firstChild);
    }
    const rank = getRank(state.score || 0);
    const todayXP = getTodayXP(state.student);
    const pct = Math.min(100, Math.round((todayXP / DAILY_TARGET) * 100));
    const goalDone = todayXP >= DAILY_TARGET;

    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<span class="rank-pill">' + rank.icon + ' رتبتك: ' + rank.name + '</span>' +
        '<button type="button" class="btn btn-sm btn-soft" onclick="openCertificate(state.student, \'إنجازاتك المميزة (\' + state.score + \' ⭐)\')">🏆 شهادتي</button>' +
      '</div>' +
      '<div style="margin-top:9px;display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:var(--primary-dark);">' +
        '<span>🎯 هدف اليوم (' + DAILY_TARGET + ' نجمة)</span>' +
        '<span>' + (goalDone ? '🎉 اكتمل الهدف!' : todayXP + ' / ' + DAILY_TARGET) + '</span>' +
      '</div>' +
      '<div class="daily-ring-bar"><div class="daily-ring-fill" style="width:' + pct + '%"></div></div>' +
      '<div style="font-size:11px;color:var(--muted);font-weight:700;">' +
        (goalDone ? 'مذهل! حافظ على سلسلتك وتحدّى نفسك بوحدة جديدة اليوم.' : 'متبقي لك ' + (DAILY_TARGET - todayXP) + ' نجمة لإكمال هدف اليوم!') +
      '</div>';
  }

  /* ---------- 4. شهادة الإنجاز الفورية ---------- */
  window.openCertificate = function (studentName, achievementText) {
    const today = new Date().toLocaleDateString("ar-JO");
    const nameEl = document.getElementById("certStudentName");
    const bodyEl = document.getElementById("certBodyText");
    const dateEl = document.getElementById("certDateText");
    if (nameEl) nameEl.innerText = studentName || (window.state && state.student) || "طالب/ة متميز/ة";
    if (bodyEl) {
      bodyEl.innerHTML = 'قد أتمّ بنجاح وتفوّق:<br><b style="color:var(--primary);">' +
        (achievementText || "وحدة دراسية كاملة") +
        '</b><br>بمجموع نجوم: <b>' + ((window.state && state.score) || 0) + ' ⭐</b>';
    }
    if (dateEl) dateEl.innerText = "التاريخ: " + today;
    document.getElementById("certOverlay").classList.remove("hidden");
    if (typeof playChime === "function") playChime("win");
    if (typeof launchConfetti === "function") launchConfetti();
  };
  window.closeCertificate = function () {
    document.getElementById("certOverlay").classList.add("hidden");
    document.body.classList.remove("printing-cert");
  };
  window.printCertificate = function () {
    document.body.classList.add("printing-cert");
    setTimeout(function () {
      if (window.AndroidPrint && typeof window.AndroidPrint.printPage === "function") {
        window.AndroidPrint.printPage();
      } else {
        window.print();
      }
      setTimeout(function () { document.body.classList.remove("printing-cert"); }, 600);
    }, 80);
  };

  /* ---------- 5. مراجعة سريعة (Flashcards) ---------- */
  let fcList = [], fcIdx = 0, fcFlipped = false, fcMode = "words";

  window.startFlashReview = function (mode) {
    fcMode = mode;
    if (mode === "words") {
      fcList = ((state && state.hardWords) || []).map(function (w) {
        return { front: w.en, back: w.ar, speak: w.en };
      });
      document.getElementById("fcModalTitle").innerText = "🃏 مراجعة الكلمات الصعبة";
    } else {
      fcList = ((state && state.mistakes) || []).map(function (m) {
        const ans = m.options && m.options[m.correct] ? m.options[m.correct] : "";
        return { front: m.q, back: ans + (m.exp ? "\n💡 " + m.exp : ""), speak: ans };
      });
      document.getElementById("fcModalTitle").innerText = "🃏 مراجعة دفتر الأخطاء";
    }
    if (!fcList.length) {
      if (typeof showToast === "function") showToast("القائمة فارغة حالياً! ✨");
      return;
    }
    fcIdx = 0; fcFlipped = false;
    renderFlashReview();
    document.getElementById("fcModalOverlay").classList.remove("hidden");
  };
  function renderFlashReview() {
    const item = fcList[fcIdx];
    if (!item) return;
    document.getElementById("fcModalCounter").innerText = (fcIdx + 1) + " / " + fcList.length;
    document.getElementById("fcModalBar").style.width = Math.round(((fcIdx + 1) / fcList.length) * 100) + "%";
    const main = document.getElementById("fcCardMain");
    const sub = document.getElementById("fcCardSub");
    main.style.direction = !fcFlipped && fcMode === "words" ? "ltr" : "rtl";
    main.style.whiteSpace = "pre-line";
    main.innerText = fcFlipped ? item.back : item.front;
    sub.innerText = fcFlipped ? "✅ اضغط للعودة للسؤال" : "اضغط على البطاقة لقلبها وإظهار الإجابة";
  }
  window.flipFlashReview = function () { fcFlipped = !fcFlipped; renderFlashReview(); };
  window.nextFlashReview = function () {
    if (fcIdx < fcList.length - 1) { fcIdx++; fcFlipped = false; renderFlashReview(); }
    else {
      if (typeof celebrate === "function") celebrate(10, "Great review session!");
      closeFlashReview();
    }
  };
  window.prevFlashReview = function () {
    if (fcIdx > 0) { fcIdx--; fcFlipped = false; renderFlashReview(); }
  };
  window.speakFlashReview = function (slow) {
    const item = fcList[fcIdx];
    if (!item || !item.speak) return;
    if (slow && typeof speakSlow === "function") speakSlow(item.speak);
    else if (typeof speak === "function") speak(item.speak);
  };
  window.closeFlashReview = function () {
    document.getElementById("fcModalOverlay").classList.add("hidden");
  };

  /* ---------- 6. ربط الدوال الأصلية بأمان دون تغييرها ---------- */
  if (typeof window.celebrate === "function") {
    const _origCelebrate = window.celebrate;
    window.celebrate = function (pts, sayTxt) {
      addTodayXP(state.student, pts === undefined ? 10 : pts);
      _origCelebrate(pts, sayTxt);
      const badge = document.getElementById("scoreBadge");
      if (badge) {
        badge.classList.remove("pulse-star");
        void badge.offsetWidth;
        badge.classList.add("pulse-star");
      }
      if (state.activeView === "homeView") renderGamifyPanel();
    };
  }

  if (typeof window.updateScoreUI === "function") {
    const _origUpdateScoreUI = window.updateScoreUI;
    window.updateScoreUI = function () {
      _origUpdateScoreUI();
      renderGamifyPanel();
    };
  }

  if (typeof window.renderQuestMap === "function") {
    const _origRenderQuestMap = window.renderQuestMap;
    window.renderQuestMap = function (box) {
      _origRenderQuestMap(box);
      if (!state.unit) return;
      const btnWrap = document.createElement("div");
      btnWrap.style.cssText = "text-align:center;margin-top:10px;";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn";
      btn.style.width = "100%";
      btn.textContent = "🏆 إصدار شهادة إنجاز لهذه الوحدة";
      btn.onclick = function () {
        openCertificate(state.student, "إتمام " + state.unit.title);
      };
      btnWrap.appendChild(btn);
      const card = box.querySelector(".card");
      if (card) card.appendChild(btnWrap);
    };
  }

  if (typeof window.openWordBank === "function") {
    const _origOpenWordBank = window.openWordBank;
    window.openWordBank = function () {
      _origOpenWordBank();
      if (state.hardWords && state.hardWords.length) {
        const el = document.getElementById("wordBankList");
        const bar = document.createElement("div");
        bar.style.marginBottom = "10px";
        bar.innerHTML = '<button type="button" class="btn btn-sm" style="width:100%;" onclick="startFlashReview(\'words\')">🃏 ابدأ مراجعة سريعة (Flashcards)</button>';
        el.insertBefore(bar, el.firstChild);
      }
    };
  }

  if (typeof window.openMistakeJournal === "function") {
    const _origOpenMistakes = window.openMistakeJournal;
    window.openMistakeJournal = function () {
      _origOpenMistakes();
      if (state.mistakes && state.mistakes.length) {
        const el = document.getElementById("mistakesList");
        const bar = document.createElement("div");
        bar.style.marginBottom = "10px";
        bar.innerHTML = '<button type="button" class="btn btn-sm" style="width:100%;" onclick="startFlashReview(\'mistakes\')">🃏 ابدأ مراجعة سريعة (Flashcards)</button>';
        el.insertBefore(bar, el.firstChild);
      }
    };
  }

  let quizAnsweredSet = new Set();
  if (typeof window.renderInfiniteQuiz === "function") {
    const _origRenderInfiniteQuiz = window.renderInfiniteQuiz;
    window.renderInfiniteQuiz = function (box) {
      quizAnsweredSet = new Set();
      _origRenderInfiniteQuiz(box);
      const total = (state.quizPool && state.quizPool.length) || 1;
      const prog = document.createElement("div");
      prog.className = "quiz-sticky-prog";
      prog.id = "quizProgBox";
      prog.innerHTML =
        '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:var(--primary-dark);">' +
          '<span>📊 تقدّمك في الاختبار</span>' +
          '<span id="quizProgLabel">0 / ' + total + ' (0%)</span>' +
        '</div>' +
        '<div class="daily-ring-bar" style="margin:5px 0 0;"><div class="daily-ring-fill" id="quizProgFill" style="width:0%"></div></div>';
      box.insertBefore(prog, box.firstChild);
    };
  }

  if (typeof window.ansQuiz === "function") {
    const _origAnsQuiz = window.ansQuiz;
    window.ansQuiz = function (qi, oi) {
      _origAnsQuiz(qi, oi);
      quizAnsweredSet.add(qi);
      const total = (state.quizPool && state.quizPool.length) || 1;
      const done = quizAnsweredSet.size;
      const pct = Math.round((done / total) * 100);
      const lbl = document.getElementById("quizProgLabel");
      const fill = document.getElementById("quizProgFill");
      if (lbl) lbl.innerText = done + " / " + total + " (" + pct + "%)";
      if (fill) fill.style.width = pct + "%";
      if (done === total && state.unit) {
        setTimeout(function () {
          openCertificate(state.student, "إتمام اختبار " + state.unit.title);
        }, 700);
      }
    };
  }

  if (typeof state !== "undefined" && state.student && state.activeView === "homeView") {
    renderGamifyPanel();
  }
})();
