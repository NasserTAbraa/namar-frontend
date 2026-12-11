import { describe, expect, it } from 'vitest'
import { salaryMessage } from '../app/utils/salary'

const fmt = (n: number) => n.toLocaleString('en')

describe('salaryMessage', () => {
  it('shows negotiable when there is no salary or no figures', () => {
    expect(salaryMessage(undefined, fmt)).toEqual({ key: 'jobs.negotiable' })
    expect(salaryMessage({ currency: 'USD', period: 'month' }, fmt)).toEqual({ key: 'jobs.negotiable' })
  })

  it('picks range, from and up-to messages', () => {
    expect(salaryMessage({ min: 800, max: 1200, currency: 'USD', period: 'month' }, fmt))
      .toEqual({ key: 'jobs.salaryRange', params: { min: '800', max: '1,200', currency: 'USD', period: 'month' } })
    expect(salaryMessage({ min: 800, currency: 'USD', period: 'month' }, fmt).key).toBe('jobs.salaryFrom')
    expect(salaryMessage({ max: 900, currency: 'SYP', period: 'year' }, fmt).key).toBe('jobs.salaryUpTo')
  })
})
