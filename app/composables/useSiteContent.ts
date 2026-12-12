/** Single-file content for the page locale: team, testimonials, Home blocks or the About page copy. */
export function useSiteContent<K extends 'team' | 'testimonials' | 'about' | 'home'>(kind: K) {
  const locale = useContentLocale()
  return useAsyncData(
    `${kind}-${locale}`,
    () => queryCollection(`${kind}_${locale}`).first(),
  )
}
