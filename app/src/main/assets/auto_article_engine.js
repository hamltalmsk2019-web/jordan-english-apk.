// ========= محرّك التعرف التلقائي على صفحات القراءة والقطع =========
window.renderSmartPage = function (page, unit, pageKey) {
  const safeKey =
    pageKey || `p_${page.num || Math.random().toString(36).slice(2)}`;

  // 1. إذا كانت الصفحة تملك مقالاً مفصّلاً مسبقاً (article / paragraphs)
  if (page.article && Array.isArray(page.article) && page.article.length > 0) {
    return buildAutoArticleHTML(
      safeKey,
      page.title,
      page.article,
      page.qa,
      unit && unit.quiz,
      page.comparison,
      page.tip,
    );
  }

  // 2. تحليل تلقائي للنص العادي (page.content) لمعرفة هل هو قطعة/مقال أم مجرد سطر قصير
  const rawContent = (page.content || "").trim();
  const isReadingPage =
    /reading|story|article|culture|writing|text/i.test(page.title || "") ||
    rawContent.length > 110 ||
    rawContent.includes("\n");

  if (!isReadingPage) {
    // صفحة عادية (مفردات/مراجعة قصيرة) + نعرض لها الأسئلة فقط مع العدسة الذكية
    return buildSimplePageHTML(safeKey, page, rawContent);
  }

  // 3. تقسيم النص تلقائياً إلى فقرات
  const autoParagraphs = rawContent
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => ({
      heading: i === 0 ? "النص / الفقرة 1" : `الفقرة ${i + 1}`,
      en: line,
      ar: (page.reading && page.reading[i] && page.reading[i].ar) || "",
    }));

  // 4. ربط أسئلة الفهم إن وُجدت
  const qaList = Array.isArray(page.qa) ? page.qa : [];

  return buildAutoArticleHTML(
    safeKey,
    page.title,
    autoParagraphs,
    qaList,
    null,
    null,
    null,
  );
};

// ========= بناء الواجهة التفاعلية للقطعة =========
function buildAutoArticleHTML(
  key,
  title,
  paragraphs,
  qaList,
  quizList,
  comparison,
  tip,
) {
  const parasHtml = paragraphs
    .map((p, i) => {
      const hasAr = Boolean(p.ar && p.ar.trim());
      return `
      <div class="para-card" style="background:#fff;border:1px solid #f3e8ff;border-radius:14px;padding:14px;margin:10px 0;">
        ${p.heading ? `<div style="font-weight:bold;color:#9d174d;font-size:0.9rem;margin-bottom:6px;">${p.heading}</div>` : ""}
        <div class="para-en smart-lens-text" style="direction:ltr;text-align:left;color:#1f2937;line-height:1.7;white-space:pre-line;margin-bottom:10px;">
          ${escapeHtml(p.en)}
        </div>
        <button type="button" class="btn-soft"
          onclick="smartToggleTranslate('${key}_p${i}', this, ${JSON.stringify(p.en).replace(/"/g, "&quot;")}, ${hasAr})">
          إظهار الترجمة
        </button>
        <div class="para-ar hidden" id="${key}_p${i}"
          style="background:#fdf2f8;color:#4c1d95;padding:10px 12px;border-radius:10px;margin-top:8px;border-right:3px solid #ec4899;line-height:1.7;">
          ${hasAr ? escapeHtml(p.ar) : "جاري جلب الترجمة..."}
        </div>
      </div>
    `;
    })
    .join("");

  const compHtml = comparison
    ? `
    <div style="overflow-x:auto;margin:10px 0;">
      <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e9d5ff;">
        <thead>
          <tr>${comparison.headers.map((h) => `<th style="background:#a855f7;color:#fff;padding:9px;">${h}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${comparison.rows.map((r) => `<tr>${r.map((c) => `<td style="padding:8px;border-bottom:1px solid #f3e8ff;text-align:center;">${c}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `
    : "";

  const tipHtml = tip
    ? `
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:12px;margin:10px 0;color:#92400e;">
      <div style="font-weight:bold;margin-bottom:4px;">${tip.title}</div>
      <div>${tip.desc}</div>
      <div style="direction:ltr;text-align:left;margin-top:4px;">${tip.example}</div>
    </div>
  `
    : "";

  const qaHtml = (qaList || [])
    .map(
      (item, idx) => `
    <div style="background:#fff;border:1px solid #f3e8ff;border-radius:12px;padding:12px;margin:8px 0;">
      <div style="font-weight:bold;color:#581c87;margin-bottom:6px;">❓ ${escapeHtml(item.q)}</div>
      <button type="button" class="btn-soft" onclick="toggleElement('${key}_qa${idx}', this, 'إظهار الإجابة', 'إخفاء الإجابة')">
        إظهار الإجابة
      </button>
      <div class="hidden" id="${key}_qa${idx}" style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#faf5ff;color:#4c1d95;">
        ${escapeHtml(item.a)}
      </div>
    </div>
  `,
    )
    .join("");

  return `
    <div class="auto-article-box" id="auto_${key}" style="direction:rtl;margin:12px 0;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:linear-gradient(135deg,#f3e8ff,#fdf2f8);padding:10px 14px;border-radius:12px;border:1px solid #e9d5ff;">
        <strong style="color:#6b21a8;">📖 قراءة تفاعلية: ${escapeHtml(title || "")}</strong>
        <button type="button" class="btn-soft" onclick="toggleAllAutoAr('${key}', this)">إظهار كل الترجمات</button>
      </div>
      ${compHtml}
      ${parasHtml}
      ${tipHtml}
      ${qaHtml ? `<div style="margin-top:12px;"><strong style="color:#9d174d;">أسئلة الفهم والاستيعاب</strong>${qaHtml}</div>` : ""}
    </div>
  `;
}

// ========= عرض الصفحات القصيرة العادية =========
function buildSimplePageHTML(key, page, rawContent) {
  const qaHtml = (page.qa || [])
    .map(
      (item, idx) => `
    <div style="background:#fff;border:1px solid #f3e8ff;border-radius:12px;padding:12px;margin:8px 0;">
      <div style="font-weight:bold;color:#581c87;margin-bottom:6px;">❓ ${escapeHtml(item.q)}</div>
      <button type="button" class="btn-soft" onclick="toggleElement('${key}_qa${idx}', this, 'إظهار الإجابة', 'إخفاء الإجابة')">
        إظهار الإجابة
      </button>
      <div class="hidden" id="${key}_qa${idx}" style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#faf5ff;color:#4c1d95;">
        ${escapeHtml(item.a)}
      </div>
    </div>
  `,
    )
    .join("");

  return `
    <div style="direction:rtl;margin:10px 0;">
      ${rawContent ? `<div class="smart-lens-text" style="direction:ltr;text-align:left;background:#fff;padding:12px;border-radius:12px;border:1px solid #f3e8ff;margin-bottom:10px;">${escapeHtml(rawContent)}</div>` : ""}
      ${qaHtml}
    </div>
  `;
}

// ========= الترجمة التلقائية الفورية مع التخزين المؤقت =========
async function smartToggleTranslate(id, btn, enText, hasStaticAr) {
  const box = document.getElementById(id);
  if (!box) return;

  const isCurrentlyHidden = box.classList.contains("hidden");
  if (!isCurrentlyHidden) {
    box.classList.add("hidden");
    btn.textContent = "إظهار الترجمة";
    return;
  }

  box.classList.remove("hidden");
  btn.textContent = "إخفاء الترجمة";

  if (hasStaticAr || box.dataset.loaded === "true") return;

  const cacheKey = "tr_ar_" + enText.slice(0, 60);
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    box.textContent = cached;
    box.dataset.loaded = "true";
    return;
  }

  box.textContent = "جاري الترجمة...";
  try {
    // واجهة ترجمة مجانية تلقائية (MyMemory)
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(enText)}&langpair=en|ar`;
    const res = await fetch(url);
    const data = await res.json();
    const translated =
      (data && data.responseData && data.responseData.translatedText) ||
      "تعذرت الترجمة حالياً.";
    box.textContent = translated;
    box.dataset.loaded = "true";
    localStorage.setItem(cacheKey, translated);
  } catch (e) {
    box.textContent = "تحقق من الاتصال بالإنترنت لإظهار الترجمة التلقائية.";
  }
}

function toggleElement(id, btn, showTxt, hideTxt) {
  const el = document.getElementById(id);
  if (!el) return;
  const hidden = el.classList.toggle("hidden");
  btn.textContent = hidden ? showTxt : hideTxt;
}

function toggleAllAutoAr(key, btn) {
  const container = document.getElementById("auto_" + key);
  if (!container) return;
  const buttons = container.querySelectorAll(".para-card .btn-soft");
  const openAll = btn.dataset.open !== "true";
  buttons.forEach((b) => {
    const isShowing = b.textContent.trim() === "إخفاء الترجمة";
    if (openAll && !isShowing) b.click();
    if (!openAll && isShowing) b.click();
  });
  btn.dataset.open = openAll ? "true" : "false";
  btn.textContent = openAll ? "إخفاء كل الترجمات" : "إظهار كل الترجمات";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
