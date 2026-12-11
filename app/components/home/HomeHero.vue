<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <section
    class="hero"
    aria-labelledby="hero-title"
  >
    <div class="container">
      <h1
        id="hero-title"
        class="hero__title"
      >
        {{ $t('home.heroTitle') }}
      </h1>
      <p class="hero__lead">
        {{ $t('home.heroLead') }}
      </p>

      <div class="crossing">
        <div class="crossing__end crossing__end--start">
          <p class="crossing__label">
            {{ $t('home.sideEmployers') }}
          </p>
          <UiButton
            :to="localePath('/contact')"
            tone="band"
          >
            {{ $t('home.heroPrimary') }}
          </UiButton>
        </div>

        <!-- The logo's swoosh, redrawn as a line that connects the two audiences. -->
        <svg
          class="crossing__swoosh"
          viewBox="0 0 600 160"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            class="crossing__shade"
            d="M4 150 C 160 158 300 100 400 58 C 480 24 545 14 596 30"
            pathLength="1"
          />
          <path
            class="crossing__line"
            d="M4 146 C 160 154 300 96 400 54 C 480 20 545 10 596 26"
            pathLength="1"
          />
          <path
            class="crossing__shine"
            d="M4 144 C 160 152 300 94 400 52 C 480 18 545 8 596 24"
            pathLength="1"
          />
        </svg>

        <div class="crossing__end crossing__end--end">
          <p class="crossing__label">
            {{ $t('home.sideCandidates') }}
          </p>
          <UiButton
            :to="localePath('/jobs')"
            variant="secondary"
            tone="band"
          >
            {{ $t('home.heroSecondary') }}
          </UiButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--band-bg);
  color: var(--band-text);
  padding-block: var(--space-10) var(--space-11);
  overflow: hidden;
}

.hero__title {
  max-inline-size: 15ch;
  font-size: var(--text-hero);
  font-weight: 800;
  line-height: 1.15;
  color: var(--band-text);
}

.hero__lead {
  max-inline-size: 38rem;
  margin-block-start: var(--space-5);
  font-size: var(--text-md);
  color: var(--band-muted);
}

.crossing {
  display: grid;
  gap: var(--space-4);
  margin-block-start: var(--space-9);
}

.crossing__end {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}

.crossing__label {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--band-link);
}

.crossing__swoosh {
  inline-size: 100%;
  block-size: 5rem;
  overflow: visible;
}

.crossing__swoosh:dir(rtl) {
  transform: scaleX(-1);
}

.crossing__line,
.crossing__shade,
.crossing__shine {
  fill: none;
  stroke-linecap: round;
  stroke-dasharray: 1;
  vector-effect: non-scaling-stroke;
}

.crossing__line {
  stroke: var(--band-swoosh);
  stroke-width: 7;
}

.crossing__shade {
  stroke: var(--band-swoosh-shade);
  stroke-width: 3;
}

.crossing__shine {
  stroke: var(--band-text);
  stroke-width: 1.5;
  opacity: 0.8;
}

@media (prefers-reduced-motion: no-preference) {
  .crossing__line,
  .crossing__shade,
  .crossing__shine {
    animation: draw var(--duration-draw) var(--ease-out) 200ms both;
  }
}

@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@media (min-width: 48rem) {
  .crossing {
    grid-template-columns: auto minmax(8rem, 1fr) auto;
    align-items: stretch;
    gap: var(--space-5);
  }

  .crossing__end--start {
    justify-content: flex-end;
  }

  .crossing__end--end {
    justify-content: flex-start;
  }

  .crossing__swoosh {
    block-size: 9rem;
  }
}
</style>
