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
      :class="{ 'section--tint': index % 2 === 1 }"
      :aria-labelledby="`${service.key}-title`"
    >
      <div class="container service__grid">
        <header
          v-reveal
          class="service__head"
        >
          <HomeServiceArt
            :kind="service.key"
            class="service__art"
          />
          <h2 :id="`${service.key}-title`">
            {{ service.title }}
          </h2>
          <p class="service__summary">
            {{ service.summary }}
          </p>
          <UiButton
            :to="localePath({ path: '/contact', query: { topic: topicFor[service.key] } })"
            arrow
          >
            {{ $t('services.cta') }}
          </UiButton>
        </header>

        <div
          v-reveal="1"
          class="service__body"
        >
          <h3>{{ $t('services.what') }}</h3>
          <p class="service__what">
            {{ service.what }}
          </p>

          <h3>{{ $t('services.forWho') }}</h3>
          <ul
            class="service__list"
            role="list"
          >
            <li
              v-for="item in service.forWho"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>

          <h3>{{ $t('services.process') }}</h3>
          <ol
            class="steps"
            role="list"
          >
            <li
              v-for="(step, i) in service.steps"
              :key="step.title"
            >
              <span
                class="steps__num"
                aria-hidden="true"
              >{{ i + 1 }}</span>
              <strong>{{ step.title }}</strong>
              <span>{{ step.text }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<style scoped>
.toc {
  margin-block-start: var(--space-7);
}

.toc .cluster {
  --cluster-gap: var(--space-2);
}

.toc a {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--target-min);
  padding-inline: var(--space-4);
  color: var(--color-text);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-1);
  text-decoration: none;
  font-size: var(--text-sm);
  font-weight: 500;
  transition: border-color var(--dur-2) var(--ease-out), transform var(--dur-1) var(--ease-out);
}

.toc a:hover {
  border-color: var(--color-border-strong);
  transform: translateY(calc(var(--lift) * -1));
}

.service {
  scroll-margin-block-start: var(--header-h);
}

.service__grid {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 64rem) {
  .service__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--grid-gap);
  }

  .service__head {
    grid-column: 1 / span 5;
    position: sticky;
    inset-block-start: calc(var(--header-h) + var(--space-6));
    align-self: start;
  }

  .service__body {
    grid-column: 7 / span 6;
  }
}

.service__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.service__art {
  align-self: stretch;
  block-size: 10rem;
  margin-block-end: var(--space-3);
  padding: var(--space-5);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-1);
}

.service__summary {
  font-size: var(--text-md);
  color: var(--color-text-2);
  margin-block-end: var(--space-2);
}

.service__body {
  max-inline-size: var(--measure);
}

.service__body h3 {
  font-size: var(--text-md);
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-weight: 600;
  letter-spacing: 0;
}

.service__body h3:not(:first-child) {
  margin-block-start: var(--space-8);
}

.service__body h3 + * {
  margin-block-start: var(--space-4);
}

.service__what {
  font-size: var(--text-lg);
  line-height: 1.5;
  color: var(--color-text);
}

.service__list {
  display: grid;
  gap: var(--space-3);
}

/* Check marks drawn in CSS: a rotated L. */
.service__list li {
  position: relative;
  padding-inline-start: var(--space-7);
}

.service__list li::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0.2em;
  inline-size: 1.4rem;
  block-size: 1.4rem;
  border-radius: 50%;
  background: var(--color-glow);
}

.service__list li::after {
  content: '';
  position: absolute;
  inset-inline-start: 0.5rem;
  inset-block-start: 0.45em;
  inline-size: 0.4rem;
  block-size: 0.7rem;
  border: solid var(--color-link);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.steps {
  position: relative;
  display: grid;
  gap: var(--space-5);
}

/* Rail joining the step numbers. */
.steps::before {
  content: '';
  position: absolute;
  inset-block: 1rem;
  inset-inline-start: 0.95rem;
  inline-size: 2px;
  background: linear-gradient(var(--color-graphic), var(--color-warm));
  opacity: 0.6;
}

.steps li {
  position: relative;
  display: grid;
  gap: var(--space-1);
  padding-inline-start: var(--space-8);
}

.steps__num {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: grid;
  place-items: center;
  inline-size: 2rem;
  block-size: 2rem;
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-heading);
  background: var(--color-raised);
  border: 2px solid var(--color-graphic);
  border-radius: 50%;
}

.steps li:last-child .steps__num {
  border-color: var(--color-warm);
}

.steps strong {
  color: var(--color-heading);
  font-family: var(--font-display);
  font-weight: 600;
}

.steps span:not(.steps__num) {
  color: var(--color-text-2);
}
</style>
