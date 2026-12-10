// Converts the ChatGPT thali photos (square PNG, transparent around the
// thali) into WebP files for the V1 "Shahi Thali" menu section.
// Usage: node scripts/optimize-menu-v1.mjs "<folder with the PNGs>"
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder with the thali PNGs')

const out = path.resolve('src/assets/landing-v1/menu')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

// ChatGPT file name → id used in the code
const THALIS = {
  'Luxurious Indian Thali Feast.png': 'veg',
  'Lavish Indian Non-Veg Thali Feast.png': 'nonveg',
}

// width → WebP quality
const WIDTHS = { 640: 80, 900: 82, 1200: 84 }

for (const [file, id] of Object.entries(THALIS)) {
  for (const [width, quality] of Object.entries(WIDTHS)) {
    const name = `${id}-thali-${width}.webp`
    const info = await sharp(path.join(src, file))
      .resize({ width: Number(width), height: Number(width), fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.5 })
      .webp({ quality, alphaQuality: 90, smartSubsample: true })
      .toFile(path.join(out, name))
    console.log(name, Math.round(info.size / 1024), 'KB')
  }
}
