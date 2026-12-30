import os
import json
import glob
import time
import re
from google import genai
from google.genai import types
from PIL import Image

try:
    from pyzbar.pyzbar import decode as decode_qr
    HAS_PYZBAR = True
except Exception:
    HAS_PYZBAR = False

API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    raise ValueError("GEMINI_API_KEY is missing! Please add it in GitHub Secrets.")

client = genai.Client(api_key=API_KEY)

SMART_PROMPT = """
You are an expert English curriculum assistant for the Jordanian school curriculum.
Analyze this textbook/activity book page image and return ONLY valid JSON with this exact structure:
{
  "printed_page": null,
  "unit_number": null,
  "ocr_text": "Extract all readable English text strictly in reading order. Put ' || ' between separate speech bubbles or sections. Attach exercise numbers to the start of their sentence (e.g. '1. Hello'). Omit standalone page numbers.",
  "page_idea_ar": "ملخص من سطر واحد بالعربية لفكرة الصفحة وهدفها التعليمي.",
  "sections": [
    {
      "title": "Section or Exercise number/title (e.g. Exercise 1)",
      "en": "English text for this section",
      "ar": "الترجمة العربية الدقيقة لهذا القسم"
    }
  ],
  "solutions": [
    {
      "exercise": "Exercise 1",
      "answers": [
        {"item": "1", "answer": "Exact answer in English", "explanation_ar": "شرح مختصر للحل بالعربية"}
      ]
    }
  ],
  "vocabulary": [
    {"word": "example", "meaning_ar": "مثال", "example": "Short sentence from the page."}
  ],
  "grammar": {
    "title": "Grammar rule title or null if no grammar focus on this page",
    "explanation_ar": "شرح عربي مبسّط جداً للقاعدة إن وجدت أو null",
    "examples": ["Example sentence 1"]
  },
  "questions": [
    {
      "type": "vocab",
      "question_ar": "سؤال عن معنى كلمة من الصفحة",
      "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
      "answer_index": 0
    }
  ]
}
Set printed_page and unit_number as integers if visible on the page, otherwise null.
Include 3 to 6 key vocabulary items and 3 to 5 targeted questions.
"""

def natural_sort_key(path):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", path)]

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

def clean_json_text(raw):
    raw = raw.strip()
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw)
    return raw.strip()

def analyze_page_with_gemini(image_path, retries=3):
    img = Image.open(image_path)
    for attempt in range(1, retries + 1):
        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=[img, SMART_PROMPT],
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                ),
            )
            return json.loads(clean_json_text(response.text or "{}"))
        except Exception as e:
            err = str(e)
            if ("503" in err or "429" in err) and attempt < retries:
                wait = 6 * attempt
                print(f"Temporary error on {image_path}, retrying ({attempt}/{retries}) in {wait}s...")
                time.sleep(wait)
            else:
                raise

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
            print(f"Warning: could not parse existing ocr_data.js: {e}")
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
    folders = sorted(glob.glob("pages_*") + glob.glob("wb_*"))

    for folder in folders:
        if not os.path.isdir(folder):
            continue
        images = sorted(
            glob.glob(os.path.join(folder, "*.jpg"))
            + glob.glob(os.path.join(folder, "*.png")),
            key=natural_sort_key
        )
        updated = False
        for img_path in images:
            key = img_path.replace("\\", "/")
            qr_links = extract_qr_links(img_path)

            if key in smart_data and smart_data[key].get("ocr_text") and smart_data[key].get("solutions") is not None:
                smart_data[key]["audio_links"] = qr_links
                continue

            print(f"Analyzing {key} with Gemini + QR...")
            try:
                result = analyze_page_with_gemini(img_path)
                ocr_text = (result.get("ocr_text") or "").replace("\n", " ").strip()
                result["audio_links"] = qr_links
                ocr_data[key] = ocr_text
                smart_data[key] = result
                updated = True
                time.sleep(2)
            except Exception as e:
                print(f"Error on {key}: {e}")

        if updated:
            save_outputs(ocr_data, smart_data)

    save_outputs(ocr_data, smart_data)
    print(f"Done! OCR pages: {len(ocr_data)}, SMART pages: {len(smart_data)}")

if __name__ == "__main__":
    main()
