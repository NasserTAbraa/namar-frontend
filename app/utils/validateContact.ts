export const CONTACT_TOPICS = ['hiring', 'job', 'consulting', 'correspondence', 'other'] as const
export type ContactTopic = typeof CONTACT_TOPICS[number]

export interface ContactMessage {
  name: string
  email: string
  phone: string
  company: string
  topic: ContactTopic
  message: string
  /** Honeypot. Humans never see or fill it. */
  website: string
}

/** Values are i18n keys under `contact.errors`. */
export type ContactErrorKey = 'nameRequired' | 'emailRequired' | 'emailInvalid' | 'phoneInvalid' | 'messageRequired' | 'messageTooShort'
export type ContactErrors = Partial<Record<keyof ContactMessage, ContactErrorKey>>

export const MESSAGE_MIN_LENGTH = 20
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s()-]{6,20}$/

export function validateContact(input: ContactMessage): ContactErrors {
  const errors: ContactErrors = {}
  const email = input.email.trim()
  const message = input.message.trim()

  if (!input.name.trim()) errors.name = 'nameRequired'
  if (!email) errors.email = 'emailRequired'
  else if (!EMAIL.test(email)) errors.email = 'emailInvalid'
  if (input.phone.trim() && !PHONE.test(input.phone.trim())) errors.phone = 'phoneInvalid'
  if (!message) errors.message = 'messageRequired'
  else if (message.length < MESSAGE_MIN_LENGTH) errors.message = 'messageTooShort'

  return errors
}

/** A filled honeypot means a bot. The form pretends to succeed and sends nothing. */
export function isSpam(input: Pick<ContactMessage, 'website'>): boolean {
  return input.website.trim() !== ''
}
