<script setup lang="ts">
const ORDER = ['system', 'light', 'dark'] as const
type Preference = typeof ORDER[number]

const colorMode = useColorMode()
const { t } = useI18n()

const current = computed<Preference>(() => (ORDER as readonly string[]).includes(colorMode.preference) ? colorMode.preference as Preference : 'system')
const label = computed(() => `${t('theme.label')}: ${t(`theme.${current.value}`)}`)

function cycle() {
  const next = ORDER[(ORDER.indexOf(current.value) + 1) % ORDER.length]!
  colorMode.preference = next
}
</script>

<template>
  <ClientOnly>
    <button
      type="button"
      class="theme"
      :aria-label="label"
      :title="label"
      :data-mode="current"
      @click="cycle"
    >
      <!-- All three icons are stacked; the active one rotates/scales in (transform + opacity only). -->
      <svg
        class="theme__icon theme__icon--light"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="4"
        />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
      </svg>
      <svg
        class="theme__icon theme__icon--dark"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg
        class="theme__icon theme__icon--system"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="8"
        />
        <path
          d="M12 4a8 8 0 0 1 0 16Z"
          class="theme__fill"
        />
      </svg>
    </button>
    <template #fallback>
      <span class="theme" />
    </template>
  </ClientOnly>
</template>

<style scoped>
.theme {
  position: relative;
  display: inline-grid;
  place-items: center;
  inline-size: var(--target-min);
  block-size: var(--target-min);
  padding: 0;
  background: transparent;
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: border-color var(--dur-2) var(--ease-out), background-color var(--dur-2) var(--ease-out);
}

.theme:hover {
  border-color: var(--color-border-strong);
  background: var(--color-raised);
}

.theme__icon {
  grid-area: 1 / 1;
  inline-size: 20px;
  block-size: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
  transition: opacity var(--dur-2) var(--ease-out), transform var(--dur-3) var(--ease-out);
}

.theme__fill {
  fill: currentColor;
  stroke: none;
}

.theme[data-mode='light'] .theme__icon--light,
.theme[data-mode='dark'] .theme__icon--dark,
.theme[data-mode='system'] .theme__icon--system {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .theme__icon {
    transform: none;
  }
}
</style>
