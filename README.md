# Namar website

Bilingual (Arabic default, English at `/en`) static website for Namar: recruitment, business consulting and business correspondence. Built with Nuxt 4, Nuxt Content and @nuxtjs/i18n. No backend.

- Design decisions: [docs/design-brief.md](docs/design-brief.md)
- Deployment (cPanel): [docs/deploy.md](docs/deploy.md)

## Develop

Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:3000
npm run generate     # static site in .output/public
npm run preview      # serve .output/public like production
```

Checks (all must pass before deploying):

```bash
npm run lint
npm run typecheck
npm test             # unit tests + ar/en content parity
npm run check:colors # no colour literals outside app/assets/css/tokens.css
```

## Where things live

| What | Where |
|---|---|
| Jobs (one file per language, same file name) | `content/ar/jobs/*.md`, `content/en/jobs/*.md` |
| Services | `content/{ar,en}/services/*.yml` |
| About page copy, team, testimonials | `content/{ar,en}/about.yml`, `team.yml`, `testimonials.yml` |
| Privacy policy, terms | `content/{ar,en}/legal/*.md` |
| Interface text (nav, buttons, page copy) | `i18n/locales/{ar,en}.json` |
| Email, phone, WhatsApp, social links | `app/app.config.ts` |
| Colours, type, spacing | `app/assets/css/tokens.css` |
| Logos, favicons, OG image | `public/brand/`, `public/` (regenerate with `npm run brand`) |

### Adding a job

1. Copy an existing job to `content/en/jobs/<slug>.md` **and** `content/ar/jobs/<slug>.md`.
2. Translate `title`, `description`, `location` and the body. Keep `department`, `type`, `remote`, `country`, dates, `featured` and `placeholder` identical in both files; `npm test` fails otherwise.
3. Set `placeholder: false` for real vacancies (removes the "Sample content" badge).
4. `salary` is optional; leave it out to show "Salary negotiable".

## Placeholders to replace before launch

Search the repo for `[PLACEHOLDER]` and `[DRAFT`:

- **Contact details** in `app/app.config.ts` (email, phone, WhatsApp, LinkedIn, Facebook), then set `contact.placeholder: false`.
- **Web3Forms key**: `NUXT_PUBLIC_WEB3FORMS_KEY` at build time.
- **Jobs**: all six are samples (`placeholder: true`).
- **Testimonials and team**: sample entries; set `placeholder: false` once real.
- **Service copy and About copy** (`about.yml`, `placeholder: true`): first drafts; the About story is invented and must be replaced.
- **All Arabic text**: first draft, needs native review.
- **Legal pages**: drafts; must be reviewed by a qualified lawyer (bracketed items need your input). Set `draft: false` to remove the on-page notice.

## Contact form transport

`app/composables/useContactForm.ts` sends through a `ContactTransport` chosen by `runtimeConfig.public.contactTransport`:

- `web3forms` (default): posts to Web3Forms with the public access key.
- `mailto`: opens the visitor's mail app with the message pre-filled.

To add another provider, implement `ContactTransport` in `app/utils/contactTransport.ts` and select it in `createTransport()`.

## Logo

`logo.svg` (master) and `namar-web-logo.png` are the original files and are never modified. Cleaned variants in `public/brand/` were made from `logo.svg` with the wordmark outlined in Archivo Black (SIL OFL). A designer-made vector master is still recommended.
