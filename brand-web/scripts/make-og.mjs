// 產生 public/images/brand/og-cover.png（1200×630）。
// 用法：npx playwright-core install chromium（首次）後執行 `node scripts/make-og.mjs`
// 以無頭 Chromium 渲染 HTML（使用 @fontsource/noto-sans-tc 字型 + 現有角色素材 sleepy.webp，僅等比顯示），再截圖成 PNG。
import { chromium } from 'playwright-core'
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const font = (w) => pathToFileURL(resolve(root, `node_modules/@fontsource/noto-sans-tc/${w}.css`)).href
const art = pathToFileURL(resolve(root, 'public/images/characters/sleepy.webp')).href
const out = resolve(root, 'public/images/brand/og-cover.png')
const html = resolve(root, 'scripts/.og-temp.html')

writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${font(700)}"><link rel="stylesheet" href="${font(900)}">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;position:relative;overflow:hidden;font-family:'Noto Sans TC',sans-serif;color:#6B4535;
 background:repeating-linear-gradient(90deg,#B9D9EF 0 28px,#c4e0f2 28px 56px)}
.ground{position:absolute;left:0;right:0;bottom:0;height:56px;background:#6B4535}
.copy{position:absolute;left:72px;top:150px;width:600px}
.name{font-size:80px;font-weight:900;letter-spacing:.03em;line-height:1.1}
.zh{margin-top:14px;font-size:50px;font-weight:900;letter-spacing:.06em}
.tag{margin-top:34px;font-size:34px;font-weight:700;letter-spacing:.1em}
img{position:absolute;right:56px;bottom:56px;height:420px;width:auto}
</style></head><body>
<div class="copy"><div class="name">Potato Mouse</div><div class="zh">鼠泥寶寶</div><div class="tag">小小的存在，大大的療癒</div></div>
<img src="${art}" alt=""><div class="ground"></div></body></html>`)

mkdirSync(dirname(out), { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(pathToFileURL(html).href)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: out, type: 'png' })
await browser.close()
console.log('wrote', out)
