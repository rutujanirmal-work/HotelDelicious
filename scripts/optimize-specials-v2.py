"""V2 signature dishes: crop the ChatGPT portrait photos (2:3) to 4:5 and
write WebP sizes for the Spotlight section.

Usage: python scripts/optimize-specials-v2.py "C:/Users/OMKAR/Downloads/restaurant/v2_specials"
Writes src/assets/landing-v2/specials/<id>-<width>.webp
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v2/specials'
WIDTHS = {480: 76, 800: 74, 1024: 72}
IDS = ['kadhai-paneer', 'dum-pukht-raan', 'malvani-thali', 'kolhapuri-rassa', 'kesar-kulfi']
# Where the 4:5 crop sits in the taller photo: 0 = top, 1 = bottom. The dish
# sits a little below the middle, and the steam above it is worth keeping.
CROP_Y = 0.55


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
        ch = round(w * 5 / 4)
        top = round((h - ch) * CROP_Y)
        im = im.crop((0, top, w, top + ch))
        for width, q in WIDTHS.items():
            im.resize((width, round(width * 5 / 4)), Image.LANCZOS).save(OUT / f'{id_}-{width}.webp', 'WEBP', quality=q, method=6)
        print(id_, im.size)


if __name__ == '__main__':
    main(sys.argv[1])
