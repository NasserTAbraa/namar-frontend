<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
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
        <div>
          <h2 id="story-title">
            {{ $t('about.storyTitle') }}
          </h2>
          <UiPlaceholderBadge
            v-if="about.placeholder"
            class="story__badge"
          />
        </div>
        <div class="prose">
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
      class="mission"
      aria-labelledby="mission-title"
    >
      <div class="container">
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
            v-for="value in about.values"
            :key="value.title"
          >
            <dt>{{ value.title }}</dt>
            <dd>{{ value.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section
      v-if="about"
      class="section section--surface"
      aria-labelledby="approach-title"
    >
      <div class="container split">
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

    <UiCtaBand
      :title="$t('home.ctaTitle')"
      :text="$t('home.ctaText')"
      :action="$t('home.ctaButton')"
      :to="localePath('/contact')"
    />
  </div>
</template>

<style scoped>
.split {
  display: grid;
  gap: var(--space-5);
}

@media (min-width: 64rem) {
  .split {
    grid-template-columns: 4fr 8fr;
    gap: var(--space-10);
  }
}

.story__badge {
  margin-block-start: var(--space-3);
}

.approach {
  font-size: var(--text-md);
}

.mission {
  padding-block: var(--section-gap);
  background: var(--band-bg);
  color: var(--band-text);
}

.mission__label {
  font-size: var(--text-sm);
  font-family: var(--font-body);
  font-weight: 600;
  color: var(--band-link);
}

.mission__text {
  max-inline-size: 28ch;
  margin-block-start: var(--space-4);
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 700;
  line-height: 1.3;
}

.values {
  display: grid;
  gap: var(--space-6) var(--space-8);
}

@media (min-width: 48rem) {
  .values {
    grid-template-columns: 1fr 1fr;
  }
}

.values div {
  padding-block-start: var(--space-4);
  border-block-start: 2px solid var(--color-border);
}

.values dt {
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: 600;
  color: var(--color-heading);
}

.values dd {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
}

.team__badge {
  margin-block-start: var(--space-3);
}

.team {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
}

.member {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.member__avatar {
  display: grid;
  place-items: center;
  inline-size: 4.5rem;
  block-size: 4.5rem;
  margin-block-end: var(--space-3);
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-placeholder-text);
  background: var(--color-placeholder-bg);
  border: 2px dashed currentColor;
  border-radius: var(--radius-md);
}

.member strong {
  color: var(--color-heading);
}

.member__role {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}
</style>
