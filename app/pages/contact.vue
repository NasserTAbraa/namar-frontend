<script setup lang="ts">
const { t } = useI18n()

usePageSeo({ title: () => t('contact.seoTitle'), description: () => t('contact.seoDescription') })
</script>

<template>
  <div>
    <UiPageIntro
      :title="$t('contact.title')"
      :lead="$t('contact.lead')"
    />
    <section
      class="section"
      aria-labelledby="form-title"
    >
      <div class="container layout">
        <div
          v-reveal
          class="form-card"
        >
          <h2
            id="form-title"
            class="form-title"
          >
            {{ $t('contact.formTitle') }}
          </h2>
          <ContactForm />
        </div>
        <ContactDetails v-reveal="1" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 64rem) {
  .layout {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--grid-gap);
    align-items: start;
  }

  .layout > :first-child {
    grid-column: 1 / span 7;
  }

  .layout > :last-child {
    grid-column: 9 / span 4;
    position: sticky;
    inset-block-start: calc(var(--header-h) + var(--space-6));
  }
}

.form-card {
  padding: clamp(1.25rem, 0.75rem + 2.5vw, 2.5rem);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-2);
}

.form-title {
  font-size: var(--text-xl);
  margin-block-end: var(--space-6);
}
</style>
