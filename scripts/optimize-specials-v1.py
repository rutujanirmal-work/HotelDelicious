# Prepares the ChatGPT signature-dish photos for the V1 "Signature Menu"
# section. Nothing is cropped. The photo's cream backdrop is not one flat
# colour (it darkens towards the sides), so a smooth light field is fitted to
# the backdrop and divided out: afterwards the whole backdrop is exactly the
# section colour, the photo has no visible edge, and no dark band shows on
# its left or right.
# Usage: python scripts/optimize-specials-v1.py "<folder with the PNGs>"
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

# ChatGPT file name -> id used in the code
DISHES = {
    'Steaming Paneer Tikka Platter.png': 'paneer-tikka',
    'Steaming Hara Bhara Kebab Platter.png': 'hara-bhara-kebab',
    'Steaming Murgh Malai Tikka Platter.png': 'malai-tikka',
    'Steaming Galouti Kebabs with Chutney.png': 'galouti-kebab',
    'Steaming Tandoori Prawns on a Golden Thali.png': 'tandoori-prawns',
    'Steaming Paneer Lababdar in Brass Bowl.png': 'paneer-lababdar',
    'Steaming Dal Makhani in Golden Brass Bowl.png': 'dal-makhani',
    'Steaming Malai Kofta Curry Bowl.png': 'malai-kofta',
    'Steaming Copper Handi Vegetable Biryani.png': 'veg-biryani',
    'Creamy Cashew Curry in Copper Bowl.png': 'kaju-curry',
    'Creamy Butter Chicken in Copper Bowl.png': 'butter-chicken',
    'Mutton Rogan Josh in Copper Bowl.png': 'rogan-josh',
    'Copper Handi Hyderabadi Chicken Biryani.png': 'chicken-biryani',
    'Kolhapuri Chicken Curry in Copper Bowl.png': 'kolhapuri-chicken',
    'Golden Masala Fish Fry on Banana Leaf.png': 'surmai-fry',
    'Gulab Jamun Rabri in a Golden Bowl.png': 'gulab-jamun',
    'Golden Bowl of Saffron Rasmalai.png': 'rasmalai',
    'Luxurious Shahi Tukda with Saffron and Nuts.png': 'shahi-tukda',
    'Golden Moong Dal Halwa Bowl.png': 'moong-dal-halwa',
    'Indulgent Kulfi Falooda Delight.png': 'kulfi-falooda',
    'Golden Mango Lassi with Pistachios.png': 'mango-lassi',
    'Masala Chaas with Fresh Herbs and Spices.png': 'masala-chaas',
    'Saffron Thandai with Nuts and Rose Petals.png': 'thandai',
    'Chilled Kokum Mint Cooler.png': 'kokum-sharbat',
    'Steaming Masala Chai with Aromatic Spices.png': 'masala-chai',
}

# The section background in SignatureMenu.jsx (bg-[#faf0e7])
SECTION = np.array([0xFA, 0xF0, 0xE7], dtype=float)
# width -> WebP quality
WIDTHS = {640: 78, 1100: 80}
# Plain margin around the photo, as a share of its long side
PAD = 0.04
# Near the frame (this share of the short side) faint leftovers of the
# backdrop's shadow fade into the section colour. Only faint ones: anything
# that differs clearly from the backdrop is the dish (a plate rim often comes
# within a few % of the frame) and is kept whole.
EDGE = 0.07
FAINT = 35  # difference from the section colour (0-255) that still counts as backdrop
SOLID = 70  # from here on it is surely the dish
# Backdrop pixels: bright and close in colour to the photo's border
BACKDROP_MIN_VALUE = 0.82
BACKDROP_MAX_DIST = 0.06
# Light field is fitted at this width (speed); degree of the 2D polynomial
FIT_WIDTH = 160
DEGREE = 3


def terms(x, y):
    return np.stack([x**i * y**j for i in range(DEGREE + 1) for j in range(DEGREE + 1 - i)], axis=-1)


def light_field(rgb):
    """The backdrop's colour at every pixel, as a smooth polynomial surface."""
    h, w, _ = rgb.shape
    small = np.asarray(Image.fromarray(rgb).resize((FIT_WIDTH, round(FIT_WIDTH * h / w)), Image.BILINEAR), dtype=float)
    sh, sw, _ = small.shape
    ring = np.concatenate([small[:3].reshape(-1, 3), small[-3:].reshape(-1, 3), small[:, :3].reshape(-1, 3), small[:, -3:].reshape(-1, 3)])
    border = np.median(ring, axis=0)
    chroma = small / np.maximum(small.sum(axis=2, keepdims=True), 1)
    dist = np.abs(chroma - border / border.sum()).sum(axis=2)
    backdrop = (small.max(axis=2) / 255 > BACKDROP_MIN_VALUE) & (dist < BACKDROP_MAX_DIST)

    ys, xs = np.mgrid[0:sh, 0:sw]
    A = terms(xs[backdrop] / sw, ys[backdrop] / sh)
    coef = np.linalg.lstsq(A, small[backdrop], rcond=None)[0]
    Y, X = np.mgrid[0:h, 0:w]
    return np.clip(terms(X / w, Y / h) @ coef, 1, 255)


def prepare(path):
    rgb = np.asarray(Image.open(path).convert('RGB'))
    h, w, _ = rgb.shape
    flat = np.clip(rgb * (SECTION / light_field(rgb)), 0, 255)

    # How far each pixel is from the frame, 0 at the edge -> 1 from EDGE in
    e = min(w, h) * EDGE
    Y, X = np.mgrid[0:h, 0:w]
    inside = np.clip(np.minimum.reduce([X, Y, w - 1 - X, h - 1 - Y]) / e, 0, 1)
    inside = inside * inside * (3 - 2 * inside)
    # How surely each pixel is the dish, judged on a slightly blurred copy
    soft = np.asarray(Image.fromarray(flat.round().astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)), dtype=float)
    diff = np.abs(soft - SECTION).max(axis=2)
    dish = np.clip((diff - FAINT) / (SOLID - FAINT), 0, 1)
    keep = np.maximum(inside, dish)[..., None]
    photo = SECTION + (flat - SECTION) * keep

    pad = round(max(w, h) * PAD)
    canvas = np.empty((h + 2 * pad, w + 2 * pad, 3))
    canvas[:] = SECTION
    canvas[pad : pad + h, pad : pad + w] = photo
    return Image.fromarray(canvas.round().astype(np.uint8))


def main():
    src = Path(sys.argv[1])
    out = Path('src/assets/landing-v1/specials')
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)
    for file, dish_id in DISHES.items():
        photo = prepare(src / file)
        for width, quality in WIDTHS.items():
            img = photo.resize((width, round(width * photo.height / photo.width)), Image.LANCZOS)
            img = img.filter(ImageFilter.UnsharpMask(radius=1, percent=40, threshold=2))
            target = out / f'{dish_id}-{width}.webp'
            img.save(target, 'WEBP', quality=quality, method=6)
            print(target.name, f'{img.width}x{img.height}', round(target.stat().st_size / 1024), 'KB')


main()
