import { describe, expect, it } from 'vitest'
import { isSpam, validateContact, type ContactMessage } from '../app/utils/validateContact'

const valid: ContactMessage = {
  name: 'Lina', email: 'lina@example.com', phone: '', company: '', topic: 'hiring',
  message: 'We need an accountant in Tartous by March.', website: '',
}

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('requires name, email and message', () => {
    expect(validateContact({ ...valid, name: ' ', email: '', message: '' }))
      .toEqual({ name: 'nameRequired', email: 'emailRequired', message: 'messageRequired' })
  })

  it('rejects malformed email and phone, and too-short messages', () => {
    expect(validateContact({ ...valid, email: 'lina@', phone: 'call me', message: 'Hi' }))
      .toEqual({ email: 'emailInvalid', phone: 'phoneInvalid', message: 'messageTooShort' })
  })

  it('accepts international phone formats', () => {
    expect(validateContact({ ...valid, phone: '+963 41 123 4567' })).toEqual({})
  })
})

describe('isSpam', () => {
  it('flags a filled honeypot', () => {
    expect(isSpam({ website: 'http://spam' })).toBe(true)
    expect(isSpam({ website: '' })).toBe(false)
  })
})
