import os
import json
import fitz  # PyMuPDF
import pytesseract
from PIL import Image
import io

# === أضف هنا أي كتاب جديد مستقبلاً بنفس الصيغة ===
# المفتاح = {GRADE}_{SEMESTER}_{BOOK}
BOOKS_CONFIG = {
    "G5_S1_AB": "books/g5_s1_ab.pdf",
    # "G5_S1_PB": "books/g5_s1_pb.pdf",
    # "G6_S1_AB": "books/g6_s1_ab.pdf",
}

OUTPUT_JS = "ocr_data.js"

# تحميل البيانات السابقة إن وجدت حتى لا نمسح الكتب السابقة
ocr_data = {}
if os.path.exists(OUTPUT_JS):
    with open(OUTPUT_JS, "r", encoding="utf-8") as f:
        raw = f.read().replace("window.OCR_DATA =", "").strip().rstrip(";")
        if raw.startswith("{"):
            ocr_data = json.loads(raw)

for book_key, pdf_path in BOOKS_CONFIG.items():
    if not os.path.exists(pdf_path):
        print(f"تخطي {book_key}: الملف {pdf_path} غير موجود.")
        continue

    print(f"جاري معالجة الكتاب: {book_key} ...")
    doc = fitz.open(pdf_path)

    for page_index in range(len(doc)):
        page_num = page_index + 1
        page_id = f"{book_key}_P{page_num}"
        page = doc[page_index]

        # 1. محاولة استخراج النص المباشر
        text = page.get_text("text").strip()

        # 2. إذا كانت الصفحة صورة (نص قليل أو فارغ)، نستخدم OCR تلقائياً
        if len(text) < 25:
            pix = page.get_pixmap(dpi=200)
            img = Image.open(io.BytesIO(pix.tobytes("png")))
            text = pytesseract.image_to_string(img, lang="eng").strip()

        ocr_data[page_id] = {
            "id": page_id,
            "page": page_num,
            "text": text,
            "has_text": len(text) > 0
        }

    doc.close()
    print(f"اكتمل الكتاب {book_key} ({len(doc) if not doc.is_closed else 'كل الصفحات'})")

# حفظ النتيجة النهائية كملف JS جاهز للتطبيق
with open(OUTPUT_JS, "w", encoding="utf-8") as out:
    out.write("window.OCR_DATA = ")
    json.dump(ocr_data, out, ensure_ascii=False, indent=2)
    out.write(";\n")

print(f"تم تحديث {OUTPUT_JS} بنجاح! إجمالي الصفحات: {len(ocr_data)}")
