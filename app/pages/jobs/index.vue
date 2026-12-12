<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { data: jobs } = await useJobs()
const { filters, results, locations, isFiltered, update, clear } = useJobFilters(jobs)

usePageSeo({ title: () => t('jobs.seoTitle'), description: () => t('jobs.seoDescription') })
</script>

<template>
  <div>
    <UiPageIntro
      :title="$t('jobs.title')"
      :lead="$t('jobs.lead')"
    />

    <section
      class="section listing"
      :aria-label="$t('jobs.title')"
    >
      <div class="container">
        <JobFilters
          :filters="filters"
          :locations="locations"
          @update="update"
        />

        <div class="status">
          <p
            role="status"
            aria-live="polite"
          >
            {{ $t('jobs.results', { count: results.length, total: jobs.length }) }}
          </p>
          <button
            v-if="isFiltered"
            type="button"
            class="status__clear"
            @click="clear"
          >
            {{ $t('jobs.clear') }}
          </button>
        </div>

        <ul
          v-if="results.length > 0"
          role="list"
          class="jobs-grid"
        >
          <li
            v-for="(job, i) in results"
            :key="job.path"
            v-reveal="i % 2"
          >
            <JobCard
              :job="job"
              :heading-level="2"
            />
          </li>
        </ul>

        <div
          v-else
          class="empty"
        >
          <h2>{{ $t('jobs.empty') }}</h2>
          <p>{{ $t('jobs.emptyHint') }}</p>
          <div class="cluster">
            <UiButton
              variant="secondary"
              @click="clear"
            >
              {{ $t('jobs.clear') }}
            </UiButton>
            <UiButton :to="localePath({ path: '/contact', query: { topic: 'job' } })">
              {{ $t('jobs.sendCv') }}
            </UiButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.listing {
  padding-block-start: var(--space-7);
}

.status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-block: var(--space-6) var(--space-5);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.status__clear {
  min-block-size: var(--target-min);
  padding: 0;
  background: none;
  border: 0;
  color: var(--color-link);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.2em;
  cursor: pointer;
}

.jobs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
  gap: var(--grid-gap);
}

.jobs-grid li {
  display: flex;
}

.jobs-grid li > * {
  flex: 1;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-8);
  background: var(--color-surface);
  border: var(--border-width) dashed var(--color-border-strong);
  border-radius: var(--radius-lg);
}

.empty h2 {
  font-size: var(--text-lg);
}

.empty p {
  color: var(--color-text-2);
}
</style>
