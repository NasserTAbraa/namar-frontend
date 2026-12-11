<script setup lang="ts">
import type { JobSummary } from '~/utils/jobFilter'

const props = defineProps<{
  job: JobSummary
  headingLevel?: 2 | 3
}>()

const localePath = useLocalePath()
const { date } = useFormat()
const heading = computed(() => `h${props.headingLevel ?? 3}`)
</script>

<template>
  <article class="job">
    <component
      :is="heading"
      class="job__title"
    >
      <NuxtLink
        :to="localePath(job.path)"
        class="job__link"
      >
        {{ job.title }}
      </NuxtLink>
    </component>
    <p class="job__desc">
      {{ job.description }}
    </p>
    <JobMeta
      :job="job"
      class="job__meta"
    />
    <div class="job__foot">
      <p class="job__date">
        {{ $t('jobs.posted', { date: date(job.posted) }) }}
      </p>
      <UiPlaceholderBadge v-if="job.placeholder" />
    </div>
  </article>
</template>

<style scoped>
.job {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--color-surface-raised);
  border: var(--border-width) solid var(--color-border);
  border-inline-start: 3px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color var(--duration-fast);
}

.job:hover,
.job:focus-within {
  border-color: var(--color-border-strong);
  border-inline-start-color: var(--color-heading);
}

.job__title {
  font-size: var(--text-md);
}

.job__link {
  color: var(--color-heading);
  text-decoration: none;
}

/* The whole card is clickable through the title link. */
.job__link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.job__link:focus-visible {
  outline: none;
}

.job__link:focus-visible::after {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: 2px;
}

.job__desc {
  color: var(--color-text-muted);
}

.job__meta {
  margin-block-start: auto;
}

.job__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding-block-start: var(--space-3);
  border-block-start: var(--border-width) solid var(--color-border);
}

.job__date {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
