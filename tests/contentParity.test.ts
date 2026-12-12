import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = join(import.meta.dirname, '..')
const LOCALES = ['ar', 'en'] as const
/** Fields that must be identical across languages (everything else is translated). */
const SHARED_FIELDS = ['department', 'country', 'remote', 'type', 'posted', 'validThrough', 'featured', 'placeholder', 'key', 'order']

const list = (dir: string) => readdirSync(join(root, dir)).sort()
const frontField = (text: string, field: string) => text.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'))?.[1]?.trim()

function keyPaths(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`, ...value.flatMap((v, i) => keyPaths(v, `${prefix}[${i}]`))]
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k))
  return [prefix]
}

describe.each(['jobs', 'services'])('content/%s', (kind) => {
  it('has the same files in every language', () => {
    const [first, ...rest] = LOCALES.map(locale => list(`content/${locale}/${kind}`))
    for (const files of rest) expect(files).toEqual(first)
  })

  it('keeps language-neutral fields identical across languages', () => {
    for (const file of list(`content/en/${kind}`)) {
      const [ar, en] = LOCALES.map(locale => readFileSync(join(root, 'content', locale, kind, file), 'utf8'))
      for (const field of SHARED_FIELDS) expect(frontField(ar!, field), `${kind}/${file}: ${field}`).toBe(frontField(en!, field))
    }
  })
})

describe('single-file content', () => {
  it.each(['about.yml', 'home.yml', 'team.yml', 'testimonials.yml'])('%s exists in every language', (file) => {
    for (const locale of LOCALES) expect(readdirSync(join(root, 'content', locale))).toContain(file)
  })
})

describe('UI strings', () => {
  it('have the same keys and array lengths in every language', () => {
    const [ar, en] = LOCALES.map(locale => keyPaths(JSON.parse(readFileSync(join(root, 'i18n/locales', `${locale}.json`), 'utf8'))).sort())
    expect(ar).toEqual(en)
  })
})
