import os
import json
import glob
import time
from google import genai
from PIL import Image

API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    raise ValueError("GEMINI_API_KEY is missing! Please add it in GitHub Secrets.")

client = genai.Client(api_key=API_KEY)

PROMPT = (
    "Extract all readable English text from this school textbook page image. "
    "CRITICAL RULES: "
    "1. Respect comic panels, speech bubbles, columns, and numbered sections strictly in reading order. "
    "2. Put ' || ' between EVERY separate speech bubble, paragraph, or text box so lines NEVER mix horizontally. "
    "3. Fix any obvious tiny character glitches. "
    "4. Output ONLY the clean English text separated by ' || ', with NO Arabic, NO markdown, and NO extra notes."
)

def extract_with_gemini(image_path):
    img = Image.open(image_path)
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=[img, PROMPT],
    )
    text = (response.text or "").strip()
    return text.replace("\n", " ").replace("  ", " ")

def main():
    ocr_data = {}
    if os.path.exists("ocr_data.js"):
        try:
            with open("ocr_data.js", "r", encoding="utf-8") as f:
                raw = f.read().strip()
            if raw.startswith("window.OCR_DATA ="):
                raw = raw.replace("window.OCR_DATA =", "", 1).rstrip(";").strip()
                ocr_data = json.loads(raw)
        except Exception:
            ocr_data = {}

    folders = sorted(glob.glob("pages_*"))
    for folder in folders:
        if not os.path.isdir(folder):
            continue
        images = sorted(
            glob.glob(os.path.join(folder, "*.jpg"))
            + glob.glob(os.path.join(folder, "*.png"))
        )
        for img_path in images:
            key = img_path.replace("\\", "/")
            print(f"Processing {key} with Gemini...")
            try:
                ocr_data[key] = extract_with_gemini(img_path)
                time.sleep(2)  # مهلة بسيطة لاحترام الحد المجاني
            except Exception as e:
                print(f"Error on {key}: {e}")

    with open("ocr_data.js", "w", encoding="utf-8") as f:
        f.write("window.OCR_DATA = ")
        json.dump(ocr_data, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Done! Total pages saved: {len(ocr_data)}")

if __name__ == "__main__":
    main()
