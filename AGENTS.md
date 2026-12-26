# AGENTS.md

Guidance for agents working on the HyperlandHQ marketing site. It covers the **engineering
and architecture** of the codebase and the **branding and voice** that new work must stay
consistent with.

## Stack and project layout

Vue 3 (`<script setup lang="ts">`) + Vue Router 4 + `@unhead/vue` + Vite 6 + TypeScript, styled with
**Tailwind CSS v4** (`@tailwindcss/vite`). There is no `tailwind.config.js` — design tokens live in
the `@theme` and `.dark` blocks of `index.css`. Add or change tokens there, not in a config file.

The layout is flat (no `src/`):

- **Entry and routing:** `index.html`, `main.ts`, `App.vue`, `router.ts`, `index.css`
- **Pages:** `pages/` — `Home`, `Products` (`/works`), `About`, `Contact`, `Privacy`, `Terms`,
  `CaptionHype`, `CaptionHypePrivacy`, `CaptionHypeTerms`, `NotFound` (all `.vue`)
- **Components:** `components/` — `Layout`, `Button`, `Logo`, `SEO`, `DecodeText`, `HeroPrompt`,
  `ScrollRevealText`, `ServiceArt` (`.vue`), plus `seo.ts`, `theme.ts`, `serviceArt.ts`; and
  `components/works/` for the Works ring
- **Data:** `data/works.ts` (shipped works on the homepage), `data/site.ts` (`BOOKING_URL`,
  `bookingLink`, `SITE_DESCRIPTION`)
- **Build and static files:** `scripts/prerender.ts`, `public/`

Good to know:

- The `@` alias points at the repo root (`vite.config.ts`, `tsconfig.json`). The dev server runs on
  port `3000` (`npm run dev`).
- `pages/Contact.vue` has no backend: the form opens a `mailto:support@hyperlandhq.com` draft.
- `types.ts` holds old `Product`/`Feature` interfaces that nothing uses. The live work type is in
  `data/works.ts`.
- **Deployment is on Netlify.** `public/_redirects` carries the legacy `/captionhype*` 301s and the
  `/* /index.html 200` fallback. `vercel.json` is a leftover and not used.

---

## Brand tokens

Defined in `index.css` under `@theme`, usable as Tailwind utilities
(`bg-primary`, `font-serif`, `rounded-lg`, …).

| Token | Value | Use |
|---|---|---|
| `--color-primary` | `#148B3B` | Brand green. Accent marks, dots, selection, links in body copy. |
| `--color-primary-hover` | `#0E632A` | Hover state for primary green. |
| `--color-brand-light` | `#FFFFFF` | Page ground. |
| `--color-brand-accent` | `#F5F5F5` | Light neutral fills. |
| `--color-logo` | `#113021` light, `#FAFAFA` dark | Wordmark colour (`text-logo`). |
| `--color-tint-sage/sand/mist/clay` | light `#E6EFE8` / `#F3EEE2` / `#E6EDF3` / `#F5E9E4`; dark `#14241A` / `#262117` / `#15202A` / `#2A1B16` | Service drawing panels only (`ServiceArt.vue`). |
| `--font-sans` | `'DM Sans', 'Inter', sans-serif` | Everything. Loaded in `index.html`. |
| `--font-serif` | `'Instrument Serif', serif` | CaptionHype pages only. |
| `--radius-lg/xl/2xl/3xl` | all `8px` | **Every radius token is 8px on purpose.** The brand reads as square-ish; do not reintroduce large pill radii on cards or sections. Small controls (dots, avatars) may still be `rounded-full`. |

### Logo

A dark green square (`#113021`) with a cream `>_` prompt (`#F1EDE2`) and the lowercase wordmark
"hyperlandhq". Use `components/Logo.vue`; the same drawing is in `public/favicon.svg`, and PNG
versions for phones and search are in `public/images/icons` (used by `index.html` and
`public/manifest.json`). Change all of them together. In sentences the name stays "HyperlandHQ".
These two colours are for the logo only.

### Light and dark

The whole site has a light (default) and dark theme, switched from the navbar.
`components/theme.ts` owns it: `provideTheme()` is called in `App.vue` and `useTheme()` reads it
through Vue `provide`/`inject`. It toggles a `dark` class on `<html>`, updates
`<meta name="theme-color">` (`#148B3B` light, `#000000` dark), saves the choice in
`localStorage` (`theme`), and spreads the new theme as a circle from the toggle with
`document.startViewTransition` (skipped under `prefers-reduced-motion`). The inline script in
`index.html` applies the saved theme before first paint.

Use the **semantic colour tokens** for anything that should follow the theme. Light values
are in `@theme`, dark values in the `.dark` block of `index.css`. Do not use raw
`neutral-*`, `bg-white` or `text-black` on themed surfaces.

| Token | Light | Dark | Use |
|---|---|---|---|
| `ground` | `#FFFFFF` | `#000000` | Page ground |
| `ground-warm` | `#FAFAF8` | `#0D0D0D` | Hero, statement, Works. Lets white cards read as raised |
| `ground-cool` | `#FAFAFA` | `#0D0D0D` | Services, Approach, FAQ, form fields |
| `surface` | `#FFFFFF` | `#1A1A1A` | Cards |
| `surface-muted` / `surface-strong` | `#F5F5F5` / `#E5E5E5` | `#1F1F1F` / `#2E2E2E` | Image placeholders, quiet buttons / their hover |
| `line-faint` / `line` / `line-strong` | `#FAFAFA` / `#F5F5F5` / `#E5E5E5` | `#1A1A1A` / `#2E2E2E` / `#525252` | Dividers, field borders |
| `ink` | `#171717` | `#FAFAFA` | Headings, primary text |
| `ink-body` / `ink-soft` | `#525252` / `#737373` | `#E0E0E0` / `#C8C8C8` | Body copy, descriptions |
| `ink-muted` | `#A3A3A3` | `#B0B0B0` | Eyebrows, micro-labels, muted state |
| `ink-faint` | `#D4D4D4` | `#707070` | Unrevealed statement text, rail dots |
| `inverse` / `inverse-hover` / `on-inverse` | `#171717` / `#262626` / `#FFFFFF` | `#FAFAFA` / `#D4D4D4` / `#171717` | Primary button and its text |

In dark mode, keep reading text at 7:1 contrast or better; `ink-faint` is for large or
decorative text only.

Stay dark in both themes, so they use fixed colours: the footer, the final CTA, About's
closing section, and text over photos. **CaptionHype pages never follow the theme**:
`components/Layout.vue` detects `/works/caption-hype*`, hides the navbar and footer, and pins the
page to `bg-white text-neutral-900 scheme-light`.

### Colours that are NOT the brand palette

- `#853dc1`, `#171837`, `#fd42e6`, `#FFACEA` and the purple/violet family belong to
  **CaptionHype**, a product with its own identity (`pages/CaptionHype*.vue`, and the
  CaptionHype card on the homepage). Never let these leak into HyperlandHQ surfaces.
- Tailwind's `green-600` / `green-500` (not `#148B3B`) appears in `components/Layout.vue`
  (mobile active link), the Services eyebrow in `pages/Home.vue`, and the links in `Privacy.vue`
  and `Terms.vue`. Prefer `primary` for new work, and check contrast on dark grounds.

---

## Typography

- **Display / H1**: 52px desktop, ~34px mobile, `font-medium` (500), leading ~1.1,
  letter-spacing `-0.03em`. Tight and optically corrected — never use `font-bold` at
  display size with default tracking.
- **Section headings**: 40–60px, `font-bold`, `tracking-tight`.
- **Statement / lead**: 32px, weight 500, leading 1.25, letter-spacing `-0.02em`.
- **Body**: 15–16px, leading 1.7, `text-ink-soft`.
- **No italic or serif accent words in titles.** One typeface, one colour per heading.
- **Buttons**: 13px, weight 500 — small, not shouty.
- **Eyebrows**: 10px, `font-bold`, `uppercase`, `tracking-[0.3em]`, `text-ink-muted`.
- **Micro-labels** (card hover text): 12px, `text-ink-muted`.

---

## Component patterns

**Buttons.** `components/Button.vue` uses `inheritAttrs: false` and renders an `<a>` for `http`/`mailto:`
`to` values, a `RouterLink` for internal ones, and a `<button>` otherwise. It bakes in `px-6 py-3` and
defaults to `variant="primary"` (`bg-primary text-white`, plus `secondary` and `outline`). Tailwind
resolves conflicting utilities by stylesheet order, not class order, so a *smaller* override (`px-5`)
loses to the component's `px-6` while a larger one (`px-8`) wins. `About.vue` and `Contact.vue` pass
`bg-inverse text-on-inverse` overrides. For compact buttons, use a plain `RouterLink`, `WorkLink` or `a`
with explicit classes instead of fighting the component — that is what the hero, `WorksRing.vue` and
`NotFound.vue` do.

Dark primary button: `bg-inverse text-on-inverse`, hover `bg-inverse-hover`. The "Book a … Call" buttons in
the hero and closing CTA are `bg-primary text-white`, hover `bg-primary-hover`.
Ghost button: transparent, `text-ink`, hover `bg-surface`, trailing
`ArrowRight` that slides right on hover.

**Icons.** `lucide-vue-next`, typically 14–24px.

**Reveal on scroll.** Add `reveal` (plus `stagger-1…4`) to a block; the
`IntersectionObserver` (with a `MutationObserver` for new nodes) in `index.html` adds `.active`.
Styles are in `index.css`.

**Word-by-word statement.** `components/ScrollRevealText.vue`: words darken from `ink-faint` as the
text crosses the viewport, running on through every block passed in `blocks`. Honours
`prefers-reduced-motion` (renders fully dark), and each word is a single node, so screen readers and
copy-paste read the text once.

**Decoding title.** `components/DecodeText.vue`: homepage H1 only. Letters settle from random
glyphs once on arrival. The real text always stays in the page and sets the layout. Off under
`prefers-reduced-motion`.

**Hero prompt.** `components/HeroPrompt.vue`: the logo's `>_`, large and faint in `primary`, centred
behind the homepage hero text. The `>` draws in once, then the cursor appears and blinks slowly. Still
under `prefers-reduced-motion`.

**Service drawings.** `components/ServiceArt.vue` (names in `components/serviceArt.ts`): one small line
drawing per capability (`consultancy`, `product`, `engineering`, `cloud`) on a quiet `tint-*` ground.
They draw in once with the card (`.reveal.active`), then rest. Keep the tints to these panels.

**Marquees.** `animate-marquee` (30s linear infinite, `translateX(0 → -50%)`; `Home.vue` slows it to
90s and adds `motion-reduce:animate-none!`). Content must be repeated an even number of times so the
loop is seamless, and each half must be wider than the screen. `Home.vue` renders 4 copies, with
`aria-hidden` on every copy after the first.

---

## Homepage hero pattern

The hero (`pages/Home.vue`) follows a centred, editorial structure adapted from
eleken.co, rebuilt in HyperlandHQ's palette:

1. Centred column, max-width ~660px (`max-w-165`), 20px stack gap, on `bg-ground-warm`.
2. H1 (`DecodeText`) → sub-paragraph → two buttons → trust statement with a green dot. Keep the paragraph
   to two short sentences and don't list industries here; Featured works shows them.
3. Full-width text strip ("Product studio", "Software consultancy", "Built to scale") directly beneath.
4. Statement section: one `ScrollRevealText` running through a heading and two paragraphs, ~580px
   (`max-w-145`) centred, same `bg-ground-warm` ground.

The call buttons use `bookingLink` from `data/site.ts`, through `WorkLink`. Set `BOOKING_URL` there to point
them at a scheduling page; while it is empty they go to `/contact#form`.

---

## Works ring

`components/works/` is the pinned "Featured works" section on the homepage: product prints on a 3D
rail, drawn in plain WebGL2 with no libraries.

- `WorksSection.vue` is the SSR-safe wrapper. It renders `WorksGrid.vue` first, so the prerendered HTML is
  complete, and switches to `WorksRing.vue` on mount only when WebGL2 exists and
  `prefers-reduced-motion` is off. It falls back to the grid on context loss or an init error.
- `WorksRing.vue` owns layout, text, controls, the project view, keys and scroll. **Page scroll is the
  source of truth** for which print is in front; drag, buttons and keys finish by moving the scroll to
  match. `--step` (`32svh` phones, `40svh` wider) is the scrolling between two prints; lower turns the ring
  faster. It watches `theme` with `{ flush: 'sync' }` so a theme transition captures the ring in its new
  colours, and it imports `ringEngine.ts` only when the section is about half a screen away.
- `ringEngine.ts` (with `ringMath.ts` and `shaders.ts`) owns motion and drawing. It draws only while
  something moves and the section is on screen. Keep it that way: at rest it must schedule no frames.
- `WorksGrid.vue` is the plain version: prerendered HTML, reduced motion, no WebGL2. `WorksHeading.vue` and
  `WorkLink.vue` (internal `RouterLink` or external `<a>`) are shared.

**To add a product**, put a WebP screenshot (about 1600px wide) in `public/images` and add an
entry to `data/works.ts`. Ring size, scroll length and the counter follow. Keep "Your product" last.
`print` sets its shape on the ring, `focus` chooses what survives cropping, and `direct` makes a
click follow the link at once instead of opening the project view ("Your product" does this; it needs
`link.to`).

> **Two lists.** The `/works` page (`pages/Products.vue`) keeps its own inline `products` array
> (CaptionHype, Caselify, VendorDigit, CareFusion) and does not read `data/works.ts`. When a product is
> added or changed, check whether both need the edit.

Invariants:

- The stage is `100dvh`, but the canvas is `100lvh` and the section's height and scroll travel
  use `lvh`/`svh`. Phone toolbars must never resize the canvas, change the section's height or
  turn the ring.
- On touch, never start a drag from a vertical swipe; ending one moves the page.
- An `overflow: hidden` on any ancestor breaks the pinning. Use `overflow-x-clip` (as `Layout.vue` does).
- Custom variants in `index.css`: `wide:` (wider than tall) and `short:` (phones held sideways).

---

## Routing, prerendering and SEO

- `router.ts` holds every route, the legacy `/captionhype*` → `/works/caption-hype*` redirects, and a
  `scrollBehavior` that jumps to the top on a new page and glides only when the link points at the page
  already showing (not under `prefers-reduced-motion`).
- `components/SEO.vue` (constants in `components/seo.ts`) declares each page's title, description,
  canonical, Open Graph, Twitter and JSON-LD tags through `@unhead/vue`. Every page includes one.
- `scripts/prerender.ts` runs after `vite build` (through `vite-node`). For each route in its `routes` list
  it renders the app on the server, moves the head tags into `index.html`'s `<head>` marked
  `data-prerendered`, and writes `dist/<route>/index.html`. The build fails if `title`, `description`,
  `canonical`, `og:title`, `og:description`, `og:url`, `og:image` or `twitter:card` is missing from `<head>`,
  duplicated, or left in `<body>`, or if the share image does not exist in `dist/`. Social apps ignore
  tags anywhere else.
- `main.ts` removes the `data-prerendered` tags before mounting, so the client `@unhead/vue` owns `<head>`
  without duplicates.
- **SSR safety.** Every public route is rendered in Node during `npm run build`. Never touch `window`,
  `document` or `localStorage` in top-level `<script setup>` code; keep browser-only work in `onMounted`
  or behind a `typeof window !== 'undefined'` check.

**To add a route:**

1. Add it to `router.ts`.
2. Put a `<SEO>` in the page.
3. Add it to `routes` in `scripts/prerender.ts`.
4. Add its trailing-slash URL to `public/sitemap.xml`.
5. For a redirect, add it to both `router.ts` and `public/_redirects`.

Share images are 1200x630 opaque PNGs under 300 KB. Apps cache them by URL, so a redesigned image
needs a new filename. Canonical and sitemap URLs end in a slash, because Netlify redirects the bare path.

---

## Voice

Plain, outcome-driven, confident. Write for a founder or executive: say **what we build, how we
help, and why it matters to their business**. HyperlandHQ is both a **product studio** and a
**software consultancy**; name both. The recurring theme is that we build and run our own products,
so our advice is practical ("Builders first. Advisors because we've done the work.").
Avoid abstract engineering jargon ("engineering precision", "technical foundations"), exclamation
marks, and generic agency filler.

---

## Claims and assets — important

- **There are no client logo assets in `public/images`** — everything there is a product
  screenshot or a team photo. Do not fabricate client logos, testimonials, review counts,
  or partner marks to fill a layout. The Works ring shows only
  shipped products (Caselify, VendorDigit, CaptionHype, Jotta Note, CareFusion) plus a
  "Your product" card that links to the contact form.
- "Trusted by 20+ teams" is the sanctioned trust claim. Do not inflate it or invent
  new metrics (star ratings, NPS, revenue figures) that aren't supplied by the team.

## Live product links

| Product | Link |
|---|---|
| CaptionHype | `/works/caption-hype` (internal page) |
| Caselify | https://caselify.com/ |
| VendorDigit (formerly EazySales) | https://vendordigit.com/ |
| CareFusion | https://carefusion.health/ |
| Jotta Note | Chrome Web Store (link in `data/works.ts`) |
| Contact | support@hyperlandhq.com |

---

## Checks before finishing

```bash
npm run typecheck
npm run build
```

`npm run typecheck` runs `vue-tsc --noEmit`, which, unlike plain `tsc`, also checks `.vue` files.
`npm run build` runs `vite build && vite-node scripts/prerender.ts`, which also asserts the head tags and
share image of every prerendered route.
