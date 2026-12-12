# Namar: design brief v2 (redesign)

Status: **awaiting approval**. Replaces `design-brief.md`, which is kept for history. No code has changed yet.
Visual board: [brief-v2/board.png](brief-v2/board.png) · type options: [brief-v2/type-options.png](brief-v2/type-options.png)

## 0. What went wrong in v1, and why

| Feedback | Root cause | v2 answer |
|---|---|---|
| Plain, dated | Flat single-colour bands, no depth, a generic sans, uniform section rhythm | Layered surfaces, a distinctive display face, asymmetric sections, bento layout, real motion |
| Horizontal scroll | **Measured:** every Arabic page had `scrollWidth = clientWidth + 96px` on the dev server only. The element responsible was `<devframes-onboard>`, injected by Nuxt DevTools (`@nuxt/devtools-onboard`), and it positions itself physically in RTL. The production build measured 0px overflow on 11 pages × 6 widths × 2 themes. | DevTools becomes opt-in (`NUXT_DEVTOOLS=1`). A new `npm run check:overflow` gate covers both LTR and RTL. Decorative layers go into clipped wrappers, and a lint check blocks physical properties. |
| Too much navy | Navy was the page surface; blue was used for text, buttons and accents | 60/30/10: warm paper, brand-tinted mist, and blue limited to about 10% |
| No motion | None was implemented | A native motion system with tokens (section 5) |
| Unbalanced hero | Text on one side, empty space on the other, CTAs at opposite corners, and a chamfered button | Two-column hero with a purposeful visual and side-by-side CTAs; the chamfer is removed (section 4) |

## 1. Colour: 60/30/10

All text pairs below were checked with culori: **32 of 32 pass WCAG AA** (text 4.5:1, UI 3:1).

**Light (default)**

| Role | Token | Value | Use | Contrast |
|---|---|---|---|---|
| 60%: surface | `--paper` | `#f7f7f4` | Page background. A warm off-white that keeps the navy from feeling cold. | – |
| raised | `--card` | `#ffffff` | Cards and inputs. They lift from paper by value, so no heavy shadows are needed. | – |
| 30%: tint | `--mist` / `--mist-2` | `#eceff4` / `#e2e7ef` | Alternate sections and bento tiles. Cool and brand-tinted, so it carries the brand hue without being blue. | – |
| hairline | `--hair` / `--hair-strong` | `#d9dee6` / `#7a8494` | 1px borders; `--hair-strong` is for input borders | 3.8:1 on card |
| text | `--ink` / `--ink-2` / `--ink-3` | `#11151c` / `#3d4552` / `#5b6472` | Body text, secondary text, muted text. Text is **never brand blue**. | 17.1 / 9.0 / 5.6 |
| 10%: brand | `--navy` | `#003b85` (logo) | Primary buttons and one contained CTA card | white on it 10.7 |
| | `--link` | `#0b5cc2` | Links and small labels | 5.9 on paper |
| | `--electric` | `#168cff` (logo) | Graphics, the hero arc, the focus ring, progress bars. Not used for text. | 3.1 (UI) |
| warm accent | `--amber` / `--amber-soft` / `--amber-ink` | `#f2a93b` / `#fdf0da` / `#9a5a00` | **About 3% of the page:** status dots, the "Matched" chip dot, stat underline, the candidate tile | ink on it 9.2 |

**Why amber and not coral:** amber is the complement of the logo's blue, so the two pair naturally. Coral sits close to the over-used "AI terracotta" accent. Amber also reads as "positive outcome", which suits the "Matched" status. Coral was checked as well and passes too (see the board) if you prefer it.

**Section rhythm on Home:** paper → paper (logo wall) → **mist** (bento) → paper (stats) → **ink band** (process, the one dark feature) → paper (jobs) → **mist** (testimonials) → paper (FAQ) → paper with a contained navy CTA card → paper footer.

**Dark feature band and dark theme: ink, not navy**

| Token | Value | Note |
|---|---|---|
| `--band` | `#0d1420` | The one dark section in light mode. Text `#eef2f7` (16.4), muted `#a8b3c4` (8.7). |
| dark `--paper` / `--card` / `--raised` | `#0f1217` / `#161a21` / `#1d222b` | Neutral charcoal with a very slight cool tint, not saturated navy |
| dark text / muted | `#eceff3` / `#a3acb9` | 16.3 / 8.2 |
| dark primary | `#5aa2ff`, with ink text on it | 7.2. Navy on charcoal fails contrast, so the button lightens to a brighter blue and its text turns dark. |
| dark link / amber | `#7fb8ff` / `#f2b65a` | 9.1 / 10.4 |

Hex values live **only** in `tokens.css`, as before; `check:colors` keeps guarding this. `theme-color` meta becomes `#f7f7f4` in light mode and `#0f1217` in dark mode, using the `media` attribute.

## 2. Type

**Recommended pair (A):**
- **Bricolage Grotesque** (Latin display, variable, OFL). It is a grotesque with ink traps and optical sizing, so it reads confident without shouting, and it is less common than Inter, Manrope or Plus Jakarta.
- **Readex Pro** (Arabic display, OFL). Its rounded-geometric Kufi construction shares Bricolage's open apertures, so the Arabic and English headlines feel like siblings.
- **IBM Plex Sans Arabic** (text in both scripts, kept from v1). It has excellent Arabic legibility at small sizes and a matching Latin.

How the pairing works:
- **One stack serves both scripts:** `--font-display: 'Bricolage Grotesque', 'Readex Pro', …`. Bricolage has no Arabic glyphs, so Arabic falls through to Readex automatically, and Latin words such as "Namar" inside Arabic headlines stay in Bricolage. No per-locale font switching is needed.
- **Scale** (fluid `clamp()`, roughly a major third):
  - display `clamp(2.5rem, 1.5rem + 4.2vw, 4.5rem)`
  - h2 `clamp(1.875rem, 1.3rem + 2.2vw, 3rem)`
  - h3 `clamp(1.25rem, 1.1rem + .6vw, 1.5rem)`
  - body `1.0625rem`
  - small `.875rem`
- **Line-height:** headings 1.02–1.1 for Latin and **1.25 for Arabic** (`:lang(ar)`), because Arabic ascenders and descenders clip at Latin line-heights. Body text uses 1.6.
- **Tracking:** −2.5% on Latin display; **0 on Arabic**, because tracking breaks joined letterforms.
- **Line length:** max 65ch for body text, and headlines are capped with `max-inline-size: 14ch`.
- **Labels:** no ALL-CAPS eyebrows. Each section head is a heading plus one line of supporting text.
- **Fonts:** self-hosted by @nuxt/fonts, subset to Arabic plus Latin. The budget is about 230 KB (v1 was 211 KB). Alexandria is dropped.

**Alternatives** (see [type-options.png](brief-v2/type-options.png)):
- **C:** Instrument Serif with Noto Kufi Arabic. More editorial, but the Arabic weight mismatches the Latin.
- **D:** Kufam in both scripts. It has character, but it is too stylised for body-adjacent sizes.

## 3. Layout system

- **Container:** `max-inline-size: 76rem` with a gutter of `clamp(1rem, 4vw, 2.5rem)` on the inline sides. A `.bleed` wrapper (max 90rem) is used for bands.
- **Grid:** 12 columns, gap `clamp(1rem, 2vw, 1.5rem)`. Below 768px it collapses to 4 columns.
- **Section spacing:** `--space-section: clamp(4rem, 2.5rem + 6vw, 8rem)`, plus a half step for related sections.
- **Radius hierarchy** (deliberately not one radius everywhere):
  - `--r-xs 6` for chips' inner parts
  - `--r-sm 10` for inputs
  - `--r-md 12` for buttons
  - `--r-lg 20` for cards
  - `--r-xl 28` for bento tiles and the CTA card
  - `--r-pill` for status chips
- **Depth:**
  - Three shadow levels, each with a 1px contact layer, a soft ink blur and a faint navy blur. Example for level 2: `0 1px 1px ink/4%, 0 8px 24px -8px ink/14%, 0 24px 48px -24px navy/22%`.
  - 1px hairlines.
  - A mesh glow made of radial gradients in electric-50 and amber-soft, in the hero and the CTA only.
  - SVG grain (`feTurbulence`) at about 3% opacity, in the hero and the ink band only.
  - Glass (`backdrop-filter`) only on the sticky header after scrolling, where it helps legibility.
- **Logical properties throughout:** `margin-inline`, `inset-inline-start`, `text-align: start`, and so on. A new lint script, `check:logical`, fails on `left:`, `right:`, `margin-left`, `padding-right`, `text-align: left/right` and similar under `app/`. Physical properties are allowed only where a comment justifies them.
- **Decoration:** always inside `.deco { position: absolute; inset: 0; overflow: clip; pointer-events: none }` within its own section. Nothing decorative can widen the page.
- **Header:**
  - Sticky. Transparent at the top of the page.
  - After 8px of scroll it gains a paper fill at 72% alpha, a `blur(14px)` backdrop and a hairline bottom border. A sentinel element plus IntersectionObserver drives this, so there is no scroll listener.
  - Logo per surface: `logo-light.svg` on paper and `logo-dark.svg` in the dark theme and on the ink band. Both are rendered and toggled by the `.dark` class, so the logo never flashes the wrong version. Logo height goes up from 3.25rem to about 2.75–3rem, with a tighter crop so the wordmark reads.
- **Breakpoints tested:** 360, 390, 768, 1024, 1280, 1920.
  - The hero is two columns from 1024px.
  - Between 768 and 1023px the visual sits under the text at 80% width.
  - Below 768px the visual is a compact 300px-tall version.

## 4. Hero

![hero](brief-v2/board.png) (panel 6)

```
desktop (LTR; RTL is mirrored with logical properties, and the arc is flipped with scale(-1,1))
┌───────────────────────────────────────────────────────────────────────┐
│ [logo]                         Services  Jobs  About  Contact │ عربي ◐ │ sticky
├───────────────────────────────────┬───────────────────────────────────┤
│                                   │   ┌──────────────┐   ░░ N shape  │
│  The right people,                │   │◉ Senior acct.│   ░░ (mist    │
│  matched with care.               │   │ ███████░ 86% │   ░░ gradient)│
│                                   │   └──────╮───────┘               │
│  Namar connects companies with    │          ╰──── arc ────╮         │
│  proven candidates, and backs     │                  ┌─────┴───────┐ │
│  them with consulting and         │                  │Ops manager  │ │
│  business correspondence.         │                  │Tartous · FT │ │
│                                   │                  └─────────────┘ │
│  [Hire talent →] [Find a job]     │       (● Matched · interview)    │
│  ● Based in Tartous. Hiring       │                                   │
│    locally and internationally.   │                                   │
└───────────────────────────────────┴───────────────────────────────────┘
grid: text spans 6 columns, visual spans 6 columns, aligned to centre; min-block-size: min(88svh, 760px)
```

- **The memorable element:** the logo's swoosh becomes an **arc that physically links a candidate card to a job card**, and the "Matched" chip sits where it lands. The brand shape is doing Namar's actual job. The N is redrawn from the logo geometry as a large mist-to-transparent block behind the cards. It is not the full logo, and it gives depth without adding noise.
- **CTAs:** side by side; they wrap below 360px. Primary is "Hire talent" (employers come first, as decided in the grill); secondary is "Find a job".
- **Copy:** placeholder copy for review; the Arabic needs native review. Nothing in the hero states an invented fact. The cards are clearly illustrative UI: no real names, and the percentage is a design element. They are hidden from assistive tech with `aria-hidden`, and an `aria-label` on the figure describes them.
- **Buttons:**
  - Sizes: `md` and `lg`.
  - Variants: primary (navy), secondary (card, hairline, ink), ghost (link).
  - Radius: `--r-md`. The chamfer is removed.
  - States: hover lifts by −2px and steps the shadow up, and the arrow shifts 3px (mirrored in RTL). Active presses down with `scale(.98)`. Focus shows a 2px electric outline at 3px offset. Disabled sits at 50% opacity.

## 5. Motion plan (native, no library)

**Why no motion-v or GSAP:** every effect below can be built with CSS transitions and keyframes, IntersectionObserver, CSS scroll-driven animations and View Transitions. I checked current MDN docs via context7 for `animation-timeline: view()` and `animation-range`, `document.startViewTransition` with `types`, and IntersectionObserver `threshold`/`rootMargin`. Nuxt's built-in `experimental.viewTransition` covers page transitions (Nuxt docs, also via context7). A library would add 20–70 KB to a static brochure site with no capability gain.

**Tokens** (in `tokens.css`, next to the colours):

| Token | Value | Used for |
|---|---|---|
| `--dur-1` | 150ms | Micro-interactions |
| `--dur-2` | 240ms | Hover and state changes |
| `--dur-3` | 400ms | Reveals |
| `--dur-4` | 600ms | Hero entrance, line draw, counters |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | – |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | – |
| `--rise` | 16px | – |
| `--lift` | 2px | – |
| `--float` | 6px | – |
| `--stagger` | 70ms | – |

**Rules:**
- Animate only `transform` and `opacity`.
- **Two deliberate exceptions:**
  - Ambient loops (card float at 6s, logo marquee at about 40s) are longer than 600ms because they are continuous, not transitions.
  - Stat counters change text content, using tabular figures in a fixed-width box, so there is no reflow.

| Moment | How | Reduced motion | No JS |
|---|---|---|---|
| Hero entrance | Pure CSS keyframes on load: text lines, then CTAs, then cards, staggered by `--i × --stagger` | Fade only, no stagger | Runs anyway (CSS) |
| Hero cards float and parallax | Float: keyframes translateY ±6px, out of phase per card. Parallax: `@supports (animation-timeline: scroll())` translates the cards at different rates as the hero scrolls out. | Off | Static |
| Section reveal (fade and rise, cards staggered) | A client plugin adds `.motion` to `<html>`. Only then do `[data-reveal]` elements start hidden. IntersectionObserver (`threshold .15`, `rootMargin 0 0 -10%`) adds `.is-in`. | Fade only (opacity), no rise, no stagger | **Always visible**: the hidden state exists only under `.motion` |
| Stat counters | IntersectionObserver, then rAF count-up over 600ms. The SSR HTML contains the final value. | The final value is shown | The final value is shown |
| Timeline line draw | A line element scaled from 0 to 1 along the inline axis (origin flips in RTL). Uses `animation-timeline: view()` where supported, otherwise IntersectionObserver plus a transition. | Shown full | Shown full |
| Logo-wall marquee | A duplicated track with a translateX keyframe, inside an `overflow: clip` wrapper. Direction reverses in RTL. Pauses on hover or focus. The duplicate is `aria-hidden`. | **Static wrapped grid** | Static |
| Button | Lift plus arrow shift | Colour change only | – |
| Card / bento hover | translateY(−4px). The shadow upgrade fades a pseudo-element's opacity. Tilt is at most 3deg, only with `(pointer: fine)`. | Shadow only, no tilt | – |
| Nav underline | Pseudo-element scaleX 0→1 from the inline-start | Instant | – |
| Mobile menu | The `<dialog>` slides in from the inline-end edge, and the backdrop fades | Fade | Opens without animation |
| Theme toggle | Sun and moon icons cross-rotate and scale | Crossfade | – |
| Language switch and page navigation | Nuxt `experimental.viewTransition`: a 240ms root crossfade. Handles the LTR↔RTL flip cleanly. | `::view-transition-group(*) { animation: none }` | Normal navigation |
| FAQ | Native `<details name="faq">` (exclusive accordion). The content fades and rises; the chevron rotates. No height animation. | Instant | Works natively |

## 6. Home section map

| # | Section | Surface | Layout | Content source |
|---|---|---|---|---|
| 1 | Hero | paper + mesh + grain | 6/6 | i18n |
| 2 | Logo wall | paper, hairlines above and below | Marquee of 8 neutral "Your logo" slots, plus a **Placeholder** badge | `content/*/clients.yml` (`placeholder: true`) |
| 3 | Services bento | mist | 12 columns. **Recruitment** is 7 columns × 2 rows, with a mini pipeline illustration. **Consulting** is 5 × 1. **Correspondence** is 5 × 1. A **For candidates** tile (amber-soft) is 12 columns wide on tablet and folds into row 3 on desktop. | `services/*.yml` (existing) |
| 4 | Stats strip | paper | 4 counters with amber underline ticks and a **Placeholder** badge (no number presented as fact) | `content/*/stats.yml` (`placeholder: true`) |
| 5 | Process timeline | **ink band** + grain | 4 numbered steps (it really is a sequence); a horizontal line draws in on desktop, vertical on mobile | i18n (existing how-it-works) |
| 6 | Featured jobs | paper | Asymmetric: sticky heading and a "See all jobs" link in 4 columns; 3 job cards in 8 columns | jobs collection |
| 7 | Testimonials | mist | 1 large quote spanning 7 columns, plus 2 stacked quotes spanning 5 columns, with a **Placeholder** badge | `testimonials.yml` (existing) |
| 8 | FAQ | paper | Heading and contact nudge in 5 columns; accordion in 7 columns | `content/*/faq.yml` (new; questions drafted by me, marked for review) |
| 9 | Final CTA | paper, holding a contained **navy card** (`--r-xl`) with a mesh glow and the arc motif | Headline plus two CTAs side by side | i18n |
| 10 | Footer | paper, hairline top | 12-column: brand, columns, contact | app.config |

Navy coverage on Home is the primary buttons plus the CTA card, about 6–8% of the area, which keeps it inside the 10% share.

**Other pages:**
- **Services:** intro, then detail bento, then the process band, then the CTA.
- **About:** intro split with an N/arc illustration, story, values as a bento, team (placeholder), then the CTA.
- **Jobs:** sticky filter bar under the header (glass), and a card grid in 3, 2 or 1 columns.
- **Job detail:** a 7/5 split with a sticky apply card.
- **Contact:** a 5/7 split of details and form.
- **Legal:** a 65ch reading column with a sticky table of contents from 1024px. The draft banner stays.
- **404:** an arc that does not connect, plus "This page doesn't exist".

## 7. Photos

**SVG only for launch.** Every visual is built from the logo geometry and UI cards, so no stock photos are used. Optional later, if you want real photography:
- Team portraits for About: 4:5, at least 1200px, natural light, matching backgrounds.
- One photo of the Tartous office or exterior: 16:9, at least 2400px.

## 8. Verification gates (run before any "done")

- `npm run lint` (now includes `check:logical`)
- `npm run typecheck`
- `npm test`
- `npm run check:colors`
- `npm run check:overflow` (new):
  - Serves `.output/public` on `127.0.0.1` and visits **every prerendered route**, ar (RTL) and en (LTR), at 360, 390, 768, 1024, 1280 and 1920, in light and dark.
  - Waits for motion to settle.
  - Lists every element whose rect extends past `clientWidth` or before 0, with its selector, and exits 1 if there are any.
  - Uses `playwright-core` with the installed Chrome (`channel: 'chrome'`), so there is no browser download.
- `nuxt generate`
- axe on all pages × themes × 360/1280
- Lighthouse, mobile and desktop
- Screenshots at 390, 768 and 1440 × light/dark × LTR/RTL, critiqued before moving on
- Final pass: skills-for-real-engineers code review

## 9. Build order after approval

1. **Tokens, DevTools opt-in, `check:overflow`, `check:logical`.** Commit.
2. **Layout primitives, header and buttons.** Commit.
3. **Hero.** Screenshot matrix and critique, iterating until it holds up. Commit.
4. **Home sections 2–10 and motion.** Commit per group.
5. **Remaining pages** restyled onto the new system. Commit.
6. **Full gates, review pass, fixes.** Commit. Then report.

## 10. Deviations from this brief (recorded after the review pass)

| Brief said | Built | Why |
|---|---|---|
| Services page: intro → detail bento → process band → CTA | Intro with jump-link pills, then one section per service (alternating paper and mist), each with its own process steps, then the CTA card | Each service has a different 4-step process; a single shared band would repeat the recruitment steps that Home already shows. Each page keeps at most one dark band (Home: process, About: mission). |
| Contact: 5/7 split, details then form | Form first in 7 columns, details sticky in columns 9–12 | The form is the page's task, so it leads in reading order and on mobile. The details stay one glance away. |
| Focus: 2px **electric** outline | 2px **link blue** (`#0b5cc2`) outline, 3px offset | Electric `#168cff` is only 3.1:1 on paper and drops below 3:1 on mist, which fails WCAG 2.2 focus contrast. Link blue is 5.5:1 or better on every light surface. |
| `content/*/clients.yml` and `content/*/stats.yml` | One `content/*/home.yml` holding `clients`, `stats` and `faq`, each with its own `placeholder` flag | One file per page's content blocks; the schema validates all three. |
| Card hover: shadow "steps up" by transition | Every shadow step fades a pseudo-element's opacity; colour and border changes are instant | Keeps the "transform and opacity only" rule without exceptions beyond the two ambient loops. |
