import type { JobFilters, JobSummary } from '~/utils/jobFilter'

/**
 * Filter state for the jobs listing, mirrored in the URL query so filtered views can be
 * shared and survive back/forward. The page is prerendered without a query, so the URL is
 * read only after mount; this keeps hydration identical to the static HTML.
 */
export function useJobFilters(jobs: Ref<JobSummary[]>) {
  const route = useRoute()
  const router = useRouter()
  const filters = ref<JobFilters>({ ...EMPTY_FILTERS })

  onMounted(() => {
    watch(() => route.query, (query) => {
      filters.value = parseFilters(query)
    }, { immediate: true })
  })

  /** Choosing a filter adds a history entry so Back undoes it; typing in search does not. */
  function update(patch: Partial<JobFilters>) {
    filters.value = { ...filters.value, ...patch }
    const location = { query: filtersToQuery(filters.value) }
    if ('q' in patch && Object.keys(patch).length === 1) router.replace(location)
    else router.push(location)
  }

  function clear() {
    update({ ...EMPTY_FILTERS })
  }

  const results = computed(() => filterJobs(jobs.value, filters.value))
  const locations = computed(() => uniqueLocations(jobs.value))
  const isFiltered = computed(() => Object.keys(filtersToQuery(filters.value)).length > 0)

  return { filters, results, locations, isFiltered, update, clear }
}
