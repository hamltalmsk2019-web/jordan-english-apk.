(function () {
  "use strict";

  const STYLE_ID = "wb-integration-styles";
  const DEFAULT_AI_WORKER =
    "https://sparkling-silence-1134.hamltalmsk2019.workers.dev";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .wb-panel { background:#fdfaff; border:1px solid #e6d8f5; border-radius:14px; padding:16px; margin:14px auto; max-width:860px; font-family:inherit; color:#2d2638; direction:rtl; text-align:right; line-height:1.7; }
      .wb-panel h3 { color:#6b46c1; margin:0 0 10px 0; border-bottom:2px solid #f3e8ff; padding-bottom:8px; font-size:17px; }
      .wb-controls { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; align-items:center; }
      .wb-btn { background:#805ad5; color:#fff; border:none; border-radius:8px; padding:9px 14px; cursor:pointer; font-family:inherit; font-size:13.5px; font-weight:700; }
      .wb-btn-soft { background:#f3e8ff; color:#553c9a; border:1px solid #d6bcfa; }
      .wb-btn-ai { background:linear-gradient(135deg,#8e54c7,#3b8ec9); color:#fff; width:100%; margin:8px 0; }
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
      .wb-ai-box { background:#f0f9ff; border:1.5px solid #bae6fd; border-radius:12px; padding:14px; margin-top:8px; line-height:1.9; font-size:14.5px; color:#0c4a6e; direction:rtl; text-align:right; }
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

  function getPageSolutions(bookPrefix, printedPage, smartKey) {
    const sections = getBookSections(bookPrefix);
    const pageNum = parseInt(printedPage, 10);

    if (!isNaN(pageNum)) {
      const matched = sections.filter((sec) => {
        const title = `${sec.key} ${sec.title || ""}`;
        const m = title.match(/(?:page|p|صفحة|ص)[\s_\-:]*(\d+)/i);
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

    return { source: "none", sections: [] };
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
      container.innerHTML = `<div class="wb-panel">لا تتوفر حلول محفوظة حالياً للكتاب (${escapeHtml(bookPrefix)}). يمكنك استخدام زر الحل بالذكاء الاصطناعي بالأعلى.</div>`;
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

  function formatAIResponse(text) {
    if (!text) return "";
    return (
      escapeHtml(text)
        // تحويل **نص** إلى خط عريض بلون بنفسجي
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#6d28d9;">$1</strong>')
        // إزالة النجوم المفردة *
        .replace(/\*/g, "")
        // تنسيق العناوين ###
        .replace(
          /^#+\s*(.*)$/gm,
          '<div style="font-weight:bold;color:#5b21b6;margin-top:10px;">$1</div>',
        )
        // حذف خطوط الجداول |---|
        .replace(/^\s*\|?[-:\s|]+\|?\s*$/gm, "")
        // تحويل فواصل الجداول | إلى نقطة أنيقة
        .replace(/\|/g, " • ")
        // تقليل الأسطر الفارغة المتكررة
        .replace(/\n{3,}/g, "\n\n")
        .trim()
        // تحويل الأسطر الجديدة إلى فواصل مرئية
        .replace(/\n/g, "<br>")
    );
  }

  async function solveCurrentPageWithAI(
    resultId,
    bookType,
    printedPage,
    imgSrc,
    btn,
  ) {
    const resEl = document.getElementById(resultId);
    if (!resEl) return;

    const workerUrl =
      typeof AI_WORKER_URL !== "undefined" && AI_WORKER_URL
        ? AI_WORKER_URL
        : DEFAULT_AI_WORKER;

    const unitTitleEl = document.getElementById("unitTitle");
    const unitName = unitTitleEl ? unitTitleEl.innerText : "";
    const bookLabel =
      bookType === "workbook"
        ? "كتاب التمارين (Activity Book)"
        : "كتاب الطالب (Student's Book)";

    // 1. البحث الذكي داخل OCR_DATA (بالمسار الكامل أو باسم الملف فقط)
    let ocrText = "";
    if (window.OCR_DATA && imgSrc) {
      const cleanSrc = imgSrc.replace(/^\.?\//, "");
      const fileName = cleanSrc.split("/").pop();
      const baseName = fileName.replace(/\.[^.]+$/, "");
      const matchedKey =
        (window.OCR_DATA[cleanSrc] && cleanSrc) ||
        (window.OCR_DATA[imgSrc] && imgSrc) ||
        Object.keys(window.OCR_DATA).find(
          (k) => k.endsWith(fileName) || k.includes(baseName),
        );
      if (matchedKey) {
        const entry = window.OCR_DATA[matchedKey];
        ocrText =
          typeof entry === "string" ? entry : (entry && entry.text) || "";
      }
    }

    // 2. خطة بديلة ذكية: جلب نص التمارين من WB_SOLUTIONS لنفس الصفحة
    if (!ocrText && typeof window.WB_SOLUTIONS === "object") {
      let bookKey = "g5_s1";
      const keyMatch = imgSrc.match(/(g\d+)[_]?s(\d+)/i);
      if (keyMatch) {
        bookKey = `${keyMatch[1]}_s${keyMatch[2]}`.toLowerCase();
      } else if (typeof state !== "undefined" && state && state.bookKey) {
        bookKey = String(state.bookKey).toLowerCase();
      }
      const bookPrefix = `${bookKey.toUpperCase()}_${bookType === "workbook" ? "AB" : "SB"}`;
      const pageData = getPageSolutions(bookPrefix, printedPage, imgSrc);
      if (pageData && pageData.sections && pageData.sections.length) {
        ocrText = pageData.sections
          .map((sec) => {
            const lines = (sec.exercises || []).flatMap((ex) =>
              (ex.items || []).map(
                (it) => `سؤال: ${it.q || ""} | جواب: ${it.a || ""}`,
              ),
            );
            return `${sec.title || ""}\n${lines.join("\n")}`;
          })
          .join("\n\n");
      }
    }

    if (btn) btn.disabled = true;
    resEl.innerHTML = `<div class="wb-ai-box" style="text-align:center;">⏳ جاري تجهيز الحل والشرح بالذكاء الاصطناعي...</div>`;

    const promptText = ocrText
      ? `اشرح وحل تمارين صفحة ${printedPage} من ${bookLabel} (${unitName}) اعتماداً حصرياً على النص التالي فقط، ولا تضف دروساً أخرى مثل التحيات إلا إن كانت موجودة في النص:\n\n${ocrText.slice(0, 2000)}`
      : `لم يتم العثور على نص مستخرج للصفحة ${printedPage} (${imgSrc}). لا تخمن التمارين، فقط اكتب للطالب: يرجى كتابة السؤال الذي تريد حله في صندوق المساعد.`;

    try {
      const r = await fetch(workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: promptText, unitName }),
      });
      const data = await r.json();
      if (!r.ok || !data || !data.reply) {
        throw new Error((data && data.error) || "لم يتم استلام رد.");
      }
      resEl.innerHTML = `<div class="wb-ai-box">${formatAIResponse(data.reply)}</div>`;
    } catch (e) {
      resEl.innerHTML = `<div class="wb-ai-box" style="background:#fff7ed;border-color:#fdba74;color:#9a3412;">❌ تعذّر الاتصال بالذكاء الاصطناعي حالياً. حاولي مرة أخرى بعد قليل.</div>`;
    } finally {
      if (btn) btn.disabled = false;
    }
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
      container.innerHTML = `<div class="wb-panel">لا توجد أسئلة مرتبطة بهذه الصفحة حالياً.</div>`;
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

  function autoInjectIntoCurrentPage() {
    injectStyles();
    const stage = document.getElementById("stageContent");
    if (!stage) return;
    const sheet = stage.querySelector(".page-sheet");
    if (!sheet) return;
    const header = sheet.querySelector(".page-header");
    if (!header) return;
    const headerText = header.textContent || "";
    const pageMatch = headerText.match(/صفحة\s+(\d+)/);
    if (!pageMatch) return;

    const printedPage = parseInt(pageMatch[1], 10);
    const img = sheet.querySelector("img");
    const imgSrc = img ? img.getAttribute("src") || "" : "";
    const isWorkbook =
      (typeof state !== "undefined" &&
        state &&
        state.currentPillar === "workbook") ||
      /📘/.test(headerText);

    const navBar = sheet.querySelector(".page-nav-bar");

    // 1. زر الحل بالذكاء الاصطناعي في الكتابين (كتاب الطالب وكتاب التمارين)
    if (!sheet.querySelector("#wb-ai-solve-wrap")) {
      const aiWrap = document.createElement("div");
      aiWrap.id = "wb-ai-solve-wrap";
      const resId = "wb-ai-solve-result";
      const bookType = isWorkbook ? "workbook" : "student";
      aiWrap.innerHTML = `
        <button type="button" class="wb-btn wb-btn-ai"
          onclick="window.WBApp.solveCurrentPageWithAI('${resId}','${bookType}',${printedPage},'${escapeJs(imgSrc)}',this)">
          🤖 حل وشرح الصفحة بالذكاء الاصطناعي
        </button>
        <div id="${resId}"></div>
      `;
      if (navBar) sheet.insertBefore(aiWrap, navBar);
      else sheet.appendChild(aiWrap);
    }

    // 2. حلول WB_SOLUTIONS الجاهزة داخل كتاب التمارين فقط
    if (isWorkbook && !sheet.querySelector("#wb-auto-solutions-box")) {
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
      if (navBar) sheet.insertBefore(box, navBar);
      else sheet.appendChild(box);
      renderActivityBookSolutions(
        bookPrefix,
        "wb-auto-solutions-box",
        printedPage,
        imgSrc,
      );
    }
  }

  function startObserver() {
    const target = document.getElementById("stageContent");
    if (!target) return;
    const observer = new MutationObserver(() => {
      autoInjectIntoCurrentPage();
    });
    observer.observe(target, { childList: true });
    autoInjectIntoCurrentPage();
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
    solveCurrentPageWithAI,
    replaceWithCurriculumQuestions,
    toggleBox,
    selectOption,
    gradeQuiz,
    autoInjectIntoCurrentPage,
  };  // === زر فحص مؤقت لحالة النصوص المستخرجة ===
  function showOCRReport() {
    const old = document.getElementById("ocr-debug-overlay");
    if (old) old.remove();

    const ocr = window.OCR_DATA || null;
    const smart = window.SMART_DATA || null;
    const wb = window.WB_SOLUTIONS || null;

    const ocrKeys = ocr ? Object.keys(ocr) : [];
    const smartKeys = smart ? Object.keys(smart) : [];
    const wbKeys = wb ? Object.keys(wb) : [];

    const emptyPages = ocrKeys.filter((k) => {
      const val =
        typeof ocr[k] === "string" ? ocr[k] : (ocr[k] && ocr[k].text) || "";
      return val.trim().length < 20;
    });

    const sampleKeys = ocrKeys.slice(0, 3).join("<br>") || "لا يوجد";
    const emptyHtml = emptyPages.length
      ? emptyPages.slice(0, 30).join("<br>") +
        (emptyPages.length > 30
          ? `<br>... وغيرها (${emptyPages.length - 30} صفحة)`
          : "")
      : "ممتاز! لا توجد صفحات فارغة.";

    const overlay = document.createElement("div");
    overlay.id = "ocr-debug-overlay";
    overlay.style.cssText =
      "position:fixed;inset:16px;z-index:99999;background:#fff;border:2px solid #6b46c1;border-radius:16px;padding:16px;overflow:auto;direction:rtl;text-align:right;font-family:inherit;font-size:14px;line-height:1.8;box-shadow:0 10px 30px rgba(0,0,0,0.3);color:#1f2937;";
    overlay.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #f3e8ff;padding-bottom:8px;margin-bottom:10px;">
        <b style="color:#6b46c1;font-size:16px;">📊 تقرير فحص النصوص</b>
        <button type="button" onclick="this.closest('#ocr-debug-overlay').remove()" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:4px 12px;font-weight:bold;">إغلاق</button>
      </div>
      <div><b>OCR_DATA:</b> ${ocr ? "✅ محمّل" : "❌ غير محمّل"} — العدد: <b>${ocrKeys.length}</b></div>
      <div><b>SMART_DATA:</b> ${smart ? "✅ محمّل" : "❌ غير محمّل"} — العدد: <b>${smartKeys.length}</b></div>
      <div><b>WB_SOLUTIONS:</b> ${wb ? "✅ محمّل" : "❌ غير محمّل"} — العدد: <b>${wbKeys.length}</b></div>
      <div style="margin-top:10px;background:#faf5ff;padding:8px;border-radius:8px;">
        <b>مثال لأول مفاتيح في OCR_DATA:</b><br>
        <span dir="ltr" style="font-size:12px;color:#553c9a;">${sampleKeys}</span>
      </div>
      <div style="margin-top:10px;background:#fff7ed;padding:8px;border-radius:8px;">
        <b>الصفحات الفارغة أو الناقصة (${emptyPages.length}):</b><br>
        <span dir="ltr" style="font-size:12px;color:#9a3412;">${emptyHtml}</span>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  // إنشاء زر عائم صغير على الشاشة لفتح التقرير في أي وقت
  function addReportButton() {
    if (document.getElementById("ocr-debug-btn")) return;
    const btn = document.createElement("button");
    btn.id = "ocr-debug-btn";
    btn.type = "button";
    btn.textContent = "📊 فحص النصوص";
    btn.style.cssText =
      "position:fixed;bottom:16px;left:16px;z-index:99998;background:#6b46c1;color:#fff;border:none;border-radius:999px;padding:10px 14px;font-weight:bold;font-size:13px;box-shadow:0 4px 12px rgba(0,0,0,0.25);";
    btn.onclick = showOCRReport;
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addReportButton);
  } else {
    addReportButton();
  }

})();
