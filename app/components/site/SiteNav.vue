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

.nav--vertical {
  flex-direction: column;
  gap: var(--space-2);
}

.nav__link {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--target-min);
  padding-inline: var(--space-3);
  color: inherit;
  font-weight: 500;
  text-decoration: none;
  border-block-end: 2px solid transparent;
}

.nav--vertical .nav__link {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  padding-inline: 0;
}

.nav__link:hover {
  color: inherit;
  border-block-end-color: var(--band-accent);
}

.nav__link.router-link-active {
  border-block-end-color: currentColor;
}
</style>
