/**
 * Site-wide facts. Everything marked [PLACEHOLDER] must be replaced before launch.
 * Translatable text lives in i18n/locales; this file holds language-neutral values only.
 */
export default defineAppConfig({
  contact: {
    /** [PLACEHOLDER] */
    email: 'hello@namar-consulting.com',
    /** [PLACEHOLDER] E.164 format, used for tel: links. */
    phone: '+963000000000',
    /** [PLACEHOLDER] Human-readable phone. */
    phoneDisplay: '+963 00 000 0000',
    /** [PLACEHOLDER] WhatsApp number, digits only with country code. */
    whatsapp: '963000000000',
    /** True until real contact details replace the values above. */
    placeholder: true,
  },
  address: {
    locality: 'Tartous',
    country: 'SY',
  },
  social: {
    /** [PLACEHOLDER] */
    linkedin: 'https://www.linkedin.com/company/namar-placeholder',
    /** [PLACEHOLDER] */
    facebook: 'https://www.facebook.com/namar-placeholder',
  },
})
