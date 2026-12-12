"""Turn the V3 story photos (then and now) (3:2 ChatGPT PNGs) into WebP.

Usage: python scripts/optimize-story-v3.py [source_dir]
Reads hd3t-<id>.png and writes src/assets/landing-v3/story/<id>-<w>.webp.
"""
import sys
from pathlib import Path
from PIL import Image

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else Path.home() / 'Downloads/restaurant/v3_story')
OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v3/story'
IDS = ['shop-then', 'shop-now', 'kitchen-then', 'kitchen-now', 'family-then', 'family-now', 'team']
WIDTHS = [640, 1200, 1600]

OUT.mkdir(parents=True, exist_ok=True)
for name in IDS:
    im = Image.open(SRC / f'hd3t-{name}.png').convert('RGB')
    for w in WIDTHS:
        path = OUT / f'{name}-{w}.webp'
        im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(path, 'WEBP', quality=74, method=6)
        print(path.name, path.stat().st_size // 1024, 'KB')

# The banquet chapter, cut to 3:2 from the V3 occasions wedding photo.
wedding = Image.open(SRC.parent / 'v3_occasions/hd3o-wedding.png').convert('RGB')
cut = round(wedding.width / 1.5)
top = round((wedding.height - cut) * 0.35)
wedding = wedding.crop((0, top, wedding.width, top + cut))
for w in WIDTHS:
    wedding.resize((w, round(w / 1.5)), Image.LANCZOS).save(OUT / f'banquet-{w}.webp', 'WEBP', quality=74, method=6)
