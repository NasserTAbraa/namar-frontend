import { describe, expect, it } from 'vitest'
import { jobDescriptionText, jobPostingSchema, type JobPostingSource } from '../app/utils/jobPostingSchema'

const base: JobPostingSource = {
  title: 'Accountant', description: 'd', posted: '2026-12-01', validThrough: '2027-01-01',
  type: 'contract', location: 'Tartous', country: 'SY',
}

describe('jobPostingSchema', () => {
  it('describes an on-site job with a place and no salary', () => {
    const schema = jobPostingSchema(base)
    expect(schema).toMatchObject({ employmentType: 'CONTRACTOR', jobLocation: { address: { addressLocality: 'Tartous', addressCountry: 'SY' } } })
    expect(schema).not.toHaveProperty('baseSalary')
    expect(schema).not.toHaveProperty('jobLocationType')
  })

  it('describes a remote job with applicant location requirements', () => {
    const schema = jobPostingSchema({ ...base, remote: true })
    expect(schema).toMatchObject({ jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { name: 'SY' } })
    expect(schema).not.toHaveProperty('jobLocation')
  })

  it('builds a plain-text description from the summary and markdown body', () => {
    const rawbody = '---\ntitle: x\n---\n<!-- note -->\n## About the role\n\nWork with **numbers**.\n\n- Close the books\n'
    expect(jobDescriptionText({ description: 'Summary.', rawbody })).toBe('Summary.\n\nAbout the role\n\nWork with numbers.\n\n• Close the books')
    expect(jobDescriptionText({ description: 'Summary.' })).toBe('Summary.')
  })

  it('includes salary when at least one bound is set', () => {
    const schema = jobPostingSchema({ ...base, salary: { min: 500, currency: 'USD', period: 'month' } })
    expect(schema).toMatchObject({ baseSalary: { currency: 'USD', value: { minValue: 500, unitText: 'MONTH' } } })
  })
})
