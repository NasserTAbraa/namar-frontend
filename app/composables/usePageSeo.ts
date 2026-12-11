interface PageSeoInput {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  type?: 'website' | 'article'
}

/** Per-page title, description and Open Graph tags. Canonical and hreflang come from app.vue. */
export function usePageSeo(input: PageSeoInput) {
  const { t } = useI18n()
  const siteUrl = useSiteConfig().url
  const image = `${siteUrl}/og-image.png`
  useSeoMeta({
    title: () => toValue(input.title),
    description: () => toValue(input.description),
    ogTitle: () => toValue(input.title),
    ogDescription: () => toValue(input.description),
    ogType: input.type ?? 'website',
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('meta.siteName'),
    twitterCard: 'summary_large_image',
  })
}
