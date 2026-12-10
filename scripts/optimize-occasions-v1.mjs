// Converts the ChatGPT occasion photos (PNG, 3:4) into small WebP files for
// the V1 "Occasions" section.
// Usage: node scripts/optimize-occasions-v1.mjs "<folder with the PNGs>"
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder with the occasion PNGs')

const out = path.resolve('src/assets/landing-v1/occasions')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

// ChatGPT file name → id used in the code
const PHOTOS = {
  'Elegant Indian Business Lunch.png': 'business',
  'Joyful Indian Family Feast.png': 'family',
  'Joyful Indian Women’s Festive Lunch.png': 'kitty',
  'Golden Birthday Celebration at Sunset.png': 'birthday',
  'Golden Indian Wedding Celebration.png': 'wedding',
  'Candlelit Indian Dinner Romance.png': 'anniversary',
}

// width → WebP quality
const WIDTHS = { 480: 76, 800: 78 }

for (const [file, id] of Object.entries(PHOTOS)) {
  for (const [width, quality] of Object.entries(WIDTHS)) {
    const name = `${id}-${width}.webp`
    const info = await sharp(path.join(src, file))
      .resize({ width: Number(width), kernel: 'lanczos3' })
      .sharpen({ sigma: 0.4 })
      .webp({ quality, smartSubsample: true })
      .toFile(path.join(out, name))
    console.log(name, Math.round(info.size / 1024), 'KB')
  }
}
