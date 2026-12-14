# PLINT LIMITED: Website Spec (v2)

> Single source of truth. Read this file completely at the start of every session and before every task.
> If a request conflicts with this file, follow this file and say so. Never invent copy, numbers, clients, testimonials or colours that are not defined here.
> The approved visual reference is `reference/plint-hero-prototype.html`. Open it in a browser and read its source. It defines the hero, the colour feel, the type, the slab geometry and the motion character. Match it.

## 1. Product

The official website of **PLINT LIMITED**, a Nigerian software company (RC 10027650). It must feel like a top-tier modern software studio: confident, precise, fast, alive. Audience: business owners, institutions and technical decision-makers deciding whether to trust PLINT with software.

**The idea:** PLINT is named after the plinth, a load-bearing base. A software product is also a stack of layers: infrastructure, data, services, interface. The site is built around that idea. The isometric layered stack from the logo is the signature visual and is reused sparingly across the site.

**Stack (fixed):** Angular (latest stable), TypeScript strict, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis. Static prerender (SSG) with the Angular router. No UI library, no icon font, no Three.js, no backend.
**Dark only.** A light theme is out of scope.

## 2. Quality bar (non-negotiable)

- Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
- Initial JS ≤ 180 KB gzip. Route chunks lazy-loaded. LCP < 2.5 s on throttled 4G. CLS < 0.05.
- WCAG 2.2 AA: visible focus, full keyboard use, correct landmarks, contrast, `prefers-reduced-motion` respected.
- Strict TypeScript, no `any`, no dead code, no console output, no TODO comments, no leftover boilerplate.
- Every component standalone, `ChangeDetectionStrategy.OnPush`, signals for state, `input()`/`output()` functions, native control flow. Zoneless if the installed version supports it.
- All copy and data live in typed files under `src/app/content/`. Templates contain no hardcoded copy.
- SSR-safe: nothing touches `window`, `document` or GSAP outside `afterNextRender` or `isPlatformBrowser`. Content must be fully visible and readable with JavaScript disabled.
- It must look designed by a senior designer with a point of view, never like a generated template.

## 3. Design system

### 3.1 Tokens (define once in Tailwind `@theme`; no hex values in components)

| Token | Value | Use |
|---|---|---|
| `navy` | `#07111B` | Page background |
| `panel` | `#0C1A28` | Raised bands and cards |
| `panel-2` | `#112335` | Hover and nested surfaces |
| `line` | `rgba(255,255,255,.10)` | Hairlines and borders |
| `text` | `#E8EDF2` | Primary text |
| `muted` | `#9AA8B6` | Secondary text (≥ 4.5:1 on navy) |
| `gold` | `#C6A45C` | Primary accent, CTAs, active states |
| `gold-hi` | `#E6CF98` | Gold gradient highlight, hover |
| `whatsapp` | `#25D366` | Floating WhatsApp button background only |
| `slab-t / slab-l / slab-r` | `#1B2F45 / #0F1F30 / #172B40` | Stack slab faces (top, left, right) |
| `slab-gold-l / slab-gold-r` | `#7A6330 / #A08443` | Active slab side faces |

`whatsapp` is the only non-brand colour and the only exception to "no hex values in components": it is defined once as a token and is used only by the floating WhatsApp button.

Gradients are allowed only for: the gold slab face, the soft gold glow behind signature visuals (`rgba(198,164,92,.13)` radial), and the masked grid. No other gradient washes, no purple or blue neon, no glassmorphism except the sticky header blur.

### 3.2 Typography (self-hosted via `@fontsource-variable`, Latin subset, `font-display: swap`)

- **Manrope** (600, 700, 800) for headings, buttons, labels. **Inter** (400, 500) for body.
- Fluid scale with `clamp()`: display `clamp(2.6rem, 5.4vw, 4.9rem)` tight tracking (-0.03em) and line-height 1.04; h2 `clamp(2rem, 3.6vw, 3.25rem)`; h3 `clamp(1.25rem, 1.8vw, 1.5rem)`; body 1.0625 to 1.1875rem with line-height 1.65; max line length 68ch.
- Sentence case everywhere. No all-caps labels except the wordmark subline ("LIMITED"). No small uppercase eyebrow above every heading. Do not highlight a single word in a headline with colour.

### 3.3 Shape, spacing, layout

- Container max 1240 px, 20 px side padding on mobile, 28 px on desktop. 8 px spacing scale. Section padding `clamp(72px, 9vw, 136px)`.
- Radius scale: **buttons and inputs and chips 12 px, cards and panels 20 px, large media 24 px.** Nothing sharper, nothing pill-shaped.
- Borders are 1 px `line`. No generic drop shadows. The only glow is the gold glow on an active slab.
- Cards are allowed where content is a set of parallel items (services, principles). Vary the card sizes in a bento grid so the page does not look like identical boxes.
- Numbered markers only where the content is a real sequence (the process).
- Left-aligned text by default. Centre only the final call-to-action band.

### 3.4 Buttons

Primary: gold fill, navy text, Manrope 700, 12 px radius, min height 48 px (40 px in the header), hover `gold-hi`. Secondary: transparent, `rgba(255,255,255,.28)` border, hover gold border and gold text. Focus: 2 px gold outline, 3 px offset. Transitions 150 ms.

### 3.5 Logo usage

Assets are in `public/brand/` (from `plint-logo-pack`). The supplied logos are raster and their near-black slab faces disappear on navy, so:
- **Header and footer** use the `PlintMark` SVG component (a small stepped emblem generated with the slab function from the prototype, plus the text wordmark "PLINT" in Manrope 800 with "LIMITED" beneath in 0.62rem Manrope 600, letter-spacing 0.42em, muted). Replace with the official SVG when the client supplies it.
- **Favicons, apple-touch icon, web manifest, Open Graph image, JSON-LD logo** use the supplied files.
- Never stretch, rotate, outline or recolour the supplied raster logos.

## 4. Motion system

Motion must feel expensive and calm: smooth, purposeful, never busy. Animate only `transform` and `opacity` (plus the SVG fill transitions already in the prototype). Easing default `cubic-bezier(.2,.7,.2,1)`.

**Allowed motion (and only this):**
1. **Hero stack:** exactly as in the prototype: layers drop in bottom to top (900 ms, 160 ms stagger), gold highlight cycles every 3.4 s until the user interacts, pointer parallax (translateX only, per-layer factor), hover/focus/tap selects a layer, caption cross-fades. Hero copy rises 16 px and fades with 100 ms stagger.
2. **Smooth scroll:** Lenis (duration about 1.1, default easing), integrated with GSAP's ticker. Disabled under reduced motion, on touch devices keep native scroll. Anchor links use Lenis `scrollTo` with header offset.
3. **Section reveals:** headings and paragraphs rise 24 px and fade in once when entering the viewport (700 ms, 80 ms stagger between lines or items). Implemented by one shared `[plintReveal]` directive using ScrollTrigger. No re-triggering, no parallax on text.
4. **Bento spotlight:** on service cards a soft gold radial highlight follows the pointer (CSS variables `--mx`, `--my`, updated in `pointermove`, throttled with rAF). Pointer devices only.
5. **Process timeline:** the vertical (mobile) or horizontal (desktop) line draws as the user scrolls through it (scrubbed `scaleY`/`scaleX`), and each step activates when reached.
6. **Stack echo on the Home "what we do" section:** a scroll-linked version of the stack where scrolling through the section lights the layers one by one (ScrollTrigger scrub, same slab component).
7. **Page transitions:** View Transitions API on route changes (`withViewTransitions()`), a 250 ms cross-fade. Fallback is no animation.
8. **UI feedback:** header solid state after 8 px of scroll, nav underline on hover/active, button and link hovers, mobile menu open/close (180 ms), command palette open/close, form step transitions (220 ms slide + fade), success state.
9. **Toolkit strip:** a slow horizontal marquee (60 s loop) that pauses on hover and focus and is static under reduced motion.

Not allowed: custom cursors, magnetic buttons, parallax backgrounds, tilt effects on cards, counters, typewriter text, looping decorative animation other than the marquee and the hero highlight cycle, scroll hijacking beyond Lenis smoothing, any animation on page load beyond the hero.

**Rules:** `prefers-reduced-motion: reduce` disables Lenis, all transforms, the cycle and the marquee, and everything renders in its final state. Initial hidden states for reveals are applied only after JS runs (add `js-anim` class to `<html>` in the browser), so the prerendered HTML is fully visible. Kill all ScrollTriggers and tickers on destroy through `DestroyRef`. Call `ScrollTrigger.refresh()` after fonts load. Never animate layout properties. Respect a 60 fps budget: no more than 12 simultaneously animating elements.

## 5. Responsive requirements (mobile-first, mandatory)

- Build mobile first. Test widths: 360, 390, 430, 768, 1024, 1280, 1440, 1920. No horizontal scroll at any width, ever.
- Breakpoints: 520, 900, 1200. The header collapses to a menu button at 960 px, because the five labels (with "About us") do not fit on one row at 900 px; the rest of the site keeps 900 px. The menu is a disclosure with `aria-expanded`, Esc closes, closes on link tap and on resize, focus returns to the button.
- Use `100svh`, never `100vh`. Honour `env(safe-area-inset-*)` for the fixed/sticky header and the bottom of the page.
- Touch targets at least 44 px. Every hover interaction has a tap and keyboard equivalent.
- The hero stack adapts like the prototype: under 900 px its SVG labels and leader lines are hidden, the viewBox is cropped to the stack (`10 185 400 380`), and four chips under the stack select the layers.
- Bento grids reflow 3 columns, 2 columns, 1 column. Tables and wide content scroll inside their own container.
- Fluid type via `clamp()`; check that the H1 never overflows at 360 px. CTA button pairs go full width under 520 px.
- Images and SVGs have intrinsic dimensions or `aspect-ratio` to prevent layout shift.

## 6. Pages and content

Routes (all prerendered): `/`, `/services`, `/services/:slug`, `/academy`, `/about`, `/contact`, `/privacy`, `/terms`, and a 404. Each route sets its own title, description, canonical and Open Graph tags.

**Header:** `PlintMark` left; links Services, Academy, How we work (anchors to `/#process`), About us, Contact; right: "Start a project" (primary, 40 px). Sticky, transparent then solid with blur after 8 px of scroll. Active-route underline in gold. **Command palette** on Ctrl/Cmd+K and a visible "Search" button on desktop: jump to any page or service, accessible `dialog` with listbox semantics.

### 6.1 Home (`/`)
1. **Hero** (reference prototype). H1: "We build the foundations software runs on." Lede: "PLINT designs and engineers web, mobile and cloud software for organisations that need it to work on day one and keep working as they grow." CTAs: "Start a project" (to `/contact`) and "How we work" (to `#process`).
2. **Toolkit strip:** "Our toolkit" followed by the items in `toolkit.ts` (Angular, .NET, Python, PostgreSQL, React Native, Docker, Cloudflare; confirm with client).
3. **What we do** (scroll-linked stack echo). Heading: "Every product stands on layers most people never see." Body: "We design all of them together, so what you ship is stable underneath and effortless on top." The four layer descriptions are the same as in the hero.
4. **Services bento:** heading "What we build". Five cards linking to service pages (see 6.2), sizes varied (one wide, one tall). Each card has the service name, one sentence and a small CSS-drawn visual (abstract UI mock: dashboard bars, phone outline, pipeline nodes, chat bubble, table rows), built with divs/SVG, no images.
5. **Process** (`#process`): heading "How we work". Five sequential steps with numbers: Discover, Design, Build, Launch, Support (copy below), scrubbed timeline line.
6. **Why PLINT:** four principles in a two-column layout (see below).
7. **Academy teaser:** compact panel between Why PLINT and the closing call to action. Heading "PLINT Academy: Learn. Build. Innovate.", one sentence "A digital learning and technology initiative by PLINT LIMITED, launching soon.", secondary button "Explore the Academy" to `/academy`. `panel` surface, 20 px radius, soft gold glow, `[plintReveal]`.
8. **Selected work:** rendered only if `work.ts` has at least one entry; otherwise the section does not exist. No fake projects.
9. **Closing call to action band** (centred): "Have a product in mind?" / "Tell us what you are building and we will reply by email." / primary "Start a project".

**Process copy:**
- Discover: We learn your goals, users and constraints, then write down what success looks like.
- Design: Flows, prototypes and a visual system you can react to before we build.
- Build: Short delivery cycles with working software you can test every week.
- Launch: Testing, security review, deployment and a full handover of what we built.
- Support: Monitoring, fixes and planned improvements after go-live.

**Why PLINT copy:**
- Foundations first: We settle architecture, data and security before screens, so the product can grow without a rewrite.
- Plain communication: You get clear scope, honest timelines and regular demos, with no jargon.
- Secure by default: Authentication, access control, backups and logging are part of every build, not extras.
- Built to be owned: Clean code, documentation and full source ownership, so you are never locked in.

### 6.2 Services (`/services`, `/services/:slug`)
Index: the same five services as larger rows. Detail pages (generated from `services.ts`) each contain: short intro, "What we deliver" (4 items), "Where it fits" (2 to 3 sentences), the stack layers it touches (highlighted slabs in a small static stack), and a call-to-action band.

| Slug | Name | Card sentence | Deliverables |
|---|---|---|---|
| `custom-software` | Custom software | Platforms, portals and internal tools built around how your organisation actually works. | Discovery and requirements; Architecture and data model; Role-based web platform; Documentation and handover |
| `web-and-mobile-apps` | Web and mobile apps | Fast, accessible web applications and Android and iOS apps, from prototype to production. | Product design and prototypes; Responsive web application; Android and iOS apps; App store release support |
| `cloud-and-devops` | Cloud and DevOps | Reliable hosting, automated deployments, monitoring and backups. | Cloud setup and migration; CI/CD pipelines; Monitoring and alerting; Backup and recovery planning |
| `ai-and-automation` | AI and automation | Practical automation that removes repetitive work. | Workflow automation; Document processing; Assistants and search over your data; Reporting automation |
| `enterprise-systems` | Enterprise systems | Business management systems for inventory, procurement, sales, finance and reporting. | Process mapping; Modular business system; Integrations and data import; Training and support |

Write the "Where it fits" copy in the same plain, specific voice. No superlatives, no statistics, no client claims.

### 6.3 About (`/about`)
- Heading "Who we are". Story (verbatim from the company): "PLINT LIMITED is a Nigerian incorporated company established with a vision for enterprise, innovation and sustainable growth. We believe that meaningful progress begins with strong foundations—built around integrity, purposeful thinking, responsible business practices, and the continuous pursuit of opportunities."
- Lead paragraph (verbatim): "The name PLINT is inspired by the architectural concept of a plinth—a strong, load-bearing base engineered to support something greater. Established with this philosophy at its core, PLINT LIMITED exists to build with purpose, grow with direction, and create possibilities that extend beyond today."
- Vision: "To build a respected and enduring company recognised for integrity, enterprise, innovation, and meaningful contribution to sustainable progress."
- Mission: "To pursue meaningful opportunities, build lasting relationships, and create value through responsible business practices, purposeful innovation, and a commitment to excellence."
- Philosophy: "We believe that strong foundations create lasting possibilities. Operating with long-term discipline, we remain focused on building a resilient company with the clarity and capacity to evolve with changing opportunities."
- Six values as a ruled list (name + sentence; no numbers, no icons): Integrity: We believe in honesty, transparency, and doing what is right. Excellence: We pursue quality, professionalism, and continuous improvement in everything we undertake. Innovation: We embrace new ideas, creative thinking, and opportunities for positive change. Responsibility: We value accountability and recognise the importance of responsible decisions. Trust: We value relationships built on reliability, mutual respect, and confidence. Growth: We believe in continuous development, learning, and building for the future.
- **Company information** panel (`panel` surface, 20 px radius, `<dl>`): Company name PLINT LIMITED; RC number 10027650; Legal structure Private Company Limited by Shares; Country of incorporation Federal Republic of Nigeria; Email info@plintlimited.com; Registered address (only rendered if configured). There is no Website row. The RC number appears in this panel only.
- Slogan "ANCHOR | INNOVATE | EVOLVE" appears once, in the About page, as a closing line in tracked small caps, with "A Foundation for What's Next."

### 6.4 Contact (`/contact`)
Left column: heading "Start a project", the short line "Tell us what you need. Reach us on WhatsApp, by phone or by email, or send the form.", then three direct contact rows. Right column: the multi-step form (section 7). The registered address row is rendered only if configured. No website link.

Each contact row is one link with an inline SVG icon, a label, the value and a clear action. Panel surface, 20 px radius, 1 px `line` border, hover gold border, minimum height 64 px, minimum 44 px touch target, visible focus ring:

| Row | Label | Value | Action | Link | Accessible name |
|---|---|---|---|---|---|
| WhatsApp | WhatsApp | Chat on WhatsApp | chat arrow | `wa.me` (new tab, `noopener noreferrer`) | Chat with PLINT on WhatsApp |
| Phone | Phone | `phoneDisplay` | Call us | `tel:` | Call PLINT |
| Email | Email | info@plintlimited.com | Email us | `mailto:` | Email PLINT |

Every value comes from `site.config.ts`. No number or address is typed in a template.

### 6.5 Footer and global contact button
Footer: `PlintMark` and wordmark, the slogan in tracked small caps, nav links (Home, Academy, About us, Contact), service links, the three contact methods (WhatsApp, phone, email) as links, "© {year} PLINT LIMITED." and links to Privacy and Terms (routes). No RC number, no website link or text.

**Floating WhatsApp button** (app shell, every page):
- Fixed bottom right, 20 px from the edges on mobile and 28 px on desktop, plus `env(safe-area-inset-bottom)` and `env(safe-area-inset-right)`. Above page content, below the mobile menu, command palette and dialogs. Hidden while the mobile menu or the palette is open.
- 56 px square (52 px under 520 px), 16 px radius, `whatsapp` token background, white WhatsApp glyph as an inline SVG. `<a>` to the `wa.me` link, `target="_blank"`, `rel="noopener noreferrer"`, `aria-label` "Chat with PLINT on WhatsApp", 2 px gold focus ring with 3 px offset.
- Pointer devices: hover or focus expands the label "Chat on WhatsApp" to its left (panel surface, 12 px radius, 180 ms). Decorative only, hidden from assistive technology. No label on touch devices.
- Appears 1.5 s after load with a 250 ms fade and 12 px rise, once, `transform` and `opacity` only, no loop or pulse. Under `prefers-reduced-motion: reduce` it is visible immediately, and it is visible with JavaScript disabled.
- It never covers content: the end of every page and the footer carry bottom padding of at least the button height plus its offset, so the last line and the form's submit button stay clear. It must not collide with call-to-action buttons at 360 px.
- It steps aside (same hide transition, no re-animation on return) while a region marked `[data-fab-avoid]` is on screen. The Academy waitlist carries that marker, so the button never covers the waitlist form. With no marked region on the page, behaviour is unchanged.

### 6.6 Legal pages
`/privacy` and `/terms` as readable typographic pages (max 68ch), content in `privacy.ts` and `terms.ts`, written in plain English for a Nigerian company. Privacy must reference the Nigeria Data Protection Act 2023, state what the contact form collects and why, that submissions are processed by a form-delivery provider (Web3Forms) and forwarded to the company mailbox, retention, and data subject rights, with info@plintlimited.com as the contact. It must also name the Academy waitlist fields and their purpose. Header comment in each file: `DRAFT: requires review by PLINT LIMITED counsel before launch.`

### 6.7 PLINT Academy (`/academy`)

A polished "coming soon" landing page for PLINT ACADEMY, with its navigation entries. The LMS is not built. The structure must let it be built later without a rebuild.

**Brand.** Name `PLINT ACADEMY`, tagline "Learn. Build. Innovate.", descriptor "A digital learning and technology development initiative by PLINT LIMITED." Existing tokens, type, radius scale, gold accent and `PlintMark` only. No new colours. The hero carries a lockup row above the heading: `PlintMark` plus "PLINT ACADEMY" in Manrope 800 with 0.12em tracking.

**Navigation and integration.**
- "Academy" sits after Services in the header, the mobile menu, the footer company links and the command palette ("PLINT Academy"). Active-route underline works for `/academy`.
- `/academy` is prerendered and appears in the sitemap. Title "PLINT Academy | Learn. Build. Innovate."; meta description under 160 characters about a digital learning initiative by PLINT LIMITED, launching soon. The title uses the optional `fullTitle` field of `PageMetadata`, so the legal-name suffix is not appended twice.
- Home shows the Academy teaser (§6.1 item 7).

**Architecture.**
- Lazy feature boundary at `src/app/academy/`, loaded with `loadChildren` at path `academy`. It holds `academy.routes.ts`, `academy.config.ts`, `pages/academy-landing`, `content/`, `models/`, `data/` and `components/`. Academy code imports only from `shared/` and `core/`, never from other pages.
- `ACADEMY_BASE_PATH = '/academy'` in `academy/academy.config.ts` is the only source of Academy links, plus the `academyHref()` helper for in-page anchors.
- `environment.ts` and `environment.development.ts` carry `academy: { status }`, typed `'coming-soon' | 'catalogue' | 'lms'`. Only `'coming-soon'` is implemented; the other values are typed placeholders with comments.
- Models: only `CourseCategory { id, slug, name, summary, iconKey }` and `CourseSummary { id, slug, title, categoryId, level, summary }`.
- Data: abstract `CourseCatalogue` with `getCategories()` and `getCourses()`; `StaticCourseCatalogue` reads `academy/content/categories.ts` (`courses` is empty). Provided in the Academy route providers. Components inject `CourseCatalogue` and never import the content file directly.
- No routes, pages, guards or services for login, registration, dashboard, courses, enrolment, assessments or certificates. No dead links or placeholder pages.
- `docs/academy-architecture.md` records the boundary, the catalogue swap, the planned domain, the five roadmap phases, the backend recommendation, the deployment options, SEO and routing notes, and open decisions.

**Page.**
1. **Hero:** lockup row, H1 "Learn. Build. Innovate.", lede "PLINT Academy is a digital learning and technology development initiative by PLINT LIMITED, created to help people learn digital skills, technology subjects and professional skills." Status badge "Launching soon" (12 px radius, gold dot, no pulsing). Primary "Join the waitlist" to `#waitlist`, secondary "Explore the categories" to `#categories`. Right side reuses `LayerStack` with `academy/content/path.ts`: Foundations, Skills, Projects, Certification. Same entrance, highlight cycle, parallax and mobile chips as the home hero.
2. **Built to grow with you:** roadmap in three columns (stacked on mobile) with hairline separators and small status labels, no dates. Launching first: course categories and catalogue; free learning resources. Coming next: student accounts and dashboard; course enrolment and progress tracking; online assessments and certificates. Later: instructor and course management; paid courses; live classes and virtual training.
3. **Categories (`#categories`):** heading "What you will be able to learn", one quiet "Coming soon" note under the heading, then ten cards (panel surface, 20 px radius, 1 px `line` border, gold Lucide inline SVG at 1.5 px stroke and 24 px, name, one-line summary). Not links. Grid: one column at 360, two at tablet, and 4 + 3 + 3 columns on desktop so no row ends alone.
4. **Who it is for:** Students and beginners; Professionals upgrading their skills; Organisations training their teams. Plain text blocks with hairline separators, no cards, one or two sentences each.
5. **Waitlist (`#waitlist`):** panel with the soft gold glow, heading "Be the first to know", body "PLINT Academy is being built. Join the waitlist and we will email you when courses open." Fields: full name and email (required), interest chips for the ten categories (multi-select, optional), "I am joining as" (Learner, Instructor, Organisation), WhatsApp or phone (optional). Button "Join the waitlist" and the line "We only use your details to tell you about PLINT Academy."
   - **Delivery:** the same `ContactService.submitForm` path as the contact form. JSON POST to `https://api.web3forms.com/submit` with `access_key` (the optional `web3formsWaitlistKey`, else `web3formsKey`), `subject` "New PLINT Academy waitlist signup", `from_name` "PLINT Academy waitlist", `name`, `email`, `form_type` `academy-waitlist`, `joining_as`, `interests` (the selected category names as one comma-separated string, "Not specified" when none), `phone` only when it is given, a short `message` summary ("Waitlist signup. Joining as: …. Interests: …. Phone: …."), and `botcheck` always empty. Nothing else is sent and the payload is never logged.
   - **Guards:** the same honeypot, 3 s minimum fill time, 15 s timeout with a cleared timer, and 30 s client cooldown. A browser-only `localStorage` value holds the lowercased email of the last signup; the same email again shows the confirmation without sending a second email.
   - **States:** idle, sending ("Sending…", disabled, `aria-busy`), success (form replaced by the confirmation block, which takes focus; "You are on the list. We will email you when PLINT Academy opens."), and error ("Your details were not sent. Check your connection and try again, or email info@plintlimited.com." with a `mailto:` prefilled with the subject "Academy waitlist" and a WhatsApp link as the second fallback). Entered data stays in the form on error.
   - **Diagnostics:** in development only, a cause line names the failure class (network, timeout, provider rejection, or unexpected response); in production only the friendly message shows. Both forms share the same delivery code and diagnostics.
   - **Optional auto-response:** `environment.waitlistAutoResponse` (default false). Web3Forms has no request field for it — the autoresponder is switched on in the dashboard and needs a paid plan — so the only documented requirement, an `email` field, is always sent. The README states this.
6. **Closing line:** "PLINT Academy is a digital learning and technology development initiative by PLINT LIMITED."

**Quality.** All copy lives in typed files under `academy/content`. Reveals use the shared directive; motion follows §4 and stops entirely under reduced motion; the page is readable with JavaScript off. The floating WhatsApp button keeps working and must never cover Academy content or the waitlist submit button. Mobile-first, checked at 360, 390, 768, 1024, 1440 and 1920 with screenshots, no horizontal scroll, 44 px touch targets.

## 7. Contact form (no backend)

- **Delivery:** one shared code path, `ContactService.submitForm` in `core/contact.service.ts`, serves the contact form and the Academy waitlist. It posts JSON to `https://api.web3forms.com/submit` with a public `access_key` from `environment.ts` (the key is created for info@plintlimited.com in the Web3Forms dashboard; restrict it to the production domain there). Contact fields: `access_key`, `subject` ("New project enquiry from {name}"), `from_name`, `name`, `email`, `company`, `phone`, `service`, `budget`, `timeline`, `message`, `botcheck` (honeypot). The waitlist sends its own fields through the same method (§6.7). No server code in this repo.
- **Failure classes:** network, timeout, provider rejection (HTTP 200 with `success: false` and a message), and unexpected response (HTTP error, a body that is not JSON, or an unknown payload). In development a cause line under the form names the class; in production only the friendly message shows. A missing or placeholder access key logs a development warning instead of failing silently. Nothing about the visitor's answers is logged.
- **Fallback:** if the request fails or times out (15 s), show the error state with a prefilled `mailto:info@plintlimited.com` link containing the entered subject and message, plus a WhatsApp link to the same `wa.me` address as a second fallback.
- **Phone field:** always optional, never required by any step.
- **Steps (three, with a progress indicator and "Back"):**
  1. What do you need? Single-select chips: Custom software, Web or mobile app, Cloud and DevOps, AI and automation, Enterprise system, Something else.
  2. Scope: budget range (select: Not sure yet, plus ranges from `contact.config.ts`) and timeline (select: As soon as possible, 1 to 3 months, 3 to 6 months, Flexible).
  3. Details: Full name (required), Email address (required), Company (optional), Phone (optional), Message (required, 10 to 3000 chars). Button "Send enquiry".
- Typed reactive forms, per-step validation, validate on blur then on input after the first error, errors linked with `aria-describedby` and announced politely, first invalid field focused. Honeypot hidden (`aria-hidden`, `tabindex=-1`, `autocomplete=off`), minimum fill time 3 s, client cooldown of 30 s after a success.
- States: idle, sending ("Sending…", disabled, `aria-busy`), success (form replaced by a confirmation block that gets focus; copy: "Enquiry sent. We will reply to the email address you provided." plus the quiet line "Need a faster reply? Message us on WhatsApp." as a link), error ("Your enquiry was not sent. Check your connection and try again, or email info@plintlimited.com, or message us on WhatsApp." with both links).
- Never log form contents. Inputs: 12 px radius, 48 px min height, `panel` background, 1 px `line` border, gold focus ring.

## 8. SEO, security, hosting

- Per-route `Title`/`Meta`: titles like "Cloud and DevOps | PLINT LIMITED"; descriptions under 160 chars; canonical; Open Graph and Twitter tags with `og-image.png`; `theme-color` `#07111B`. A route can set `fullTitle` when it needs the complete title without the legal-name suffix.
- JSON-LD: `Organization` (name, legalName, url, email, telephone in E.164, logo, identifier "RC 10027650") and `WebSite`.
- The domain `www.plintlimited.com` never appears as visible text or a visible link. It is allowed only in canonical URLs, Open Graph and Twitter URLs, `sitemap.xml`, `robots.txt`, JSON-LD `url` values and the email address.
- `robots.txt`, `sitemap.xml` generated from the route list, semantic HTML, one `h1` per page.
- Hosting: Cloudflare Pages (static). `public/_headers`: CSP `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.web3forms.com; frame-ancestors 'none'`, plus `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, HSTS, immutable caching for hashed assets.

## 9. Config and structure

`src/app/core/site.config.ts`: name, legal name, RC number, email, website, slogan, `registeredAddress: string | null`, and the contact fields `phoneDisplay`, `phoneE164`, `whatsappDigits`, `whatsappMessage`. The same file exposes the derived link getters `telHref` (`tel:` + `phoneE164`) and `whatsappHref` (`https://wa.me/` + `whatsappDigits` + `?text=` + the URL-encoded `whatsappMessage`). These values exist in this file only; components and templates read them from the config and never hardcode a number or message. `environment.ts`: `web3formsKey`, the optional `web3formsWaitlistKey` (empty means the main key), `waitlistAutoResponse` (default false) and `academy: { status }`. `content/`: `copy.ts`, `services.ts`, `process.ts`, `principles.ts`, `values.ts`, `toolkit.ts`, `work.ts`, `privacy.ts`, `terms.ts`, `contact.config.ts`. Academy content lives under `src/app/academy/content/` and follows the same rules.

```
src/app/
  core/       site.config.ts, seo.service.ts, motion.service.ts (GSAP/Lenis, SSR-safe),
              command-palette.service.ts, mobile-menu.service.ts
  content/    typed content files listed above
  layout/     site-header, site-footer, mobile-menu, command-palette
  shared/     plint-mark, layer-stack (slab renderer + selection), button, section-heading,
              reveal.directive.ts, spotlight.directive.ts, legal-page, form-field, whatsapp-fab
  academy/    lazy feature: academy.routes.ts, academy.config.ts, pages/academy-landing/,
              components/, content/, models/, data/
  pages/      home/, services/, service-detail/, about/, contact/, privacy/, terms/, not-found/
  styles/     tokens and base in styles.css
docs/         academy-architecture.md
public/       brand/, robots.txt, sitemap.xml, site.webmanifest, _headers
reference/    the approved hero prototype
```

Academy may import `shared/` and `core/` only. Other pages may link to `ACADEMY_BASE_PATH`, never to Academy internals.

## 10. Definition of done (every phase)

1. `ng build` passes with zero warnings. Lint and `tsc --noEmit` clean.
2. No hex values outside the token file. No hardcoded copy in templates.
3. Checked visually and by keyboard at 360, 390, 768, 1024, 1440 and 1920 px. No horizontal scroll. Screenshots reviewed.
4. Motion matches section 4 exactly and is fully disabled under reduced motion.
5. The page renders correctly with JavaScript disabled (prerendered HTML readable).
6. A short report: what changed, files touched, what was deferred, and a one-paragraph self-critique against the quality bar.
7. Nothing outside the phase scope was modified.
