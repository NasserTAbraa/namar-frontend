<script setup lang="ts">
const localePath = useLocalePath()
const { data: home } = await useSiteContent('home')
const faq = computed(() => home.value?.faq.items ?? [])
const placeholder = computed(() => home.value?.faq.placeholder ?? false)
</script>

<template>
  <section
    v-if="faq.length"
    class="section"
    aria-labelledby="faq-title"
  >
    <div class="container grid">
      <div
        v-reveal
        class="head"
      >
        <h2 id="faq-title">
          {{ $t('home.faqTitle') }}
        </h2>
        <p>{{ $t('home.faqLead') }}</p>
        <UiPlaceholderBadge v-if="placeholder" />
        <UiButton
          :to="localePath({ path: '/contact', query: { topic: 'other' } })"
          variant="secondary"
        >
          {{ $t('home.faqCta') }}
        </UiButton>
      </div>

      <!-- Native exclusive accordion: works without JS; only the answer's fade/rise is added. -->
      <div class="faq">
        <details
          v-for="(item, i) in faq"
          :key="i"
          v-reveal="i"
          name="faq"
          class="faq__item"
        >
          <summary class="faq__q">
            <span>{{ item.question }}</span>
            <span
              class="faq__icon"
              aria-hidden="true"
            />
          </summary>
          <p class="faq__a">
            {{ item.answer }}
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.head,
.faq {
  grid-column: 1 / -1;
}

.head {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  margin-block-end: var(--space-7);
}

.head p {
  color: var(--color-text-2);
  font-size: var(--text-md);
  max-inline-size: 36ch;
}

@media (min-width: 64rem) {
  .head {
    grid-column: 1 / span 5;
    align-self: start;
    margin-block-end: 0;
  }

  .faq {
    grid-column: 7 / span 6;
  }
}

.faq {
  border-block-start: var(--border-width) solid var(--color-border);
}

.faq__item {
  border-block-end: var(--border-width) solid var(--color-border);
}

.faq__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  min-block-size: var(--target-min);
  padding-block: var(--space-5);
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: 600;
  color: var(--color-heading);
  cursor: pointer;
  list-style: none;
}

.faq__q::-webkit-details-marker {
  display: none;
}

.faq__q:hover {
  color: var(--color-link);
}

/* Plus that turns into a cross. */
.faq__icon {
  position: relative;
  flex-shrink: 0;
  inline-size: 2rem;
  block-size: 2rem;
  border-radius: 50%;
  border: var(--border-width) solid var(--color-border);
  transition: transform var(--dur-2) var(--ease-out);
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  inset: 0;
  inline-size: 0.75rem;
  block-size: 2px;
  margin: auto;
  border-radius: 1px;
  background: currentColor;
}

.faq__icon::after {
  transform: rotate(90deg);
}

.faq__item[open] .faq__icon {
  transform: rotate(45deg);
  border-color: var(--color-graphic);
}

.faq__a {
  padding-block-end: var(--space-5);
  padding-inline-end: var(--space-8);
  color: var(--color-text-2);
  max-inline-size: 60ch;
}

.faq__item[open] .faq__a {
  animation: enter var(--dur-3) var(--ease-out);
}
</style>
