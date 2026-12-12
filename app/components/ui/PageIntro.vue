<script setup lang="ts">
defineProps<{ title: string, lead?: string }>()
</script>

<template>
  <div class="intro">
    <div
      class="deco"
      aria-hidden="true"
    >
      <span class="intro__glow" />
      <svg
        class="intro__arc"
        viewBox="0 0 600 200"
        preserveAspectRatio="none"
      ><path d="M0 190 C 200 200, 400 120, 600 10" /></svg>
    </div>
    <div class="container">
      <div class="enter">
        <slot name="before" />
      </div>
      <h1
        class="intro__title enter enter--lcp"
        style="--i: 1"
      >
        {{ title }}
      </h1>
      <p
        v-if="lead"
        class="intro__lead enter"
        style="--i: 2"
      >
        {{ lead }}
      </p>
      <div
        class="enter"
        style="--i: 3"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: relative;
  padding-block: var(--space-9) var(--space-section-half);
  border-block-end: var(--border-width) solid var(--color-border);
}

.intro__glow {
  position: absolute;
  inline-size: min(60rem, 120vw);
  aspect-ratio: 1.3;
  inset-block-start: -70%;
  inset-inline-end: -20%;
  border-radius: 50%;
  background: radial-gradient(closest-side, var(--color-glow), transparent);
}

.intro__arc {
  position: absolute;
  inset-block-end: 0;
  inset-inline-end: 0;
  inline-size: min(40rem, 70%);
  block-size: 70%;
  fill: none;
  stroke: var(--color-graphic);
  stroke-width: 2;
  opacity: 0.35;
}

.intro__arc:dir(rtl) {
  scale: -1 1;
}

.intro__title {
  font-size: clamp(2.25rem, 1.5rem + 3.2vw, 3.75rem);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-display);
  max-inline-size: 18ch;
}

.intro__lead {
  max-inline-size: 46ch;
  margin-block-start: var(--space-5);
  font-size: var(--text-md);
  color: var(--color-text-2);
}
</style>
