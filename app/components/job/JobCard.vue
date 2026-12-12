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
    <span
      class="job__icon"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      ><rect
        x="3.5"
        y="7.5"
        width="17"
        height="12"
        rx="2"
      /><path d="M9 7.5V5.5h6v2M3.5 12.5h17" /></svg>
    </span>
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
  container-type: inline-size;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--space-3) var(--space-4);
  block-size: 100%;
  padding: var(--space-5);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
  transition: transform var(--dur-2) var(--ease-out), border-color var(--dur-2) var(--ease-out);
}

.job > :not(.job__icon) {
  grid-column: 2;
}

.job::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: var(--shadow-2);
  opacity: 0;
  transition: opacity var(--dur-2) var(--ease-out);
  pointer-events: none;
}

.job:hover,
.job:focus-within {
  border-color: var(--color-border-strong);
  transform: translateY(calc(var(--lift) * -1));
}

.job:hover::after,
.job:focus-within::after {
  opacity: 1;
}

.job__icon {
  grid-row: 1 / span 2;
  display: grid;
  place-items: center;
  inline-size: 2.75rem;
  block-size: 2.75rem;
  border-radius: var(--radius-sm);
  color: var(--color-link);
  background: var(--color-surface);
}

.job__icon svg {
  inline-size: 1.4rem;
  block-size: 1.4rem;
}

.job__title {
  font-size: var(--text-lg);
}

.job__link {
  color: var(--color-heading);
  text-decoration: none;
}

.job:hover .job__link {
  color: var(--color-link);
}

/* The whole card is clickable through the title link. */
.job__link::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.job__link:focus-visible {
  outline: none;
}

.job__link:focus-visible::before {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: 2px;
}

.job__desc {
  color: var(--color-text-2);
  font-size: var(--text-sm);
}

.job__meta {
  margin-block-start: var(--space-2);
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

/* Narrow cards: the icon sits above instead of beside. */
@container (max-width: 20rem) {
  .job {
    grid-template-columns: 1fr;
  }

  .job > :not(.job__icon) {
    grid-column: 1;
  }

  .job__icon {
    grid-row: auto;
  }
}
</style>
