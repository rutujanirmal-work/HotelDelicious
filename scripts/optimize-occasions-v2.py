"""V2 occasions: turn the ChatGPT photos (4:5) into WebP card images and the
wax seal into a transparent WebP.

Usage: python scripts/optimize-occasions-v2.py "C:/Users/OMKAR/Downloads/restaurant/v2_occasions"
Writes src/assets/landing-v2/occasions/<id>-<width>.webp and seal-<width>.webp
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v2/occasions'
PHOTOS = ['birthday', 'anniversary', 'family', 'business', 'kitty', 'wedding']
PHOTO_WIDTHS = {480: 74, 800: 74, 1120: 76}
SEAL_WIDTHS = {160: 82, 320: 82}


def seal_alpha(img):
    """Colour-to-alpha against white, then crop to the seal."""
    rgb = np.asarray(img.convert('RGB')).astype(np.float32) / 255.0
    # alpha = how far the pixel is from white, boosted so the seal is solid
    a = np.clip((1.0 - rgb.min(axis=2)) / 0.22, 0, 1)
    a[a < 0.04] = 0
    safe = np.maximum(a, 1e-3)[..., None]
    fg = np.clip((rgb - (1 - safe)) / safe, 0, 1)
    out = np.dstack([fg, a])
    ys, xs = np.nonzero(a > 0.05)
    pad = 6
    out = out[max(ys.min() - pad, 0):ys.max() + pad, max(xs.min() - pad, 0):xs.max() + pad]
    return Image.fromarray((out * 255).astype(np.uint8), 'RGBA')


def main(src):
    src = Path(src)
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob('*.webp'):
        old.unlink()
    for name in PHOTOS:
        img = Image.open(src / f'{name}.png').convert('RGB')
        for w, q in PHOTO_WIDTHS.items():
            h = round(img.height * w / img.width)
            path = OUT / f'{name}-{w}.webp'
            img.resize((w, h), Image.LANCZOS).save(path, 'WEBP', quality=q, method=6)
            print(path.name, f'{path.stat().st_size // 1024}k')
    seal = seal_alpha(Image.open(src / 'seal.png'))
    for w, q in SEAL_WIDTHS.items():
        h = round(seal.height * w / seal.width)
        path = OUT / f'seal-{w}.webp'
        seal.resize((w, h), Image.LANCZOS).save(path, 'WEBP', quality=q, alpha_quality=80, method=6)
        print(path.name, f'{path.stat().st_size // 1024}k')


if __name__ == '__main__':
    main(sys.argv[1])
