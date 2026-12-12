<script setup lang="ts">
const { tm, rt } = useI18n()
const tags = computed(() => (tm('home.heroVisual.jobTags') as unknown[]).map(tag => rt(tag as Parameters<typeof rt>[0])))
</script>

<template>
  <!--
    Illustrative UI, not data: the logo's swoosh becomes an arc that links a candidate to a role,
    and the "Matched" chip sits where it lands. One label describes it; the parts are hidden from AT.
  -->
  <figure
    class="stage"
    role="img"
    :aria-label="$t('home.heroVisual.label')"
  >
    <svg
      class="stage__n enter"
      viewBox="337 -20 460 460"
      aria-hidden="true"
      style="--i: 2"
    >
      <defs>
        <linearGradient
          id="hero-n"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0"
            class="stop-a"
          />
          <stop
            offset="1"
            class="stop-b"
          />
        </linearGradient>
      </defs>
      <path
        d="M365 55 L485 55 L650 190 L650 55 L770 55 L770 345 L650 345 L485 210 L485 345 L365 345 Z"
        fill="url(#hero-n)"
      />
    </svg>

    <svg
      class="stage__arc enter"
      viewBox="0 0 560 460"
      aria-hidden="true"
      style="--i: 4"
    >
      <defs>
        <linearGradient
          id="hero-arc"
          x1="0"
          x2="1"
          y1="0"
          y2="0"
        >
          <stop
            offset="0"
            class="arc-a"
          />
          <stop
            offset="1"
            class="arc-b"
          />
        </linearGradient>
      </defs>
      <path
        class="arc-wide"
        d="M132 150 C 128 300, 210 352, 300 318"
        fill="none"
        stroke="url(#hero-arc)"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        class="arc-narrow"
        d="M120 168 C 116 300, 160 336, 222 322"
        fill="none"
        stroke="url(#hero-arc)"
        stroke-width="7"
        stroke-linecap="round"
      />
      <circle
        cx="132"
        cy="150"
        r="8"
        class="arc-wide arc-dot-a"
      />
      <circle
        cx="120"
        cy="168"
        r="8"
        class="arc-narrow arc-dot-a"
      />
      <circle
        cx="300"
        cy="318"
        r="8"
        class="arc-wide arc-dot-b"
      />
      <circle
        cx="222"
        cy="322"
        r="8"
        class="arc-narrow arc-dot-b"
      />
    </svg>

    <div
      class="card card--candidate enter"
      style="--i: 3"
      aria-hidden="true"
    >
      <div class="card__float">
        <div class="card__row">
          <span class="avatar">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
            ><circle
              cx="12"
              cy="9"
              r="4"
            /><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5Z" /></svg>
          </span>
          <span>
            <span class="card__title">{{ $t('home.heroVisual.candidateRole') }}</span>
            <span class="card__meta">{{ $t('home.heroVisual.candidateMeta') }}</span>
          </span>
        </div>
        <span class="bar"><span class="bar__fill" /></span>
        <span class="card__meta">{{ $t('home.heroVisual.match') }}</span>
      </div>
    </div>

    <div
      class="card card--job enter"
      style="--i: 5"
      aria-hidden="true"
    >
      <div class="card__float">
        <div class="card__row">
          <span class="jobicon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linejoin="round"
            ><rect
              x="3.5"
              y="7.5"
              width="17"
              height="12"
              rx="2"
            /><path d="M9 7.5V5.5h6v2M3.5 12.5h17" /></svg>
          </span>
          <span>
            <span class="card__title">{{ $t('home.heroVisual.jobTitle') }}</span>
            <span class="card__meta">{{ $t('home.heroVisual.jobMeta') }}</span>
          </span>
        </div>
        <span class="tags">
          <span
            v-for="tag in tags"
            :key="tag"
            class="tag"
          >{{ tag }}</span>
        </span>
      </div>
    </div>

    <div
      class="chip enter"
      style="--i: 7"
      aria-hidden="true"
    >
      <span class="chip__dot" />
      <strong>{{ $t('home.heroVisual.matched') }}</strong>
      <span class="chip__sep" />
      <span>{{ $t('home.heroVisual.next') }}</span>
    </div>
  </figure>
</template>

<style scoped>
/* A fixed-ratio stage; contents size in container units so the composition scales as one piece. */
.stage {
  position: relative;
  container-type: inline-size;
  aspect-ratio: 560 / 460;
  max-inline-size: 36rem;
  margin: 0;
  margin-inline: auto;
  inline-size: 100%;
  font-size: clamp(0.75rem, 2.7cqi, 0.9375rem);
}

.stage__n {
  position: absolute;
  inset-block-start: 2%;
  inset-inline-end: -2%;
  inline-size: 72%;
}

.stop-a {
  stop-color: var(--color-border);
}

.stop-b {
  stop-color: var(--color-surface-2);
  stop-opacity: 0;
}

.stage__arc {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
}

/* The arc runs from the inline-start card to the inline-end card, so it mirrors in RTL. */
.stage__arc:dir(rtl) {
  scale: -1 1;
}

.arc-a {
  stop-color: var(--color-graphic);
}

.arc-b {
  stop-color: var(--color-graphic-2);
}

.arc-dot-a {
  fill: var(--color-graphic);
  stroke: var(--color-bg);
  stroke-width: 4;
}

.arc-dot-b {
  fill: var(--color-graphic-2);
  stroke: var(--color-bg);
  stroke-width: 4;
}

.card {
  position: absolute;
  inline-size: 50%;
}

.arc-narrow {
  display: none;
}

/* Phones: wider, more overlapped cards so titles don't wrap into slivers; the arc follows. */
@container (max-width: 30rem) {
  .card {
    inline-size: 62%;
  }

  .card.card--job {
    inset-inline-start: 38%;
  }

  .arc-wide {
    display: none;
  }

  .arc-narrow {
    display: inline;
  }
}

.card--candidate {
  inset-block-start: 4%;
  inset-inline-start: 0;
}

.card--job {
  inset-block-start: 56%;
  inset-inline-start: 50%;
}

.card__float {
  display: grid;
  gap: 0.75em;
  padding: 1.1em 1.2em;
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-3);
  line-height: 1.35;
}

.card__row {
  display: flex;
  align-items: center;
  gap: 0.8em;
}

.card__title {
  display: block;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.08em;
  color: var(--color-heading);
}

.card__meta {
  display: block;
  font-size: 0.86em;
  color: var(--color-text-muted);
}

.avatar,
.jobicon {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  inline-size: 2.6em;
  block-size: 2.6em;
  border-radius: 50%;
  color: var(--color-on-primary);
  background: linear-gradient(135deg, var(--color-graphic), var(--color-graphic-2));
}

.avatar svg,
.jobicon svg {
  inline-size: 58%;
  block-size: 58%;
}

.jobicon {
  border-radius: var(--radius-sm);
  color: var(--color-warm-ink);
  background: var(--color-warm-soft);
}

.bar {
  display: block;
  block-size: 0.4em;
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  overflow: hidden;
}

.bar__fill {
  display: block;
  block-size: 100%;
  inline-size: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--color-graphic), var(--color-graphic-2));
  transform: scaleX(0.86);
  transform-origin: left;
}

.bar__fill:dir(rtl) {
  transform-origin: right;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4em;
}

.tag {
  padding: 0.2em 0.7em;
  font-size: 0.82em;
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-2);
}

.chip {
  position: absolute;
  inset-block-start: 84%;
  inset-inline-start: 6%;
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  padding: 0.6em 1.1em;
  font-size: 0.92em;
  white-space: nowrap;
  color: var(--color-bg);
  background: var(--color-text);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-2);
}

.chip strong {
  font-weight: 600;
}

.chip__dot {
  inline-size: 0.6em;
  block-size: 0.6em;
  border-radius: 50%;
  background: var(--color-warm);
}

.chip__sep {
  inline-size: 1px;
  block-size: 1em;
  background: currentColor;
  opacity: 0.35;
}

/* Ambient motion: gentle float, plus scroll parallax where scroll-driven animations exist. */
@media (prefers-reduced-motion: no-preference) {
  .card__float {
    animation: float 6s var(--ease-in-out) infinite;
  }

  .card--job .card__float {
    animation-delay: -3s;
  }

  @supports (animation-timeline: scroll()) {
    .card--candidate,
    .card--job,
    .chip {
      animation: enter var(--dur-4) var(--ease-out) both, parallax linear both;
      animation-delay: calc(var(--i, 0) * var(--stagger) + 80ms), 0s;
      animation-timeline: auto, scroll(root);
      animation-range: normal, 0 80vh;
    }

    .card--candidate {
      --depth: -28px;
    }

    .card--job {
      --depth: -56px;
    }

    .chip {
      --depth: -80px;
    }
  }
}

@keyframes parallax {
  to {
    translate: 0 var(--depth, 0);
  }
}
</style>
