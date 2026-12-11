<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const { t } = useI18n()
const head = useLocaleHead()

// error.vue renders outside app.vue, so it sets the document language and title template itself.
useHead({
  htmlAttrs: { lang: () => head.value.htmlAttrs.lang, dir: () => head.value.htmlAttrs.dir },
  titleTemplate: title => `${title} | ${t('meta.siteName')}`,
})
</script>

<template>
  <NuxtLayout>
    <UiErrorContent :status-code="error.statusCode ?? 500" />
  </NuxtLayout>
</template>
