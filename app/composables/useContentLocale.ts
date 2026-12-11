export type SiteLocale = 'ar' | 'en'

/**
 * The page's locale, read once when the page is set up.
 *
 * Deliberately NOT reactive: each locale has its own route, so switching language mounts a
 * new page. If data keys followed the locale reactively, the outgoing page would refetch in
 * the new language, miss the prerendered payload and fall back to Nuxt Content's in-browser
 * SQLite (a large WASM download).
 */
export function useContentLocale(): SiteLocale {
  const { locale } = useI18n()
  return locale.value === 'en' ? 'en' : 'ar'
}
