// Converts the ChatGPT "Reserved" table photos (4:5 PNG, a tent card with the
// guest's name on each table) into WebP files for the V1 "Contact" section.
// Usage: node scripts/optimize-contact-v1.mjs "<folder with the PNGs>"
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder with the reserved-table PNGs')

const out = path.resolve('src/assets/landing-v1/contact')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

// ChatGPT file name → id used in the code
const TABLES = {
  'Reserved_ The Kulkarni Family.png': 'family',
  'Romantic Anniversary Dinner Table.png': 'anniversary',
  'Elegant Garden Hall Wedding Reception.png': 'wedding',
  'Elegant Booked Offsite Banquet Table.png': 'corporate',
  // The same family table with the card left blank: the visitor's table
  'family-lunch.webp': 'yours',
}

// width → WebP quality (the card's printed text needs a little more)
const WIDTHS = { 480: 80, 800: 82 }

for (const [file, id] of Object.entries(TABLES)) {
  for (const [width, quality] of Object.entries(WIDTHS)) {
    const name = `${id}-${width}.webp`
    const info = await sharp(path.join(src, file))
      .resize({ width: Number(width), kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality, smartSubsample: true })
      .toFile(path.join(out, name))
    console.log(name, `${info.width}x${info.height}`, Math.round(info.size / 1024), 'KB')
  }
}
