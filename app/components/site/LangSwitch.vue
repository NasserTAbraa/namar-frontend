<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const target = computed(() => (locale.value === 'ar' ? 'en' : 'ar'))
</script>

<template>
  <NuxtLink
    class="lang"
    :to="switchLocalePath(target)"
    :lang="target"
    :hreflang="target"
    :aria-label="$t('lang.switchLabel')"
  >
    {{ $t('lang.switchTo') }}
  </NuxtLink>
</template>

<style scoped>
.lang {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--target-min);
  padding-inline: var(--space-3);
  color: inherit;
  font-weight: 600;
  text-decoration: none;
  border: var(--border-width) solid var(--band-border);
  border-radius: var(--radius-sm);
}

.lang:hover {
  color: inherit;
  border-color: var(--band-accent);
}
</style>
