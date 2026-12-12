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
    <div class="container grid">
      <div class="head">
        <div
          v-reveal
          class="section-head"
        >
          <h2 id="featured-title">
            {{ $t('home.jobsTitle') }}
          </h2>
          <p>{{ $t('home.jobsLead') }}</p>
        </div>
        <UiButton
          v-reveal="1"
          :to="localePath('/jobs')"
          variant="secondary"
          arrow
        >
          {{ $t('home.jobsLink') }}
        </UiButton>
      </div>

      <ul
        role="list"
        class="list"
      >
        <li
          v-for="(job, i) in featured"
          :key="job.path"
          v-reveal="i"
        >
          <JobCard :job="job" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.head,
.list {
  grid-column: 1 / -1;
}

.head .section-head {
  margin-block-end: var(--space-6);
}

.list {
  display: grid;
  gap: var(--space-4);
  margin-block-start: var(--space-6);
}

/* Asymmetric: a sticky heading column beside the list. */
@media (min-width: 64rem) {
  .head {
    grid-column: 1 / span 4;
    align-self: start;
    position: sticky;
    inset-block-start: calc(var(--header-h) + var(--space-6));
  }

  .list {
    grid-column: 6 / span 7;
    margin-block-start: 0;
  }
}
</style>
