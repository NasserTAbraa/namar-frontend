<script setup lang="ts">
const localePath = useLocalePath()
const { data: services } = await useServices()
</script>

<template>
  <section
    class="section section--surface"
    aria-labelledby="services-title"
  >
    <div class="container">
      <div class="section-head">
        <h2 id="services-title">
          {{ $t('home.servicesTitle') }}
        </h2>
        <p>{{ $t('home.servicesLead') }}</p>
      </div>

      <ul
        role="list"
        class="services"
      >
        <li
          v-for="service in services"
          :key="service.key"
          class="services__row"
        >
          <h3>
            <NuxtLink :to="localePath({ path: '/services', hash: `#${service.key}` })">
              {{ service.title }}
            </NuxtLink>
          </h3>
          <p>{{ service.summary }}</p>
        </li>
      </ul>

      <p class="services__more">
        <NuxtLink :to="localePath('/services')">
          {{ $t('home.servicesLink') }}
        </NuxtLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.services {
  border-block-start: var(--border-width) solid var(--color-border);
}

.services__row {
  display: grid;
  gap: var(--space-2);
  padding-block: var(--space-6);
  border-block-end: var(--border-width) solid var(--color-border);
}

@media (min-width: 48rem) {
  .services__row {
    grid-template-columns: minmax(14rem, 1fr) 2fr;
    gap: var(--space-8);
    align-items: baseline;
  }
}

.services__row h3 {
  font-size: var(--text-lg);
}

.services__row h3 a {
  color: var(--color-heading);
  text-decoration: none;
}

.services__row h3 a:hover {
  color: var(--color-link-hover);
  text-decoration: underline;
}

.services__row p {
  color: var(--color-text-muted);
  max-inline-size: 40rem;
}

.services__more {
  margin-block-start: var(--space-6);
  font-weight: 600;
}
</style>
