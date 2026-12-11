// Fails if any colour literal appears in app code outside the design tokens file.
// Allowed: app/assets/css/tokens.css (the single source of colour values).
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
for (const dir of SCAN) {
  for (const file of walk(join(ROOT, dir))) {
    const rel = relative(ROOT, file).replaceAll('\\', '/')
    if (ALLOWED.has(rel)) continue
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      // Ignore href="#id" style fragment links and template id references.
      const cleaned = line.replace(/(?:href|to)="#[\w-]+"|`#\$\{[^}]+\}`|'#[\w-]+'/g, '')
      for (const match of cleaned.matchAll(COLOR)) findings.push(`${rel}:${i + 1}  ${match[0]}`)
    })
  }
}

if (findings.length > 0) {
  console.error(`Hardcoded colours found outside tokens.css:\n${findings.join('\n')}`)
  process.exit(1)
}
console.log('No hardcoded colours outside app/assets/css/tokens.css')
