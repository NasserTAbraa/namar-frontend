export const JOB_DEPARTMENTS = ['recruitment', 'finance', 'engineering', 'sales', 'operations', 'administration'] as const
export const JOB_TYPES = ['full-time', 'part-time', 'contract', 'internship'] as const

export type JobDepartment = typeof JOB_DEPARTMENTS[number]
export type JobType = typeof JOB_TYPES[number]

/** The fields of a job that listing, filtering and cards need. */
export interface JobSummary {
  path: string
  title: string
  description: string
  department: JobDepartment
  location: string
  remote: boolean
  type: JobType
  posted: string
  validThrough: string
  featured: boolean
  placeholder: boolean
  salary?: JobSalary
}

export interface JobSalary {
  min?: number
  max?: number
  currency: 'USD' | 'SYP'
  period: 'month' | 'year'
}

export interface JobFilters {
  q: string
  department: JobDepartment | ''
  location: string
  type: JobType | ''
}

export const EMPTY_FILTERS: Readonly<JobFilters> = Object.freeze({ q: '', department: '', location: '', type: '' })

/** Lowercases and strips Arabic diacritics/tatweel so search ignores vowel marks. */
export function normalizeSearch(text: string): string {
  return text
    .toLocaleLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim()
}

/** A job is open until the end of its validThrough day (UTC). */
export function isOpen(job: Pick<JobSummary, 'validThrough'>, today: string): boolean {
  return job.validThrough >= today
}

export function filterJobs(jobs: readonly JobSummary[], filters: JobFilters): JobSummary[] {
  const terms = normalizeSearch(filters.q).split(/\s+/).filter(Boolean)
  return jobs.filter((job) => {
    if (filters.department && job.department !== filters.department) return false
    if (filters.type && job.type !== filters.type) return false
    if (filters.location && job.location !== filters.location) return false
    if (terms.length === 0) return true
    const haystack = normalizeSearch(`${job.title} ${job.description} ${job.location}`)
    return terms.every(term => haystack.includes(term))
  })
}

/** Newest first; ties broken by title for a stable order. */
export function sortJobs(jobs: readonly JobSummary[]): JobSummary[] {
  return [...jobs].sort((a, b) => b.posted.localeCompare(a.posted) || a.title.localeCompare(b.title))
}

export function uniqueLocations(jobs: readonly JobSummary[]): string[] {
  return [...new Set(jobs.map(job => job.location))].sort((a, b) => a.localeCompare(b))
}

/** Turns untrusted route query values into valid filters, dropping anything unknown. */
export function parseFilters(query: Record<string, unknown>): JobFilters {
  const str = (value: unknown) => (typeof value === 'string' ? value : Array.isArray(value) && typeof value[0] === 'string' ? value[0] : '')
  const department = str(query.department)
  const type = str(query.type)
  return {
    q: str(query.q).slice(0, 100),
    department: (JOB_DEPARTMENTS as readonly string[]).includes(department) ? department as JobDepartment : '',
    location: str(query.location).slice(0, 100),
    type: (JOB_TYPES as readonly string[]).includes(type) ? type as JobType : '',
  }
}

/** Only non-empty filters go into the URL. */
export function filtersToQuery(filters: JobFilters): Record<string, string> {
  return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''))
}
