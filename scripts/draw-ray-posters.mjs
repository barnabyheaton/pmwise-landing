// The title card for each sampler video, in the look of the Acknowledgement of Country's. Needs playwright-core, a browser and
// the brand fonts: FONTS=<folder with bricolage.woff2 and newsreader.woff2> CHROME=<path> node scripts/draw-ray-posters.mjs
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)('playwright-core')
const root = resolve(import.meta.dirname, '..')
const b64 = (f) => readFileSync(f).toString('base64')
const { videos } = JSON.parse(readFileSync(join(root, 'content/ray.json'), 'utf8'))
const icon = b64(join(root, 'app/pmwise_icon_color.png'))
const paths = [...readFileSync(join(root, 'app/_components/RayMark.jsx'), 'utf8').matchAll(/ d="([^"]+)"/g)].map((m) => m[1])
const browser = await chromium.launch({ executablePath: process.env.CHROME })
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
for (const v of videos) {
  await page.setContent(`<style>
  @font-face{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,${b64(join(process.env.FONTS, 'bricolage.woff2'))})}
  @font-face{font-family:N;font-weight:200 800;src:url(data:font/woff2;base64,${b64(join(process.env.FONTS, 'newsreader.woff2'))})}
  body{margin:0;width:1280px;height:720px;box-sizing:border-box;padding:92px 106px;color:#fff;background:radial-gradient(520px 420px at 100% 100%,rgba(236,0,63,.28),transparent),radial-gradient(360px 280px at 0 0,rgba(236,0,63,.16),transparent),#1F2937;font-family:B}
  .w{display:flex;align-items:center;gap:14px;font:700 26px B}.w b{color:#F65A81}.w img{height:38px}
  i{display:block;width:80px;height:6px;border-radius:3px;background:#EC003F;margin:92px 0 34px}
  h1{font:800 74px/1.04 B;letter-spacing:-.03em;margin:0;max-width:800px}p{font:400 34px N;color:#F98BA6;margin:26px 0 0}
  svg{position:absolute;right:92px;top:220px;width:230px;color:#00D5BE}</style>
  <div class="w"><img src="data:image/png;base64,${icon}"><span>PMWISE<b>.AI</b></span></div><i></i><h1>${v.title}</h1><p>${v.stage} · ${v.minutes} minutes</p>
  <svg viewBox="0 0 64 64"><path fill="currentColor" d="${paths[0]}"/><path fill="currentColor" d="${paths[1]}"/><path fill="#1F2937" d="${paths[2]}"/></svg>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(root, `public/media/ray/${v.slug}.png`) })
}
await browser.close()
