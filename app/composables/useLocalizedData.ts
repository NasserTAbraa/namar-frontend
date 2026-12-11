/** Services for the current locale, in display order. */
export function useServices() {
  const locale = useContentLocale()
  return useAsyncData(
    () => `services-${locale.value}`,
    () => queryCollection(`services_${locale.value}`).order('order', 'ASC').all(),
    { default: () => [] },
  )
}

/** Team members or testimonials (placeholder-flagged lists) for the current locale. */
export function usePeople(kind: 'team' | 'testimonials') {
  const locale = useContentLocale()
  return useAsyncData(
    () => `${kind}-${locale.value}`,
    () => queryCollection(`${kind}_${locale.value}`).first(),
  )
}
