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
        <div>
          <h2
            id="form-title"
            class="form-title"
          >
            {{ $t('contact.formTitle') }}
          </h2>
          <ContactForm />
        </div>
        <ContactDetails />
      </div>
    </section>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  gap: var(--space-9);
}

@media (min-width: 64rem) {
  .layout {
    grid-template-columns: 7fr 4fr;
    align-items: start;
  }
}

.form-title {
  font-size: var(--text-xl);
  margin-block-end: var(--space-6);
}
</style>
