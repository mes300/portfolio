// Convert captured PNG screenshots into web-optimized WebP.
// Desktop shots cap at 1600px wide, mobile at 860px — plenty for retina at
// the sizes they render, but a fraction of the multi-MB source PNGs.
import sharp from 'sharp'
import { readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, basename } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dir = resolve(__dirname, '..', 'public/shots')

const files = readdirSync(dir).filter((f) => f.endsWith('.png'))
let before = 0
let after = 0

for (const file of files) {
  const src = resolve(dir, file)
  const out = src.replace(/\.png$/, '.webp')
  const isMobile = file.includes('-mobile')
  const maxWidth = isMobile ? 860 : 1600
  before += statSync(src).size
  await sharp(src)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(out)
  after += statSync(out).size
  console.log(`${basename(out)}  ${(statSync(out).size / 1024).toFixed(0)}kb`)
}

console.log(
  `\n${files.length} images · ${(before / 1e6).toFixed(1)}MB → ${(after / 1e6).toFixed(1)}MB webp`,
)
