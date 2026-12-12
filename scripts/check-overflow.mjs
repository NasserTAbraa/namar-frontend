// Fails if any prerendered page scrolls horizontally, in RTL (ar) or LTR (en), light or dark.
//
// Serves .output/public with deploy/server.cjs on 127.0.0.1, visits every prerendered route at
// 360/390/768/1024/1280/1920, scrolls through the page so scroll reveals settle, then reports:
//   - document scrollWidth > clientWidth (the user-visible bug), and
//   - every element whose box extends past the viewport's inline edges without an ancestor clipping it.
//
// Usage: npm run generate && npm run check:overflow
//   OVERFLOW_THEMES=light,dark (default)  OVERFLOW_WIDTHS=360,1280  CHROME_PATH=/path/to/chrome
import { spawn } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { chromium } from 'playwright-core'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
const PUBLIC = join(ROOT, '.output/public')
const PORT = Number(process.env.OVERFLOW_PORT) || 4317
const BASE = `http://127.0.0.1:${PORT}`
const WIDTHS = (process.env.OVERFLOW_WIDTHS ?? '360,390,768,1024,1280,1920').split(',').map(Number)
const THEMES = (process.env.OVERFLOW_THEMES ?? 'light,dark').split(',')
const CONCURRENCY = 4

if (!existsSync(join(PUBLIC, 'index.html'))) {
  console.error('No build found at .output/public. Run `npm run generate` first.')
  process.exit(2)
}

/** Every prerendered page: directories holding an index.html (skips 200.html / 404.html fallbacks). */
function* routes(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_')) continue
    const sub = join(dir, entry.name)
    if (existsSync(join(sub, 'index.html'))) yield '/' + relative(PUBLIC, sub).replaceAll('\\', '/')
    yield* routes(sub)
  }
}
const ROUTES = ['/', ...routes(PUBLIC)]

const server = spawn(process.execPath, [join(ROOT, 'deploy/server.cjs'), PUBLIC], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ['ignore', 'pipe', 'inherit'],
})
await new Promise((resolve, reject) => {
  server.stdout.once('data', resolve)
  server.once('exit', code => reject(new Error(`server exited ${code}`)))
})

const browser = await chromium.launch(process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : { channel: 'chrome' })

/** Runs in the page: scroll through to settle reveals, then measure. */
async function measure() {
  const step = Math.max(200, innerHeight * 0.8)
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    scrollTo(0, y)
    await new Promise(r => setTimeout(r, 40))
  }
  scrollTo(0, 0)
  await new Promise(r => setTimeout(r, 700))

  const root = document.documentElement
  const vw = root.clientWidth
  const clips = el => ['hidden', 'clip', 'auto', 'scroll'].includes(getComputedStyle(el).overflowX)
  const describe = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : ''
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${cls}`
  }
  const offenders = []
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    if (r.width <= 1 || r.height <= 1) continue
    if (r.right <= vw + 0.5 && r.left >= -0.5) continue
    let clipped = false
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      if (clips(a)) {
        clipped = true
        break
      }
    }
    if (!clipped) offenders.push(`${describe(el)} [left ${Math.round(r.left)}, right ${Math.round(r.right)}]`)
  }
  return { scrollWidth: root.scrollWidth, clientWidth: vw, offenders }
}

const jobs = []
for (const theme of THEMES) for (const width of WIDTHS) jobs.push({ theme, width })

const failures = []
let checked = 0
async function runJob({ theme, width }) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme })
  const page = await context.newPage()
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const result = await page.evaluate(measure)
    checked++
    if (result.scrollWidth > result.clientWidth || result.offenders.length) {
      failures.push({ route, width, theme, ...result })
    }
  }
  await context.close()
}

try {
  const queue = [...jobs]
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await runJob(queue.shift())
  }))
}
finally {
  await browser.close()
  server.kill()
}

if (failures.length) {
  for (const f of failures) {
    console.error(`\n✗ ${f.route} @ ${f.width}px ${f.theme}: scrollWidth ${f.scrollWidth} vs clientWidth ${f.clientWidth}`)
    for (const o of f.offenders.slice(0, 15)) console.error(`    ${o}`)
  }
  console.error(`\n${failures.length} of ${checked} page views overflow horizontally.`)
  process.exit(1)
}
console.log(`No horizontal overflow: ${ROUTES.length} routes × ${WIDTHS.length} widths × ${THEMES.length} themes (${checked} page views, RTL + LTR).`)
