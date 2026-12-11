<script setup lang="ts">
withDefaults(defineProps<{
  /** 'auto' follows the colour theme; 'dark' is for navy bands in both themes. */
  variant?: 'auto' | 'dark'
}>(), { variant: 'auto' })
</script>

<template>
  <span
    class="logo"
    :class="`logo--${variant}`"
  >
    <img
      v-if="variant === 'auto'"
      class="logo__light"
      src="/brand/logo-light.svg"
      :alt="$t('a11y.logoAlt')"
      width="1085"
      height="450"
    >
    <img
      class="logo__dark"
      src="/brand/logo-dark.svg"
      :alt="$t('a11y.logoAlt')"
      width="1085"
      height="450"
    >
  </span>
</template>

<style scoped>
.logo {
  display: block;
}

.logo img {
  inline-size: auto;
  block-size: 100%;
}

.logo--auto .logo__dark {
  display: none;
}

:global(.dark) .logo--auto .logo__light {
  display: none;
}

:global(.dark) .logo--auto .logo__dark {
  display: block;
}
</style>
