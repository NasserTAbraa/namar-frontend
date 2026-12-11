/** Locale-aware formatting that always uses Western digits (agreed for both languages). */
export function useFormat() {
  const locale = useContentLocale()
  const tag = computed(() => (locale.value === 'ar' ? 'ar-SY-u-nu-latn' : 'en-GB'))

  function date(iso: string): string {
    // Content dates are calendar dates; format in UTC so the day never shifts.
    return new Intl.DateTimeFormat(tag.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))
  }

  function number(value: number): string {
    return new Intl.NumberFormat(tag.value).format(value)
  }

  return { date, number }
}
