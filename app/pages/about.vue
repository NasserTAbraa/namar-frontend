<script setup lang="ts">
const { t } = useI18n()
const { data: team } = await useSiteContent('team')
const { data: about } = await useSiteContent('about')

usePageSeo({ title: () => t('about.seoTitle'), description: () => t('about.seoDescription') })

/** Initials for placeholder avatars; no stock photos. */
function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map(part => part[0]).join('')
}
</script>

<template>
  <div>
    <UiPageIntro
      :title="$t('about.title')"
      :lead="$t('about.lead')"
    />

    <section
      v-if="about"
      class="section"
      aria-labelledby="story-title"
    >
      <div class="container split">
        <div v-reveal>
          <h2 id="story-title">
            {{ $t('about.storyTitle') }}
          </h2>
          <UiPlaceholderBadge
            v-if="about.placeholder"
            class="story__badge"
          />
        </div>
        <div
          v-reveal="1"
          class="prose"
        >
          <p
            v-for="(paragraph, i) in about.story"
            :key="i"
          >
            {{ paragraph }}
          </p>
        </div>
      </div>
    </section>

    <section
      v-if="about"
      class="section section--band grain mission"
      aria-labelledby="mission-title"
    >
      <div
        class="deco"
        aria-hidden="true"
      >
        <svg
          class="mission__n"
          viewBox="337 -20 460 460"
        ><path d="M365 55 L485 55 L650 190 L650 55 L770 55 L770 345 L650 345 L485 210 L485 345 L365 345 Z" /></svg>
      </div>
      <div
        v-reveal
        class="container"
      >
        <h2
          id="mission-title"
          class="mission__label"
        >
          {{ $t('about.missionTitle') }}
        </h2>
        <p class="mission__text">
          {{ about.mission }}
        </p>
      </div>
    </section>

    <section
      v-if="about"
      class="section"
      aria-labelledby="values-title"
    >
      <div class="container">
        <h2
          id="values-title"
          class="section-head"
        >
          {{ $t('about.valuesTitle') }}
        </h2>
        <dl class="values">
          <div
            v-for="(value, i) in about.values"
            :key="value.title"
            v-reveal="i"
            v-tilt
            class="value"
          >
            <dt>{{ value.title }}</dt>
            <dd>{{ value.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section
      v-if="about"
      class="section section--tint"
      aria-labelledby="approach-title"
    >
      <div
        v-reveal
        class="container split"
      >
        <h2 id="approach-title">
          {{ $t('about.approachTitle') }}
        </h2>
        <p class="prose approach">
          {{ about.approach }}
        </p>
      </div>
    </section>

    <section
      v-if="team?.items.length"
      class="section"
      aria-labelledby="team-title"
    >
      <div class="container">
        <div class="section-head">
          <h2 id="team-title">
            {{ $t('about.teamTitle') }}
          </h2>
          <UiPlaceholderBadge
            v-if="team.placeholder"
            class="team__badge"
          />
        </div>
        <ul
          role="list"
          class="team"
        >
          <li
            v-for="(member, index) in team.items"
            :key="index"
            v-reveal="index"
            class="member"
          >
            <span
              class="member__avatar"
              aria-hidden="true"
            >{{ initials(member.name) }}</span>
            <strong>{{ member.name }}</strong>
            <span class="member__role">{{ member.role }}</span>
          </li>
        </ul>
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<style scoped>
.split {
  display: grid;
  gap: var(--space-6);
}

@media (min-width: 64rem) {
  .split {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--grid-gap);
  }

  .split > :first-child {
    grid-column: 1 / span 4;
  }

  .split > :last-child {
    grid-column: 6 / span 7;
  }
}

.story__badge {
  margin-block-start: var(--space-4);
}

.split .prose {
  font-size: var(--text-md);
}

/* Mission: the page's one dark band, set as a large statement. */
.mission__n {
  position: absolute;
  inset-block: -10% -10%;
  inset-inline-end: -4%;
  block-size: 120%;
  fill: var(--band-raised);
}

.mission__label {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--band-warm);
}

.mission__text {
  max-inline-size: 26ch;
  margin-block-start: var(--space-5);
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 600;
  line-height: var(--leading-heading);
  letter-spacing: var(--tracking-heading);
  color: var(--band-text);
  text-wrap: balance;
}

.values {
  display: grid;
  gap: var(--grid-gap);
}

@media (min-width: 48rem) {
  .values {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .values {
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  }
}

.value {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding: var(--space-6);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform var(--dur-2) var(--ease-out);
}

.value::before {
  content: '';
  inline-size: 2.5rem;
  block-size: 3px;
  margin-block-end: var(--space-3);
  border-radius: 2px;
  background: var(--color-graphic);
}

.value:nth-child(2n)::before {
  background: var(--color-warm);
}

.value dt {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-heading);
}

.value dd {
  margin: 0;
  color: var(--color-text-2);
}

.approach {
  font-size: var(--text-lg);
  line-height: 1.55;
  color: var(--color-text);
}

.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  max-inline-size: none;
}

.team {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
  gap: var(--grid-gap);
}

.member {
  display: grid;
  justify-items: start;
  gap: var(--space-1);
  padding: var(--space-5);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
}

.member__avatar {
  display: grid;
  place-items: center;
  inline-size: 3.5rem;
  block-size: 3.5rem;
  margin-block-end: var(--space-3);
  border-radius: 50%;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-on-primary);
  background: linear-gradient(135deg, var(--color-graphic), var(--color-graphic-2));
}

.member strong {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--color-heading);
}

.member__role {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>
