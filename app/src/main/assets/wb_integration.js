(function () {
  "use strict";

  const STYLE_ID = "wb-integration-styles";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .wb-panel { background:#fdfaff; border:1px solid #e6d8f5; border-radius:14px; padding:18px; margin:14px auto; max-width:860px; font-family:'Tajawal',sans-serif; color:#2d2638; direction:rtl; text-align:right; line-height:1.7; }
      .wb-panel h3 { color:#6b46c1; margin:0 0 10px 0; border-bottom:2px solid #f3e8ff; padding-bottom:8px; font-size:18px; }
      .wb-controls { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; align-items:center; }
      .wb-btn { background:#805ad5; color:#fff; border:none; border-radius:8px; padding:8px 14px; cursor:pointer; font-family:inherit; font-size:14px; }
      .wb-btn-soft { background:#f3e8ff; color:#553c9a; border:1px solid #d6bcfa; }
      .wb-card { background:#fff; border:1px solid #eedcf7; border-radius:10px; padding:12px 14px; margin-bottom:10px; }
      .wb-card-title { color:#b83280; font-weight:bold; margin-bottom:6px; font-size:15px; }
      .wb-answer-list { list-style:none; padding:0; margin:8px 0 0 0; }
      .wb-answer-list li { padding:6px 8px; border-bottom:1px dashed #eedcf7; direction:ltr; text-align:left; }
      .wb-answer-list li:last-child { border-bottom:none; }
      .wb-exp { direction:rtl; text-align:right; color:#553c9a; font-size:13px; margin-top:2px; }
      .wb-quiz-option { display:block; width:100%; text-align:right; direction:rtl; margin:6px 0; padding:8px 12px; background:#faf5ff; border:1px solid #d6bcfa; border-radius:8px; cursor:pointer; font-size:14px; font-family:inherit; }
      .wb-quiz-option.selected { background:#e9d8fd; border-color:#6b46c1; font-weight:bold; }
      .wb-quiz-option.correct { background:#e6fffa; border-color:#38a169; color:#22543d; }
      .wb-quiz-option.wrong { background:#fff5f5; border-color:#e53e3e; color:#742a2a; }
      .wb-score-box { background:#f5effd; border-right:4px solid #6b46c1; padding:10px 14px; border-radius:8px; margin-top:12px; font-weight:bold; color:#44337a; }
    `;
    document.head.appendChild(style);
  }

  function naturalCompare(a, b) {
    return String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  }

  function getBookSections(bookPrefix) {
    const db = window.WB_SOLUTIONS || {};
    return Object.keys(db)
      .filter((key) =>
        key.toUpperCase().startsWith(String(bookPrefix).toUpperCase()),
      )
      .sort(naturalCompare)
      .map((key) => ({ key, ...db[key] }));
  }

  /**
   * جلب حلول صفحة محددة من دليل المعلم إن وُجدت، وإلا من تحليل Gemini (SMART_DATA)
   */
  function getPageSolutions(bookPrefix, printedPage, smartKey) {
    const sections = getBookSections(bookPrefix);
    const pageNum = parseInt(printedPage, 10);

    if (!isNaN(pageNum)) {
      const matched = sections.filter((sec) => {
        const title = `${sec.key} ${sec.title || ""}`;
        const m = title.match(/(?:page|p)[\s_\-]*(\d+)/i);
        return m && parseInt(m[1], 10) === pageNum;
      });
      if (matched.length) return { source: "guide", sections: matched };
    }

    const smart = (window.SMART_DATA || {})[smartKey];
    if (smart && Array.isArray(smart.solutions) && smart.solutions.length) {
      return {
        source: "gemini",
        sections: smart.solutions.map((s, i) => ({
          key: `${smartKey}_s${i}`,
          title: s.exercise || `تمرين ${i + 1}`,
          exercises: [
            {
              items: (s.answers || []).map((a) => ({
                a: `${a.item ? a.item + ". " : ""}${a.answer || ""}`,
                exp: a.explanation_ar || "",
              })),
            },
          ],
        })),
      };
    }

    return { source: "all", sections };
  }

  function renderActivityBookSolutions(
    bookPrefix,
    containerId,
    printedPage = null,
    smartKey = null,
  ) {
    injectStyles();
    const container = document.getElementById(containerId);
    if (!container) return;

    const { source, sections } =
      printedPage || smartKey
        ? getPageSolutions(bookPrefix, printedPage, smartKey)
        : { source: "all", sections: getBookSections(bookPrefix) };

    if (!sections.length) {
      container.innerHTML = `<div class="wb-panel">لا تتوفر حلول محفوظة حالياً للكتاب (${escapeHtml(bookPrefix)}).</div>`;
      return;
    }

    const label =
      source === "guide"
        ? "مطابق لدليل المعلم"
        : source === "gemini"
          ? "مستخرج تلقائياً بالذكاء الاصطناعي"
          : `جميع أقسام الكتاب (${sections.length})`;

    let html = `
      <div class="wb-panel">
        <h3>حلول كتاب التمارين (${escapeHtml(bookPrefix.replace("_", " - "))}) — <small>${label}</small></h3>
    `;

    sections.forEach((sec, idx) => {
      const ansId = `wb-ans-${bookPrefix}-${idx}`;
      const items = [];
      (sec.exercises || []).forEach((ex) => {
        (ex.items || []).forEach((it) => {
          if (it && it.a) items.push(it);
        });
      });

      html += `
        <div class="wb-card">
          <div class="wb-card-title">${escapeHtml(sec.title || sec.key)}</div>
          <button class="wb-btn wb-btn-soft" type="button" onclick="window.WBApp.toggleBox('${ansId}', this)">
            إظهار الحل النموذجي
          </button>
          <div id="${ansId}" style="display:none;margin-top:8px;">
            <ul class="wb-answer-list">
              ${items
                .map(
                  (it) => `
                <li>
                  <div>${escapeHtml(it.a)}</div>
                  ${it.exp ? `<div class="wb-exp">${escapeHtml(it.exp)}</div>` : ""}
                </li>
              `,
                )
                .join("")}
            </ul>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  function replaceWithCurriculumQuestions(
    bookPrefix,
    containerId,
    count = 5,
    smartKey = null,
  ) {
    injectStyles();
    const container = document.getElementById(containerId);
    if (!container) return;

    const smart = smartKey ? (window.SMART_DATA || {})[smartKey] : null;
    const questions =
      smart && Array.isArray(smart.questions) && smart.questions.length
        ? smart.questions.slice(0, count).map((q) => ({
            question: q.question_ar || q.question || "",
            options: q.options || [],
            answer: (q.options || [])[q.answer_index] || "",
          }))
        : [];

    if (!questions.length) {
      container.innerHTML = `<div class="wb-panel">لا توجد أسئلة مرتبطة بهذه الصفحة حالياً. تأكد من تشغيل تحديث <code>SMART_DATA</code> لهذه الصفحة.</div>`;
      return;
    }

    const quizId = `wb-quiz-${bookPrefix}`;
    let html = `
      <div class="wb-panel" id="${quizId}">
        <h3>أسئلة واختبار الصفحة (${escapeHtml(bookPrefix.replace("_", " - "))})</h3>
        <div class="wb-controls">
          <button class="wb-btn" type="button" onclick="window.WBApp.gradeQuiz('${quizId}')">
            تصحيح الإجابات
          </button>
        </div>
    `;

    questions.forEach((q, qIdx) => {
      html += `
        <div class="wb-card" data-correct="${escapeHtml(q.answer)}">
          <div class="wb-card-title">سؤال ${qIdx + 1}: ${escapeHtml(q.question)}</div>
          <div class="wb-options">
            ${q.options
              .map(
                (opt) => `
              <button class="wb-quiz-option" type="button" data-value="${escapeHtml(opt)}"
                onclick="window.WBApp.selectOption(this)">
                ${escapeHtml(opt)}
              </button>
            `,
              )
              .join("")}
          </div>
        </div>
      `;
    });

    html += `<div class="wb-score-box" id="${quizId}-score" style="display:none;"></div></div>`;
    container.innerHTML = html;
  }

  function toggleBox(id, btn) {
    const el = document.getElementById(id);
    if (!el) return;
    const isHidden = el.style.display === "none";
    el.style.display = isHidden ? "block" : "none";
    if (btn)
      btn.textContent = isHidden
        ? "إخفاء الحل النموذجي"
        : "إظهار الحل النموذجي";
  }

  function selectOption(btn) {
    const parent = btn.closest(".wb-options");
    if (!parent) return;
    parent
      .querySelectorAll(".wb-quiz-option")
      .forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
  }

  function gradeQuiz(quizId) {
    const quizEl = document.getElementById(quizId);
    if (!quizEl) return;
    const cards = quizEl.querySelectorAll(".wb-card[data-correct]");
    let score = 0;

    cards.forEach((card) => {
      const correctVal = card.getAttribute("data-correct");
      card.querySelectorAll(".wb-quiz-option").forEach((opt) => {
        opt.classList.remove("correct", "wrong");
        const val = opt.getAttribute("data-value");
        if (val === correctVal) {
          opt.classList.add("correct");
          if (opt.classList.contains("selected")) score++;
        } else if (opt.classList.contains("selected")) {
          opt.classList.add("wrong");
        }
      });
    });

    const scoreBox = document.getElementById(`${quizId}-score`);
    if (scoreBox) {
      scoreBox.style.display = "block";
      scoreBox.textContent = `نتيجتك: ${score} من ${cards.length}`;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  window.WBApp = {
    getBookSections,
    getPageSolutions,
    renderActivityBookSolutions,
    replaceWithCurriculumQuestions,
    toggleBox,
    selectOption,
    gradeQuiz,
  };
})();
