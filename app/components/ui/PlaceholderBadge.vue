<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'default' | 'band' }>(), { tone: 'default' })
</script>

<template>
  <p
    class="badge"
    :class="`badge--${tone}`"
  >
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
    ><circle
      cx="8"
      cy="8"
      r="6.5"
      stroke-dasharray="2.5 2"
    /></svg>
    {{ $t('placeholder.badge') }}
  </p>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.4;
  border-radius: var(--radius-pill);
  background: var(--color-placeholder-bg);
  color: var(--color-placeholder-text);
  border: var(--border-width) dashed currentColor;
}

.badge--band {
  background: transparent;
  color: var(--band-link);
}
</style>
