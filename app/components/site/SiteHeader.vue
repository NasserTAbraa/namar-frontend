<script setup lang="ts">
const localePath = useLocalePath()
const route = useRoute()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const sentinel = useTemplateRef<HTMLElement>('sentinel')
const menuOpen = ref(false)
const stuck = ref(false)

function openMenu() {
  dialog.value?.showModal()
  menuOpen.value = true
}

function closeMenu() {
  dialog.value?.close()
}

// Close the menu after navigating from it.
watch(() => route.fullPath, closeMenu)

// Glass background + hairline once the page has scrolled: a sentinel at the top, no scroll listener.
onMounted(() => {
  if (!sentinel.value || !('IntersectionObserver' in window)) return
  const io = new IntersectionObserver(([entry]) => {
    stuck.value = !entry!.isIntersecting
  })
  io.observe(sentinel.value)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <div
    ref="sentinel"
    class="sentinel"
    aria-hidden="true"
  />
  <header
    class="header"
    :class="{ 'is-stuck': stuck }"
  >
    <div class="container header__inner">
      <NuxtLink
        :to="localePath('/')"
        class="header__home"
        :aria-label="$t('a11y.homeLink')"
      >
        <SiteLogo />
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
          class="icon-btn header__menu-btn"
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
            stroke-width="1.8"
            stroke-linecap="round"
          ><path d="M4 8h16M4 16h10" /></svg>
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
        <span class="menu__logo"><SiteLogo /></span>
        <button
          type="button"
          class="icon-btn"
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
            stroke-width="1.8"
            stroke-linecap="round"
          ><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <nav :aria-label="$t('a11y.mainNav')">
        <SiteNav orientation="vertical" />
      </nav>
      <div class="menu__cta">
        <UiButton
          :to="localePath({ path: '/contact', query: { topic: 'hiring' } })"
          size="lg"
          arrow
        >
          {{ $t('home.heroPrimary') }}
        </UiButton>
      </div>
    </dialog>
  </header>
</template>

<style scoped>
.sentinel {
  position: absolute;
  inset-block-start: 0;
  block-size: 8px;
  inline-size: 1px;
}

.header {
  position: sticky;
  inset-block-start: 0;
  z-index: 50;
}

/* Glass layer fades in (opacity only) once the page scrolls. */
.header::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-header-glass);
  backdrop-filter: blur(14px) saturate(1.4);
  border-block-end: var(--border-width) solid var(--color-border);
  opacity: 0;
  transition: opacity var(--dur-2) var(--ease-out);
}

.header.is-stuck::before {
  opacity: 1;
}

.header__inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-5);
  min-block-size: var(--header-h);
}

.header__home {
  display: block;
  block-size: 2.75rem;
  flex-shrink: 0;
  border-radius: var(--radius-xs);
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

.icon-btn {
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

.icon-btn:hover {
  border-color: var(--color-border-strong);
  background: var(--color-raised);
}

@media (min-width: 64rem) {
  .header__nav {
    display: block;
  }

  .header__tools {
    margin-inline-start: var(--space-3);
    padding-inline-start: var(--space-5);
    border-inline-start: var(--border-width) solid var(--color-border);
  }

  .header__menu-btn {
    display: none;
  }
}

/* ---------- Mobile menu: native <dialog>, slides in from the inline end ---------- */
.menu {
  display: none;
  flex-direction: column;
  gap: var(--space-8);
  inline-size: min(100%, 24rem);
  max-inline-size: 100%;
  block-size: 100dvh;
  max-block-size: 100dvh;
  margin: 0;
  margin-inline-start: auto;
  padding: var(--space-4) var(--gutter) var(--space-6);
  background: var(--color-bg);
  color: var(--color-text);
  border: 0;
  border-inline-start: var(--border-width) solid var(--color-border);
  box-shadow: var(--shadow-3);
}

.menu[open] {
  display: flex;
}

.menu::backdrop {
  background: var(--color-backdrop);
  backdrop-filter: blur(2px);
}

.menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-block-size: calc(var(--header-h) - var(--space-4));
}

.menu__logo {
  display: block;
  block-size: 2.5rem;
}

.menu__cta {
  margin-block-start: auto;
}

.menu__cta :deep(.btn) {
  inline-size: 100%;
}

@media (prefers-reduced-motion: no-preference) {
  .menu[open] {
    animation: menu-in var(--dur-3) var(--ease-out);
  }

  .menu[open]::backdrop {
    animation: fade var(--dur-3) var(--ease-out);
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu[open] {
    animation: fade var(--dur-2) var(--ease-out);
  }
}

@keyframes menu-in {
  from {
    transform: translateX(var(--menu-from, 100%));
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

.menu:dir(rtl) {
  --menu-from: -100%;
}
</style>
