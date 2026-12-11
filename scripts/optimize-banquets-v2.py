"""V2 banquets: turn the ChatGPT hall photos into WebP sizes for the Bento
gallery. The tiles crop with object-fit, so the photos keep their shape.

Usage: python scripts/optimize-banquets-v2.py "C:/Users/OMKAR/Downloads/restaurant/v2_banquets"
Writes src/assets/landing-v2/banquets/<id>-<width>.webp
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v2/banquets'
WIDTHS = {480: 76, 800: 74, 1200: 72}
IDS = ['stage', 'dining', 'decor', 'lawn']


def main(src):
    src = Path(src)
    OUT.mkdir(parents=True, exist_ok=True)
    for id_ in IDS:
        path = src / f'{id_}.png'
        if not path.exists():
            print('missing', path.name)
            continue
        im = Image.open(path).convert('RGB')
        w, h = im.size
        for name, q in WIDTHS.items():
            width = min(name, w)  # a narrow photo is never blown up
            im.resize((width, round(h * width / w)), Image.LANCZOS).save(OUT / f'{id_}-{name}.webp', 'WEBP', quality=q, method=6)
        print(id_, im.size)


if __name__ == '__main__':
    main(sys.argv[1])
