<script setup lang="ts">
const FEATURED_COUNT = 3

const localePath = useLocalePath()
const { data: jobs } = await useJobs()
const featured = computed(() => {
  const picked = jobs.value.filter(job => job.featured)
  return (picked.length > 0 ? picked : jobs.value).slice(0, FEATURED_COUNT)
})
</script>

<template>
  <section
    v-if="featured.length > 0"
    class="section"
    aria-labelledby="featured-title"
  >
    <div class="container">
      <div class="head">
        <div class="section-head">
          <h2 id="featured-title">
            {{ $t('home.jobsTitle') }}
          </h2>
          <p>{{ $t('home.jobsLead') }}</p>
        </div>
        <NuxtLink
          :to="localePath('/jobs')"
          class="head__link"
        >
          {{ $t('home.jobsLink') }}
        </NuxtLink>
      </div>
      <ul
        role="list"
        class="grid"
      >
        <li
          v-for="job in featured"
          :key="job.path"
        >
          <JobCard :job="job" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  margin-block-end: var(--space-8);
}

.head .section-head {
  margin-block-end: 0;
}

.head__link {
  font-weight: 600;
  padding-block: var(--space-2);
}

.grid {
  display: grid;
  gap: var(--space-5);
}

.grid li {
  display: flex;
}

.grid li > * {
  flex: 1;
}

@media (min-width: 48rem) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
  }
}
</style>
