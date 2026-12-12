<script setup lang="ts">
const { data: home } = await useSiteContent('home')
const stats = computed(() => home.value?.stats)
</script>

<template>
  <section
    v-if="stats"
    class="section section--tight"
    aria-labelledby="stats-title"
  >
    <div class="container">
      <div class="stats__head">
        <h2
          id="stats-title"
          class="visually-hidden"
        >
          {{ $t('home.statsTitle') }}
        </h2>
        <UiPlaceholderBadge v-if="stats.placeholder" />
      </div>
      <dl class="stats">
        <div
          v-for="(item, i) in stats.items"
          :key="i"
          v-reveal="i"
          class="stat"
        >
          <dt class="stat__label">
            {{ item.label }}
          </dt>
          <dd class="stat__value">
            <UiCounter
              :value="item.value"
              :suffix="item.suffix"
            />
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.stats__head {
  display: flex;
  justify-content: flex-end;
  margin-block-end: var(--space-5);
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-7) var(--grid-gap);
}

@media (min-width: 64rem) {
  .stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

/* Value above label visually; label first in the DOM so the pair reads "label: value". */
.stat {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: var(--space-3);
  padding-inline-start: var(--space-5);
  border-inline-start: var(--border-width) solid var(--color-border);
}

.stat__value {
  position: relative;
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 700;
  line-height: 1;
  letter-spacing: var(--tracking-display);
  color: var(--color-heading);
}

/* Amber tick: the strip's one warm note. */
.stat__value::after {
  content: '';
  display: block;
  inline-size: 2rem;
  block-size: 3px;
  margin-block-start: var(--space-4);
  border-radius: 2px;
  background: var(--color-warm);
}

.stat__label {
  color: var(--color-text-2);
  font-size: var(--text-sm);
}
</style>
