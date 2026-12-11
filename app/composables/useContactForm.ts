import type { ContactErrors, ContactMessage, ContactTopic } from '~/utils/validateContact'
import type { ContactTransport, ContactTransportName } from '~/utils/contactTransport'

export type ContactStatus = 'idle' | 'sending' | 'sent' | 'failed'

function createTransport(): ContactTransport {
  const config = useRuntimeConfig().public
  const { contact } = useAppConfig()
  const name = config.contactTransport as ContactTransportName
  if (name === 'mailto') return mailtoTransport(contact.email, url => window.location.assign(url))
  return web3formsTransport(String(config.web3formsKey ?? ''))
}

/**
 * Contact form state, validation and submission. The transport is chosen by
 * runtimeConfig.public.contactTransport, so the provider can change without touching the UI.
 */
export function useContactForm(initial: { topic?: ContactTopic, message?: string } = {}) {
  const { t } = useI18n()

  const form = reactive<ContactMessage>({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: initial.topic ?? 'hiring',
    message: initial.message ?? '',
    website: '',
  })
  const errors = ref<ContactErrors>({})
  const status = ref<ContactStatus>('idle')

  async function submit(): Promise<boolean> {
    if (status.value === 'sending') return false
    errors.value = validateContact(form)
    if (Object.keys(errors.value).length > 0) return false

    status.value = 'sending'
    if (isSpam(form)) {
      status.value = 'sent'
      return true
    }
    try {
      const { website: _honeypot, ...message } = form
      const subject = `${t('meta.siteName')}: ${t(`contact.topics.${form.topic}`)}`
      await createTransport().send(message, { subject })
      status.value = 'sent'
      return true
    }
    catch (error) {
      console.error('[contact] send failed', error)
      status.value = 'failed'
      return false
    }
  }

  return { form, errors, status, submit }
}
