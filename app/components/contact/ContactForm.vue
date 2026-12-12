<script setup lang="ts">
import type { ContactMessage } from '~/utils/validateContact'

const route = useRoute()
const { t } = useI18n()
const { contact } = useAppConfig()
const { form, errors, status, submit } = useContactForm()

const summary = useTemplateRef<HTMLDivElement>('summary')
const statusEl = useTemplateRef<HTMLParagraphElement>('statusEl')

// Prefill from links like /contact?topic=job&job=Senior%20Accountant (read after mount: the page is prerendered).
onMounted(() => {
  const topic = typeof route.query.topic === 'string' ? route.query.topic : ''
  if ((CONTACT_TOPICS as readonly string[]).includes(topic)) form.topic = topic as ContactMessage['topic']
  const job = typeof route.query.job === 'string' ? route.query.job.slice(0, 120) : ''
  if (job && !form.message) form.message = `${t('jobs.applySubject', { title: job })}\n\n`
})

const errorList = computed(() => Object.entries(errors.value).map(([field, key]) => ({ field, text: t(`contact.errors.${key}`) })))
const errorText = (field: keyof ContactMessage) => (errors.value[field] ? t(`contact.errors.${errors.value[field]}`) : undefined)

async function onSubmit() {
  await submit()
  await nextTick()
  if (errorList.value.length > 0) summary.value?.focus()
  else if (status.value !== 'idle') statusEl.value?.focus()
}
</script>

<template>
  <form
    class="form"
    novalidate
    @submit.prevent="onSubmit"
  >
    <div
      v-if="errorList.length > 0"
      ref="summary"
      class="summary"
      tabindex="-1"
      role="alert"
    >
      <p class="summary__title">
        {{ $t('contact.errorSummary') }}
      </p>
      <ul>
        <li
          v-for="item in errorList"
          :key="item.field"
        >
          <a :href="`#contact-${item.field}`">{{ item.text }}</a>
        </li>
      </ul>
    </div>

    <div class="form__row">
      <ContactField
        id="contact-name"
        v-slot="{ describedBy, invalid }"
        :label="$t('contact.name')"
        :error="errorText('name')"
      >
        <input
          id="contact-name"
          v-model="form.name"
          type="text"
          autocomplete="name"
          required
          :aria-invalid="invalid"
          :aria-describedby="describedBy"
        >
      </ContactField>

      <ContactField
        id="contact-email"
        v-slot="{ describedBy, invalid }"
        :label="$t('contact.email')"
        :error="errorText('email')"
      >
        <input
          id="contact-email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          dir="ltr"
          required
          :aria-invalid="invalid"
          :aria-describedby="describedBy"
        >
      </ContactField>
    </div>

    <div class="form__row">
      <ContactField
        id="contact-phone"
        v-slot="{ describedBy, invalid }"
        :label="$t('contact.phone')"
        :error="errorText('phone')"
        optional
      >
        <input
          id="contact-phone"
          v-model="form.phone"
          type="tel"
          autocomplete="tel"
          dir="ltr"
          :aria-invalid="invalid"
          :aria-describedby="describedBy"
        >
      </ContactField>

      <ContactField
        id="contact-company"
        v-slot="{ describedBy }"
        :label="$t('contact.company')"
        optional
      >
        <input
          id="contact-company"
          v-model="form.company"
          type="text"
          autocomplete="organization"
          :aria-describedby="describedBy"
        >
      </ContactField>
    </div>

    <ContactField
      id="contact-topic"
      :label="$t('contact.topic')"
    >
      <select
        id="contact-topic"
        v-model="form.topic"
      >
        <option
          v-for="topic in CONTACT_TOPICS"
          :key="topic"
          :value="topic"
        >
          {{ $t(`contact.topics.${topic}`) }}
        </option>
      </select>
    </ContactField>

    <ContactField
      id="contact-message"
      v-slot="{ describedBy, invalid }"
      :label="$t('contact.message')"
      :hint="$t('contact.messageHint')"
      :error="errorText('message')"
    >
      <textarea
        id="contact-message"
        v-model="form.message"
        required
        rows="6"
        :aria-invalid="invalid"
        :aria-describedby="describedBy"
      />
    </ContactField>

    <!-- Honeypot: hidden from people and assistive tech; bots tend to fill every field. -->
    <div
      class="trap"
      aria-hidden="true"
    >
      <label for="contact-website">{{ $t('contact.honeypot') }}</label>
      <input
        id="contact-website"
        v-model="form.website"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
      >
    </div>

    <div class="form__actions">
      <UiButton
        type="submit"
        :disabled="status === 'sending'"
      >
        {{ status === 'sending' ? $t('contact.sending') : $t('contact.submit') }}
      </UiButton>
    </div>

    <p
      ref="statusEl"
      class="status"
      :class="`status--${status}`"
      tabindex="-1"
      role="status"
    >
      <template v-if="status === 'sent'">
        {{ $t('contact.success') }}
      </template>
      <template v-else-if="status === 'failed'">
        {{ $t('contact.sendFailed') }}
        <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        <a
          :href="`https://wa.me/${contact.whatsapp}`"
          rel="noopener"
          target="_blank"
        >{{ $t('contact.whatsappAction') }} <span class="visually-hidden">{{ $t('a11y.newTab') }}</span></a>
      </template>
    </p>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  gap: var(--space-5);
}

.form__row {
  display: grid;
  gap: var(--space-5);
}

@media (min-width: 48rem) {
  .form__row {
    grid-template-columns: 1fr 1fr;
  }
}

.summary {
  padding: var(--space-4) var(--space-5);
  border: 2px solid var(--color-error);
  border-radius: var(--radius-md);
  background: var(--color-raised);
}

.summary__title {
  font-weight: 700;
  color: var(--color-error);
}

.summary ul {
  margin-block-start: var(--space-2);
  padding-inline-start: var(--space-5);
}

.summary a {
  color: var(--color-error);
}

.trap {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.status:empty {
  display: none;
}

.status {
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 2px solid currentColor;
}

.status--sent {
  color: var(--color-success);
}

.status--failed {
  color: var(--color-error);
}

.status a {
  display: inline-block;
  margin-inline-end: var(--space-3);
  color: inherit;
}

.status:focus {
  outline-offset: 4px;
}
</style>
