<template>
  <p class="badge">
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
/* Inherits text colour, so it stays legible on paper, mist, the ink band and the CTA card. */
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  inline-size: fit-content;
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-xs);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-text-2);
  border-radius: var(--radius-pill);
  border: var(--border-width) dashed var(--color-border-strong);
}
</style>
