<script setup lang="ts">
const props = defineProps<{ page: 'privacy' | 'terms' }>()

const locale = useContentLocale()
const { date } = useFormat()

const { data: doc } = await useAsyncData(
  `legal-${props.page}-${locale}`,
  () => queryCollection(`legal_${locale}`).path(`/${props.page}`).first(),
)
if (!doc.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const current = computed(() => doc.value!)
const contents = computed(() => current.value.body?.toc?.links ?? [])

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
      <div class="container layout">
        <nav
          v-if="contents.length"
          class="toc"
          :aria-labelledby="`toc-${page}`"
        >
          <h2
            :id="`toc-${page}`"
            class="toc__title"
          >
            {{ $t('legal.contents') }}
          </h2>
          <ol
            role="list"
            class="toc__list"
          >
            <li
              v-for="link in contents"
              :key="link.id"
            >
              <a :href="`#${link.id}`">{{ link.text }}</a>
            </li>
          </ol>
        </nav>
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
  font-weight: 600;
  color: var(--color-warm-ink);
  background: var(--color-warm-soft);
  border: var(--border-width) dashed var(--color-warm);
  border-radius: var(--radius-sm);
}

.layout {
  display: grid;
  gap: var(--space-8);
}

.toc {
  padding: var(--space-5);
  background: var(--color-surface);
  border-radius: var(--radius-lg);
}

.toc__title {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--color-text-muted);
}

.toc__list {
  display: grid;
  gap: var(--space-1);
  margin-block-start: var(--space-3);
  font-size: var(--text-sm);
}

.toc__list a {
  display: block;
  padding-block: var(--space-1);
  color: var(--color-text-2);
  text-decoration: none;
}

.toc__list a:hover {
  color: var(--color-link);
  text-decoration: underline;
}

@media (min-width: 64rem) {
  .layout {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--grid-gap);
  }

  .toc {
    grid-column: 1 / span 3;
    position: sticky;
    inset-block-start: calc(var(--header-h) + var(--space-6));
    align-self: start;
  }

  .prose {
    grid-column: 5 / span 8;
  }
}
</style>
