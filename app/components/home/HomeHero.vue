<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <section
    class="hero grain"
    aria-labelledby="hero-title"
  >
    <div
      class="deco"
      aria-hidden="true"
    >
      <span class="hero__glow hero__glow--blue" />
      <span class="hero__glow hero__glow--warm" />
    </div>

    <div class="container hero__grid">
      <div class="hero__copy">
        <h1
          id="hero-title"
          class="hero__title enter enter--lcp"
        >
          {{ $t('home.heroTitle') }}
        </h1>
        <p
          class="hero__lead enter"
          style="--i: 1"
        >
          {{ $t('home.heroLead') }}
        </p>
        <div
          class="hero__actions enter"
          style="--i: 2"
        >
          <UiButton
            :to="localePath({ path: '/contact', query: { topic: 'hiring' } })"
            size="lg"
            arrow
          >
            {{ $t('home.heroPrimary') }}
          </UiButton>
          <UiButton
            :to="localePath('/jobs')"
            variant="secondary"
            size="lg"
          >
            {{ $t('home.heroSecondary') }}
          </UiButton>
        </div>
        <p
          class="hero__trust enter"
          style="--i: 3"
        >
          <span
            class="hero__dot"
            aria-hidden="true"
          />
          {{ $t('home.heroTrust') }}
        </p>
      </div>

      <HomeHeroVisual class="hero__visual" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding-block: var(--space-7) var(--space-section-half);
}

.hero__glow {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(closest-side, var(--color-glow), transparent);
}

.hero__glow--blue {
  inline-size: min(70rem, 120vw);
  aspect-ratio: 1.2;
  inset-block-start: -20%;
  inset-inline-end: -25%;
}

.hero__glow--warm {
  inline-size: min(36rem, 80vw);
  aspect-ratio: 1;
  inset-block-end: -30%;
  inset-inline-end: 0;
  background: radial-gradient(closest-side, var(--color-warm-soft), transparent);
}

.hero__grid {
  display: grid;
  gap: var(--space-8);
  align-items: center;
}

.hero__copy {
  container-type: inline-size;
}

/*
 * Sized to the copy column, not the viewport, so the headline sets in two balanced lines at every
 * width (the longest line, "matched with care.", is ≈8.9em). Floor and ceiling from the type scale.
 */
.hero__title {
  font-size: clamp(2.25rem, 10.9cqi, 4.25rem);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-display);
  font-weight: 700;
  max-inline-size: 16ch;
}

.hero__title:lang(ar) {
  max-inline-size: none;
}

.hero__lead {
  margin-block-start: var(--space-5);
  max-inline-size: 44ch;
  font-size: var(--text-md);
  color: var(--color-text-2);
}

/* Two CTAs share one row at every width: equal halves on phones, natural widths from 30rem. */
.hero__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  margin-block-start: var(--space-7);
}

.hero__actions :deep(.btn) {
  padding-inline: var(--space-3);
}

@media (min-width: 30rem) {
  .hero__actions {
    display: flex;
  }

  .hero__actions :deep(.btn) {
    padding-inline: var(--space-6);
  }
}

.hero__trust {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-block-start: var(--space-6);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.hero__dot {
  flex-shrink: 0;
  inline-size: 8px;
  block-size: 8px;
  border-radius: 50%;
  background: var(--color-warm);
  box-shadow: 0 0 0 4px var(--color-warm-soft);
}

@media (min-width: 48rem) {
  .hero__visual {
    inline-size: 80%;
    margin-inline: auto;
  }
}

@media (min-width: 64rem) {
  .hero {
    padding-block: var(--space-6) var(--space-section-half);
  }

  .hero__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--grid-gap);
    min-block-size: min(calc(100svh - var(--header-h) - var(--space-10) - var(--space-9)), 38rem);
  }

  .hero__copy {
    grid-column: 1 / span 6;
  }

  .hero__visual {
    grid-column: 7 / span 6;
    inline-size: 100%;
  }
}
</style>
