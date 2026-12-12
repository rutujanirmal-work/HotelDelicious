"""Turn the V3 occasion photos (square ChatGPT PNGs) into WebP for the dial.

Usage: python scripts/optimize-occasions-v3.py [source_dir]
Reads hd3o-<id>.png and writes src/assets/landing-v3/occasions/<id>-<w>.webp.
"""
import sys
from pathlib import Path
from PIL import Image

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else Path.home() / 'Downloads/restaurant/v3_occasions')
OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v3/occasions'
IDS = ['family-dinner', 'birthday', 'date-night', 'anniversary', 'kitty-party', 'baby-shower', 'office-lunch', 'retirement', 'wedding']
WIDTHS = [120, 360, 560, 800]

OUT.mkdir(parents=True, exist_ok=True)
for name in IDS:
    im = Image.open(SRC / f'hd3o-{name}.png').convert('RGB')
    for w in WIDTHS:
        path = OUT / f'{name}-{w}.webp'
        im.resize((w, w), Image.LANCZOS).save(path, 'WEBP', quality=72, method=6)
        print(path.name, path.stat().st_size // 1024, 'KB')
