<template>
  <div class="layout">
    <SiteSkipLink />
    <SiteHeader />
    <main
      id="main"
      tabindex="-1"
    >
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-block-size: 100vh;
}

main {
  flex: 1;
}

main:focus {
  outline: none;
}
</style>
