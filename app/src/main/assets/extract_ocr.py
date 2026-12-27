import glob
import json
import os
import re
from PIL import Image
import pytesseract

OUTPUT_FILE = "ocr_data.json"


def clean_text(raw: str) -> str:
    text = raw.replace("|", "I").replace("\r", "")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def main():
    data = {}
    if os.path.exists(OUTPUT_FILE):
        try:
            with open(OUTPUT_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
        except Exception:
            data = {}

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
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"Saved {len(data)} entries to {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
