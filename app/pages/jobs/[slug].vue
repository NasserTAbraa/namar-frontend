<script setup lang="ts">
import { defineBreadcrumb, defineJobPosting } from 'nuxt-schema-org/schema'

// Re-run setup when moving between vacancies so the schema and SEO follow the new job.
definePageMeta({ key: route => route.fullPath })

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { contact } = useAppConfig()
const { date } = useFormat()

const slug = computed(() => String(route.params.slug))
const { data: found } = await useJob(slug)

if (!found.value) {
  throw createError({ statusCode: 404, statusMessage: 'Job not found', fatal: true })
}

const current = computed(() => found.value!)

usePageSeo({ title: () => current.value.title, description: () => current.value.description, type: 'article' })

// jobPostingSchema follows Google's documented shape, which is looser than the library's strict types
// (e.g. it requires streetAddress); the cast is limited to this one call.
type JobPostingInput = Parameters<typeof defineJobPosting>[0]

useSchemaOrg([
  // Sample vacancies must not reach job search engines as real postings.
  ...(current.value.placeholder ? [] : [defineJobPosting(jobPostingSchema(current.value) as JobPostingInput)]),
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: localePath('/') },
      { name: t('nav.jobs'), item: localePath('/jobs') },
      { name: current.value.title },
    ],
  }),
])

const applyLink = computed(() => localePath({ path: '/contact', query: { topic: 'job', job: current.value.title } }))
const mailto = computed(() => buildMailtoUrl(contact.email, t('jobs.applySubject', { title: current.value.title }), ''))
</script>

<template>
  <div>
    <UiPageIntro :title="current.title">
      <template #before>
        <nav
          class="crumbs"
          :aria-label="$t('a11y.breadcrumb')"
        >
          <NuxtLink :to="localePath('/jobs')">
            {{ $t('jobs.back') }}
          </NuxtLink>
        </nav>
      </template>
      <p class="lead">
        {{ current.description }}
      </p>
      <UiPlaceholderBadge
        v-if="current.placeholder"
        class="badge"
      />
    </UiPageIntro>

    <div class="section">
      <div class="container layout">
        <article :aria-label="$t('jobs.details')">
          <ContentRenderer
            :value="current"
            class="prose"
          />
        </article>

        <aside
          class="apply"
          :aria-label="$t('jobs.apply')"
        >
          <JobMeta
            :job="current"
            class="apply__meta"
          />
          <p class="apply__dates">
            {{ $t('jobs.posted', { date: date(current.posted) }) }}<br>
            {{ $t('jobs.closes', { date: date(current.validThrough) }) }}
          </p>
          <UiButton :to="applyLink">
            {{ $t('jobs.apply') }}
          </UiButton>
          <p class="apply__alt">
            <a :href="mailto">{{ $t('jobs.applyByEmail') }}</a>
          </p>
          <p class="apply__note">
            {{ $t('jobs.applyNote') }}
          </p>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.crumbs {
  margin-block-end: var(--space-5);
  font-weight: 600;
}

.crumbs a::before {
  content: '←';
  display: inline-block;
  margin-inline-end: var(--space-2);
}

.crumbs a:dir(rtl)::before {
  content: '→';
}

.lead {
  max-inline-size: 42rem;
  margin-block-start: var(--space-4);
  font-size: var(--text-md);
  color: var(--color-text-muted);
}

.badge {
  margin-block-start: var(--space-4);
}

.layout {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 64rem) {
  .layout {
    grid-template-columns: 1fr 22rem;
    gap: var(--space-10);
  }

  .apply {
    position: sticky;
    inset-block-start: var(--space-6);
    align-self: start;
  }
}

.apply {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-5);
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-block-start: 3px solid var(--color-heading);
  border-radius: var(--radius-md);
}

.apply__meta {
  flex-direction: column;
}

.apply__dates,
.apply__note {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.apply__alt {
  font-size: var(--text-sm);
}
</style>
