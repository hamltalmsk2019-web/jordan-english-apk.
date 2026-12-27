import os
import json
import glob
from PIL import Image
import pytesseract

def extract_grouped_text(image_path):
    """يقرأ الصورة ويجمع كل فقاعة حوار أو فقرة لوحدها حسب موقعها في الصفحة"""
    img = Image.open(image_path)
    # الحصول على إحداثيات كل كلمة وكتلة (Block) في الصورة
    data = pytesseract.image_to_data(
        img, lang='eng', output_type=pytesseract.Output.DICT, config='--psm 3'
    )

    blocks = {}
    n = len(data['text'])
    for i in range(n):
        txt = data['text'][i].strip()
        if not txt:
            continue
        conf_raw = str(data['conf'][i])
        conf = int(conf_raw) if conf_raw.lstrip('-').isdigit() else 0
        if conf < 25:
            continue
        # تجميع الكلمات حسب رقم الكتلة والفقرة (block_num, par_num)
        key = (data['block_num'][i], data['par_num'][i])
        top = data['top'][i]
        left = data['left'][i]
        if key not in blocks:
            blocks[key] = {'top': top, 'left': left, 'words': []}
        blocks[key]['words'].append(txt)

    # ترتيب الكتل من الأعلى إلى الأسفل، ثم من اليسار إلى اليمين
    sorted_blocks = sorted(
        blocks.values(), key=lambda b: (round(b['top'] / 60), b['left'])
    )
    paragraphs = [
        ' '.join(b['words']).strip()
        for b in sorted_blocks
        if len(' '.join(b['words']).strip()) > 3
    ]

    # الفصل بين كل فقاعة أو فقرة بالعلامة || حتى لا تختلط أبداً
    return ' || '.join(paragraphs)

def main():
    ocr_data = {}
    # البحث عن جميع مجلدات الصور pages_*
    folders = sorted(glob.glob('pages_*'))
    for folder in folders:
        if not os.path.isdir(folder):
            continue
        images = sorted(
            glob.glob(os.path.join(folder, '*.jpg'))
            + glob.glob(os.path.join(folder, '*.png'))
        )
        for img_path in images:
            key = img_path.replace('\\', '/')
            print(f'Processing {key}...')
            try:
                ocr_data[key] = extract_grouped_text(img_path)
            except Exception as e:
                print(f'Error on {key}: {e}')

    # حفظ النتيجة في ocr_data.js
    with open('ocr_data.js', 'w', encoding='utf-8') as f:
        f.write('window.OCR_DATA = ')
        json.dump(ocr_data, f, ensure_ascii=False, indent=2)
        f.write(';\n')
    print(f'Done! Total pages processed: {len(ocr_data)}')

if __name__ == '__main__':
    main()
