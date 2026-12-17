# AGENTS.md

Guidance for agents working on the HyperlandHQ marketing site. The focus here is
**branding** — what the site looks and sounds like, and the rules to keep new work
consistent with it.

## Stack

React 19 + React Router + Vite + TypeScript, styled with **Tailwind CSS v4**.
There is no `tailwind.config.js` — design tokens live in the `@theme` block of
`index.css`. Add or change tokens there, not in a config file.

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
| `--font-sans` | `'DM Sans', 'Inter', sans-serif` | Everything. Loaded in `index.html`. |
| `--font-serif` | `'Instrument Serif', serif` | CaptionHype pages only. |
| `--radius-lg/xl/2xl/3xl` | all `8px` | **Every radius token is 8px on purpose.** The brand reads as square-ish; do not reintroduce large pill radii on cards or sections. Small controls (dots, avatars) may still be `rounded-full`. |

### Logo

A dark green square (`#113021`) with a cream `>_` prompt (`#F1EDE2`) and the lowercase wordmark
"hyperlandhq". Use `components/Logo.tsx`; the same drawing is in `public/favicon.svg`, and PNG
versions for phones and search are in `public/images/icons`. Change all of them together. In
sentences the name stays "HyperlandHQ". These two colours are for the logo only.

### Light and dark

The whole site has a light (default) and dark theme, switched from the navbar.
`components/ThemeContext.tsx` owns it: a `dark` class on `<html>`, saved in
`localStorage`, and applied before first paint by the inline script in `index.html`.

Use the **semantic colour tokens** for anything that should follow the theme. Light values
are in `@theme`, dark values in the `.dark` block of `index.css`. Do not use raw
`neutral-*`, `bg-white` or `text-black` on themed surfaces.

| Token | Light | Use |
|---|---|---|
| `ground` | `#FFFFFF` | Page ground |
| `ground-warm` | `#FAFAF8` | Hero, statement, Works. Lets white cards read as raised |
| `ground-cool` | `#FAFAFA` | Services, Approach, FAQ, form fields |
| `surface` | `#FFFFFF` | Cards |
| `surface-muted` / `surface-strong` | `#F5F5F5` / `#E5E5E5` | Image placeholders, quiet buttons / their hover |
| `line-faint` / `line` / `line-strong` | `#FAFAFA` / `#F5F5F5` / `#E5E5E5` | Dividers, field borders |
| `ink` | `#171717` | Headings, primary text |
| `ink-body` / `ink-soft` | `#525252` / `#737373` | Body copy, descriptions |
| `ink-muted` | `#A3A3A3` | Eyebrows, micro-labels, muted state |
| `ink-faint` | `#D4D4D4` | Unrevealed statement text, rail dots |
| `inverse` / `inverse-hover` / `on-inverse` | `#171717` / `#262626` / `#FFFFFF` | Primary button and its text |

In dark mode, keep reading text at 7:1 contrast or better; `ink-faint` is for large or
decorative text only.

Stay dark in both themes, so they use fixed colours: the footer, the final CTA, About's
closing section, and text over photos. **CaptionHype pages never follow the theme**; `Layout.tsx`
pins them to light.

### Colours that are NOT the brand palette

- `#853dc1`, `#171837`, `#fd42e6`, `#FFACEA` and the purple/violet family belong to
  **CaptionHype**, a product with its own identity (`pages/CaptionHype*.tsx`, and the
  CaptionHype card on the homepage). Never let these leak into HyperlandHQ surfaces.
- `text-green-600` in `components/Layout.tsx` (mobile active link) is
  Tailwind's green, not `#148B3B`. Prefer `primary` for new work.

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

**Buttons.** `components/Button.tsx` bakes in `px-6 py-3`. Tailwind resolves conflicting
utilities by stylesheet order, not class order, so a *smaller* override (`px-5`) loses to
the component's `px-6` while a larger one (`px-8`) wins. For compact buttons, use a plain
`Link`/`a` with explicit classes instead of fighting the component — that is what the hero
does.

Primary button: `bg-inverse text-on-inverse`, hover `bg-inverse-hover`. The "Book a … Call" buttons in the hero
and closing CTA are `bg-primary text-white`, hover `bg-primary-hover`.
Ghost button: transparent, `text-ink`, hover `bg-surface`, trailing
`ArrowRight` that slides right on hover.

**Icons.** `lucide-react`, typically 14–24px.

**Reveal on scroll.** Add `reveal` (plus `stagger-1…4`) to a block; the
`IntersectionObserver` in `index.html` adds `.active`. Styles are in `index.css`.

**Word-by-word statement.** `components/ScrollRevealText.tsx`: words darken from `ink-faint` as the
text crosses the viewport, running on through every block passed to it. Honours
`prefers-reduced-motion` (renders fully dark), and each word is a single node, so screen readers and
copy-paste read the text once.

**Decoding title.** `components/DecodeText.tsx`: homepage H1 only. Letters settle from random
glyphs once on arrival. The real text always stays in the page and sets the layout. Off under
`prefers-reduced-motion`.

**Hero prompt.** `components/HeroPrompt.tsx`: the logo's `>_`, large and faint in `primary`, centred
behind the homepage hero text. The `>` draws in once, then the cursor appears and blinks slowly. Still under `prefers-reduced-motion`.

**Service drawings.** `components/ServiceArt.tsx`: one small line drawing per capability on a quiet
`tint-*` ground. They draw in once with the card, then rest. Keep the tints to these panels.

**Marquees.** `animate-marquee` (30s linear infinite, `translateX(0 → -50%)`). Content
must be duplicated exactly twice for the loop to be seamless.

---

## Homepage hero pattern

The hero (`pages/Home.tsx`) follows a centred, editorial structure adapted from
eleken.co, rebuilt in HyperlandHQ's palette:

1. Centred column, max-width ~660px, 20px stack gap, on `#FAFAF8`.
2. H1 → sub-paragraph → two buttons → trust statement with a green dot. Keep the paragraph to two short
   sentences and don't list industries here; Featured works shows them.
3. Full-width text strip ("Product studio", "Software consultancy", "Built to scale") directly beneath.
4. Statement section: one `ScrollRevealText` running through a heading and two paragraphs, ~580px centred, same
   `#FAFAF8` ground.

The call buttons use `bookingLink` from `data/site.ts`. Set `BOOKING_URL` there to point
them at a scheduling page; while it is empty they go to the contact form.

---

## Works ring

`components/works/` is the pinned section on the homepage: product prints on a 3D rail,
drawn in plain WebGL2 with no libraries.

**To add a product**, put a WebP screenshot (about 1600px wide) in `public/images` and add an
entry to `data/works.ts`. Ring size, scroll length and the counter follow.
`print` sets its shape on the ring, `focus` chooses what survives cropping, and `direct` makes a
click follow the link at once instead of opening the project view ("Your product" does this).

- `--step` in `WorksSection.tsx` is the scrolling between two prints. Lower turns the ring faster.
- `WorksSection.tsx` owns layout, text and scroll. **Page scroll is the source of truth** for
  which print is in front; drag, buttons and keys finish by moving the scroll to match.
- `ringEngine.ts` owns motion and drawing. It loads only near the section and draws only while
  something moves. Keep it that way: at rest it must schedule no frames.
- `WorksGrid.tsx` is the plain version: prerendered HTML, reduced motion, no WebGL2.
- The stage is `100dvh`, but the canvas is `100lvh` and the section's height and scroll travel
  use `lvh`/`svh`. Phone toolbars must never resize the canvas, change the section's height or
  turn the ring.
- On touch, never start a drag from a vertical swipe; ending one moves the page.
- An `overflow: hidden` on any ancestor breaks the pinning. Use `overflow-x-clip`.
- Custom variants: `wide:` (wider than tall) and `short:` (phones held sideways).

---

## Page metadata and link previews

`components/SEO.tsx` declares each page's tags; `scripts/prerender.tsx` moves them into `<head>` at
build time. Social apps ignore them anywhere else, so the build fails if any are missing from
`<head>`, duplicated, or left in `<body>`.

- A new route must be added to `routes` in `scripts/prerender.tsx` and to `public/sitemap.xml`.
- Share images are 1200x630 opaque PNGs under 300 KB. Apps cache them by URL, so a redesigned image
  needs a new filename.
- Canonical and sitemap URLs end in a slash, because Netlify redirects the bare path.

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
npx tsc --noEmit
npm run build
```
