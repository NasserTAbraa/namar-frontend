<script setup lang="ts">
const { t } = useI18n()

usePageSeo({ title: () => t('home.seoTitle'), description: () => t('home.seoDescription') })
</script>

<template>
  <div>
    <HomeHero />
    <HomeClients />
    <HomeServices />
    <HomeStats />
    <HomeProcess />
    <HomeFeaturedJobs />
    <HomeTestimonials />
    <HomeFaq />
    <UiCtaBand />
  </div>
</template>
