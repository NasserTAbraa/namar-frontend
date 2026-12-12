<script setup lang="ts">
const localePath = useLocalePath()
const { contact, social } = useAppConfig()
const year = new Date().getFullYear()

const explore = ['services', 'jobs', 'about', 'contact'] as const
const legal = ['privacy', 'terms'] as const
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <span class="footer__logo"><SiteLogo /></span>
        <p>{{ $t('footer.about') }}</p>
      </div>

      <nav :aria-label="$t('a11y.footerNav')">
        <h2 class="footer__title">
          {{ $t('footer.explore') }}
        </h2>
        <ul
          role="list"
          class="footer__list"
        >
          <li
            v-for="key in explore"
            :key="key"
          >
            <NuxtLink :to="localePath(`/${key}`)">
              {{ $t(`nav.${key}`) }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="footer__title">
          {{ $t('footer.getInTouch') }}
        </h2>
        <ul
          role="list"
          class="footer__list"
        >
          <li>
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          </li>
          <li>
            <a
              :href="`tel:${contact.phone}`"
              dir="ltr"
            >{{ contact.phoneDisplay }}</a>
          </li>
          <li>
            <a
              :href="`https://wa.me/${contact.whatsapp}`"
              rel="noopener"
              target="_blank"
            >{{ $t('contact.whatsappAction') }} <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
          </li>
          <li>
            <a
              :href="social.linkedin"
              rel="noopener"
              target="_blank"
            >LinkedIn <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
          </li>
          <li>
            <a
              :href="social.facebook"
              rel="noopener"
              target="_blank"
            >Facebook <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
          </li>
        </ul>
        <UiPlaceholderBadge
          v-if="contact.placeholder"
          class="footer__badge"
        />
      </div>
    </div>

    <div class="container footer__base">
      <p>{{ $t('footer.rights', { year }) }}</p>
      <nav :aria-label="$t('a11y.legalNav')">
        <ul
          role="list"
          class="cluster"
        >
          <li
            v-for="key in legal"
            :key="key"
          >
            <NuxtLink :to="localePath(`/${key}`)">
              {{ $t(`nav.${key}`) }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: var(--space-10) var(--space-6);
  font-size: var(--text-sm);
  color: var(--color-text-2);
  border-block-start: var(--border-width) solid var(--color-border);
}

.footer a {
  color: var(--color-text);
  text-decoration: none;
}

.footer a:hover {
  color: var(--color-link);
  text-decoration: underline;
}

.footer__grid {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 48rem) {
  .footer__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--grid-gap);
  }

  .footer__brand {
    grid-column: 1 / span 6;
  }

  .footer__grid > :nth-child(2) {
    grid-column: 7 / span 3;
  }

  .footer__grid > :nth-child(3) {
    grid-column: 10 / span 3;
  }
}

.footer__brand p {
  max-inline-size: 30ch;
  margin-block-start: var(--space-5);
  font-size: var(--text-base);
}

.footer__logo {
  display: block;
  block-size: 3.25rem;
}

.footer__title {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--color-text-muted);
  margin-block-end: var(--space-3);
}

.footer__list li + li {
  margin-block-start: var(--space-1);
}

.footer__list a {
  display: inline-block;
  padding-block: var(--space-2);
}

.footer__badge {
  margin-block-start: var(--space-4);
}

.footer__base {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  position: relative;
  margin-block-start: var(--space-9);
  padding-block-start: var(--space-5);
  color: var(--color-text-muted);
}

/* Hairline aligned to the content edges, not the container's gutters. */
.footer__base::before {
  content: '';
  position: absolute;
  inset-block-start: 0;
  inset-inline: var(--gutter);
  border-block-start: var(--border-width) solid var(--color-border);
}

.footer__base .cluster {
  --cluster-gap: var(--space-5);
}

.footer__base a {
  display: inline-block;
  padding-block: var(--space-2);
  color: var(--color-text-2);
}
</style>
