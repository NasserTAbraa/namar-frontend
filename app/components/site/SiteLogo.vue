<template>
  <!-- Header, menu and footer all sit on the navy band in both themes, so they use the reversed logo. -->
  <img
    class="logo"
    src="/brand/logo-dark.svg"
    :alt="$t('a11y.logoAlt')"
    width="1085"
    height="450"
  >
</template>

<style scoped>
.logo {
  inline-size: auto;
  block-size: 100%;
}
</style>
