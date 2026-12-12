"""Make the V3 banquet hall photo (WebP, 3:2) from the ChatGPT original.

Usage: python scripts/optimize-banquets-v3.py [source_dir]
Reads hd3b-hall.png from ~/Downloads/restaurant/v3_banquets by default and
writes src/assets/landing-v3/banquets/hall-<width>.webp.
"""
import sys
from pathlib import Path

from PIL import Image

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else Path.home() / 'Downloads/restaurant/v3_banquets')
OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v3/banquets'
OUT.mkdir(parents=True, exist_ok=True)

img = Image.open(SRC / 'hd3b-hall.png').convert('RGB')
for w in [480, 800, 1200]:
    path = OUT / f'hall-{w}.webp'
    img.resize((w, round(w / 1.5)), Image.LANCZOS).save(path, 'WEBP', quality=74, method=6)
    print(path.name, path.stat().st_size // 1024, 'KB')
