<script setup lang="ts">
const { contact, social } = useAppConfig()
</script>

<template>
  <div class="details">
    <h2>{{ $t('contact.detailsTitle') }}</h2>
    <UiPlaceholderBadge
      v-if="contact.placeholder"
      class="details__badge"
    />
    <dl>
      <div>
        <dt>{{ $t('contact.emailLabel') }}</dt>
        <dd><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></dd>
      </div>
      <div>
        <dt>{{ $t('contact.phoneLabel') }}</dt>
        <dd>
          <a
            :href="`tel:${contact.phone}`"
            dir="ltr"
          >{{ contact.phoneDisplay }}</a>
        </dd>
      </div>
      <div>
        <dt>{{ $t('contact.whatsappLabel') }}</dt>
        <dd>
          <a
            :href="`https://wa.me/${contact.whatsapp}`"
            rel="noopener"
            target="_blank"
          >{{ $t('contact.whatsappAction') }} <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
        </dd>
      </div>
      <div>
        <dt>{{ $t('contact.locationLabel') }}</dt>
        <dd>{{ $t('contact.location') }}</dd>
      </div>
      <div>
        <dt>{{ $t('contact.social') }}</dt>
        <dd class="cluster">
          <a
            :href="social.linkedin"
            rel="noopener"
            target="_blank"
          >LinkedIn <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
          <a
            :href="social.facebook"
            rel="noopener"
            target="_blank"
          >Facebook <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.details {
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius-xl);
}

h2 {
  font-size: var(--text-lg);
}

.details__badge {
  margin-block-start: var(--space-3);
}

dl {
  display: grid;
  margin-block-start: var(--space-5);
}

dl > div {
  display: grid;
  gap: var(--space-1);
  padding-block: var(--space-4);
  border-block-start: var(--border-width) solid var(--color-border);
}

dt {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

dd {
  margin: 0;
  font-weight: 500;
}

dd a {
  display: inline-block;
  padding-block: var(--space-1);
}
</style>
