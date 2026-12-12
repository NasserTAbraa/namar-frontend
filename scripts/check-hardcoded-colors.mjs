// Fails if any colour literal appears in app code outside the design tokens file
// (app/assets/css/tokens.css is the single source of colour values), or if any var(--x) refers to
// a custom property that is never defined (catches stale tokens after a rename).
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
const SCAN = ['app']
const ALLOWED = new Set(['app/assets/css/tokens.css'])
const EXTENSIONS = /\.(vue|css|ts)$/
const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\(/gi

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(path)
    else if (EXTENSIONS.test(entry.name)) yield path
  }
}

const findings = []
const defined = new Set()
const used = []
for (const dir of SCAN) {
  for (const file of walk(join(ROOT, dir))) {
    const rel = relative(ROOT, file).replaceAll('\\', '/')
    const text = readFileSync(file, 'utf8')
    for (const m of text.matchAll(/(--[\w-]+)\s*:/g)) defined.add(m[1])
    // Properties set from script: style.setProperty('--x') or :style="{ '--x': … }".
    for (const m of text.matchAll(/['"](--[\w-]+)['"]/g)) defined.add(m[1])
    text.split('\n').forEach((line, i) => {
      for (const m of line.matchAll(/var\((--[\w-]+)\s*(,)?/g)) if (!m[2]) used.push([m[1], `${rel}:${i + 1}`])
    })
    if (ALLOWED.has(rel)) continue
    text.split('\n').forEach((line, i) => {
      // Ignore href="#id" style fragment links and template id references.
      const cleaned = line.replace(/(?:href|to)="#[\w-]+"|`#\$\{[^}]+\}`|'#[\w-]+'/g, '')
      for (const match of cleaned.matchAll(COLOR)) findings.push(`${rel}:${i + 1}  ${match[0]}`)
    })
  }
}

for (const [name, where] of used) {
  if (!defined.has(name)) findings.push(`${where}  var(${name}) is never defined`)
}

if (findings.length > 0) {
  console.error(`Colour/token problems:\n${findings.join('\n')}`)
  process.exit(1)
}
console.log('No hardcoded colours outside app/assets/css/tokens.css; every var() is defined.')
