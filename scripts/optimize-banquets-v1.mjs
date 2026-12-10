// Converts the ChatGPT banquet-hall photos (3:2 PNG, the same hall decorated
// for each event) into WebP files for the V1 "Banquets" section.
// Usage: node scripts/optimize-banquets-v1.mjs "<folder with the PNGs>"
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder with the banquet PNGs')

const out = path.resolve('src/assets/landing-v1/banquets')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

// ChatGPT file name → id used in the code
const HALLS = {
  'Elegant Floral Wedding Banquet Hall.png': 'wedding',
  'Sunlit Floral Wedding Banquet Hall.png': 'engagement',
  'Elegant Pink and Gold Birthday Banquet.png': 'birthday',
  'Elegant Gold and Ivory Conference Hall.png': 'corporate',
}

// width → WebP quality
const WIDTHS = { 640: 76, 1000: 78, 1536: 80 }

for (const [file, id] of Object.entries(HALLS)) {
  for (const [width, quality] of Object.entries(WIDTHS)) {
    const name = `${id}-${width}.webp`
    const info = await sharp(path.join(src, file))
      .resize({ width: Number(width), kernel: 'lanczos3' })
      .sharpen({ sigma: 0.5 })
      .webp({ quality, smartSubsample: true })
      .toFile(path.join(out, name))
    console.log(name, `${info.width}x${info.height}`, Math.round(info.size / 1024), 'KB')
  }
}
