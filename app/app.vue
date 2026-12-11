<script setup lang="ts">
const { t } = useI18n()
const head = useLocaleHead({ seo: true })

useHead({
  htmlAttrs: { lang: () => head.value.htmlAttrs.lang, dir: () => head.value.htmlAttrs.dir },
  link: () => head.value.link,
  meta: () => head.value.meta,
  titleTemplate: title => (title ? `${title} | ${t('meta.siteName')}` : `${t('meta.siteName')} | ${t('meta.tagline')}`),
})

useSeoMeta({ ogSiteName: () => t('meta.siteName') })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
