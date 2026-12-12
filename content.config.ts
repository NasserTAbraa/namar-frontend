import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { JOB_DEPARTMENTS, JOB_TYPES } from './app/utils/jobFilter'
import { SERVICE_KEYS } from './app/utils/services'

/**
 * Content model. Every collection exists once per locale (content/ar, content/en).
 * Collection names follow `<kind>_<locale>`; composables pick the collection for the page locale.
 */
const LOCALES = ['ar', 'en'] as const

export const jobSchema = z.object({
  title: z.string(),
  description: z.string().max(200),
  department: z.enum(JOB_DEPARTMENTS),
  location: z.string(),
  country: z.string().length(2),
  remote: z.boolean().default(false),
  type: z.enum(JOB_TYPES),
  /** Raw markdown body, used for the full JobPosting description. Filled in by Nuxt Content. */
  rawbody: z.string(),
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
  key: z.enum(SERVICE_KEYS),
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

const aboutSchema = z.object({
  placeholder: z.boolean(),
  story: z.array(z.string()),
  mission: z.string(),
  values: z.array(z.object({ title: z.string(), text: z.string() })),
  approach: z.string(),
})

/** Home page blocks that are content, not UI chrome. Placeholder parts render a visible badge. */
const homeSchema = z.object({
  clients: z.object({
    placeholder: z.boolean(),
    names: z.array(z.string()).min(4),
  }),
  stats: z.object({
    placeholder: z.boolean(),
    items: z.array(z.object({
      value: z.number().nonnegative(),
      suffix: z.string().default(''),
      label: z.string(),
    })).length(4),
  }),
  faq: z.object({
    placeholder: z.boolean(),
    items: z.array(z.object({ question: z.string(), answer: z.string() })).min(1),
  }),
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
    [`about_${locale}`, defineCollection({
      type: 'data',
      source: `${locale}/about.yml`,
      schema: aboutSchema,
    })],
    [`home_${locale}`, defineCollection({
      type: 'data',
      source: `${locale}/home.yml`,
      schema: homeSchema,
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
