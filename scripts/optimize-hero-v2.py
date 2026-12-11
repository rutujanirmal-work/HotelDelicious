# Prepares the Gemini/ChatGPT images for the Version 2 hero ("hawa me banti
# dish"): five plated dishes and the loose ingredients that fly into them.
#
# Every source is a photo on a white-ish backdrop that is not one flat colour
# (it greys towards the edges) and carries a small sparkle watermark in the
# bottom-right corner. For each image:
#   1. the watermark corner is painted over with the backdrop,
#   2. a smooth light field is fitted to the backdrop and divided out, so the
#      backdrop becomes pure white,
#   3. white is turned into transparency ("colour to alpha"): the backdrop
#      disappears, the soft shadow stays as a see-through grey, and the food
#      keeps its exact colours when shown on the ivory page,
#   4. the result is cropped to the object and saved as WebP in a few widths.
#
# Usage: python scripts/optimize-hero-v2.py "<folder with the PNGs>"
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image

# Source file -> id used in the code (heroContentV2.js)
FILES = {
    'Gemini_Generated_Image_w1lh2dw1lh2dw1lh.png': 'dish-butter-chicken',
    'Gemini_Generated_Image_a9t0wxa9t0wxa9t0.png': 'dish-biryani',
    'Gemini_Generated_Image_nfnwswnfnwswnfnw.png': 'dish-paneer-tikka',
    'Gemini_Generated_Image_ba1kwrba1kwrba1k.png': 'dish-prawns',
    'Gemini_Generated_Image_15816z15816z1581.png': 'dish-fish-curry',
    'Gemini_Generated_Image_s0kcsss0kcsss0kc.png': 'tomato',
    'Gemini_Generated_Image_r3vajzr3vajzr3va.png': 'butter',
    'Gemini_Generated_Image_vqqddjvqqddjvqqd.png': 'cream',
    'Gemini_Generated_Image_4a0aoe4a0aoe4a0a.png': 'chicken-tikka',
    'Gemini_Generated_Image_e8zwzte8zwzte8zw.png': 'rice',
    'Gemini_Generated_Image_a0k2fua0k2fua0k2.png': 'chicken-leg',
    'Gemini_Generated_Image_37ubek37ubek37ub.png': 'fried-onions',
    'Gemini_Generated_Image_tfgilptfgilptfgi.png': 'spices',
    'Gemini_Generated_Image_kvabjfkvabjfkvab.png': 'paneer',
    'Gemini_Generated_Image_osvpb5osvpb5osvp.png': 'bell-pepper',
    'Gemini_Generated_Image_txmllutxmllutxml.png': 'lemon',
    'Gemini_Generated_Image_6541vv6541vv6541.png': 'mint',
    'Gemini_Generated_Image_ykx3zrykx3zrykx3.png': 'prawns',
    'Gemini_Generated_Image.png': 'garlic',
    'Gemini_Generated_Image (1).png': 'red-chillies',
}

# What the visitor sees before scrolling ships in public/ (fixed names, so
# index.html can preload it); everything else is bundled from src/assets.
FIRST_SCREEN = {'dish-butter-chicken', 'tomato', 'butter', 'cream', 'chicken-tikka', 'red-chillies'}

# width -> WebP quality
DISH_WIDTHS = {480: 76, 720: 78, 1000: 80}
INGREDIENT_WIDTHS = {240: 78, 420: 80}
ALPHA_QUALITY = 75

# Light-field fit
FIT_SIZE = 96  # fit on a small copy (speed)
BACKDROP_MIN_VALUE = 0.70
BACKDROP_MAX_CHROMA = 0.05
# Backdrop values this close to white become exactly white (kills noise and
# the last trace of the vignette, so no rectangle edge can show).
WHITE_FROM = 0.955
# Crop: an object is everything whose alpha reaches this (dishes keep their
# faint porcelain rim and plate shadow, ingredients drop most of the shadow
# that floats below them).
DISH_ALPHA = 0.10
INGREDIENT_ALPHA = 0.30
PAD = 0.03


def light_field(rgb):
    """Fit a smooth 2D quadratic to the backdrop, per channel."""
    h, w, _ = rgb.shape
    small = np.asarray(Image.fromarray((rgb * 255).astype(np.uint8)).resize((FIT_SIZE, FIT_SIZE), Image.BILINEAR)) / 255.0
    ys, xs = np.mgrid[0:FIT_SIZE, 0:FIT_SIZE] / (FIT_SIZE - 1)
    terms = np.stack([np.ones_like(xs), xs, ys, xs * ys, xs**2, ys**2], -1).reshape(-1, 6)
    value = small.max(-1).reshape(-1)
    chroma = (small.max(-1) - small.min(-1)).reshape(-1)
    pick = (value > BACKDROP_MIN_VALUE) & (chroma < BACKDROP_MAX_CHROMA)
    flat = small.reshape(-1, 3)
    coef = None
    for _ in range(4):  # drop pixels darker than the fit (shadow, food) and refit
        coef, *_ = np.linalg.lstsq(terms[pick], flat[pick], rcond=None)
        fit = terms @ coef
        pick = pick & ((flat - fit).mean(-1) > -0.02)
    ys, xs = np.mgrid[0:h, 0:w]
    xs, ys = xs / (w - 1), ys / (h - 1)
    big = np.stack([np.ones_like(xs), xs, ys, xs * ys, xs**2, ys**2], -1)
    return np.clip(big @ coef, 0.4, 1.0)


# The generator stamps a small light-grey four-point star at the same spot on
# every image: centred about 88.2% across and down, about 5% of the width wide.
SPARKLE_CENTER = 0.882
SPARKLE_RADIUS = 0.033


def remove_sparkle(rgb):
    """Refill a small disc over the star with a smooth surface fitted to the
    ring of pixels just outside it, so the backdrop or the plate's shadow
    simply carries on through where the star was."""
    h, w, _ = rgb.shape
    cy, cx, r = h * SPARKLE_CENTER, w * SPARKLE_CENTER, w * SPARKLE_RADIUS
    y0, y1 = int(cy - 2 * r), int(cy + 2 * r) + 1
    x0, x1 = int(cx - 2 * r), int(cx + 2 * r) + 1
    ys, xs = np.mgrid[y0:y1, x0:x1]
    d = np.hypot(ys - cy, xs - cx)
    disc, ring = d <= r, (d > r * 1.15) & (d <= r * 1.9)
    u, v = (xs - cx) / r, (ys - cy) / r
    terms = np.stack([np.ones_like(u), u, v, u * v, u**2, v**2], -1)
    box = rgb[y0:y1, x0:x1]
    coef, *_ = np.linalg.lstsq(terms[ring], box[ring], rcond=None)
    out = rgb.copy()
    # soft edge: blend the last 15% of the radius
    blend = np.clip((r - d) / (r * 0.15), 0, 1)[..., None]
    out[y0:y1, x0:x1] = box * (1 - blend) + (terms @ coef) * blend
    return out


def process(path, is_dish):
    rgb = np.asarray(Image.open(path).convert('RGB'), dtype=np.float64) / 255.0
    h, w, _ = rgb.shape

    # 1. Remove the sparkle watermark
    rgb = remove_sparkle(rgb)

    # 2. Backdrop -> pure white
    norm = np.clip(rgb / light_field(rgb), 0, 1)
    v = norm.min(-1, keepdims=True)
    lift = np.clip((v - WHITE_FROM) / (1 - WHITE_FROM), 0, 1)
    norm = norm + (1 - norm) * lift

    # 3. Colour to alpha (white)
    alpha = (1 - norm).max(-1)
    safe = np.maximum(alpha, 1e-6)[..., None]
    color = np.clip(1 - (1 - norm) / safe, 0, 1)
    color[alpha < 1e-6] = 0

    # 4. Crop to the object
    ys, xs = np.nonzero(alpha >= (DISH_ALPHA if is_dish else INGREDIENT_ALPHA))
    top, bottom, left, right = ys.min(), ys.max(), xs.min(), xs.max()
    side = max(bottom - top, right - left)
    pad = int(side * PAD)
    top, left = max(top - pad, 0), max(left - pad, 0)
    bottom, right = min(bottom + pad, h - 1), min(right + pad, w - 1)
    rgba = np.dstack([color, alpha])[top:bottom + 1, left:right + 1]
    return Image.fromarray((rgba * 255 + 0.5).astype(np.uint8), 'RGBA')


def main():
    if len(sys.argv) < 2:
        sys.exit('Pass the folder that holds the PNGs.')
    src = Path(sys.argv[1])
    root = Path(__file__).resolve().parent.parent
    assets = root / 'src/assets/landing-v2/hero'
    public = root / 'public/hero-v2'
    for folder in (assets, public):
        shutil.rmtree(folder, ignore_errors=True)
        folder.mkdir(parents=True)

    for file, name in FILES.items():
        if not (src / file).exists():
            print('missing', file, '->', name)
            continue
        is_dish = name.startswith('dish-')
        cut = process(src / file, is_dish)
        out = public if name in FIRST_SCREEN else assets
        widths = DISH_WIDTHS if is_dish else INGREDIENT_WIDTHS
        for width, quality in widths.items():
            # The file name keeps the nominal width (it is what srcset lists);
            # a source smaller than that is never upscaled.
            real = min(width, cut.width)
            img = cut.resize((real, round(cut.height * real / cut.width)), Image.LANCZOS)
            target = out / f'{name}-{width}.webp'
            img.save(target, 'WEBP', quality=quality, alpha_quality=ALPHA_QUALITY, method=6)
            print(f'{target.relative_to(root)}  {img.width}x{img.height}  {target.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
