/**
 * wb_integration.js
 * وحدة ربط حلول كتاب التمارين (WB_SOLUTIONS) مع:
 * 1) قسم كتاب التمارين (Activity Book) بنظام إظهار/إخفاء الحل النموذجي
 * 2) قسم كتاب الطالب (Pupil's Book) مع استبدال الأسئلة غير المرتبطة بالمنهج
 * 3) مولّد اختبارات مدرسية تفاعلية (اختيار من متعدد + تصحيح فوري)
 *
 * ملاحظة: يحافظ هذا الملف بالكامل على جميع ميزات التطبيق الأساسية في index.html
 * ولا يعدّل ملفات wb_solutions_*.js الأصلية.
 */

(function () {
  "use strict";

  const STYLE_ID = "wb-integration-styles";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .wb-panel {
        background: #fdfaff;
        border: 1px solid #e6d8f5;
        border-radius: 14px;
        padding: 18px;
        margin: 14px auto;
        max-width: 860px;
        font-family: 'Tajawal', sans-serif;
        color: #2d2638;
        direction: rtl;
        text-align: right;
        line-height: 1.7;
      }
      .wb-panel h3 {
        color: #6b46c1;
        margin: 0 0 10px 0;
        border-bottom: 2px solid #f3e8ff;
        padding-bottom: 8px;
        font-size: 18px;
      }
      .wb-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 14px;
        align-items: center;
      }
      .wb-btn {
        background: #805ad5;
        color: #fff;
        border: none;
        border-radius: 8px;
        padding: 8px 14px;
        cursor: pointer;
        font-family: inherit;
        font-size: 14px;
        transition: opacity 0.2s ease;
      }
      .wb-btn:hover { opacity: 0.9; }
      .wb-btn-soft {
        background: #f3e8ff;
        color: #553c9a;
        border: 1px solid #d6bcfa;
      }
      .wb-card {
        background: #fff;
        border: 1px solid #eedcf7;
        border-radius: 10px;
        padding: 12px 14px;
        margin-bottom: 10px;
      }
      .wb-card-title {
        color: #b83280;
        font-weight: bold;
        margin-bottom: 6px;
        font-size: 15px;
      }
      .wb-answer-list {
        list-style: none;
        padding: 0;
        margin: 8px 0 0 0;
      }
      .wb-answer-list li {
        padding: 6px 8px;
        border-bottom: 1px dashed #eedcf7;
        direction: ltr;
        text-align: left;
      }
      .wb-answer-list li:last-child { border-bottom: none; }
      .wb-quiz-option {
        display: block;
        width: 100%;
        text-align: left;
        direction: ltr;
        margin: 6px 0;
        padding: 8px 12px;
        background: #faf5ff;
        border: 1px solid #d6bcfa;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
      }
      .wb-quiz-option.selected {
        background: #e9d8fd;
        border-color: #6b46c1;
        font-weight: bold;
      }
      .wb-quiz-option.correct {
        background: #e6fffa;
        border-color: #38a169;
        color: #22543d;
      }
      .wb-quiz-option.wrong {
        background: #fff5f5;
        border-color: #e53e3e;
        color: #742a2a;
      }
      .wb-score-box {
        background: #f5effd;
        border-right: 4px solid #6b46c1;
        padding: 10px 14px;
        border-radius: 8px;
        margin-top: 12px;
        font-weight: bold;
        color: #44337a;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * إرجاع جميع الأقسام المرتبطة بكتاب معين مثل "G5_S1" أو "G6_S2"
   */
  function getBookSections(bookPrefix) {
    const db = window.WB_SOLUTIONS || {};
    return Object.keys(db)
      .filter((key) => key.startsWith(bookPrefix))
      .sort()
      .map((key) => ({ key, ...db[key] }));
  }

  /**
   * استخراج بنك إجابات صافية من المنهج لبناء أسئلة كتاب الطالب والاختبارات
   */
  function extractCurriculumAnswerPool(bookPrefix) {
    const sections = getBookSections(bookPrefix);
    const pool = [];

    sections.forEach((sec) => {
      (sec.exercises || []).forEach((ex) => {
        (ex.items || []).forEach((item) => {
          const raw = String(item.a || "").trim();
          if (!raw) return;
          if (/Answer\s*key/i.test(raw) || /\b\d+\s+[a-zA-Z]/.test(raw)) {
            const cleaned = raw.replace(/Answer\s*key\s*:?/gi, "").trim();
            cleaned.split(/[,;]/).forEach((part) => {
              const token = part.replace(/^\d+[\.\)\-\s]*/, "").trim();
              if (
                token.length >= 2 &&
                token.length <= 40 &&
                !/^[\d\s\-•]+$/.test(token)
              ) {
                pool.push(token);
              }
            });
          }
        });
      });
    });

    return [...new Set(pool)];
  }

  /**
   * 1) عرض حلول كتاب التمارين داخل حاوية محددة مع زر إظهار/إخفاء لكل قسم
   */
  function renderActivityBookSolutions(bookPrefix, containerId) {
    injectStyles();
    const container = document.getElementById(containerId);
    if (!container) return;

    const sections = getBookSections(bookPrefix);
    if (!sections.length) {
      container.innerHTML = `<div class="wb-panel">لا تتوفر حلول محفوظة حالياً للكتاب (${bookPrefix}).</div>`;
      return;
    }

    let html = `
      <div class="wb-panel">
        <h3>حلول كتاب التمارين (${bookPrefix.replace("_", " - ")})</h3>
        <p style="margin-top:0;font-size:13px;color:#5a4d6d;">
          عدد الأقسام المتاحة: <strong>${sections.length}</strong> — اضغط على زر «إظهار الحل» تحت كل قسم للتحقق من إجابتك.
        </p>
    `;

    sections.forEach((sec, idx) => {
      const ansId = `wb-ans-${bookPrefix}-${idx}`;
      const items = [];
      (sec.exercises || []).forEach((ex) => {
        (ex.items || []).forEach((it) => {
          if (it && it.a) items.push(it.a);
        });
      });

      html += `
        <div class="wb-card">
          <div class="wb-card-title">${sec.title || sec.key}</div>
          <button class="wb-btn wb-btn-soft" type="button" onclick="window.WBApp.toggleBox('${ansId}', this)">
            إظهار الحل النموذجي
          </button>
          <div id="${ansId}" style="display:none;margin-top:8px;">
            <ul class="wb-answer-list">
              ${items.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  /**
   * 2) حذف الأسئلة السابقة غير المرتبطة بالمنهج واستبدالها بأسئلة كتاب الطالب المشتقة من دليل المعلم
   */
  function replaceWithCurriculumQuestions(bookPrefix, containerId, count = 5) {
    injectStyles();
    const container = document.getElementById(containerId);
    if (!container) return;

    // مسح أي أسئلة قديمة غير مرتبطة بالمنهج داخل الحاوية
    container.innerHTML = "";

    const pool = extractCurriculumAnswerPool(bookPrefix);
    if (pool.length < 4) {
      container.innerHTML = `<div class="wb-panel">لا توجد إجابات كافية لتوليد أسئلة لهذا الكتاب (${bookPrefix}) حالياً.</div>`;
      return;
    }

    const questions = buildMcqQuestions(pool, count, bookPrefix);
    const quizId = `wb-quiz-${bookPrefix}`;

    let html = `
      <div class="wb-panel" id="${quizId}">
        <h3>أسئلة كتاب الطالب واختبار تدريبي (${bookPrefix.replace("_", " - ")})</h3>
        <div class="wb-controls">
          <button class="wb-btn wb-btn-soft" type="button" onclick="window.WBApp.replaceWithCurriculumQuestions('${bookPrefix}', '${containerId}', ${count})">
            توليد أسئلة جديدة
          </button>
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
              </button>`,
              )
              .join("")}
          </div>
        </div>
      `;
    });

    html += `<div class="wb-score-box" id="${quizId}-score" style="display:none;"></div></div>`;
    container.innerHTML = html;
  }

  function buildMcqQuestions(pool, count, bookPrefix) {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(count, pool.length));

    return selected.map((correct) => {
      const distractors = pool
        .filter((w) => w !== correct)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [correct, ...distractors].sort(() => Math.random() - 0.5);

      return {
        question: `اختر المفردة أو التركيب الصحيح من منهج ${bookPrefix.replace("_", " ")}:`,
        options,
        answer: correct,
      };
    });
  }

  function toggleBox(id, btn) {
    const el = document.getElementById(id);
    if (!el) return;
    const isHidden = el.style.display === "none";
    el.style.display = isHidden ? "block" : "none";
    if (btn) {
      btn.textContent = isHidden
        ? "إخفاء الحل النموذجي"
        : "إظهار الحل النموذجي";
    }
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
      const options = card.querySelectorAll(".wb-quiz-option");
      options.forEach((opt) => {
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
      .replace(/"/g, "&quot;");
  }

  // واجهة موحّدة يمكن استدعاؤها من أزرار index.html الحالية دون أي تعارض
  window.WBApp = {
    getBookSections,
    extractCurriculumAnswerPool,
    renderActivityBookSolutions,
    replaceWithCurriculumQuestions,
    toggleBox,
    selectOption,
    gradeQuiz,
  };
})();
