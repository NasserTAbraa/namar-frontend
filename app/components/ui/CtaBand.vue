<script setup lang="ts">
/** The site-wide closing call to action: a contained navy card, the page's largest blue moment. */
const props = defineProps<{ title?: string, text?: string }>()
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section
    class="section section--tight"
    aria-labelledby="cta-title"
  >
    <div class="container">
      <div
        v-reveal
        class="cta"
      >
        <div
          class="deco"
          aria-hidden="true"
        >
          <span class="cta__glow" />
          <svg
            class="cta__arc"
            viewBox="0 0 600 300"
            preserveAspectRatio="none"
          >
            <path d="M-20 290 C 180 300, 380 180, 620 40" />
            <path
              class="cta__arc--thin"
              d="M-20 250 C 200 262, 400 150, 620 10"
            />
          </svg>
        </div>
        <div class="cta__body">
          <h2
            id="cta-title"
            class="cta__title"
          >
            {{ props.title ?? t('home.ctaTitle') }}
          </h2>
          <p class="cta__text">
            {{ props.text ?? t('home.ctaText') }}
          </p>
          <div class="cta__actions">
            <UiButton
              :to="localePath({ path: '/contact', query: { topic: 'hiring' } })"
              size="lg"
              arrow
            >
              {{ $t('home.ctaPrimary') }}
            </UiButton>
            <UiButton
              :to="localePath({ path: '/contact', query: { topic: 'job' } })"
              variant="secondary"
              size="lg"
            >
              {{ $t('home.ctaSecondary') }}
            </UiButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  padding: clamp(2.5rem, 1.5rem + 5vw, 6rem) clamp(1.5rem, 1rem + 4vw, 5rem);
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, var(--cta-bg), var(--cta-bg-2));
  color: var(--cta-text);
  box-shadow: var(--shadow-3);

  /* Re-map the button and text tokens for the navy surface. */
  --color-heading: var(--cta-text);
  --color-primary: var(--cta-btn);
  --color-primary-hover: var(--cta-muted);
  --color-on-primary: var(--cta-on-btn);
  --color-raised: transparent;
  --color-text: var(--cta-text);
  --color-border: var(--cta-muted);
  --color-border-strong: var(--cta-text);
  --color-focus: var(--cta-text);
}

.deco {
  border-radius: inherit;
}

.cta__glow {
  position: absolute;
  inline-size: 40rem;
  aspect-ratio: 1;
  inset-block-start: -60%;
  inset-inline-end: -10rem;
  border-radius: 50%;
  background: radial-gradient(closest-side, var(--band-glow), transparent);
}

.cta__arc {
  position: absolute;
  inset: auto 0 0;
  inline-size: 100%;
  block-size: 70%;
  fill: none;
  stroke: var(--cta-text);
  stroke-width: 2;
  opacity: 0.16;
}

.cta__arc:dir(rtl) {
  scale: -1 1;
}

.cta__arc--thin {
  stroke-width: 1;
}

.cta__body {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
  max-inline-size: 40rem;
}

.cta__title {
  font-size: var(--text-2xl);
}

.cta__text {
  color: var(--cta-muted);
  font-size: var(--text-md);
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-block-start: var(--space-3);
}
</style>
