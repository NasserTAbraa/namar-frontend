import type { JobSalary } from './jobFilter'

export type SalaryMessage
  = | { key: 'jobs.negotiable' }
    | { key: 'jobs.salaryRange' | 'jobs.salaryFrom' | 'jobs.salaryUpTo', params: { min?: string, max?: string, currency: string, period: JobSalary['period'] } }

/** Picks the right message for a salary; number formatting is done by the caller's locale. */
export function salaryMessage(salary: JobSalary | undefined, formatNumber: (n: number) => string): SalaryMessage {
  if (!salary || (salary.min === undefined && salary.max === undefined)) return { key: 'jobs.negotiable' }
  const base = { currency: salary.currency, period: salary.period }
  if (salary.min !== undefined && salary.max !== undefined) {
    return { key: 'jobs.salaryRange', params: { ...base, min: formatNumber(salary.min), max: formatNumber(salary.max) } }
  }
  if (salary.min !== undefined) return { key: 'jobs.salaryFrom', params: { ...base, min: formatNumber(salary.min) } }
  return { key: 'jobs.salaryUpTo', params: { ...base, max: formatNumber(salary.max as number) } }
}
