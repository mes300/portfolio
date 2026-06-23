// Capture retina mobile + desktop screenshots of each live project site.
// Usage: node scripts/shots.mjs            (capture all with a url)
//        node scripts/shots.mjs satori-hair nails-by-vtt   (capture a subset)
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const outDir = resolve(root, 'public/shots')
mkdirSync(outDir, { recursive: true })

const projects = JSON.parse(readFileSync(resolve(root, 'projects.json'), 'utf8'))
const only = process.argv.slice(2)

const MOBILE = { width: 430, height: 932 }
const DESKTOP = { width: 1440, height: 900 }
const SETTLE_MS = Number(process.env.SHOT_SETTLE || 3500)

async function shoot(browser, project) {
  const { slug, url } = project
  if (!url) {
    console.log(`skip  ${slug} (no url)`)
    return
  }
  for (const [label, vp] of [['mobile', MOBILE], ['desktop', DESKTOP]]) {
    const ctx = await browser.newContext({
      viewport: vp,
      deviceScaleFactor: 2,
      isMobile: label === 'mobile',
      userAgent:
        label === 'mobile'
          ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
          : undefined,
    })
    const page = await ctx.newPage()
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
    } catch {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }).catch(() => {})
    }
    // let fonts, images and entrance animations settle
    await page.evaluate(() => document.fonts?.ready).catch(() => {})
    // Optional gentle nudge to trigger lazy-loaded hero images on some sites.
    // Off by default because it breaks GSAP scroll-pinned layouts (e.g. Satori).
    if (process.env.SHOT_NUDGE) {
      await page.evaluate(async () => {
        for (let y = 0; y <= 1600; y += 400) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 250))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(900)
    }
    // wait for the hero to actually paint, then let entrance animations finish.
    await page.waitForTimeout(SETTLE_MS)
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {})
    await page.waitForTimeout(300)
    const file = resolve(outDir, `${slug}-${label}.png`)
    await page.screenshot({ path: file }) // viewport-only (above the fold)
    console.log(`shot  ${slug}-${label}.png`)
    await ctx.close()
  }
}

const browser = await chromium.launch()
try {
  for (const p of projects) {
    if (only.length && !only.includes(p.slug)) continue
    await shoot(browser, p)
  }
} finally {
  await browser.close()
}
console.log('done')
