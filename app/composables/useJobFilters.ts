import type { JobFilters, JobSummary } from '~/utils/jobFilter'

/**
 * Filter state for the jobs listing, mirrored in the URL query so filtered views
 * can be shared and survive back/forward navigation.
 */
export function useJobFilters(jobs: Ref<JobSummary[]>) {
  const route = useRoute()
  const router = useRouter()

  const filters = computed<JobFilters>(() => parseFilters(route.query))

  function update(patch: Partial<JobFilters>) {
    const next = { ...filters.value, ...patch }
    router.replace({ query: filtersToQuery(next) })
  }

  function clear() {
    router.replace({ query: {} })
  }

  const results = computed(() => filterJobs(jobs.value, filters.value))
  const locations = computed(() => uniqueLocations(jobs.value))
  const isFiltered = computed(() => Object.keys(filtersToQuery(filters.value)).length > 0)

  return { filters, results, locations, isFiltered, update, clear }
}
