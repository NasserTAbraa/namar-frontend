<script setup lang="ts">
const localePath = useLocalePath()
const route = useRoute()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const menuOpen = ref(false)

function openMenu() {
  dialog.value?.showModal()
  menuOpen.value = true
}

function closeMenu() {
  dialog.value?.close()
}

// Close the menu after navigating from it.
watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink
        :to="localePath('/')"
        class="header__home"
        :aria-label="$t('a11y.homeLink')"
      >
        <SiteLogo variant="dark" />
      </NuxtLink>

      <nav
        class="header__nav"
        :aria-label="$t('a11y.mainNav')"
      >
        <SiteNav orientation="horizontal" />
      </nav>

      <div class="header__tools">
        <SiteLangSwitch />
        <SiteThemeToggle />
        <button
          type="button"
          class="header__menu-btn"
          aria-haspopup="dialog"
          :aria-expanded="menuOpen"
          @click="openMenu"
        >
          <span class="visually-hidden">{{ $t('a11y.openMenu') }}</span>
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          ><path d="M4 7h16M4 12h16M4 17h10" /></svg>
        </button>
      </div>
    </div>

    <dialog
      ref="dialog"
      class="menu"
      :aria-label="$t('a11y.mainNav')"
      @close="menuOpen = false"
    >
      <div class="menu__top">
        <SiteLogo
          variant="dark"
          class="menu__logo"
        />
        <button
          type="button"
          class="header__menu-btn menu__close"
          @click="closeMenu"
        >
          <span class="visually-hidden">{{ $t('a11y.closeMenu') }}</span>
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          ><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <nav :aria-label="$t('a11y.mainNav')">
        <SiteNav orientation="vertical" />
      </nav>
    </dialog>
  </header>
</template>

<style scoped>
.header {
  background: var(--band-bg);
  color: var(--band-text);
  border-block-end: var(--border-width) solid var(--band-border);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  min-block-size: 4.5rem;
}

.header__home {
  display: block;
  block-size: 2.75rem;
  flex-shrink: 0;
}

.header__home :deep(.logo) {
  block-size: 100%;
}

.header__nav {
  display: none;
  margin-inline-start: auto;
}

.header__tools {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-inline-start: auto;
}

.header__menu-btn {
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

@media (min-width: 64rem) {
  .header__nav {
    display: block;
  }

  .header__tools {
    margin-inline-start: 0;
  }

  .header__menu-btn {
    display: none;
  }
}

.menu {
  inline-size: min(100%, 26rem);
  max-inline-size: 100%;
  block-size: 100dvh;
  max-block-size: 100dvh;
  margin: 0;
  margin-inline-start: auto;
  padding: var(--space-5) var(--gutter);
  background: var(--band-bg);
  color: var(--band-text);
  border: 0;
  border-inline-start: var(--border-width) solid var(--band-border);
}

.menu::backdrop {
  background: var(--brand-navy-deep);
  opacity: 0.6;
}

.menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block-end: var(--space-8);
}

.menu__logo {
  block-size: 2.5rem;
}

@media (prefers-reduced-motion: no-preference) {
  .menu[open] {
    animation: menu-in var(--duration-base) var(--ease-out);
  }
}

@keyframes menu-in {
  from {
    opacity: 0;
    translate: var(--menu-from, 1.5rem) 0;
  }
}

.menu:dir(rtl) {
  --menu-from: -1.5rem;
}
</style>
