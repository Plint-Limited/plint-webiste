# PLINT LIMITED — Corporate Website: Project Spec

> Single source of truth. Read this file fully at the start of every session and before every task.
> If a request conflicts with this file, follow this file and say so. Do not invent content, colours, fonts or sections that are not defined here.

## 1. What we are building

Official one-page corporate identity website for **PLINT LIMITED** (RC 10027650, Nigeria), served at `www.plintlimited.com`.
It is a credibility document, not a marketing site. Visitors are partners, institutions, regulators and procurement officers. They should understand who PLINT is, verify it is a registered company, and be able to make contact. Nothing else.

**Stack (fixed):** Angular (latest stable) + Tailwind CSS v4 + TypeScript strict. Static prerender (SSG), no runtime server for the site itself.
**Out of scope (from the proposal):** CMS, login, e-commerce, payments, blog, databases, third-party widgets, decorative or distracting animation.

## 2. Quality bar (non-negotiable)

- Lighthouse mobile: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100.
- Initial JS budget ≤ 130 KB gzip. LCP < 2.0 s on throttled 4G. CLS < 0.02.
- WCAG 2.2 AA: visible focus, full keyboard path, semantic landmarks, correct contrast, reduced-motion respected.
- Strict TypeScript, no `any`, no unused code, no leftover boilerplate, no console output, no TODO comments in committed code.
- Every component: standalone, `ChangeDetectionStrategy.OnPush`, signals for state, `input()`/`output()` functions, native control flow (`@if`, `@for`). No NgModules. Zoneless if the installed Angular version supports it.
- Content lives in typed data files, not inline in templates. Changing copy must never require touching markup.
- No UI library. No icon font. Inline SVG only, kept to a tiny set.
- It must look designed by a person with a point of view: restrained, exact, architectural. It must not look like a template.

## 3. Design system

### 3.1 Colour tokens (define once in Tailwind `@theme`, never hardcode hex in components)

| Token | Hex | Use |
|---|---|---|
| `navy` | `#07111B` | Dark bands, headings on light, footer |
| `gold` | `#C6A45C` | Hairlines, active indicator, button border, focus ring. **Never as text on white or off-white** (contrast fails). Allowed as text on navy. |
| `white` | `#FFFFFF` | Page canvas |
| `stone` | `#F2F2EF` | Alternating bands, registry panel, form surfaces |
| `graphite` | `#252B32` | Body copy, labels, borders at low opacity |

Derived neutrals (hairlines, muted text) are produced from these with opacity, not new hex values. Muted text on white must still reach 4.5:1.

### 3.2 Typography (self-hosted, no Google Fonts request at runtime)

- **Manrope** variable for headings, **Inter** variable for body. Install via `@fontsource-variable/*`, subset to Latin, `font-display: swap`, preload the two critical files.
- Fluid type scale with `clamp()`, ratio about 1.2 on mobile to 1.25 on desktop. Define as tokens: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-small`.
- Display and H1: Manrope 700 to 800, tight tracking (-0.02em), line-height 1.08 to 1.15.
- Body: Inter 400, 17 to 18 px desktop, line-height 1.65, max line length 68ch.
- Use sentence case everywhere. The slogan `ANCHOR | INNOVATE | EVOLVE` is the only tracked uppercase text and appears only in the hero and the footer.
- Do not put a small uppercase eyebrow above every heading. Do not accent one word in a headline with colour or italics.

### 3.3 Layout and shape

- 12-column grid, container max 1200 px, 24 px gutters mobile, 32 px desktop. Spacing on an 8 px scale. Section padding `clamp(80px, 10vw, 144px)`.
- Left-aligned text throughout. Centre alignment is only allowed for the footer legal line.
- Shape language is sharp and architectural: border radius **2 px** on buttons and inputs, **0** on panels and bands. No pill shapes. No drop shadows. Structure comes from 1 px hairlines (graphite at 12 to 16% on light, white at 14% on navy) and from tonal bands.
- No gradient washes, no glassmorphism except the sticky header blur (see 3.5), no stock-illustration look, no emoji.
- Numbered markers are only allowed where the content is a real sequence. The six core values are not a sequence. Do not number them.
- Boldness is spent in exactly one place: the **hero**. Everything else stays quiet and disciplined.

### 3.4 Logo usage (assets are in `src/assets/brand/`)

| File | Use |
|---|---|
| `plint-logo-horizontal.png/.webp` | Header (light background), OG image, print |
| `plint-logo-horizontal-reversed.png` | Dark backgrounds |
| `plint-emblem.png/.webp` | Hero visual, favicon source |
| `favicons/*`, `og-image.png` | Wire into `index.html` and the web manifest |

Rules: never recolour, stretch, rotate, outline or add effects to the logo. Minimum clear space equals the height of the top plinth block. Minimum rendered height 32 px for the horizontal lockup. The emblem's near-black faces lose contrast on navy, so on a navy surface the lockup must sit on a `stone` plate (padding 16 px) or the page uses the reversed lockup with the plate. Always supply intrinsic `width`/`height`, `alt="PLINT LIMITED"`, and `fetchpriority="high"` for the hero image only.

The supplied logo files are raster. Request SVG masters from the client and swap them in when received; keep file names stable so only the assets change.

### 3.5 Motion (restrained, per the proposal)

Motion exists only to confirm an action or to orient. Allowed, and nothing else:

1. **One hero entrance** on first load: headline block and emblem fade in with a 12 px rise, 500 to 600 ms, `cubic-bezier(.2,.7,.2,1)`, emblem delayed 120 ms. Plays once. No looping, no parallax, no scroll-jacking, no cursor effects, no count-ups, no per-section reveal animations.
2. Header: transparent at top, solid `white` with a 1 px hairline after 8 px of scroll. 150 ms colour/border transition.
3. Nav active-section indicator: a 2 px gold underline that moves between links, 200 ms.
4. Hover and focus on links and buttons: 150 ms colour or underline change. Buttons: navy fill, 1 px gold border; on hover gold fill with navy text.
5. Contact form: inline validation messages and the submit state change (idle, sending, success, error). Success replaces the form with a confirmation block, 200 ms fade.
6. Mobile menu and legal dialogs: 180 ms fade/slide.

Everything is wrapped so `prefers-reduced-motion: reduce` disables transforms and shortens fades to 0 ms. Animate only `opacity` and `transform`. Smooth anchor scrolling uses CSS `scroll-behavior: smooth` guarded by the reduced-motion query, with `scroll-margin-top` equal to the header height.

## 4. Information architecture

Header: logo left; links right: **Home, About, Corporate Information, Contact**. Sticky. Collapses to a menu button under 768 px (accessible disclosure: `aria-expanded`, focus management, Esc closes, focus returns to the trigger).

Sections, in order, each a `<section>` with an `id` and an `aria-labelledby` heading:

| id | Section | Band |
|---|---|---|
| `home` | A. Hero | `stone` with emblem |
| `about` | B. About us | `white` |
| `vision` | C. Vision, mission and core values | `navy` |
| `corporate-information` | D. Corporate information | `stone` |
| `contact` | E. Contact | `white` |
| footer | Corporate footer | `navy` |

Nav highlights "About" for sections B and C. Scroll-spy uses `IntersectionObserver`, not scroll listeners.

### Hero layout
Two-column on desktop (text 7 cols, emblem 5 cols), stacked on mobile with the emblem below the text. Contains: the slogan line, the H1, the approved introduction, one primary button "About us" (anchor to `#about`). The emblem is large, anchored to the baseline of the text block, and sits on a faint architectural construction: two or three 1 px hairlines forming an isometric grid behind it, drawn in inline SVG at low opacity. No photography is required for launch. An optional image slot is controlled by config and is off by default.

### About layout
Editorial two-column: a narrow left column with the section heading, a wide right column with the two story paragraphs. Pull the sentence about the plinth into a larger lead paragraph. No cards.

### Vision, mission and values layout (navy band)
Top: Vision and Mission side by side, large type, separated by a vertical hairline. Below: the philosophy statement as a single wide paragraph. Below that: the six core values as a ruled definition list in two columns (value name in Manrope 600, principle in Inter), hairline between rows. No icons, no cards, no hover lift.

### Corporate information layout
A formal registry panel: `stone` surface, 1 px graphite hairline border, a header row reading "Official corporate registry", then label/value rows as a semantic `<dl>`. If a company profile PDF is configured, show a secondary download button; otherwise render nothing (no disabled button, no placeholder text).

### Contact layout
Left: corporate details (email as `mailto:`, website, registered address). Right: the enquiry form. The registered address is a config value; while it is `null`, omit the address row completely. Never ship the text "To be confirmed".

### Footer
Navy. Lockup on a `stone` plate, slogan, official email, dynamic copyright year (`© {year} PLINT LIMITED. RC 10027650.`), and buttons that open the **Privacy Policy** and **Terms of Use** in native `<dialog>` modals.

## 5. Approved copy (use verbatim; never paraphrase)

**Slogan:** ANCHOR | INNOVATE | EVOLVE
**Tagline:** A Foundation for What's Next.

**Hero H1:** Strong foundations create lasting possibilities.
**Hero introduction:** PLINT LIMITED is a Nigerian incorporated company established with a forward-looking vision for enterprise, innovation and sustainable growth. We believe in strong foundations, purposeful thinking and creating lasting possibilities.

**About, heading:** Who we are
**About, paragraph 1:** PLINT LIMITED is a Nigerian incorporated company established with a vision for enterprise, innovation and sustainable growth. We believe that meaningful progress begins with strong foundations—built around integrity, purposeful thinking, responsible business practices, and the continuous pursuit of opportunities.
**About, paragraph 2 (lead style):** The name PLINT is inspired by the architectural concept of a plinth—a strong, load-bearing base engineered to support something greater. Established with this philosophy at its core, PLINT LIMITED exists to build with purpose, grow with direction, and create possibilities that extend beyond today.

**Vision:** To build a respected and enduring company recognised for integrity, enterprise, innovation, and meaningful contribution to sustainable progress.
**Mission:** To pursue meaningful opportunities, build lasting relationships, and create value through responsible business practices, purposeful innovation, and a commitment to excellence.
**Philosophy and outlook:** We believe that strong foundations create lasting possibilities. Operating with long-term discipline, we remain focused on building a resilient company with the clarity and capacity to evolve with changing opportunities.

**Core values**
- Integrity: We believe in honesty, transparency, and doing what is right.
- Excellence: We pursue quality, professionalism, and continuous improvement in everything we undertake.
- Innovation: We embrace new ideas, creative thinking, and opportunities for positive change.
- Responsibility: We value accountability and recognise the importance of responsible decisions.
- Trust: We value relationships built on reliability, mutual respect, and confidence.
- Growth: We believe in continuous development, learning, and building for the future.

**Registry**
- Company name: PLINT LIMITED
- RC number: 10027650
- Legal structure: Private Company Limited by Shares
- Country of incorporation: Federal Republic of Nigeria
- Official email: info@plintlimited.com
- Website: www.plintlimited.com
- Registered address: *(config, currently unset)*

**Contact form copy (follow the UX-writing rules below):**
Heading "Send us an enquiry". Fields: Full name, Email address, Subject, Message. Button "Send enquiry". Success: "Enquiry sent. We will reply to the email address you provided." Error: "Your enquiry was not sent. Check your connection and try again, or write to info@plintlimited.com."

**UX writing rules:** plain verbs, sentence case, active voice, buttons say exactly what happens, errors state what happened and what to do and never apologise, no exclamation marks, no marketing filler.

## 6. Contact form engineering

- Fields: full name (required, 2 to 80), email (required, valid), subject (required, 3 to 120), message (required, 10 to 3000). Reactive, typed forms. Validate on blur, then on input after first error. Errors are linked with `aria-describedby`, announced with `aria-live="polite"`.
- Anti-spam: hidden honeypot field, minimum fill time (reject under 3 s), server-side rate limit per IP, strict length caps, header-injection-safe fields.
- Transport: `POST` JSON to the endpoint in `environment.contactEndpoint`. Default implementation is a **Cloudflare Pages Function** at `functions/api/contact.ts` that validates again server-side and sends the email to `info@plintlimited.com` through Resend (API key in an environment secret, never in the repo). Return `{ ok: true }` or `{ ok: false, error }` with correct status codes.
- Never log message bodies. Never expose the destination address handling to the client beyond what is already public.

## 7. SEO, metadata, security

- Semantic HTML5, one `h1`, ordered headings, landmarks (`header`, `nav`, `main`, `footer`).
- `<title>`: "PLINT LIMITED | Anchor. Innovate. Evolve." Unique meta description (under 160 chars), canonical URL, Open Graph and Twitter tags using `og-image.png`, `theme-color` `#07111B`, favicon set + `site.webmanifest`.
- JSON-LD `Organization` (name, legalName, url, email, logo, identifier RC 10027650). Add `address` only when configured.
- `sitemap.xml`, `robots.txt`.
- Security headers via Cloudflare `_headers`: strict CSP (self only, plus the contact endpoint), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal, HSTS, frame-ancestors none. No third-party scripts, no analytics at launch.

## 8. Legal modals

Privacy Policy and Terms of Use are real, readable documents stored as typed content files and rendered in accessible `<dialog>` elements (focus trap, Esc to close, labelled, scrollable body, focus returns to the trigger). Draft them in plain English for a Nigerian private company: the Privacy Policy must reference the Nigeria Data Protection Act 2023, state what the enquiry form collects, why, retention, and the data subject's rights, with `info@plintlimited.com` as the contact. Mark both files with a header comment: `DRAFT: requires review by PLINT LIMITED counsel before launch.`

## 9. Config (single typed file `src/app/core/site.config.ts`)

Holds: company name, RC number, legal structure, country, email, website URL, slogan, `registeredAddress: string | null`, `profilePdfUrl: string | null`, `heroImage: { src: string; alt: string } | null`. Components read from here; nothing else hardcodes these.

## 10. Project structure

```
src/app/
  core/            site.config.ts, seo.service.ts, scroll-spy.service.ts
  content/         copy.ts, values.ts, registry.ts, privacy.ts, terms.ts
  layout/          site-header, site-footer, mobile-menu
  sections/        hero, about, vision, corporate-info, contact
  shared/          button, legal-dialog, form-field, reveal-hero (directive)
  styles/          tokens in styles.css (@theme), base, utilities
functions/api/contact.ts
public/            brand assets, robots.txt, sitemap.xml, site.webmanifest, _headers
```

## 11. Definition of done (every phase)

1. `ng build` succeeds with zero warnings; `ng lint` and `tsc --noEmit` clean.
2. No hardcoded hex outside the token file. No inline styles except computed layout values.
3. Checked visually at 360, 768, 1280 and 1920 px wide, and in keyboard-only mode.
4. A short report: what changed, files touched, anything intentionally deferred.
5. Nothing outside the scope of the phase was modified.
