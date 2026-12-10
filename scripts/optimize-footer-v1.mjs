// Converts the ChatGPT mukhwas bowl (square PNG, transparent background) into
// WebP files for the V1 footer.
// Usage: node scripts/optimize-footer-v1.mjs "<path to the PNG>"
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) throw new Error('Pass the path to the bowl PNG')

const out = path.resolve('src/assets/landing-v1/footer')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

// width → WebP quality
const WIDTHS = { 400: 68, 720: 68 }

for (const [width, quality] of Object.entries(WIDTHS)) {
  const name = `mukhwas-${width}.webp`
  const info = await sharp(src)
    .resize({ width: Number(width), kernel: 'lanczos3' })
    .sharpen({ sigma: 0.5 })
    .webp({ quality, alphaQuality: 90, smartSubsample: true })
    .toFile(path.join(out, name))
  console.log(name, `${info.width}x${info.height}`, Math.round(info.size / 1024), 'KB')
}
