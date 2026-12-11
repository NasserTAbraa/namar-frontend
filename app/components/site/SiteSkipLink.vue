<template>
  <a
    class="skip"
    href="#main"
  >{{ $t('a11y.skipToContent') }}</a>
</template>

<style scoped>
.skip {
  position: absolute;
  inset-block-start: var(--space-2);
  inset-inline-start: var(--space-2);
  z-index: 100;
  padding: var(--space-3) var(--space-4);
  background: var(--color-primary);
  color: var(--color-on-primary);
  border-radius: var(--radius-sm);
  transform: translateY(-200%);
}

.skip:focus {
  transform: none;
}
</style>
