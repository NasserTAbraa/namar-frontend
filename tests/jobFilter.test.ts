import { describe, expect, it } from 'vitest'
import { filterJobs, filtersToQuery, isOpen, normalizeSearch, parseFilters, sortJobs, uniqueLocations, EMPTY_FILTERS, type JobSummary } from '../app/utils/jobFilter'

const job = (overrides: Partial<JobSummary>): JobSummary => ({
  path: '/jobs/x', title: 'Job', description: '', department: 'finance', location: 'Tartous',
  remote: false, type: 'full-time', posted: '2026-12-01', validThrough: '2027-01-01',
  featured: false, placeholder: true, ...overrides,
})

const jobs = [
  job({ path: '/jobs/acc', title: 'Senior Accountant', department: 'finance', location: 'Tartous', posted: '2026-12-01' }),
  job({ path: '/jobs/sales', title: 'Sales Manager', department: 'sales', location: 'Latakia', type: 'contract', posted: '2026-11-20' }),
  job({ path: '/jobs/ar', title: 'مُحاسِب أول', description: 'إدارة الإقفال', department: 'finance', location: 'طرطوس', posted: '2026-11-01' }),
]

describe('filterJobs', () => {
  it('returns everything with empty filters', () => {
    expect(filterJobs(jobs, { ...EMPTY_FILTERS })).toHaveLength(3)
  })

  it('combines department, type and location filters', () => {
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, department: 'finance' }).map(j => j.path)).toEqual(['/jobs/acc', '/jobs/ar'])
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, type: 'contract' }).map(j => j.path)).toEqual(['/jobs/sales'])
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, department: 'finance', location: 'Latakia' })).toEqual([])
  })

  it('matches every search term, case-insensitively', () => {
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, q: 'senior ACCOUNT' }).map(j => j.path)).toEqual(['/jobs/acc'])
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, q: 'senior sales' })).toEqual([])
  })

  it('ignores Arabic diacritics and alef variants when searching', () => {
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, q: 'محاسب' }).map(j => j.path)).toEqual(['/jobs/ar'])
    expect(filterJobs(jobs, { ...EMPTY_FILTERS, q: 'الاقفال' }).map(j => j.path)).toEqual(['/jobs/ar'])
  })
})

describe('normalizeSearch', () => {
  it('strips tatweel and normalises taa marbuta and alef maqsura', () => {
    expect(normalizeSearch('إدارةـ  مستشفى ')).toBe('اداره  مستشفي')
  })
})

describe('parseFilters', () => {
  it('drops unknown enum values and non-string input', () => {
    expect(parseFilters({ department: 'hacking', type: ['contract'], q: 42, location: 'Tartous' }))
      .toEqual({ q: '', department: '', type: 'contract', location: 'Tartous' })
  })

  it('caps very long free-text values', () => {
    expect(parseFilters({ q: 'a'.repeat(500) }).q).toHaveLength(100)
  })

  it('round-trips through filtersToQuery without empty keys', () => {
    const filters = { ...EMPTY_FILTERS, department: 'sales' as const }
    expect(filtersToQuery(filters)).toEqual({ department: 'sales' })
    expect(parseFilters(filtersToQuery(filters))).toEqual(filters)
  })
})

describe('isOpen', () => {
  it('keeps a job open through its last day', () => {
    expect(isOpen({ validThrough: '2027-01-01' }, '2027-01-01')).toBe(true)
    expect(isOpen({ validThrough: '2027-01-01' }, '2027-01-02')).toBe(false)
  })
})

describe('sortJobs and uniqueLocations', () => {
  it('sorts newest first without mutating input', () => {
    const reversed = [...jobs].reverse()
    expect(sortJobs(reversed).map(j => j.path)).toEqual(['/jobs/acc', '/jobs/sales', '/jobs/ar'])
    expect(reversed[0]?.path).toBe('/jobs/ar')
  })

  it('lists each location once', () => {
    expect(uniqueLocations([...jobs, jobs[0]!])).toHaveLength(3)
  })
})
