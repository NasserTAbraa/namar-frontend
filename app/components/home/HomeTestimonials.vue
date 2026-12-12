<script setup lang="ts">
const { data: testimonials } = await useSiteContent('testimonials')
const items = computed(() => testimonials.value?.items.filter(item => item.quote) ?? [])
</script>

<template>
  <section
    v-if="items.length"
    class="section section--tint"
    aria-labelledby="testimonials-title"
  >
    <div class="container">
      <div class="head">
        <div
          v-reveal
          class="section-head"
        >
          <h2 id="testimonials-title">
            {{ $t('home.testimonialsTitle') }}
          </h2>
          <p>{{ $t('home.testimonialsLead') }}</p>
        </div>
        <UiPlaceholderBadge v-if="testimonials?.placeholder" />
      </div>

      <ul
        role="list"
        class="quotes"
      >
        <li
          v-for="(item, i) in items"
          :key="i"
          v-reveal="i"
          class="quotes__item"
          :class="{ 'quotes__item--lead': i === 0 }"
        >
          <figure class="quote">
            <svg
              class="quote__mark"
              viewBox="0 0 40 32"
              aria-hidden="true"
            ><path d="M0 32V19C0 8 6 1.5 16 0l2 4.5C12 6.5 9.5 10 9.5 15H17v17Zm23 0V19C23 8 29 1.5 39 0l1 4.5C35 6.5 32.5 10 32.5 15H40v17Z" /></svg>
            <blockquote class="quote__text">
              <p>{{ item.quote }}</p>
            </blockquote>
            <figcaption class="quote__who">
              <span
                class="quote__avatar"
                aria-hidden="true"
              >{{ item.name.slice(0, 1) }}</span>
              <span>
                <strong>{{ item.name }}</strong>
                <span class="quote__role">{{ item.role }}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  margin-block-end: var(--space-8);
}

.head .section-head {
  margin-block-end: 0;
}

.quotes {
  display: grid;
  gap: var(--grid-gap);
}

@media (min-width: 64rem) {
  .quotes {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .quotes__item {
    grid-column: 8 / span 5;
  }

  .quotes__item--lead {
    grid-column: 1 / span 7;
    grid-row: span 2;
  }
}

.quotes__item {
  display: flex;
}

.quote {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin: 0;
  padding: clamp(1.5rem, 1rem + 2vw, 2.5rem);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
}

.quote__mark {
  inline-size: 2rem;
  fill: var(--color-graphic);
}

.quote__mark:dir(rtl) {
  scale: -1 1;
}

.quote__text {
  margin: 0;
  font-size: var(--text-md);
  color: var(--color-text);
}

.quotes__item--lead .quote__text {
  margin-block: auto;
}

.quotes__item--lead .quote__text {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: var(--tracking-heading);
}

.quote__who {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-block-start: auto;
  font-size: var(--text-sm);
}

.quote__who strong {
  display: block;
  font-weight: 600;
}

.quote__role {
  color: var(--color-text-muted);
}

.quote__avatar {
  display: grid;
  place-items: center;
  inline-size: 2.75rem;
  block-size: 2.75rem;
  border-radius: 50%;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-warm-ink);
  background: var(--color-warm-soft);
}
</style>
