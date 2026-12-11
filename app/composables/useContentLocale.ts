export type SiteLocale = 'ar' | 'en'

/** Current locale narrowed to the locales that have content collections. */
export function useContentLocale() {
  const { locale } = useI18n()
  return computed<SiteLocale>(() => (locale.value === 'en' ? 'en' : 'ar'))
}
