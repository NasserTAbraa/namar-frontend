<script setup lang="ts">
const { data: home } = await useSiteContent('home')
const clients = computed(() => home.value?.clients)
</script>

<template>
  <section
    v-if="clients"
    class="clients"
    aria-labelledby="clients-title"
  >
    <div class="container clients__head">
      <h2
        id="clients-title"
        class="clients__title"
      >
        {{ $t('home.clientsTitle') }}
      </h2>
      <UiPlaceholderBadge v-if="clients.placeholder" />
    </div>

    <!-- Marquee: the track holds the list twice and slides by half its width. Clipped, so it can never widen the page. -->
    <div class="marquee">
      <div class="marquee__track">
        <ul
          role="list"
          class="marquee__set"
        >
          <li
            v-for="(name, i) in clients.names"
            :key="i"
            class="logo"
          >
            <span
              class="logo__mark"
              aria-hidden="true"
            />{{ name }}
          </li>
        </ul>
        <ul
          role="list"
          class="marquee__set marquee__set--dup"
          aria-hidden="true"
        >
          <li
            v-for="(name, i) in clients.names"
            :key="i"
            class="logo"
          >
            <span class="logo__mark" />{{ name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.clients {
  padding-block: var(--space-7) var(--space-8);
  border-block: var(--border-width) solid var(--color-border);
}

.clients__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-block-end: var(--space-6);
}

.clients__title {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: 0;
  color: var(--color-text-muted);
}

.marquee {
  overflow: clip;
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}

.marquee__track {
  display: flex;
  inline-size: max-content;
}

.marquee__set {
  display: flex;
  gap: var(--space-9);
  padding-inline-end: var(--space-9);
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  white-space: nowrap;
  color: var(--color-text-muted);
  opacity: 0.75;
}

.logo__mark {
  inline-size: 1.6rem;
  block-size: 1.6rem;
  border-radius: var(--radius-xs);
  border: 2px solid currentColor;
  opacity: 0.6;
}

.logo:nth-child(3n + 2) .logo__mark {
  border-radius: 50%;
}

.logo:nth-child(3n) .logo__mark {
  transform: rotate(45deg) scale(0.85);
}

@media (prefers-reduced-motion: no-preference) {
  .marquee__track {
    animation: marquee 40s linear infinite;
  }

  .marquee:hover .marquee__track,
  .marquee:focus-within .marquee__track {
    animation-play-state: paused;
  }

  .marquee__track:dir(rtl) {
    animation-name: marquee-rtl;
  }
}

/* Reduced motion: a static, wrapped wall without the duplicate. */
@media (prefers-reduced-motion: reduce) {
  .marquee {
    mask-image: none;
    margin-inline: auto;
    max-inline-size: calc(var(--container) + 2 * var(--gutter));
    padding-inline: var(--gutter);
  }

  .marquee__track {
    inline-size: auto;
  }

  .marquee__set {
    flex-wrap: wrap;
    gap: var(--space-5) var(--space-8);
    padding: 0;
  }

  .marquee__set--dup {
    display: none;
  }
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

@keyframes marquee-rtl {
  to {
    transform: translateX(50%);
  }
}
</style>
