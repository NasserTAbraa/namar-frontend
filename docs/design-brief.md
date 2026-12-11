# Namar: design brief and implementation plan

Status: **approved 2026-12-12, implemented.** See "Deviations" at the end.

## 1. Concept

**Subject:** Namar (نمار), Tartous, Syria. Recruitment for international employers and candidates, plus business consulting and business correspondence.
**Primary job of the site:** get an employer to say "here's who we need". Candidates come a close second.
**Personality:** confident, precise and warm. Short sentences in plain words. A firm that does the legwork, not a job board.

**Idea: "the crossing".** In the logo, a silver swoosh cuts across the navy **N**, two forms meeting at one point. That's exactly what Namar does: it brings a company and a person to the same point. The site uses that one curve as its signature element and leaves everything else quiet.

- **Hero:** a deep navy band (`#00152f`, the logo's darkest stop). The headline sits on the start side (right in Arabic). A single silver curve, redrawn from the logo's swoosh path, sweeps across the band from the "employers" side to the "candidates" side. On first load it draws once, over about 900ms. That's the site's only automatic motion.
- **Everything else:** calm light surfaces, a strong type hierarchy, and generous whitespace. No gradient washes, no glassmorphism, no stock photography.
- **Secondary motif, used sparingly:** a bevel. The logo's N has cut corners, so primary buttons and the active job card get one chamfered corner (an 8px cut on the inline‑end top corner, mirrored automatically in RTL). Nothing else is bevelled.

## 2. Logo usage

Master: `logo.svg`. It is never modified. Working copies go in `app/assets/brand/` and `public/`:

| Asset | What changes from the master |
|---|---|
| `logo-light.svg` | The "NAMAR" text is converted to vector outlines using **Archivo Black** (SIL OFL, close to Arial 900), with the same letter‑spacing. The `feGaussianBlur` shadow filters are removed (heavy, and muddy at small sizes). Gradients are kept. Used in the header and footer on light theme. |
| `logo-dark.svg` | Same geometry. The N gradient shifts lighter (`#168cff` → `#3796ff`), the wordmark fill becomes `#f6f9fd` with a `#168cff` edge, and the silver is kept. Used on dark theme and on the navy hero band. |
| `mark.svg` | The N emblem with the swoosh only, flattened to 2 tones (navy and silver), with no wordmark. Used for the favicon. |
| `favicon.ico` (32 + 16), `icon.svg`, `apple-touch-icon.png` (180, on a `#00152f` tile), `icon-192/512.png` | Rendered from `mark.svg` using sharp. |
| `og-image.png` (1200×630) | `logo-dark` on `#00152f` with the swoosh. One image shared by both languages. |

Alt text: `"Namar"` in English, `"نمار"` in Arabic. When the logo is the home link, it's `"Namar, home"` / `"نمار، الصفحة الرئيسية"`.

> Recommendation (still stands): ask a designer for a true vector master. The current SVG is an approximation of the 3D PNG, not the same artwork.

## 3. Palette (from `logo.svg`)

### Brand colours, exactly as in the logo
| Token | HEX | Source in the logo | Use |
|---|---|---|---|
| `--brand-navy-deep` | `#00152f` | blue/letters gradient, darkest stop | hero band, dark‑theme background, footer |
| `--brand-navy` | `#003b85` | blue gradient, 35% stop | primary text accents, links (10.7:1 on white) |
| `--brand-blue` | `#168cff` | N stroke and highlight | **decorative only on light**, text on navy only |
| `--brand-blue-2` | `#087bdb` | wordmark stroke | decorative only |
| `--brand-silver` | `#aeb8c4` | swoosh | decorative only on light; text allowed on navy (9.1:1) |
| `--brand-steel` | `#65717e` | swoosh outline | hairlines and decorative strokes |

### Derived scales (OKLCH, same hue as the logo; 700 and 900 snapped to the exact logo values)
- **navy:** 50 `#eff6ff` · 100 `#dce9fc` · 200 `#bbd3f5` · 300 `#8eb3e9` · 400 `#6193dc` · 500 `#3d74c3` · 600 `#2359a5` · 700 `#003b85` · 800 `#00285f` · 900 `#00152f`
- **blue (accent):** 50 `#eff6ff` · 100 `#d9eaff` · 200 `#b2d4ff` · 300 `#77b5ff` · 400 `#3796ff` · 500 `#007fed` · 600 `#0068c4` · 700 `#004280` · 800 `#002b57` · 900 `#001632`
- **neutral (tinted with the navy hue, not pure grey):** 0 `#fdffff` · 50 `#f6f9fd` · 100 `#eef0f4` · 200 `#dfe1e5` · 300 `#c0c8d3` · 400 `#989faa` · 500 `#717882` · 600 `#555b65` · 700 `#3c434c` · 800 `#232932` · 900 `#11161e`

### Brand colours that fail as text or controls, and what replaces them
| Brand colour | Problem | Accessible variant |
|---|---|---|
| `#168cff` | 3.37:1 on white, fails body text (4.5) | `--blue-600 #0068c4` (5.54:1) for accent text and focus rings on light |
| `#087bdb` | 4.32:1 on white, fails body text | same, `#0068c4` |
| `#aeb8c4` silver | 2.01:1 on white, fails text and UI | decorative only; on light use `#555b65` for muted text |
| `neutral-400 #989faa` as input border | 2.66:1, fails the 3:1 UI rule | input borders use `neutral-500 #717882` (4.46:1) |

### Semantic tokens and checked pairs
| Token | Light | Dark | Light ratio | Dark ratio |
|---|---|---|---|---|
| `--color-bg` | `#fdffff` | `#00152f` | – | – |
| `--color-surface` | `#f6f9fd` | `#0a2344` | – | – |
| `--color-surface-raised` | `#ffffff` | `#11305a` | – | – |
| `--color-text` | `#11161e` | `#f6f9fd` | 18.1 | 17.3 |
| `--color-text-muted` | `#555b65` | `#a9b4c4` | 6.8 (6.5 on surface) | 8.7 (6.3 on raised) |
| `--color-link` / accent text | `#003b85` | `#77b5ff` | 10.7 | 8.6 (6.2 on raised) |
| `--color-primary` (button bg) | `#00285f`, white text | `#77b5ff`, `#00152f` text | 14.3 | 8.6 |
| `--color-primary-hover` | `#003b85` | `#b2d4ff` | 10.2 | >10 |
| `--color-border` (decorative dividers) | `#dfe1e5` | `#1d3a63` | decorative | decorative |
| `--color-border-strong` (inputs) | `#717882` | `#6b7d97` | 4.5 | 4.4 / 3.7 on surface |
| `--color-focus` (2px ring + 2px offset) | `#0068c4` | `#77b5ff` | 5.5 | 6.2+ |
| `--color-success` | `#1a7f4b` | `#4ccb8a` | 5.0 | 8.9 |
| `--color-warning` | `#8a5a00` | `#e6b450` | 5.9 | 9.6 |
| `--color-error` | `#c0262d` | `#ff8a8e` | 5.9 | 8.1 |

The dark theme uses the logo's own `#00152f` as its background instead of a generic near‑black, so dark mode still feels like Namar.

## 4. Typography

Both families cover Arabic and Latin, so the two languages look like one brand. Both are SIL OFL and are **self‑hosted at build time** through @nuxt/fonts, with no runtime Google requests (Google is often unreachable from Syria).

- **Display: Alexandria** (variable, 100–900). A geometric Kufi‑style Arabic with a wide, square Latin that echoes the NAMAR wordmark. Used for headings at 600–800 weight. The headline type is the main visual element of the hero.
- **Body: IBM Plex Sans Arabic** (400/500/600). A sober, very legible Naskh‑leaning sans whose Latin is Plex Sans. It contrasts clearly with Alexandria's geometry.

Rules:
- Arabic is never letter‑spaced (it breaks joining) and never set in all caps; Latin all caps is not used either.
- Body line‑height is 1.8 for Arabic and 1.6 for English.
- Body is 1.0625rem (17px), because Arabic needs a slightly larger x‑height.
- Scale is a 1.25 ratio, fluid via `clamp()`: 14 · 17 · 21 · 26 · 33 · 41 · 52 · 64 (hero, mobile 40).
- Line length is at most 70ch for prose.
- Digits are Western (`font-variant-numeric: lining-nums`).

## 5. Spacing, radius, grid

- **Spacing:** 4px base, tokens `--space-1..12` = 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128. Section rhythm is `clamp(64px, 10vw, 128px)`.
- **Radius hierarchy** (deliberately not one value everywhere): `--radius-sm` 4px (inputs, chips), `--radius-md` 10px (panels, job cards), `--radius-pill` 999px (filter chips only). Bands and full‑width sections have no radius. Primary buttons use the chamfer described above.
- **Grid:** 12 columns, max content width 1200px, fluid gutters `clamp(16px, 4vw, 40px)`, mobile first.
- **Breakpoints:** 360, 768, 1024, 1280 (plus 1600 for wide screens).
- **Alignment:** text aligns to the start edge (right in Arabic, left in English). Nothing is centred except the 404 page and the final CTA.
- **RTL:** CSS logical properties only (`margin-inline-start`, `inset-inline-end` and so on); there is no `left`/`right` in the CSS. Directional icons (arrows, chevrons) are mirrored with `:dir(rtl)`.

### Home page wireframe (Arabic shown; English mirrors it)
```
┌────────────────────── navy band #00152f ───────────────────────┐
│  [EN] [◐]   الخدمات  الوظائف  من نحن  تواصل      [NAMAR logo]  │
│                                                                │
│                      نجد الأشخاص الذين تحتاجهم شركتك.   (H1)    │
│              توظيف، استشارات أعمال، ومراسلات — من طرطوس للعالم.  │
│                     [ أخبرنا من تحتاج ◣ ]   [ تصفّح الوظائف ]    │
│   ╲___________ silver swoosh crosses the band ____________╱     │
│   للمرشحين  ← ─────────────────────────────────────── → للشركات │
└────────────────────────────────────────────────────────────────┘
  How it works: two columns, Employers | Candidates, as real numbered steps (1–3)
  Services: 3 rows (not identical cards), each with a short "who it's for" line
  Featured jobs: 3 job cards + "all jobs" link
  Trust: [PLACEHOLDER] quotes, visibly labelled as sample content
  Final CTA: centred, short, one button
```

## 6. Motion

- **One orchestrated moment:** the hero swoosh draws itself (SVG `stroke-dashoffset`, 900ms ease‑out), then fades to its resting silver.
- **Responsive motion only:** the mobile menu slides open (200ms), job filters update the result count with an `aria-live` announcement, and the form shows success and error states.
- **No** scroll‑triggered fade‑ups and no hover lifts on cards. Hover changes colour and border only.
- With `prefers-reduced-motion: reduce`, the swoosh renders already drawn and all transitions drop to 0ms.

## 7. Components

- **Header:** logo at the start edge, nav, a language switch (`EN` / `ع`) and a theme toggle (light/dark/system). Below 1024px the nav moves into a full‑height panel opened by a menu button that has `aria-expanded`, a focus trap and Escape to close. A skip link is the first focusable element.
- **Buttons:** primary (filled navy, chamfered), secondary (2px navy outline), and text link. Minimum target 44×44px. Focus is a 2px ring with a 2px offset.
- **Job card:** title (display font), meta row (location, type, department as text, no dot separators), salary or "Negotiable", posted date. The whole card is one link; the active/hover state shows a navy start‑edge border.
- **Filters:** a search input plus three `<select>`s (department, location, type), all with `<label>`s. The selection is kept in the URL query so filtered views can be shared and the back button works. Results are announced with `aria-live="polite"`.
- **Forms:** visible labels above the fields, hints, inline errors connected with `aria-describedby`, and an error summary at the top on submit. The honeypot field is visually hidden and hidden from assistive tech, with `tabindex=-1`.
- **Placeholder marking:** every placeholder lives in `content/` or `i18n/locales/` with a `placeholder: true` flag or a `[PLACEHOLDER]` prefix. Testimonials, team and contact details are visibly labelled "Sample content" on the page until replaced.

## 8. Styling approach: scoped CSS plus design tokens (no Tailwind)

Why:
1. RTL is first‑class. Logical properties in plain CSS are clearer than juggling `ms-`/`me-` utilities.
2. No extra dependency or build step.
3. Tokens live as CSS variables in one file (`app/assets/css/tokens.css`) with light and dark sets, so "no hex outside tokens" can be checked with a simple grep (it will be part of the verify step).
4. Vue scoped styles keep each component self‑contained.

Global CSS is limited to a reset, tokens, typography and a few layout primitives (`.container`, `.stack`, `.cluster`).

## 9. Implementation plan

### Modules (all current versions declare Nuxt 4 support; I'll check the docs before configuring each one)
| Module | Version | Why |
|---|---|---|
| `nuxt` | 4.7 | framework, `app/` structure |
| `@nuxtjs/i18n` | 10.x | Arabic default at `/`, English at `/en`, `hreflang`, RTL `dir` |
| `@nuxt/content` | 3.x | jobs, services, about and legal pages as typed collections; native Node `sqlite` connector (no native build on Windows or cPanel) |
| `@nuxt/fonts` | 1.x | self‑hosted Alexandria and Plex Sans Arabic |
| `@nuxtjs/color-mode` | 4.x | dark mode without a flash; follows the system, with a toggle |
| `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org` | current | sitemap with i18n alternates, robots.txt, JSON‑LD (Organization, JobPosting, BreadcrumbList). Installed individually instead of the full `@nuxtjs/seo` bundle (no OG‑image generator or link checker needed) |
| `@nuxt/eslint` | 1.x | lint |
| `vitest` (dev) | – | unit tests for pure logic: job filtering, form validation, content parity |
| **Not added:** `@nuxt/image` | – | no photos at launch, and SVG logos don't need it. Add it when real photos arrive. |

### Structure
```
app/
  assets/css/{reset,tokens,base,layout}.css
  assets/brand/            # cleaned logo SVGs (inlined components)
  components/
    site/{SiteHeader,SiteNav,MobileMenu,SiteFooter,LangSwitch,ThemeToggle,SkipLink}.vue
    home/{HeroCrossing,HowItWorks,ServicesPreview,FeaturedJobs,TrustPlaceholder,FinalCta}.vue
    jobs/{JobCard,JobFilters,JobMeta,ApplyCta}.vue
    contact/{ContactForm,FormField,ContactDetails}.vue
    ui/{BaseButton,PlaceholderBadge,ProseContent}.vue
  composables/{useJobs,useJobFilters,useContactForm,useSiteSeo}.ts
  utils/{jobFilter.ts,validateContact.ts,contactTransport.ts}
  layouts/default.vue
  pages/{index,about,services,contact,privacy,terms}.vue, jobs/{index,[slug]}.vue
  error.vue                 # custom 404
content/
  ar/{jobs/*.md, legal/{privacy,terms}.md, services.md, about.md}
  en/{same structure}
i18n/locales/{ar,en}.json   # UI strings only
content.config.ts           # collections and schemas (jobs_ar, jobs_en, pages_ar, pages_en)
public/                     # favicons, og-image, .htaccess
deploy/server.js            # tiny static server for cPanel's Node app (no deps)
tests/                      # vitest: filters, validation, ar/en job parity
```

### Content model: jobs
```yaml
title: string
department: enum (recruitment | finance | engineering | sales | operations | admin)
location: string           # "Tartous", "Remote", etc.
type: enum (full-time | part-time | contract | internship)
remote: boolean
salary: { min?, max?, currency: USD | SYP, period: month | year }  # optional; empty = "Negotiable"
posted: date
validThrough: date         # for JobPosting JSON-LD; expired jobs drop off the listing
placeholder: boolean       # true for all starter jobs
body: markdown             # description, responsibilities, requirements
```
Parity rule: a vitest test (also run as a pre‑generate check) fails the build if any slug exists in only one language.

### Contact transport
`useContactForm()` validates, checks the honeypot and calls a `ContactTransport` (`web3forms` or `mailto`) chosen by `runtimeConfig.public.contactTransport`. Swapping providers is a config change plus one adapter file. The Web3Forms access key sits in `runtimeConfig.public` (it is public by design), set as `[PLACEHOLDER]` until you provide it.

### Deployment (cPanel)
`nuxt generate` writes the site to `.output/public`. Two ways to serve it:
- (a) **cPanel Node app:** startup file `deploy/server.js`, a dependency‑free static server with clean URLs, the 404 page, cache headers for `/_nuxt/*` and security headers.
- (b) **Apache directly:** upload `.output/public` to `public_html` with the included `.htaccess`.

A short `docs/deploy.md` will cover both.

### Build order and commits
1. Scaffold, modules, lint/typecheck baseline.
2. Tokens, fonts, layout, header/footer, logo assets, favicons.
3. Home. 4. Services. 5. About. 6. Jobs (list, filters, detail, JSON‑LD). 7. Contact. 8. Legal. 9. 404.
10. SEO wiring: sitemap, robots, OG.
11. Verify: lint, typecheck, tests, generate, breakpoints, a11y and Lighthouse, hex grep.
12. Review pass and fixes.

Each step is one or more small commits.

## Deviations from the plan (during build)

- **robots.txt** is a static file in `public/` instead of `@nuxtjs/robots`. That module requires Node 22.22+/24.15+ at build time and adds nothing a static file cannot do here.
- **Jobs parity check** runs as an npm `pregenerate` hook (`tests/contentParity.test.ts`), so `npm run generate` fails if a job or service exists in only one language.
- **Language switch** reads the locale once per page (`useContentLocale`). Reactive keys made the outgoing page refetch and download Nuxt Content's SQLite WASM.
- **Static assets** are precompressed (`.br`/`.gz`) at build time and served by `deploy/server.cjs`.
