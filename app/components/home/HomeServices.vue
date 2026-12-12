<script setup lang="ts">
const localePath = useLocalePath()
const { data: services } = await useServices()
const byKey = computed(() => Object.fromEntries(services.value.map(s => [s.key, s])))
const tiles = ['recruitment', 'consulting', 'correspondence'] as const
</script>

<template>
  <section
    class="section section--tint"
    aria-labelledby="services-title"
  >
    <div class="container">
      <div
        v-reveal
        class="section-head"
      >
        <h2 id="services-title">
          {{ $t('home.servicesTitle') }}
        </h2>
        <p>{{ $t('home.servicesLead') }}</p>
      </div>

      <ul
        role="list"
        class="bento"
      >
        <template
          v-for="(key, i) in tiles"
          :key="key"
        >
          <li
            v-if="byKey[key]"
            v-reveal="i"
            class="bento__cell"
            :class="`bento__cell--${key}`"
          >
            <article
              v-tilt
              class="tile"
            >
              <HomeServiceArt
                :kind="key"
                class="tile__art"
              />
              <div class="tile__body">
                <h3 class="tile__title">
                  <NuxtLink
                    :to="localePath({ path: '/services', hash: `#${key}` })"
                    class="tile__link"
                  >
                    {{ byKey[key]!.title }}
                  </NuxtLink>
                </h3>
                <p class="tile__text">
                  {{ byKey[key]!.summary }}
                </p>
                <span
                  class="tile__more"
                  aria-hidden="true"
                >
                  {{ $t('home.serviceLink') }}
                  <svg
                    viewBox="0 0 20 20"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ><path d="M4 10h12M11 5l5 5-5 5" /></svg>
                </span>
              </div>
            </article>
          </li>
        </template>

        <li
          v-reveal="3"
          class="bento__cell bento__cell--candidates"
        >
          <article
            v-tilt
            class="tile tile--warm"
          >
            <div class="tile__body">
              <h3 class="tile__title">
                <NuxtLink
                  :to="localePath('/jobs')"
                  class="tile__link"
                >
                  {{ $t('home.candidatesTile.title') }}
                </NuxtLink>
              </h3>
              <p class="tile__text">
                {{ $t('home.candidatesTile.text') }}
              </p>
            </div>
            <span
              class="tile__more tile__more--pill"
              aria-hidden="true"
            >
              {{ $t('home.candidatesTile.cta') }}
              <svg
                viewBox="0 0 20 20"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              ><path d="M4 10h12M11 5l5 5-5 5" /></svg>
            </span>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.bento {
  display: grid;
  gap: var(--grid-gap);
}

@media (min-width: 48rem) {
  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bento__cell--recruitment,
  .bento__cell--candidates {
    grid-column: 1 / -1;
  }
}

@media (min-width: 64rem) {
  .bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    grid-template-rows: auto auto auto;
  }

  .bento__cell--recruitment {
    grid-column: 1 / span 7;
    grid-row: 1 / span 2;
  }

  .bento__cell--consulting {
    grid-column: 8 / span 5;
    grid-row: 1;
  }

  .bento__cell--correspondence {
    grid-column: 8 / span 5;
    grid-row: 2;
  }

  .bento__cell--candidates {
    grid-column: 1 / -1;
    grid-row: 3;
  }
}

.bento__cell {
  display: flex;
}

.tile {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding: clamp(1.5rem, 1rem + 2vw, 2.5rem);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-1);
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(var(--ty, 0));
  transition: transform var(--dur-2) var(--ease-out);
}

/* Elevation on hover: fade in a deeper shadow layer (opacity only). */
.tile::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: var(--shadow-3);
  opacity: 0;
  transition: opacity var(--dur-2) var(--ease-out);
  pointer-events: none;
}

.tile:hover,
.tile:focus-within {
  --ty: -4px;
}

.tile:hover::after,
.tile:focus-within::after {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .tile:hover,
  .tile:focus-within {
    --ty: 0;
  }
}

.tile__art {
  flex: 1;
  min-block-size: 9rem;
}

.bento__cell--recruitment .tile__art {
  min-block-size: 14rem;
}

.tile__body {
  display: grid;
  gap: var(--space-3);
}

.tile__title {
  font-size: var(--text-lg);
}

.bento__cell--recruitment .tile__title {
  font-size: var(--text-xl);
}

/* The whole tile is clickable through the heading link. */
.tile__link {
  color: inherit;
  text-decoration: none;
}

.tile__link::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

.tile__link:focus-visible {
  outline: none;
}

.tile__link:focus-visible::before {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: -4px;
}

.tile__text {
  color: var(--color-text-2);
  max-inline-size: 44ch;
}

.tile__more {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-block-start: var(--space-2);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-link);
}

.tile__more svg {
  transition: transform var(--dur-2) var(--ease-out);
}

.tile__more svg:dir(rtl) {
  scale: -1 1;
}

.tile:hover .tile__more svg {
  transform: translateX(3px);
}

/* Candidates: the warm tile, laid out as a wide band on desktop. */
.tile--warm {
  background: var(--color-warm-soft);
  border-color: transparent;
}

.tile--warm .tile__text {
  color: var(--color-text-2);
}

.tile__more--pill {
  align-self: flex-start;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-pill);
  background: var(--color-text);
  color: var(--color-bg);
}

@media (min-width: 48rem) {
  .tile--warm {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .tile__more--pill {
    align-self: center;
    flex-shrink: 0;
  }
}
</style>
