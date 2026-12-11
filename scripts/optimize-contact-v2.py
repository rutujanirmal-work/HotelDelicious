"""V2 closing banner: turn the ChatGPT night photo of the restaurant into
WebP sizes.

Usage: python scripts/optimize-contact-v2.py "C:/Users/OMKAR/Downloads/restaurant/v2_contact/night.png"
Writes src/assets/landing-v2/contact/night-<width>.webp
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v2/contact'
WIDTHS = {800: 74, 1200: 72, 1600: 70}


def main(src):
    OUT.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert('RGB')
    w, h = im.size
    for name, q in WIDTHS.items():
        width = min(name, w)  # never blown up
        im.resize((width, round(h * width / w)), Image.LANCZOS).save(OUT / f'night-{name}.webp', 'WEBP', quality=q, method=6)
    print('night', im.size)


if __name__ == '__main__':
    main(sys.argv[1])
