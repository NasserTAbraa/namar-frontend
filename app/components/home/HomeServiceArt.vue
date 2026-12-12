<script setup lang="ts">
/** Decorative SVG art for the service tiles, drawn from the brand shapes. Colours come from tokens. */
defineProps<{ kind: 'recruitment' | 'consulting' | 'correspondence' }>()
</script>

<template>
  <div
    class="art"
    :class="{ 'art--directional': kind !== 'correspondence' }"
    aria-hidden="true"
  >
    <!-- Recruitment: many profiles narrow to one match. -->
    <svg
      v-if="kind === 'recruitment'"
      viewBox="0 0 420 220"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        class="line"
        d="M40 46 C 160 46, 200 110, 300 110 M40 110 L300 110 M40 174 C 160 174, 200 110, 300 110"
      />
      <g
        v-for="(y, r) in [46, 110, 174]"
        :key="r"
      >
        <g
          v-for="(x, c) in [40, 92, 144]"
          :key="c"
        >
          <circle
            :cx="x"
            :cy="y"
            r="17"
            class="dot"
            :class="{ 'dot--fade': c === 2 && r !== 1 }"
          />
          <circle
            :cx="x"
            :cy="y - 4"
            r="5.5"
            class="head"
          />
          <path
            :d="`M${x - 9} ${y + 10} q9 -10 18 0`"
            class="shoulders"
          />
        </g>
      </g>
      <circle
        cx="330"
        cy="110"
        r="44"
        class="match-ring"
      />
      <circle
        cx="330"
        cy="110"
        r="32"
        class="match"
      />
      <path
        d="M316 111 l10 10 l19 -21"
        class="tick"
      />
    </svg>

    <!-- Consulting: a plan that steps up. -->
    <svg
      v-else-if="kind === 'consulting'"
      viewBox="0 0 280 140"
      preserveAspectRatio="xMinYMid meet"
    >
      <rect
        v-for="(h, i) in [36, 58, 82, 108]"
        :key="i"
        :x="20 + i * 46"
        :y="124 - h"
        width="30"
        :height="h"
        rx="7"
        :class="i === 3 ? 'bar bar--hi' : 'bar'"
      />
      <path
        d="M24 78 C 90 70, 150 44, 214 14"
        class="trend"
      />
      <circle
        cx="214"
        cy="14"
        r="6"
        class="trend-dot"
      />
    </svg>

    <!-- Correspondence: one letter, two languages. -->
    <svg
      v-else
      viewBox="0 0 280 140"
      preserveAspectRatio="xMinYMid meet"
    >
      <rect
        x="20"
        y="22"
        width="130"
        height="100"
        rx="12"
        class="sheet"
      />
      <rect
        x="110"
        y="10"
        width="130"
        height="100"
        rx="12"
        class="sheet sheet--front"
      />
      <text
        x="40"
        y="64"
        class="glyph"
      >Aa</text>
      <text
        x="218"
        y="58"
        class="glyph glyph--ar"
        text-anchor="end"
      >ع</text>
      <path
        d="M130 78 h86 M130 92 h60"
        class="rule"
      />
    </svg>
  </div>
</template>

<style scoped>
/* The art box gets its size from the tile (flex/min-block-size); the SVG fills it. */
.art {
  position: relative;
}

.art svg {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
}

/* Directional art reads toward the inline end, so it mirrors in RTL (the letters art does not). */
.art--directional svg:dir(rtl) {
  scale: -1 1;
}

.line {
  fill: none;
  stroke: var(--color-border);
  stroke-width: 2;
}

.dot {
  fill: var(--color-surface);
  stroke: var(--color-border);
}

.dot--fade {
  opacity: 0.5;
}

.head,
.shoulders {
  fill: none;
  stroke: var(--color-text-muted);
  stroke-width: 2;
  stroke-linecap: round;
}

.match-ring {
  fill: var(--color-glow);
}

.match {
  fill: var(--color-primary);
}

.tick {
  fill: none;
  stroke: var(--color-on-primary);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.bar {
  fill: var(--color-surface-2);
}

.bar--hi {
  fill: var(--color-graphic);
}

.trend {
  fill: none;
  stroke: var(--color-warm);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 2 7;
}

.trend-dot {
  fill: var(--color-warm);
}

.sheet {
  fill: var(--color-surface);
  stroke: var(--color-border);
}

.sheet--front {
  fill: var(--color-raised);
  filter: var(--drop-shadow);
}

.glyph {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  fill: var(--color-text-muted);
}

.glyph--ar {
  font-size: 40px;
  fill: var(--color-graphic);
}

.rule {
  stroke: var(--color-border);
  stroke-width: 6;
  stroke-linecap: round;
}
</style>
