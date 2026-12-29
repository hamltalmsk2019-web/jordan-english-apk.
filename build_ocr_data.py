import os
import re
import io
import json
import gdown
import fitz  # PyMuPDF
import pytesseract
from PIL import Image

# === الروابط الفعلية لكتب التمارين الستة (Activity Books) من Google Drive ===
BOOKS_CONFIG = {
    "G5_S1_AB": "https://drive.google.com/file/d/1HYH5ScTJpy_0dEvUh76IYMLONDHsvecq/view",
    "G5_S2_AB": "https://drive.google.com/file/d/1jiSfklED3_9lHlVHN9d5WSAUpNYWBHIG/view",
    "G6_S1_AB": "https://drive.google.com/file/d/1mc8LsCiqIO0zwIPX-OIOSb4W1ilCD_Ho/view",
    "G6_S2_AB": "https://drive.google.com/file/d/1uwfLgogl1DbiWYDsuqnPMogxgN021R0N/view",
    "G7_S1_AB": "https://drive.google.com/file/d/1z9UT5FHdlDQyeKEbIHTSezqFb2hicMHv/view",
    "G7_S2_AB": "https://drive.google.com/file/d/1LTBmRA_mhEfdo1hZSDg85w8n25FkqMLo/view",
}

OUTPUT_JS = "ocr_data.js"
TEMP_PDF = "temp_book.pdf"

def extract_drive_id(url_or_id: str) -> str:
    """يستخرج معرّف الملف من رابط Google Drive تلقائياً."""
    match = re.search(r"/d/([a-zA-Z0-9_-]+)", url_or_id)
    if match:
        return match.group(1)
    match = re.search(r"id=([a-zA-Z0-9_-]+)", url_or_id)
    if match:
        return match.group(1)
    return url_or_id.strip()

# تحميل البيانات السابقة إن وجدت حتى لا نمسح الكتب السابقة
ocr_data = {}
if os.path.exists(OUTPUT_JS):
    with open(OUTPUT_JS, "r", encoding="utf-8") as f:
        raw = f.read().replace("window.OCR_DATA =", "").strip().rstrip(";")
        if raw.startswith("{"):
            ocr_data = json.loads(raw)

for book_key, drive_link in BOOKS_CONFIG.items():
    if "ضع_رابط" in drive_link or not drive_link.strip():
        print(f"تخطي {book_key}: لم يتم إضافة الرابط بعد.")
        continue

    print(f"\n=== جاري تحميل الكتاب: {book_key} ===")
    file_id = extract_drive_id(drive_link)
    download_url = f"https://drive.google.com/uc?id={file_id}"

    try:
        gdown.download(download_url, TEMP_PDF, quiet=False)
    except Exception as e:
        print(f"فشل تحميل {book_key}: {e}")
        continue

    if not os.path.exists(TEMP_PDF):
        print(f"تعذّر العثور على الملف بعد تحميل {book_key}. تأكد أن المشاركة 'أي شخص لديه الرابط'.")
        continue

    print(f"جاري استخراج النصوص من: {book_key} ...")
    doc = fitz.open(TEMP_PDF)
    total_pages = len(doc)

    for page_index in range(total_pages):
        page_num = page_index + 1
        page_id = f"{book_key}_P{page_num}"
        page = doc[page_index]

        # 1. محاولة استخراج النص المباشر
        text = page.get_text("text").strip()

        # 2. إذا كانت الصفحة صورة (أقل من 25 حرفاً)، يشغّل OCR تلقائياً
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

    # حذف ملف الـ PDF المؤقت بعد المعالجة
    if os.path.exists(TEMP_PDF):
        os.remove(TEMP_PDF)

    print(f"اكتمل {book_key} ({total_pages} صفحة).")

# حفظ النتيجة النهائية كملف JS جاهز للتطبيق
with open(OUTPUT_JS, "w", encoding="utf-8") as out:
    out.write("window.OCR_DATA = ")
    json.dump(ocr_data, out, ensure_ascii=False, indent=2)
    out.write(";\n")

print(f"\nتم تحديث {OUTPUT_JS} بنجاح! إجمالي الصفحات المحفوظة: {len(ocr_data)}")
