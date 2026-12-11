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
        <SiteLogo
          variant="dark"
          class="footer__logo"
        />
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
          tone="band"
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
  background: var(--band-bg);
  color: var(--band-muted);
  padding-block: var(--space-10) var(--space-6);
  font-size: var(--text-sm);
}

.footer a {
  color: var(--band-text);
  text-decoration: none;
}

.footer a:hover {
  color: var(--band-link);
  text-decoration: underline;
}

.footer__grid {
  display: grid;
  gap: var(--space-8);
}

@media (min-width: 48rem) {
  .footer__grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
}

.footer__brand p {
  max-inline-size: 28rem;
  margin-block-start: var(--space-4);
}

.footer__logo {
  block-size: 3.5rem;
}

.footer__title {
  font-size: var(--text-sm);
  color: var(--band-text);
  margin-block-end: var(--space-3);
}

.footer__list li + li {
  margin-block-start: var(--space-2);
}

.footer__list a {
  display: inline-block;
  padding-block: var(--space-1);
}

.footer__badge {
  margin-block-start: var(--space-4);
}

.footer__base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-4);
  margin-block-start: var(--space-10);
  padding-block-start: var(--space-5);
  border-block-start: var(--border-width) solid var(--band-border);
}

.footer__base .cluster {
  --cluster-gap: var(--space-5);
}

.footer__base a {
  display: inline-block;
  padding-block: var(--space-2);
}
</style>
