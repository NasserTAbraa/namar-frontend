# Deploying the Namar website (cPanel)

The site is fully static. `npm run generate` writes everything to `.output/public/`. Nothing runs on the server except a file server.

## 1. Build

Requires Node 24 (or ^22.22.3) on the machine that builds.

```bash
npm ci
npm run generate
```

Optional environment variables at build time:

| Variable | Default | Purpose |
|---|---|---|
| `NUXT_SITE_URL` | `https://namar-consulting.com` | Canonical URLs, sitemap, hreflang, Open Graph |
| `NUXT_PUBLIC_WEB3FORMS_KEY` | empty | Web3Forms access key for the contact form |
| `NUXT_PUBLIC_CONTACT_TRANSPORT` | `web3forms` | `web3forms` or `mailto` |

> Values are baked into the static files, so set them **before** `npm run generate`, not on the server.

## 2a. Option A: cPanel "Setup Node.js App"

1. In cPanel, open **Setup Node.js App** → **Create Application**.
   - Node.js version: any 18+ (the server has no dependencies)
   - Application root: e.g. `namar`
   - Application URL: your domain
   - Application startup file: `server.cjs`
2. Upload to the application root:
   - `deploy/server.cjs` → `namar/server.cjs`
   - the **contents** of `.output/public/` → `namar/public/`
3. Click **Restart**. cPanel sets `PORT` automatically.

No `npm install` is needed on the server.

## 2b. Option B: plain Apache (no Node needed)

Upload the **contents** of `.output/public/` (including the hidden `.htaccess`) to `public_html/`. The `.htaccess` handles clean URLs, the 404 page, security headers and caching. Uncomment the HTTPS redirect in it once SSL is active.

## 3. After deploying

- Open `/`, `/en`, a job page and a missing page (should show the styled 404).
- Send a test message from `/contact` **from a Syrian connection** to confirm Web3Forms accepts it. If it is blocked, switch to `mailto` (see README) and rebuild.
- Submit `https://namar-consulting.com/sitemap_index.xml` in Google Search Console.

## Updating content

Edit files in `content/` or `i18n/locales/`, then rebuild and re-upload `.output/public/`. Jobs whose `validThrough` date has passed are dropped at build time, so rebuild when a vacancy closes.
