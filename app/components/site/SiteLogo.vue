<script setup lang="ts">
/**
 * `auto`: navy wordmark on light surfaces, reversed wordmark in the dark theme.
 * `reversed`: always the reversed wordmark (dark band, navy CTA card).
 * Both images are rendered and toggled with CSS, so the right one shows before hydration.
 */
withDefaults(defineProps<{ surface?: 'auto' | 'reversed' }>(), { surface: 'auto' })
</script>

<template>
  <span
    class="logo"
    :class="`logo--${surface}`"
  >
    <img
      v-if="surface === 'auto'"
      class="logo__img logo__img--light"
      src="/brand/logo-light.svg"
      :alt="$t('a11y.logoAlt')"
      width="1085"
      height="450"
    >
    <img
      class="logo__img logo__img--reversed"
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
  block-size: 100%;
}

.logo__img {
  inline-size: auto;
  block-size: 100%;
}

.logo--auto .logo__img--reversed {
  display: none;
}

:root.dark .logo--auto .logo__img--light {
  display: none;
}

:root.dark .logo--auto .logo__img--reversed {
  display: block;
}
</style>
