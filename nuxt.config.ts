// https://nuxt.com/docs/api/configuration/nuxt-config
const SITE_URL = process.env.NUXT_SITE_URL ?? 'https://namar-consulting.com'

export default defineNuxtConfig({
  // @nuxtjs/sitemap must be registered before @nuxt/content.
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxtjs/color-mode',
    'nuxt-schema-org',
  ],

  devtools: { enabled: true },

  app: {
    head: {
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        // Browser UI colour; must be a literal. Mirrors --brand-navy-deep in tokens.css.
        { name: 'theme-color', content: '#00152f' },
      ],
    },
  },

  css: [
    '~/assets/css/reset.css',
    '~/assets/css/tokens.css',
    '~/assets/css/base.css',
    '~/assets/css/layout.css',
  ],

  site: {
    url: SITE_URL,
    name: 'Namar',
  },

  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'namar-color-mode',
  },

  content: {
    experimental: { sqliteConnector: 'native' },
    renderer: { anchorLinks: false },
  },

  runtimeConfig: {
    public: {
      // Contact form transport: 'web3forms' | 'mailto'. See app/utils/contactTransport.ts.
      contactTransport: 'web3forms',
      // [PLACEHOLDER] Web3Forms access key. Public by design; set via NUXT_PUBLIC_WEB3FORMS_KEY.
      web3formsKey: '',
    },
  },

  compatibilityDate: '2026-12-01',

  nitro: {
    // Emit .br/.gz siblings; deploy/server.cjs serves them to clients that accept them.
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en', '/not-found', '/en/not-found', '/sitemap.xml'],
      failOnError: true,
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  eslint: {
    config: { stylistic: true },
  },

  fonts: {
    defaults: {
      subsets: ['arabic', 'latin'],
    },
    families: [
      { name: 'Alexandria', provider: 'google', weights: ['600 800'] },
      { name: 'IBM Plex Sans Arabic', provider: 'google', weights: [400, 500, 600] },
    ],
  },

  i18n: {
    baseUrl: SITE_URL,
    defaultLocale: 'ar',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'ar', language: 'ar-SY', name: 'العربية', dir: 'rtl', file: 'ar.json' },
      { code: 'en', language: 'en', name: 'English', dir: 'ltr', file: 'en.json' },
    ],
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Namar',
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo-light.svg`,
      address: { addressLocality: 'Tartous', addressCountry: 'SY' },
    },
  },

  sitemap: {
    exclude: ['/200', '/404', '/not-found', '/en/not-found'],
  },
})
