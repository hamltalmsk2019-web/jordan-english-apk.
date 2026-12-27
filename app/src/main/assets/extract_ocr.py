import glob
import json
import os
import re
from PIL import Image
import pytesseract

OUTPUT_FILE = "ocr_data.js"


def clean_text(raw: str) -> str:
    text = raw.replace("|", "I").replace("\r", "")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def load_existing_data():
    if not os.path.exists(OUTPUT_FILE):
        return {}
    try:
        with open(OUTPUT_FILE, "r", encoding="utf-8") as f:
            content = f.read().strip()
        if content.startswith("window.OCR_DATA ="):
            content = content[len("window.OCR_DATA ="):].strip()
        if content.endswith(";"):
            content = content[:-1].strip()
        return json.loads(content)
    except Exception:
        return {}


def main():
    data = load_existing_data()

    patterns = ["pages_*/*.jpg", "pages_*/*.jpeg", "pages_*/*.png", "pages_*/*.webp"]
    image_paths = []
    for pat in patterns:
        image_paths.extend(glob.glob(pat))

    image_paths = sorted(set(image_paths))
    print(f"Found {len(image_paths)} images.")

    for path in image_paths:
        key = path.replace("\\", "/")
        if key in data and len(data[key].strip()) > 10:
            continue

        try:
            img = Image.open(path)
            raw_text = pytesseract.image_to_string(img, lang="eng")
            cleaned = clean_text(raw_text)
            if cleaned:
                data[key] = cleaned
                print(f"OK: {key} ({len(cleaned)} chars)")
        except Exception as e:
            print(f"ERR: {key} -> {e}")

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write("window.OCR_DATA = ")
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    print(f"Saved {len(data)} entries to {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
