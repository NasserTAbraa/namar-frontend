<script setup lang="ts">
defineProps<{ title: string, lead?: string }>()
</script>

<template>
  <div class="intro">
    <div class="container">
      <slot name="before" />
      <h1>{{ title }}</h1>
      <p
        v-if="lead"
        class="intro__lead"
      >
        {{ lead }}
      </p>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.intro {
  padding-block: var(--space-10) var(--space-9);
  background: var(--color-surface);
  border-block-end: var(--border-width) solid var(--color-border);
}

h1 {
  max-inline-size: 22ch;
}

.intro__lead {
  max-inline-size: 42rem;
  margin-block-start: var(--space-4);
  font-size: var(--text-md);
  color: var(--color-text-muted);
}
</style>
