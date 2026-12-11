import { defineCollection, defineContentConfig, z } from '@nuxt/content'

/**
 * Content model. Every collection exists once per locale (content/ar, content/en).
 * Collection names follow `<kind>_<locale>`; see app/utils/content.ts for the typed lookup.
 */
const LOCALES = ['ar', 'en'] as const

export const jobSchema = z.object({
  title: z.string(),
  description: z.string().max(200),
  department: z.enum(['recruitment', 'finance', 'engineering', 'sales', 'operations', 'administration']),
  location: z.string(),
  country: z.string().length(2),
  remote: z.boolean().default(false),
  type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
  salary: z.object({
    min: z.number().positive().optional(),
    max: z.number().positive().optional(),
    currency: z.enum(['USD', 'SYP']),
    period: z.enum(['month', 'year']),
  }).optional(),
  posted: z.string().date(),
  validThrough: z.string().date(),
  featured: z.boolean().default(false),
  /** true for starter/sample vacancies. Rendered with a visible "Sample" badge. */
  placeholder: z.boolean().default(false),
})

const serviceSchema = z.object({
  key: z.enum(['recruitment', 'consulting', 'correspondence']),
  order: z.number(),
  title: z.string(),
  summary: z.string(),
  what: z.string(),
  forWho: z.array(z.string()),
  steps: z.array(z.object({ title: z.string(), text: z.string() })),
})

const peopleSchema = z.object({
  placeholder: z.boolean(),
  items: z.array(z.object({
    name: z.string(),
    role: z.string(),
    quote: z.string().optional(),
  })),
})

const legalSchema = z.object({
  title: z.string(),
  description: z.string(),
  updated: z.string().date(),
  draft: z.boolean(),
})

function localized() {
  return Object.fromEntries(LOCALES.flatMap(locale => [
    [`jobs_${locale}`, defineCollection({
      type: 'page',
      source: { include: `${locale}/jobs/*.md`, prefix: '/jobs' },
      schema: jobSchema,
    })],
    [`services_${locale}`, defineCollection({
      type: 'data',
      source: `${locale}/services/*.yml`,
      schema: serviceSchema,
    })],
    [`team_${locale}`, defineCollection({
      type: 'data',
      source: `${locale}/team.yml`,
      schema: peopleSchema,
    })],
    [`testimonials_${locale}`, defineCollection({
      type: 'data',
      source: `${locale}/testimonials.yml`,
      schema: peopleSchema,
    })],
    [`legal_${locale}`, defineCollection({
      type: 'page',
      source: { include: `${locale}/legal/*.md`, prefix: '/' },
      schema: legalSchema,
    })],
  ]))
}

export default defineContentConfig({
  collections: localized(),
})
