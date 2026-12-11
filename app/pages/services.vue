<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { data: services } = await useServices()

usePageSeo({ title: () => t('services.seoTitle'), description: () => t('services.seoDescription') })

const topicFor = { recruitment: 'hiring', consulting: 'consulting', correspondence: 'correspondence' } as const
</script>

<template>
  <div>
    <UiPageIntro
      :title="$t('services.title')"
      :lead="$t('services.lead')"
    >
      <nav
        class="toc"
        :aria-label="$t('services.title')"
      >
        <ul
          role="list"
          class="cluster"
        >
          <li
            v-for="service in services"
            :key="service.key"
          >
            <a :href="`#${service.key}`">{{ service.title }}</a>
          </li>
        </ul>
      </nav>
    </UiPageIntro>

    <section
      v-for="(service, index) in services"
      :id="service.key"
      :key="service.key"
      class="section service"
      :class="{ 'section--surface': index % 2 === 1 }"
      :aria-labelledby="`${service.key}-title`"
    >
      <div class="container service__grid">
        <header class="service__head">
          <h2 :id="`${service.key}-title`">
            {{ service.title }}
          </h2>
          <p class="service__summary">
            {{ service.summary }}
          </p>
          <UiButton :to="localePath({ path: '/contact', query: { topic: topicFor[service.key] } })">
            {{ $t('services.cta') }}
          </UiButton>
        </header>

        <div class="service__body">
          <h3>{{ $t('services.what') }}</h3>
          <p>{{ service.what }}</p>

          <h3>{{ $t('services.forWho') }}</h3>
          <ul class="service__list">
            <li
              v-for="item in service.forWho"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>

          <h3>{{ $t('services.process') }}</h3>
          <ol class="steps">
            <li
              v-for="step in service.steps"
              :key="step.title"
            >
              <strong>{{ step.title }}</strong>
              <span>{{ step.text }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.toc {
  margin-block-start: var(--space-6);
}

.toc .cluster {
  --cluster-gap: var(--space-2);
}

.toc a {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--target-min);
  padding-inline: var(--space-4);
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  text-decoration: none;
  font-weight: 500;
}

.toc a:hover {
  border-color: var(--color-link-hover);
}

.service__grid {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 64rem) {
  .service__grid {
    grid-template-columns: 5fr 7fr;
    gap: var(--space-10);
  }

  .service__head {
    position: sticky;
    inset-block-start: var(--space-6);
    align-self: start;
  }
}

.service__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.service__summary {
  font-size: var(--text-md);
  color: var(--color-text-muted);
}

.service__body {
  max-inline-size: var(--measure);
}

.service__body h3:not(:first-child) {
  margin-block-start: var(--space-7);
}

.service__body h3 + * {
  margin-block-start: var(--space-3);
}

.service__list {
  padding-inline-start: var(--space-5);
}

.service__list li + li {
  margin-block-start: var(--space-2);
}

.steps {
  list-style: none;
  padding: 0;
  counter-reset: step;
  border-inline-start: 2px solid var(--color-border);
}

.steps li {
  counter-increment: step;
  position: relative;
  display: flex;
  flex-direction: column;
  padding-inline-start: var(--space-7);
  padding-block: var(--space-2) var(--space-4);
}

.steps li::before {
  content: counter(step);
  position: absolute;
  inset-inline-start: calc(-1 * var(--space-4) - 1px);
  inset-block-start: var(--space-2);
  display: grid;
  place-items: center;
  inline-size: var(--space-6);
  block-size: var(--space-6);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-on-primary);
  background: var(--color-primary);
  border-radius: var(--radius-pill);
}

.steps strong {
  color: var(--color-heading);
}

.steps span {
  color: var(--color-text-muted);
}
</style>
