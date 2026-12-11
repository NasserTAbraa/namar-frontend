<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  title: string
  text: string
  action: string
  to: RouteLocationRaw
}>()
</script>

<template>
  <section
    class="cta"
    aria-labelledby="cta-title"
  >
    <div class="container cta__inner">
      <h2 id="cta-title">
        {{ title }}
      </h2>
      <p>{{ text }}</p>
      <UiButton
        :to="to"
        tone="band"
      >
        {{ action }}
      </UiButton>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background: var(--band-bg);
  color: var(--band-text);
  padding-block: var(--section-gap);
  border-block-end: var(--border-width) solid var(--band-border);
}

.cta__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  text-align: center;
}

.cta h2 {
  color: var(--band-text);
  font-size: var(--text-3xl);
  max-inline-size: 20ch;
}

.cta p {
  color: var(--band-muted);
  max-inline-size: 36rem;
  margin-block-end: var(--space-3);
}
</style>
