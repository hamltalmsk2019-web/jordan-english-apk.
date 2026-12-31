import os
import json
import glob
import re
from PIL import Image
import pytesseract

try:
    from pyzbar.pyzbar import decode as decode_qr
    HAS_PYZBAR = True
except Exception:
    HAS_PYZBAR = False


def natural_sort_key(path):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", path)]


def clean_and_split_sentences(raw_text):
    """ينظف النص من رموز الـ OCR ويدمج الأسطر المقطوعة، ثم يفصل الجمل الكاملة بـ ||."""
    if not raw_text:
        return ""

    # توحيد الفواصل السابقة (||) إلى أسطر جديدة لإعادة دمجها بشكل ذكي
    text = raw_text.replace(" || ", "\n").replace("\r\n", "\n").replace("\r", "\n")

    # حذف الرموز الغريبة الناتجة عن الـ OCR
    text = re.sub(r"[©®™@#|•■□▪§¶°~`]", " ", text)

    raw_lines = []
    for line in text.splitlines():
        line = re.sub(r"\s+", " ", line).strip()
        if line and re.search(r"[a-zA-Z0-9]", line):
            raw_lines.append(line)

    if not raw_lines:
        return ""

    # دمج الأسطر التي تنتمي لنفس الجملة
    merged_lines = []
    for line in raw_lines:
        if (
            merged_lines
            and not re.search(r"[.!?:]$", merged_lines[-1])
            and not re.match(r"^\d+[\.\)]?\s+[A-Z]", line)
        ):
            merged_lines[-1] += " " + line
        else:
            merged_lines.append(line)

    # تقسيم الفقرات الطويلة عند نهاية كل جملة (. ! ?)
    final_sentences = []
    for block in merged_lines:
        parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'])", block)
        for p in parts:
            p = p.strip()
            if len(p) > 2 and re.search(r"[a-zA-Z]", p):
                final_sentences.append(p)

    return " || ".join(final_sentences)


def extract_qr_links(image_path):
    if not HAS_PYZBAR:
        return []
    try:
        img = Image.open(image_path)
        decoded = decode_qr(img)
        links = []
        for idx, obj in enumerate(decoded, start=1):
            url = obj.data.decode("utf-8", errors="ignore").strip()
            if url.startswith("http") and url not in [x["url"] for x in links]:
                links.append({
                    "label": f"ملف صوتي {idx}" if len(decoded) > 1 else "ملف صوتي",
                    "url": url
                })
        return links
    except Exception:
        return []


def extract_text_with_tesseract(image_path):
    img = Image.open(image_path)
    # تحسين بسيط للصورة لرفع دقة استخراج الإنجليزية
    img = img.convert("L")
    text = pytesseract.image_to_string(img, lang="eng")
    # تنظيف النص ودمج الجمل المقطوعة
    return clean_and_split_sentences(text)


def _parse_js_object(content, var_name):
    marker = f"window.{var_name} ="
    idx = content.find(marker)
    if idx == -1:
        return {}
    start = content.find("{", idx)
    if start == -1:
        return {}
    decoder = json.JSONDecoder()
    obj, _ = decoder.raw_decode(content[start:])
    return obj if isinstance(obj, dict) else {}


def load_existing():
    ocr_data, smart_data = {}, {}
    if os.path.exists("ocr_data.js"):
        try:
            with open("ocr_data.js", "r", encoding="utf-8") as f:
                content = f.read()
            ocr_data = _parse_js_object(content, "OCR_DATA")
            smart_data = _parse_js_object(content, "SMART_DATA")
        except Exception as e:
            print(f"Warning: could not parse existing ocr_data.js: {e}", flush=True)
    return ocr_data, smart_data


def save_outputs(ocr_data, smart_data):
    with open("ocr_data.js", "w", encoding="utf-8") as f:
        f.write("window.OCR_DATA = ")
        json.dump(ocr_data, f, ensure_ascii=False, indent=2)
        f.write(";\n\nwindow.SMART_DATA = ")
        json.dump(smart_data, f, ensure_ascii=False, indent=2)
        f.write(";\n")


def main():
    ocr_data, smart_data = load_existing()

    # إعادة تنظيف وتنسيق النصوص الموجودة مسبقاً لتصحيح التقسيم فوراً
    reformatted_count = 0
    for key, val in list(ocr_data.items()):
        if isinstance(val, str) and val.strip():
            cleaned = clean_and_split_sentences(val)
            if cleaned != val:
                ocr_data[key] = cleaned
                reformatted_count += 1

    folders = sorted(glob.glob("pages_*") + glob.glob("wb_*"))

    total_new = 0
    for folder in folders:
        if not os.path.isdir(folder):
            continue
        images = sorted(
            glob.glob(os.path.join(folder, "*.jpg"))
            + glob.glob(os.path.join(folder, "*.jpeg"))
            + glob.glob(os.path.join(folder, "*.png")),
            key=natural_sort_key
        )
        updated = False
        for img_path in images:
            key = img_path.replace("\\", "/")
            qr_links = extract_qr_links(img_path)

            # إذا كان النص موجوداً وممتلئاً مسبقاً، نحدّث روابط QR فقط ونتخطى الاستخراج
            existing_text = ocr_data.get(key, "")
            if isinstance(existing_text, str) and len(existing_text.strip()) >= 20:
                if key in smart_data:
                    smart_data[key]["audio_links"] = qr_links
                continue

            try:
                ocr_text = extract_text_with_tesseract(img_path)
                ocr_data[key] = ocr_text
                if key in smart_data:
                    smart_data[key]["audio_links"] = qr_links
                updated = True
                total_new += 1
                print(f"✅ Extracted: {key} ({len(ocr_text)} chars, QR: {len(qr_links)})", flush=True)
            except Exception as e:
                print(f"❌ Error on {key}: {e}", flush=True)

        if updated:
            save_outputs(ocr_data, smart_data)

    save_outputs(ocr_data, smart_data)
    print(f"\n🎉 Done! Total OCR pages: {len(ocr_data)} (New: {total_new}, Reformatted: {reformatted_count}), SMART pages: {len(smart_data)}", flush=True)


if __name__ == "__main__":
    main()
