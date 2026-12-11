<script setup lang="ts">
interface Step { title: string, text: string }

const { tm, rt } = useI18n()
const localePath = useLocalePath()

const sides = computed(() => (['employers', 'candidates'] as const).map(side => ({
  side,
  steps: (tm(`home.${side}Steps`) as Step[]).map(step => ({ title: rt(step.title), text: rt(step.text) })),
  to: localePath(side === 'employers' ? '/contact' : '/jobs'),
})))
</script>

<template>
  <section
    class="section"
    aria-labelledby="how-title"
  >
    <div class="container">
      <div class="section-head">
        <h2 id="how-title">
          {{ $t('home.howTitle') }}
        </h2>
        <p>{{ $t('home.howLead') }}</p>
      </div>

      <div class="how">
        <div
          v-for="{ side, steps, to } in sides"
          :key="side"
          class="how__side"
          :class="`how__side--${side}`"
        >
          <h3 class="how__title">
            {{ $t(`home.${side}Title`) }}
          </h3>
          <ol class="how__steps">
            <li
              v-for="step in steps"
              :key="step.title"
            >
              <strong>{{ step.title }}</strong>
              <span>{{ step.text }}</span>
            </li>
          </ol>
          <UiButton
            :to="to"
            :variant="side === 'employers' ? 'primary' : 'secondary'"
          >
            {{ $t(`home.${side}Cta`) }}
          </UiButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 48rem) {
  .how {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-10);
  }
}

.how__side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-6);
  padding-block-start: var(--space-5);
  border-block-start: 3px solid var(--color-heading);
}

.how__side--candidates {
  border-block-start-color: var(--color-accent-text);
}

.how__title {
  font-size: var(--text-lg);
}

.how__steps {
  list-style: none;
  padding: 0;
  counter-reset: step;
  display: grid;
  gap: var(--space-5);
}

.how__steps li {
  counter-increment: step;
  display: grid;
  grid-template-columns: 2.5rem 1fr;
  column-gap: var(--space-3);
}

.how__steps li::before {
  content: counter(step);
  grid-row: span 2;
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 800;
  line-height: 1;
  color: var(--color-accent-text);
}

.how__steps strong {
  font-weight: 600;
  color: var(--color-heading);
}

.how__steps span {
  color: var(--color-text-muted);
}
</style>
