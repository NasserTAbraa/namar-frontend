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
      @click="cycle"
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <template v-if="current === 'light'">
          <circle
            cx="12"
            cy="12"
            r="4"
          />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </template>
        <path
          v-else-if="current === 'dark'"
          d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        />
        <template v-else>
          <rect
            x="3"
            y="4"
            width="18"
            height="13"
            rx="2"
          />
          <path d="M8 21h8M12 17v4" />
        </template>
      </svg>
    </button>
    <template #fallback>
      <span class="theme theme--placeholder" />
    </template>
  </ClientOnly>
</template>

<style scoped>
.theme {
  display: inline-grid;
  place-items: center;
  inline-size: var(--target-min);
  block-size: var(--target-min);
  padding: 0;
  background: none;
  color: inherit;
  border: var(--border-width) solid var(--band-border);
  border-radius: var(--radius-sm);
}

.theme:hover {
  border-color: var(--band-accent);
}
</style>
