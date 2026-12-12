# Turns the Version 3 hero close-ups (16:9 PNGs from ChatGPT) into WebP in
# public/hero-v3:
#   <id>-<w>.webp       the wide photo, for tablets and desktops
#   <id>-tall-<w>.webp  a 3:4 slice around the dish, for phones
#
#   python scripts/optimize-hero-v3.py <folder with hd3c-<id>.png files> [id ...]
import sys
from pathlib import Path

from PIL import Image

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / 'public' / 'hero-v3'
DISHES = sys.argv[2:] or ['paneer-tikka', 'dal-tadka', 'biryani', 'butter-chicken', 'surmai-fry', 'kesar-jamun']
WIDE = [828, 1280, 1672]
TALL = [480, 720]
FOCUS_X = {}  # dish -> where the slice is centred (0 to 1); default middle

OUT.mkdir(parents=True, exist_ok=True)


def save(img, name):
    out = OUT / name
    img.save(out, 'WEBP', quality=72, method=6)
    print(f'{name}: {out.stat().st_size // 1024} KB')


for dish in DISHES:
    img = Image.open(SRC / f'hd3c-{dish}.png').convert('RGB')
    w, h = img.size
    for width in WIDE:
        save(img.resize((width, round(h * width / w)), Image.LANCZOS), f'{dish}-{width}.webp')

    tall_w = round(h * 3 / 4)
    left = round(w * FOCUS_X.get(dish, 0.5) - tall_w / 2)
    left = max(0, min(w - tall_w, left))
    tall = img.crop((left, 0, left + tall_w, h))
    for width in TALL:
        save(tall.resize((width, round(h * width / tall_w)), Image.LANCZOS), f'{dish}-tall-{width}.webp')
