"""Turn the V3 signature photos (3:2 ChatGPT PNGs) into WebP.

Usage: python scripts/optimize-signature-v3.py [source_dir]
Reads hd3s-<id>.png and writes src/assets/landing-v3/signature/<id>-<w>.webp.
"""
import sys
from pathlib import Path
from PIL import Image

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else Path.home() / 'Downloads/restaurant/v3_signature')
OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v3/signature'
IDS = ['paneer-tikka', 'nalli-nihari', 'surmai-fry', 'kesar-jamun']
WIDTHS = [640, 1200, 1600]

OUT.mkdir(parents=True, exist_ok=True)
for name in IDS:
    im = Image.open(SRC / f'hd3s-{name}.png').convert('RGB')
    for w in WIDTHS:
        path = OUT / f'{name}-{w}.webp'
        im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(path, 'WEBP', quality=74, method=6)
        print(path.name, path.stat().st_size // 1024, 'KB')
