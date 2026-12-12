<script setup lang="ts">
const localePath = useLocalePath()
const { data: services } = await useServices()
const steps = computed(() => services.value.find(s => s.key === 'recruitment')?.steps ?? [])
</script>

<template>
  <section
    v-if="steps.length"
    class="section section--band grain"
    aria-labelledby="process-title"
  >
    <div
      class="deco"
      aria-hidden="true"
    >
      <span class="process__glow" />
    </div>
    <div class="container">
      <div class="process__head">
        <div
          v-reveal
          class="section-head"
        >
          <h2 id="process-title">
            {{ $t('home.processTitle') }}
          </h2>
          <p>{{ $t('home.processLead') }}</p>
        </div>
        <UiButton
          v-reveal="1"
          :to="localePath({ path: '/contact', query: { topic: 'hiring' } })"
          arrow
        >
          {{ $t('home.processCta') }}
        </UiButton>
      </div>

      <!-- A real sequence, so it is an ordered list with numbers. The rail draws in as it enters view. -->
      <ol
        v-reveal
        class="timeline"
        role="list"
      >
        <li
          v-for="(step, i) in steps"
          :key="i"
          class="step"
          :style="{ '--i': i }"
        >
          <span
            class="step__num"
            aria-hidden="true"
          >{{ i + 1 }}</span>
          <h3 class="step__title">
            <span class="visually-hidden">{{ i + 1 }}. </span>{{ step.title }}
          </h3>
          <p class="step__text">
            {{ step.text }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.process__glow {
  position: absolute;
  inline-size: 60rem;
  aspect-ratio: 1;
  inset-block-start: -40%;
  inset-inline-start: -20rem;
  border-radius: 50%;
  background: radial-gradient(closest-side, var(--band-glow), transparent);
}

.process__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-5);
  margin-block-end: var(--space-9);
}

.process__head .section-head {
  margin-block-end: 0;
}

.timeline {
  position: relative;
  display: grid;
  gap: var(--space-7);
  padding-inline-start: var(--space-8);
}

/* Rail: vertical on phones, horizontal from 64rem. Drawn with scale (transform only). */
.timeline::before {
  content: '';
  position: absolute;
  inset-block: 0.75rem;
  inset-inline-start: 1.25rem;
  inline-size: 2px;
  background: linear-gradient(var(--band-graphic), var(--band-warm));
  transform-origin: top;
  transition: transform var(--dur-4) var(--ease-out) 120ms;
}

.motion .timeline:not(.is-in)::before {
  transform: scaleY(0);
}

.step {
  position: relative;
  display: grid;
  gap: var(--space-2);
}

.step__num {
  position: absolute;
  inset-inline-start: calc(-1 * var(--space-8) + 0.25rem);
  inset-block-start: -0.25rem;
  display: grid;
  place-items: center;
  inline-size: 2rem;
  block-size: 2rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-sm);
  color: var(--band-text);
  background: var(--band-bg);
  border: 2px solid var(--band-graphic);
  border-radius: 50%;
}

.step:last-child .step__num {
  border-color: var(--band-warm);
}

.step__title {
  font-size: var(--text-lg);
}

.step__text {
  color: var(--band-muted);
  max-inline-size: 34ch;
}

/* Steps rise in one after another as the list enters view. */
.motion .timeline .step {
  opacity: 0;
  transform: translateY(var(--rise));
  transition: opacity var(--dur-3) var(--ease-out), transform var(--dur-3) var(--ease-out);
  transition-delay: calc(var(--i) * var(--stagger) * 2 + 200ms);
}

.motion .timeline.is-in .step {
  opacity: 1;
  transform: none;
}

/* The list itself shouldn't fade as a block; only the rail and steps animate. */
.motion .timeline[data-reveal] {
  opacity: 1;
  transform: none;
}

@media (min-width: 64rem) {
  .timeline {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--grid-gap);
    padding-inline-start: 0;
    padding-block-start: var(--space-8);
  }

  .timeline::before {
    inset-block: 0.95rem auto;
    inset-inline: 1rem;
    inline-size: auto;
    block-size: 2px;
    background: linear-gradient(to right, var(--band-graphic), var(--band-warm));
    transform-origin: left;
  }

  .timeline:dir(rtl)::before {
    background: linear-gradient(to left, var(--band-graphic), var(--band-warm));
    transform-origin: right;
  }

  .motion .timeline:not(.is-in)::before {
    transform: scaleX(0);
  }

  .step__num {
    inset-inline-start: 0;
    inset-block-start: calc(-1 * var(--space-8));
  }
}

/* Reduced motion: the rail is simply shown in full (overrides both orientations above). */
@media (prefers-reduced-motion: reduce) {
  .motion .timeline:not(.is-in)::before {
    transform: none;
  }
}
</style>
