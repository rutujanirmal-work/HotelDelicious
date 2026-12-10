// Converts the ChatGPT hero images for Version 1 into sized WebP files.
// Usage: node scripts/optimize-hero-v1.mjs "<folder with the PNGs>"
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the folder that holds the PNGs.')
  process.exit(1)
}
const out = path.resolve('src/assets/landing-v1/hero')
// The table and the first dish are the first thing painted, so they live in
// public/ with fixed names and index.html preloads them before any JS runs.
const pub = path.resolve('public/hero')
await rm(out, { recursive: true, force: true })
await rm(pub, { recursive: true, force: true })
await mkdir(out, { recursive: true })
await mkdir(pub, { recursive: true })
const FIRST_DISH = 'biryani'

const DISHES = {
  'Lavish Chicken Biryani Feast.png': 'biryani',
  'Steaming Butter Chicken with Garlic Naan.png': 'butter-chicken',
  'TandooriMixedGrill.png': 'tandoori-platter',
  'Sizzling Paneer Tikka Platter.png': 'paneer-tikka',
  'Steaming Dal Makhani with Garlic Naan.png': 'dal-makhani',
  'Saffron Rabri Gulab Jamun Trio.png': 'gulab-jamun',
}
// Widths served through srcset (1200 ≈ the ChatGPT source, never upscaled).
// High quality on purpose: the food texture is the whole point of the hero.
const DISH_WIDTHS = { 480: 84, 720: 86, 1000: 88, 1200: 88 }

for (const [file, name] of Object.entries(DISHES)) {
  for (const [size, quality] of Object.entries(DISH_WIDTHS)) {
    const w = Number(size)
    const info = await sharp(path.join(src, file))
      .trim({ threshold: 1 })
      .resize(w, w, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.5, m1: 0.5, m2: 1.5 })
      .webp({ quality, alphaQuality: 90, effort: 6, smartSubsample: true })
      .toFile(path.join(name === FIRST_DISH ? pub : out, `${name}-${w}.webp`))
    console.log(`${name}-${w}.webp`, Math.round(info.size / 1024), 'KB')
  }
}

// Table top: crop to the wooden circle and cut it out, so the corners stay
// transparent while it rotates. The source is ~1240px, so the large size is
// upscaled with lanczos and a light sharpen to keep the brass inlay crisp.
const meta = await sharp(path.join(src, 'Tabletop.png')).metadata()
const side = Math.min(meta.width, meta.height)
const left = Math.round((meta.width - side) / 2)
const top = Math.round((meta.height - side) / 2)
for (const [size, quality] of [
  [640, 62],
  [800, 78],
  [1200, 82],
  [1800, 84],
]) {
  const r = size / 2
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${r}" cy="${r}" r="${r * 0.985}" fill="#fff"/></svg>`,
  )
  const info = await sharp(path.join(src, 'Tabletop.png'))
    .extract({ left, top, width: side, height: side })
    .resize(size, size, { kernel: 'lanczos3' })
    .sharpen({ sigma: size > side ? 1 : 0.5 })
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .webp({ quality, alphaQuality: 70, effort: 6, smartSubsample: true })
    .toFile(path.join(pub, `table-${size}.webp`))
  console.log(`table-${size}.webp`, Math.round(info.size / 1024), 'KB')
}
