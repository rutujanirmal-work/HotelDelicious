"""Make the V3 "What's on" event photos (square WebP) from the ChatGPT originals.

Usage: python scripts/optimize-events-v3.py [source_dir]
Reads hd3e-<id>.png from ~/Downloads/restaurant/v3_events by default and
writes src/assets/landing-v3/events/<id>-<width>.webp.
"""
import sys
from pathlib import Path

from PIL import Image

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else Path.home() / 'Downloads/restaurant/v3_events')
OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v3/events'
OUT.mkdir(parents=True, exist_ok=True)
IDS = ['thali', 'ghazal', 'bbq', 'brunch', 'diwali']

for id in IDS:
    img = Image.open(SRC / f'hd3e-{id}.png').convert('RGB')
    side = min(img.size)
    img = img.crop(((img.width - side) // 2, (img.height - side) // 2, (img.width + side) // 2, (img.height + side) // 2))
    for w in [360, 640]:
        path = OUT / f'{id}-{w}.webp'
        img.resize((w, w), Image.LANCZOS).save(path, 'WEBP', quality=74, method=6)
        print(path.name, path.stat().st_size // 1024, 'KB')
