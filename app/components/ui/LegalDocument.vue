<script setup lang="ts">
const props = defineProps<{ page: 'privacy' | 'terms' }>()

const locale = useContentLocale()
const { date } = useFormat()

const { data: doc } = await useAsyncData(
  () => `legal-${props.page}-${locale.value}`,
  () => queryCollection(`legal_${locale.value}`).path(`/${props.page}`).first(),
)
if (!doc.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const current = computed(() => doc.value!)

usePageSeo({ title: () => current.value.title, description: () => current.value.description })
</script>

<template>
  <div>
    <UiPageIntro :title="current.title">
      <p class="updated">
        {{ $t('legal.updated', { date: date(current.updated) }) }}
      </p>
      <p
        v-if="current.draft"
        class="draft"
        role="note"
      >
        {{ $t('legal.draftNotice') }}
      </p>
    </UiPageIntro>
    <div class="section">
      <div class="container">
        <ContentRenderer
          :value="current"
          class="prose"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.updated {
  margin-block-start: var(--space-3);
  color: var(--color-text-muted);
}

.draft {
  display: inline-block;
  margin-block-start: var(--space-5);
  padding: var(--space-3) var(--space-4);
  font-weight: 700;
  color: var(--color-warning);
  border: 2px dashed currentColor;
  border-radius: var(--radius-sm);
}
</style>
