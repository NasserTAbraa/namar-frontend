<script setup lang="ts">
const props = defineProps<{ statusCode: number }>()

const { t } = useI18n()
const localePath = useLocalePath()
const notFound = computed(() => props.statusCode === 404)

useHead({
  title: () => (notFound.value ? t('notFound.seoTitle') : t('notFound.errorTitle')),
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <section class="section">
    <div class="container error">
      <p
        class="error__code"
        aria-hidden="true"
      >
        {{ statusCode }}
      </p>
      <h1>{{ notFound ? $t('notFound.title') : $t('notFound.errorTitle') }}</h1>
      <p class="error__text">
        {{ notFound ? $t('notFound.text') : $t('notFound.errorText') }}
      </p>
      <div class="cluster error__actions">
        <UiButton :to="localePath('/')">
          {{ $t('notFound.home') }}
        </UiButton>
        <UiButton
          :to="localePath('/jobs')"
          variant="secondary"
        >
          {{ $t('notFound.jobs') }}
        </UiButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-block: var(--space-10);
}

.error__code {
  font-family: var(--font-display);
  font-size: clamp(5rem, 3rem + 10vw, 10rem);
  font-weight: 800;
  line-height: 1;
  color: var(--color-border-strong);
}

.error__text {
  margin-block-start: var(--space-4);
  color: var(--color-text-muted);
}

.error__actions {
  justify-content: center;
  margin-block-start: var(--space-7);
}
</style>
