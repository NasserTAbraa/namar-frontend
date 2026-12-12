<script setup lang="ts">
defineProps<{ orientation: 'horizontal' | 'vertical' }>()

const localePath = useLocalePath()
const items = [
  { key: 'services', to: '/services' },
  { key: 'jobs', to: '/jobs' },
  { key: 'about', to: '/about' },
  { key: 'contact', to: '/contact' },
] as const
</script>

<template>
  <ul
    class="nav"
    :class="`nav--${orientation}`"
    role="list"
  >
    <li
      v-for="item in items"
      :key="item.key"
    >
      <NuxtLink
        :to="localePath(item.to)"
        class="nav__link"
      >
        {{ $t(`nav.${item.key}`) }}
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.nav {
  display: flex;
  gap: var(--space-1);
}

.nav__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-block-size: var(--target-min);
  padding-inline: var(--space-3);
  color: var(--color-text-2);
  font-weight: 500;
  font-size: var(--text-sm);
  text-decoration: none;
}

/* Underline grows from the inline start (origin flips in RTL); transform only. */
.nav__link::after {
  content: '';
  position: absolute;
  inset-inline: var(--space-3);
  inset-block-end: 0.55rem;
  block-size: 2px;
  border-radius: 2px;
  background: var(--color-graphic);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-2) var(--ease-out);
}

.nav__link:dir(rtl)::after {
  transform-origin: right;
}

.nav__link:hover,
.nav__link.router-link-active {
  color: var(--color-text);
}

.nav__link:hover::after,
.nav__link.router-link-active::after {
  transform: scaleX(1);
}

.nav--vertical {
  flex-direction: column;
  gap: 0;
}

.nav--vertical li + li {
  border-block-start: var(--border-width) solid var(--color-border);
}

.nav--vertical .nav__link {
  display: flex;
  min-block-size: 3.75rem;
  padding-inline: 0;
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text);
}

.nav--vertical .nav__link::after {
  inset-inline: 0 auto;
  inset-block-end: 0.9rem;
  inline-size: 2.5rem;
}
</style>
