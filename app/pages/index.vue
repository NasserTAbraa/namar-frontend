<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

usePageSeo({ title: () => t('home.seoTitle'), description: () => t('home.seoDescription') })
</script>

<template>
  <div>
    <HomeHero />
    <HomeHowItWorks />
    <HomeServices />
    <HomeFeaturedJobs />
    <HomeTestimonials />
    <UiCtaBand
      :title="$t('home.ctaTitle')"
      :text="$t('home.ctaText')"
      :action="$t('home.ctaButton')"
      :to="localePath('/contact')"
    />
  </div>
</template>
