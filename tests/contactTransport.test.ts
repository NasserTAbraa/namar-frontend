import { describe, expect, it, vi } from 'vitest'
import { buildMailtoUrl, mailtoTransport, web3formsTransport } from '../app/utils/contactTransport'

const message = { name: 'Lina', email: 'lina@example.com', phone: '', company: 'Acme', topic: 'hiring' as const, message: 'Need an accountant.' }

describe('web3formsTransport', () => {
  it('posts the message with the access key', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }))
    await web3formsTransport('key-123', fetcher).send(message, { subject: 'Hello' })
    const [url, init] = fetcher.mock.calls[0]!
    expect(url).toBe('https://api.web3forms.com/submit')
    expect(JSON.parse(init.body)).toMatchObject({ access_key: 'key-123', subject: 'Hello', email: 'lina@example.com', replyto: 'lina@example.com' })
  })

  it('throws when the service rejects or the key is missing', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false }), { status: 400 }))
    await expect(web3formsTransport('key', fetcher).send(message, { subject: 's' })).rejects.toThrow()
    await expect(web3formsTransport('', fetcher).send(message, { subject: 's' })).rejects.toThrow(/not configured/)
  })
})

describe('mailtoTransport', () => {
  it('opens an encoded mailto link and skips empty signature lines', async () => {
    const open = vi.fn()
    await mailtoTransport('hello@namar.test', open).send(message, { subject: 'Job & offer' })
    const url = open.mock.calls[0]![0] as string
    expect(url.startsWith('mailto:hello@namar.test?subject=Job%20%26%20offer&body=')).toBe(true)
    expect(decodeURIComponent(url.split('body=')[1]!)).toBe('Need an accountant.\n\nLina <lina@example.com>\nAcme')
  })

  it('encodes Arabic subjects', () => {
    expect(buildMailtoUrl('a@b.c', 'طلب', '')).toContain('subject=%D8%B7%D9%84%D8%A8')
  })
})
