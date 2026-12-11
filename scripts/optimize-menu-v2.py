"""V2 menu: cut each ChatGPT 2x2 grid (four top-down plates on white) into
four round, transparent dish images for the dish conveyor.

Usage: python scripts/optimize-menu-v2.py "C:/Users/OMKAR/Downloads/restaurant/v2_menu"
Writes src/assets/landing-v2/menu/<dish>-<width>.webp
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'src/assets/landing-v2/menu'
WIDTHS = {240: 80, 480: 80}

# grid file -> dishes in reading order (top-left, top-right, bottom-left, bottom-right)
GRIDS = {
    'veg': ['palak-paneer', 'kadai-paneer', 'baingan-bharta', 'veg-kolhapuri'],
    'nonveg': ['chicken-kolhapuri', 'chicken-chettinad', 'mutton-kheema', 'nalli-nihari'],
    'starters': ['hara-bhara-kabab', 'dahi-kabab', 'chicken-65', 'chicken-lollipop'],
    'seafood': ['surmai-fry', 'bombil-fry', 'prawns-koliwada', 'crab-masala'],
    'desserts': ['jalebi-rabdi', 'kulfi-falooda', 'shahi-tukda', 'gajar-halwa'],
    'drinks': ['mango-lassi', 'masala-chaas', 'kokum-sharbat', 'masala-chai'],
}


def cut_plate(rgb):
    """Find the plate (the gold rim and food, not the soft shadow) and return
    it as a square RGBA image with a round, slightly feathered edge."""
    # the gold rim and the food are coloured or dark; the shadow is a light,
    # neutral grey and must not count, or the circle drifts into it
    chroma = rgb.max(axis=2) - rgb.min(axis=2)
    dark = (rgb.min(axis=2) < 0.7) | (chroma > 0.14)
    ys, xs = np.nonzero(dark)
    cy, cx = (ys.min() + ys.max()) / 2, (xs.min() + xs.max()) / 2
    r = max(ys.max() - ys.min(), xs.max() - xs.min()) / 2 + 2
    y0, x0 = int(round(cy - r)), int(round(cx - r))
    size = int(round(2 * r))
    pad = np.pad(rgb, ((size, size), (size, size), (0, 0)), constant_values=1.0)
    crop = pad[y0 + size:y0 + 2 * size, x0 + size:x0 + 2 * size]
    yy, xx = np.mgrid[0:size, 0:size]
    d = np.hypot(yy - (size - 1) / 2, xx - (size - 1) / 2)
    alpha = np.clip((size / 2 - d) / 1.5, 0, 1)
    return Image.fromarray((np.dstack([crop, alpha]) * 255).astype(np.uint8), 'RGBA')


def main(src):
    src = Path(src)
    OUT.mkdir(parents=True, exist_ok=True)
    for grid, dishes in GRIDS.items():
        path = src / f'{grid}.png'
        if not path.exists():
            print('missing', path.name)
            continue
        rgb = np.asarray(Image.open(path).convert('RGB')).astype(np.float32) / 255.0
        h, w, _ = rgb.shape
        quads = [rgb[:h // 2, :w // 2], rgb[:h // 2, w // 2:], rgb[h // 2:, :w // 2], rgb[h // 2:, w // 2:]]
        for dish, quad in zip(dishes, quads):
            plate = cut_plate(quad)
            for width, q in WIDTHS.items():
                out = OUT / f'{dish}-{width}.webp'
                plate.resize((width, width), Image.LANCZOS).save(out, 'WEBP', quality=q, alpha_quality=85, method=6)
            print(dish, plate.size)


if __name__ == '__main__':
    main(sys.argv[1])
