<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(defineProps<{
  to?: RouteLocationRaw
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  /** Trailing arrow that shifts on hover; mirrors in RTL. */
  arrow?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
}>(), { variant: 'primary', size: 'md', type: 'button' })

const classes = computed(() => ['btn', `btn--${props.variant}`, `btn--${props.size}`])
</script>

<template>
  <component
    :is="to ? resolveComponent('NuxtLink') : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="to ? undefined : disabled"
    :class="classes"
  >
    <slot />
    <svg
      v-if="arrow"
      class="btn__arrow mirror-rtl"
      viewBox="0 0 20 20"
      width="18"
      height="18"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    ><path d="M4 10h12M11 5l5 5-5 5" /></svg>
  </component>
</template>

<style scoped>
.btn {
  --btn-bg: var(--color-primary);
  --btn-fg: var(--color-on-primary);
  --btn-bg-hover: var(--color-primary-hover);
  --btn-border: transparent;
  --btn-shadow: var(--shadow-1);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-block-size: var(--target-min);
  padding: var(--space-2) var(--space-5);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--text-sm);
  line-height: 1.3;
  text-decoration: none;
  white-space: nowrap;
  color: var(--btn-fg);
  background: var(--btn-bg);
  border: var(--border-width) solid var(--btn-border);
  border-radius: var(--radius-md);
  box-shadow: var(--btn-shadow);
  cursor: pointer;
  transition: transform var(--dur-1) var(--ease-out);
}

/* Hover steps the shadow up by fading in a deeper layer (opacity only). */
.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: var(--shadow-2);
  opacity: 0;
  transition: opacity var(--dur-2) var(--ease-out);
  pointer-events: none;
}

.btn:hover::after {
  opacity: 1;
}

.btn--ghost::after {
  display: none;
}

.btn--lg {
  min-block-size: 3.25rem;
  padding-inline: var(--space-6);
  font-size: var(--text-base);
}

.btn:hover {
  color: var(--btn-fg);
  background: var(--btn-bg-hover);
  transform: translateY(calc(var(--lift) * -1));
}

.btn:active {
  transform: translateY(0) scale(0.98);
}

.btn:disabled {
  opacity: 0.55;
  cursor: progress;
  transform: none;
}

.btn--secondary {
  --btn-bg: var(--color-raised);
  --btn-fg: var(--color-text);
  --btn-bg-hover: var(--color-raised);
  --btn-border: var(--color-border);
}

.btn--secondary:hover {
  --btn-border: var(--color-border-strong);
}

.btn--ghost {
  --btn-bg: transparent;
  --btn-fg: var(--color-link);
  --btn-bg-hover: transparent;
  --btn-shadow: none;

  padding-inline: var(--space-2);
}

.btn--ghost:hover {
  --btn-fg: var(--color-link-hover);

  transform: none;
}

.btn__arrow {
  flex-shrink: 0;
  transition: transform var(--dur-2) var(--ease-out);
}

.btn:hover .btn__arrow {
  transform: translateX(var(--nudge));
}
</style>
