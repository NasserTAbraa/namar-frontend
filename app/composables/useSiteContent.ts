/** Single-file content for the page locale: team, testimonials or the About page copy. */
export function useSiteContent<K extends 'team' | 'testimonials' | 'about'>(kind: K) {
  const locale = useContentLocale()
  return useAsyncData(
    `${kind}-${locale}`,
    () => queryCollection(`${kind}_${locale}`).first(),
  )
}
