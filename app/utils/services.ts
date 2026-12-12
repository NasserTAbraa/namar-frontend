import type { ContactTopic } from './validateContact'

/** The three services, in one place: content schema, art, tiles and contact topics all derive from this. */
export const SERVICE_KEYS = ['recruitment', 'consulting', 'correspondence'] as const
export type ServiceKey = typeof SERVICE_KEYS[number]

/** Which contact-form topic a service's "ask about this" link pre-selects. */
export const SERVICE_TOPIC: Record<ServiceKey, ContactTopic> = {
  recruitment: 'hiring',
  consulting: 'consulting',
  correspondence: 'correspondence',
}
