// Convert a generated guide image to the site's format: 1600px wide JPG, quality 85.
// Usage: node scripts/guide-image.js <source.png> public/assets/guides/<name>.jpg
//
// Uses sharp, which is already installed as a Next.js dependency.

import fs from 'node:fs'
import sharp from 'sharp'

const [src, out] = process.argv.slice(2)
if (!src || !out) {
  console.error('Usage: node scripts/guide-image.js <source> <output.jpg>')
  process.exit(1)
}

sharp(src)
  .resize({ width: 1600 })
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(out)
  .then((info) => {
    const kb = Math.round(fs.statSync(out).size / 1024)
    console.log(`${out}: ${info.width}x${info.height}, ${kb} KB`)
    if (info.width !== 1600 || info.height !== 900) {
      console.warn('warning: expected 1600x900 (16:9) — check the source aspect ratio')
    }
  })
  .catch((err) => {
    console.error(`failed: ${err.message}`)
    process.exit(1)
  })
