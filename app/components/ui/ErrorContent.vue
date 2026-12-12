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
      <!-- An arc that doesn't connect: the brand line, broken. -->
      <svg
        class="error__art enter"
        viewBox="0 0 320 120"
        aria-hidden="true"
      >
        <path
          class="error__arc"
          d="M20 100 C 70 104, 110 80, 140 62"
        />
        <path
          class="error__arc error__arc--end"
          d="M182 40 C 220 20, 262 14, 300 20"
        />
        <circle
          cx="20"
          cy="100"
          r="8"
          class="error__dot"
        />
        <circle
          cx="300"
          cy="20"
          r="8"
          class="error__dot error__dot--end"
        />
      </svg>
      <p
        class="error__code enter"
        style="--i: 1"
        aria-hidden="true"
      >
        {{ statusCode }}
      </p>
      <h1
        class="enter"
        style="--i: 2"
      >
        {{ notFound ? $t('notFound.title') : $t('notFound.errorTitle') }}
      </h1>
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
  padding-block: var(--space-9);
}

.error__art {
  inline-size: min(20rem, 80%);
  margin-block-end: var(--space-5);
}

.error__art:dir(rtl) {
  scale: -1 1;
}

.error__arc {
  fill: none;
  stroke: var(--color-graphic);
  stroke-width: 6;
  stroke-linecap: round;
}

.error__arc--end {
  stroke: var(--color-warm);
}

.error__dot {
  fill: var(--color-graphic);
}

.error__dot--end {
  fill: var(--color-warm);
}

.error__code {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-muted);
}

h1 {
  margin-block-start: var(--space-3);
  font-size: var(--text-2xl);
}

.error__text {
  margin-block-start: var(--space-4);
  max-inline-size: 40ch;
  color: var(--color-text-2);
}

.error__actions {
  justify-content: center;
  margin-block-start: var(--space-7);
}
</style>
