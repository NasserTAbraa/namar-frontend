<script setup lang="ts">
const { data: testimonials } = await useSiteContent('testimonials')
</script>

<template>
  <section
    v-if="testimonials?.items.length"
    class="section section--surface"
    aria-labelledby="trust-title"
  >
    <div class="container">
      <div class="section-head">
        <h2 id="trust-title">
          {{ $t('home.trustTitle') }}
        </h2>
        <UiPlaceholderBadge
          v-if="testimonials.placeholder"
          class="badge"
        />
      </div>
      <ul
        role="list"
        class="quotes"
      >
        <li
          v-for="(item, index) in testimonials.items"
          :key="index"
        >
          <figure>
            <blockquote>
              <p>{{ item.quote }}</p>
            </blockquote>
            <figcaption>
              <strong>{{ item.name }}</strong>
              <span>{{ item.role }}</span>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.badge {
  margin-block-start: var(--space-3);
}

.quotes {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 48rem) {
  .quotes {
    grid-template-columns: 1fr 1fr;
  }
}

blockquote {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  line-height: 1.5;
  color: var(--color-heading);
  padding-inline-start: var(--space-5);
  border-inline-start: 3px solid var(--color-quote-rule);
}

figcaption {
  display: flex;
  flex-direction: column;
  margin-block-start: var(--space-4);
  padding-inline-start: var(--space-5);
  font-size: var(--text-sm);
}

figcaption span {
  color: var(--color-text-muted);
}
</style>
