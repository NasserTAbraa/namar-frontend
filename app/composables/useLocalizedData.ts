/** Services for the current locale, in display order. */
export function useServices() {
  const locale = useContentLocale()
  return useAsyncData(
    `services-${locale}`,
    () => queryCollection(`services_${locale}`).order('order', 'ASC').all(),
    { default: () => [] },
  )
}

/** Team members or testimonials (placeholder-flagged lists) for the current locale. */
export function usePeople(kind: 'team' | 'testimonials') {
  const locale = useContentLocale()
  return useAsyncData(
    `${kind}-${locale}`,
    () => queryCollection(`${kind}_${locale}`).first(),
  )
}
