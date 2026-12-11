import type { JobSalary, JobType } from './jobFilter'

export interface JobPostingSource {
  title: string
  description: string
  posted: string
  validThrough: string
  type: JobType
  remote?: boolean
  location: string
  country: string
  salary?: JobSalary
}

const EMPLOYMENT_TYPE: Record<JobType, string> = {
  'full-time': 'FULL_TIME',
  'part-time': 'PART_TIME',
  'contract': 'CONTRACTOR',
  'internship': 'INTERN',
}

/**
 * schema.org JobPosting fields in the shape Google's job search documents
 * (https://developers.google.com/search/docs/appearance/structured-data/job-posting).
 * hiringOrganization is linked to the site identity by nuxt-schema-org.
 */
export function jobPostingSchema(job: JobPostingSource): Record<string, unknown> {
  const salary = job.salary
  return {
    title: job.title,
    description: job.description,
    datePosted: job.posted,
    validThrough: job.validThrough,
    employmentType: EMPLOYMENT_TYPE[job.type],
    ...(job.remote
      ? {
          jobLocationType: 'TELECOMMUTE',
          applicantLocationRequirements: { '@type': 'Country', 'name': job.country },
        }
      : {
          jobLocation: {
            '@type': 'Place',
            'address': { '@type': 'PostalAddress', 'addressLocality': job.location, 'addressCountry': job.country },
          },
        }),
    ...(salary && (salary.min !== undefined || salary.max !== undefined)
      ? {
          baseSalary: {
            '@type': 'MonetaryAmount',
            'currency': salary.currency,
            'value': {
              '@type': 'QuantitativeValue',
              'minValue': salary.min,
              'maxValue': salary.max,
              'unitText': salary.period === 'month' ? 'MONTH' : 'YEAR',
            },
          },
        }
      : {}),
  }
}
