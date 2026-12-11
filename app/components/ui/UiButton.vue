<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(defineProps<{
  to?: RouteLocationRaw
  href?: string
  variant?: 'primary' | 'secondary'
  /** 'band' adapts colours for the navy hero and CTA bands. */
  tone?: 'default' | 'band'
  type?: 'button' | 'submit'
  disabled?: boolean
}>(), { variant: 'primary', tone: 'default', type: 'button' })

const classes = computed(() => ['btn', `btn--${props.variant}`, `btn--${props.tone}`])
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="classes"
  >
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
  ><slot /></a>
  <button
    v-else
    :type="type"
    :class="classes"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  --btn-bg: var(--color-primary);
  --btn-fg: var(--color-on-primary);
  --btn-bg-hover: var(--color-primary-hover);
  --btn-border: var(--color-primary);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-block-size: var(--target-min);
  padding: var(--space-3) var(--space-5);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--text-sm);
  line-height: 1.3;
  text-decoration: none;
  color: var(--btn-fg);
  background: var(--btn-bg);
  border: 2px solid var(--btn-border);
  border-radius: var(--radius-sm);
  transition: background-color var(--duration-fast), border-color var(--duration-fast), color var(--duration-fast);
}

/* The logo's bevelled N: one cut corner on primary buttons, mirrored in RTL via the logical radius. */
.btn--primary {
  border-start-end-radius: var(--chamfer);
  corner-start-end-shape: bevel;
}

.btn:hover {
  color: var(--btn-fg);
  background: var(--btn-bg-hover);
  border-color: var(--btn-bg-hover);
}

.btn--secondary {
  --btn-bg: transparent;
  --btn-fg: var(--color-link);
  --btn-border: currentColor;
  --btn-bg-hover: var(--color-surface);
}

.btn--secondary:hover {
  border-color: var(--btn-fg);
}

.btn--band.btn--primary {
  --btn-bg: var(--band-primary);
  --btn-fg: var(--band-on-primary);
  --btn-bg-hover: var(--band-primary-hover);
  --btn-border: var(--band-primary);
}

.btn--band.btn--secondary {
  --btn-fg: var(--band-text);
  --btn-bg-hover: transparent;
}

.btn--band.btn--secondary:hover {
  --btn-fg: var(--band-link);
}

.btn:disabled {
  opacity: 0.7;
  cursor: progress;
}
</style>
