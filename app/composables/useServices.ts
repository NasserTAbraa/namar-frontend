/** Services for the page locale, in display order. */
export function useServices() {
  const locale = useContentLocale()
  return useAsyncData(
    `services-${locale}`,
    () => queryCollection(`services_${locale}`).order('order', 'ASC').all(),
    { default: () => [] },
  )
}
