(function () {
  "use strict";

  const STYLE_ID = "wb-integration-styles";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .wb-panel { background:#fdfaff; border:1px solid #e6d8f5; border-radius:14px; padding:16px; margin:14px auto; max-width:860px; font-family:inherit; color:#2d2638; direction:rtl; text-align:right; line-height:1.7; }
      .wb-panel h3 { color:#6b46c1; margin:0 0 10px 0; border-bottom:2px solid #f3e8ff; padding-bottom:8px; font-size:17px; }
      .wb-controls { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; align-items:center; }
      .wb-btn { background:#805ad5; color:#fff; border:none; border-radius:8px; padding:8px 14px; cursor:pointer; font-family:inherit; font-size:13.5px; font-weight:700; }
      .wb-btn-soft { background:#f3e8ff; color:#553c9a; border:1px solid #d6bcfa; }
      .wb-card { background:#fff; border:1px solid #eedcf7; border-radius:10px; padding:12px 14px; margin-bottom:10px; }
      .wb-card-title { color:#b83280; font-weight:800; margin-bottom:6px; font-size:15px; }
      .wb-idea { background:#eef2ff; border-right:3px solid #6366f1; padding:8px 10px; border-radius:8px; font-size:13px; color:#312e81; margin-bottom:8px; }
      .wb-vocab-list { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
      .wb-vocab-chip { background:#faf5ff; border:1px solid #d8b4fe; border-radius:999px; padding:4px 10px; font-size:12.5px; cursor:pointer; }
      .wb-answer-list { list-style:none; padding:0; margin:8px 0 0 0; }
      .wb-answer-list li { padding:8px 10px; border-bottom:1px dashed #eedcf7; }
      .wb-answer-list li:last-child { border-bottom:none; }
      .wb-q { font-weight:700; color:#4c1d95; font-size:13px; direction:ltr; text-align:left; }
      .wb-a { font-weight:700; color:#1f2937; font-size:13.5px; direction:ltr; text-align:left; margin-top:2px; }
      .wb-exp { direction:rtl; text-align:right; color:#553c9a; font-size:12.5px; margin-top:4px; }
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
    const pref = String(bookPrefix || "").toUpperCase();
    return Object.keys(db)
      .filter((key) => key.toUpperCase().startsWith(pref))
      .sort(naturalCompare)
      .map((key) => ({ key, ...db[key] }));
  }

  /**
   * جلب حلول صفحة محددة من دليل المعلم إن وُجدت، وإلا من تحليل الذكاء الاصطناعي، وإلا عرض جميع أقسام الكتاب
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

    const smart = smartKey ? (window.SMART_DATA || {})[smartKey] : null;
    if (smart && Array.isArray(smart.solutions) && smart.solutions.length) {
      return {
        source: "gemini",
        sections: smart.solutions.map((s, i) => ({
          key: `${smartKey}_s${i}`,
          title: s.exercise || `تمرين ${i + 1}`,
          exercises: [
            {
              items: (s.answers || []).map((a) => ({
                q: a.item ? `${a.item}` : "",
                a: `${a.answer || ""}`,
                why: a.explanation_ar || "",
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

    const allSections = getBookSections(bookPrefix);
    const isFiltered =
      source === "guide" && allSections.length > sections.length;

    const label =
      source === "guide"
        ? "مطابق لصفحة كتاب التمارين"
        : source === "gemini"
          ? "مستخرج تلقائياً بالذكاء الاصطناعي"
          : `جميع حلول الكتاب (${sections.length} أقسام)`;

    let html = `
      <div class="wb-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border-bottom:2px solid #f3e8ff;padding-bottom:8px;margin-bottom:10px;">
          <h3 style="border:none;margin:0;padding:0;">📘 حلول كتاب التمارين — <small style="font-weight:600;color:#6b46c1;">${label}</small></h3>
          ${
            isFiltered
              ? `<button class="wb-btn wb-btn-soft" type="button" onclick="window.WBApp.renderActivityBookSolutions('${escapeJs(bookPrefix)}','${escapeJs(containerId)}',null,null)">عرض كل الأقسام (${allSections.length})</button>`
              : ""
          }
        </div>
    `;

    sections.forEach((sec, idx) => {
      const ansId = `wb-ans-${String(bookPrefix).replace(/[^a-zA-Z0-9_-]/g, "_")}-${idx}`;
      const items = [];
      (sec.exercises || []).forEach((ex) => {
        (ex.items || []).forEach((it) => {
          if (it && it.a) items.push(it);
        });
      });

      const vocabHtml =
        Array.isArray(sec.vocab) && sec.vocab.length
          ? `<div class="wb-vocab-list">${sec.vocab
              .map(
                (v) =>
                  `<span class="wb-vocab-chip" onclick="if(typeof speak==='function')speak('${escapeJs(v.word || "")}')">🔊 <b dir="ltr">${escapeHtml(v.word || "")}</b>: ${escapeHtml(v.meaning_ar || "")}</span>`,
              )
              .join("")}</div>`
          : "";

      html += `
        <div class="wb-card">
          <div class="wb-card-title">${escapeHtml(sec.title || sec.key)}</div>
          ${sec.idea_ar ? `<div class="wb-idea">💡 ${escapeHtml(sec.idea_ar)}</div>` : ""}
          ${vocabHtml}
          <button class="wb-btn wb-btn-soft" type="button" onclick="window.WBApp.toggleBox('${ansId}', this)">
            إظهار الحل النموذجي
          </button>
          <div id="${ansId}" style="display:none;margin-top:8px;">
            <ul class="wb-answer-list">
              ${items
                .map((it) => {
                  const reason = it.why || it.exp || "";
                  return `
                <li>
                  ${it.q ? `<div class="wb-q">❓ ${escapeHtml(it.q)}</div>` : ""}
                  <div class="wb-a">✅ ${escapeHtml(it.a)}</div>
                  ${reason ? `<div class="wb-exp">💡 ${escapeHtml(reason)}</div>` : ""}
                </li>
              `;
                })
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

  function escapeJs(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/\n/g, " ");
  }

  // ربط تلقائي مع صفحة كتاب التمارين في index.html دون الحاجة لتعديل index.html
  function autoInjectIntoActivityPage() {
    const stage = document.getElementById("stageContent");
    if (!stage) return;
    const sheet = stage.querySelector(".page-sheet");
    if (!sheet) return;
    const header = sheet.querySelector(".page-header");
    if (!header) return;
    const headerText = header.textContent || "";
    const pageMatch = headerText.match(/صفحة\s+(\d+)/);
    if (!pageMatch) return;
    if (stage.querySelector("#wb-auto-solutions-box")) return;

    const printedPage = parseInt(pageMatch[1], 10);
    const img = sheet.querySelector("img");
    const imgSrc = img ? img.getAttribute("src") || "" : "";

    let bookKey = "g5_s1";
    const keyMatch = imgSrc.match(/(g\d+)[_]?s(\d+)/i);
    if (keyMatch) {
      bookKey = `${keyMatch[1]}_s${keyMatch[2]}`.toLowerCase();
    } else if (typeof state !== "undefined" && state && state.bookKey) {
      bookKey = String(state.bookKey).toLowerCase();
    }

    const bookPrefix = `${bookKey.toUpperCase()}_AB`;
    const box = document.createElement("div");
    box.id = "wb-auto-solutions-box";
    const navBar = sheet.querySelector(".page-nav-bar");
    if (navBar) {
      sheet.insertBefore(box, navBar);
    } else {
      sheet.appendChild(box);
    }
    renderActivityBookSolutions(
      bookPrefix,
      "wb-auto-solutions-box",
      printedPage,
      imgSrc,
    );
  }

  function startObserver() {
    const target = document.getElementById("stageContent");
    if (!target) return;
    const observer = new MutationObserver(() => {
      autoInjectIntoActivityPage();
    });
    observer.observe(target, { childList: true });
    autoInjectIntoActivityPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObserver);
  } else {
    startObserver();
  }

  window.WBApp = {
    getBookSections,
    getPageSolutions,
    renderActivityBookSolutions,
    replaceWithCurriculumQuestions,
    toggleBox,
    selectOption,
    gradeQuiz,
    autoInjectIntoActivityPage,
  };
})();
