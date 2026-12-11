import type { ContactMessage } from './validateContact'

/**
 * How a contact message leaves the browser. There is no backend, so each transport
 * hands the message to an external service. Swap via runtimeConfig.public.contactTransport.
 */
export interface ContactTransport {
  send: (message: Omit<ContactMessage, 'website'>, meta: { subject: string }) => Promise<void>
}

export type ContactTransportName = 'web3forms' | 'mailto'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export function web3formsTransport(accessKey: string, fetcher: typeof fetch = fetch): ContactTransport {
  return {
    async send(message, { subject }) {
      if (!accessKey) throw new Error('Web3Forms access key is not configured')
      const response = await fetcher(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ access_key: accessKey, subject, from_name: 'Namar website', replyto: message.email, ...message }),
      })
      const result = await response.json().catch(() => ({ success: false })) as { success?: boolean }
      if (!response.ok || !result.success) throw new Error(`Web3Forms rejected the message (${response.status})`)
    },
  }
}

export function buildMailtoUrl(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** Opens the visitor's mail app with the message pre-filled. Cannot confirm delivery. */
export function mailtoTransport(to: string, open: (url: string) => void): ContactTransport {
  return {
    async send(message, { subject }) {
      const signature = [`${message.name} <${message.email}>`, message.phone, message.company].filter(Boolean)
      const body = [message.message, '', ...signature].join('\n')
      open(buildMailtoUrl(to, subject, body))
    },
  }
}
