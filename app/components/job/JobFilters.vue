<script setup lang="ts">
import type { JobFilters } from '~/utils/jobFilter'

defineProps<{
  filters: JobFilters
  locations: string[]
}>()

const emit = defineEmits<{
  update: [patch: Partial<JobFilters>]
}>()

const selects = [
  { key: 'department', options: JOB_DEPARTMENTS, label: (v: string) => `jobs.departments.${v}` },
  { key: 'type', options: JOB_TYPES, label: (v: string) => `jobs.types.${v}` },
] as const

function onSelect(key: keyof JobFilters, event: Event) {
  emit('update', { [key]: (event.target as HTMLSelectElement).value })
}
</script>

<template>
  <form
    class="filters"
    role="search"
    @submit.prevent
  >
    <div class="field field--search">
      <label for="job-q">{{ $t('jobs.searchLabel') }}</label>
      <input
        id="job-q"
        type="search"
        :value="filters.q"
        :placeholder="$t('jobs.searchHint')"
        autocomplete="off"
        maxlength="100"
        @input="emit('update', { q: ($event.target as HTMLInputElement).value })"
      >
    </div>

    <div
      v-for="select in selects"
      :key="select.key"
      class="field"
    >
      <label :for="`job-${select.key}`">{{ $t(`jobs.${select.key}`) }}</label>
      <select
        :id="`job-${select.key}`"
        :value="filters[select.key]"
        @change="onSelect(select.key, $event)"
      >
        <option value="">
          {{ $t('jobs.any') }}
        </option>
        <option
          v-for="option in select.options"
          :key="option"
          :value="option"
        >
          {{ $t(select.label(option)) }}
        </option>
      </select>
    </div>

    <div class="field">
      <label for="job-location">{{ $t('jobs.location') }}</label>
      <select
        id="job-location"
        :value="filters.location"
        @change="onSelect('location', $event)"
      >
        <option value="">
          {{ $t('jobs.any') }}
        </option>
        <option
          v-for="location in locations"
          :key="location"
          :value="location"
        >
          {{ location }}
        </option>
      </select>
    </div>
  </form>
</template>

<style scoped>
/* minmax(0, …): a select's min-content (its longest option) must never widen the page. */
.filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-5);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
}

@media (min-width: 48rem) {
  .filters {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .field--search {
    grid-column: 1 / -1;
  }
}

/* Desktop: the filter bar sticks under the header as a glass panel. */
@media (min-width: 64rem) {
  .filters {
    position: sticky;
    inset-block-start: calc(var(--header-h) + var(--space-3));
    z-index: 10;
    grid-template-columns: minmax(0, 2fr) repeat(3, minmax(0, 1fr));
    background: var(--color-header-glass);
    backdrop-filter: blur(14px) saturate(1.4);
    box-shadow: var(--shadow-2);
  }

  .field--search {
    grid-column: auto;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

label {
  font-weight: 600;
  font-size: var(--text-sm);
  color: var(--color-text-2);
}

input,
select {
  inline-size: 100%;
  min-inline-size: 0;
  min-block-size: var(--target-min);
  padding: var(--space-2) var(--space-3);
  color: var(--color-text);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out);
}

input:hover,
select:hover {
  border-color: var(--color-text-muted);
}

input:focus-visible,
select:focus-visible {
  outline: none;
  border-color: var(--color-focus);
  box-shadow: 0 0 0 3px var(--color-glow);
}

input::placeholder {
  color: var(--color-text-muted);
}
</style>
