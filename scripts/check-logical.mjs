// Fails on physical CSS properties in app styles: RTL is first-class, so layout must use logical
// properties (inline/block, start/end). A line may opt out with a trailing `/* physical: <reason> */`.
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
const PHYSICAL = [
  [/\b(?:margin|padding|border|scroll-margin|scroll-padding)-(?:left|right|top|bottom)\b/, 'use *-inline-start/end or *-block-start/end'],
  [/^\s*(?:left|right|top|bottom)\s*:/, 'use inset-inline-* / inset-block-*'],
  [/\b(?:text-align|float|clear)\s*:\s*(?:left|right)\b/, 'use start / end'],
  [/\bborder-(?:top|bottom)-(?:left|right)-radius\b/, 'use border-start-start-radius etc.'],
  [/^\s*(?:min-|max-)?(?:width|height)\s*:/, 'use (min-|max-)inline-size / block-size'],
  [/\bresize\s*:\s*(?:horizontal|vertical)\b/, 'use inline / block'],
]

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(path)
    else if (/\.(?:vue|css)$/.test(entry.name)) yield path
  }
}

/** CSS lines of a file with their line numbers: whole file for .css, <style> blocks for .vue. */
function* cssLines(file) {
  const lines = readFileSync(file, 'utf8').split('\n')
  let inStyle = file.endsWith('.css')
  for (const [i, line] of lines.entries()) {
    if (!file.endsWith('.css')) {
      if (/<style\b/.test(line)) {
        inStyle = true
        continue
      }
      if (/<\/style>/.test(line)) inStyle = false
    }
    if (inStyle) yield [i + 1, line]
  }
}

const findings = []
for (const file of walk(join(ROOT, 'app'))) {
  const rel = relative(ROOT, file).replaceAll('\\', '/')
  for (const [n, line] of cssLines(file)) {
    if (/\/\*\s*physical:/.test(line) || /^\s*@media|^\s*@container|^\s*@supports/.test(line)) continue
    for (const [pattern, hint] of PHYSICAL) {
      if (pattern.test(line)) findings.push(`${rel}:${n}  ${line.trim()}  → ${hint}`)
    }
  }
}

if (findings.length) {
  console.error(`Physical CSS properties found (RTL-unsafe):\n${findings.join('\n')}`)
  process.exit(1)
}
console.log('All app styles use logical properties.')
