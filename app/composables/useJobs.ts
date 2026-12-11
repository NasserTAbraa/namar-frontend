import type { JobSummary } from '~/utils/jobFilter'

const SUMMARY_FIELDS = ['path', 'title', 'description', 'department', 'location', 'remote', 'type', 'posted', 'validThrough', 'featured', 'placeholder', 'salary'] as const

/** Today's date (UTC) as YYYY-MM-DD. Evaluated at build time for the static site. */
function today(): string {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Open jobs for the current locale, newest first.
 * Expired jobs (past validThrough) are dropped when the site is generated, so rebuild to retire them.
 */
export function useJobs() {
  const locale = useContentLocale()
  return useAsyncData(
    () => `jobs-${locale.value}`,
    async () => {
      const rows = await queryCollection(`jobs_${locale.value}`).select(...SUMMARY_FIELDS).all()
      const now = today()
      return sortJobs((rows as JobSummary[]).filter(job => isOpen(job, now)))
    },
    { default: () => [] as JobSummary[] },
  )
}

export function useJob(slug: MaybeRefOrGetter<string>) {
  const locale = useContentLocale()
  return useAsyncData(
    () => `job-${locale.value}-${toValue(slug)}`,
    () => queryCollection(`jobs_${locale.value}`).path(`/jobs/${toValue(slug)}`).first(),
  )
}
