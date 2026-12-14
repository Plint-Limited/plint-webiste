# PLINT LIMITED

The website of PLINT LIMITED, built with Angular, Tailwind CSS v4, GSAP and Lenis.

`PROJECT_SPEC.md` is the single source of truth. `reference/PLINT LIMITED _ Hero prototype.html` is the approved visual and motion reference.

## Requirements

- Node.js 22.22.3 or newer, 24.15 or newer, or 26 (`node --version`). This is the engine range of Angular CLI 22.
- npm 10 or newer

## Install

```bash
npm install
```

## Develop

```bash
npm start
```

The app is served at `http://localhost:4200/`. The development server does not prerender, so `/404` and per-route metadata behave as they do in the browser, not in the built output.

## Build and prerender

```bash
npm run build
```

The build statically prerenders every route into `dist/plint-limited/browser/`. After `ng build` it runs two small scripts:

- `scripts/create-404.mjs` copies the prerendered `/404` page to `404.html`.
- `scripts/create-sitemap.mjs` writes `sitemap.xml` from the prerendered route list, so a new route is added automatically once it is prerendered.

Serving the output needs one rewrite rule: unknown paths return `/404.html` with a 404 status. Cloudflare Pages does this automatically.

## Checks

```bash
npm run lint
npm run typecheck
npm run format:check
```

## Deploy to Cloudflare Pages

1. Connect the repository `Plint-Limited/plint-webiste` in the Cloudflare Pages dashboard.
2. Build command: `npm run build`.
3. Build output directory: `dist/plint-limited/browser`.
4. Environment: no build-time variables. The form key is read from the environment files, so it must be set in the repository before deploy (see below).
5. Attach `www.plintlimited.com` under Custom domains. Redirect the apex to `www`.

`public/_headers` is copied to the output and sets the Content Security Policy, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and `Strict-Transport-Security`. `public/robots.txt` allows all pages and points to `/sitemap.xml`.

## Contact form delivery

The `/contact` form sends submissions to Web3Forms. Create an account for `info@plintlimited.com` in the Web3Forms dashboard and create an access key for that inbox. Restrict the key to `www.plintlimited.com` in the dashboard before launch. The key is public in the browser bundle, so this restriction is required.

Put the key in `web3formsKey` in `src/environments/environment.ts`; use the placeholder in `src/environments/environment.development.ts` for local work. Both files contain `YOUR_WEB3FORMS_ACCESS_KEY` as a placeholder. Do not commit a real key.

## Edit content

All copy and data live in `src/app/content/`, one file per subject. Components read from these files, so most changes need no template edit.

| File              | What it holds                                          |
| ----------------- | ------------------------------------------------------ |
| `copy.ts`         | Home and shared section copy, headings and button text |
| `services.ts`     | The five services and their detail pages               |
| `layers.ts`       | The four stack layers, names and descriptions          |
| `process.ts`      | The five process steps                                 |
| `principles.ts`   | Guiding principles                                     |
| `values.ts`       | Company values                                         |
| `work.ts`         | Work examples                                          |
| `toolkit.ts`      | The toolkit marquee                                    |
| `privacy.ts`      | Privacy policy sections                                |
| `terms.ts`        | Terms of use sections                                  |
| `contact.config.ts` | Contact channels and form options                    |
| `command-palette.ts` | Palette commands                                    |

Company details (name, RC number, email, website, slogan, registered address) are in `src/app/core/site.config.ts`. Set `registeredAddress` when the client provides it; the About and Contact pages show the postal address only when it is set.

Legal documents carry an update date. Change `updated` and `updatedIso` in `privacy.ts` and `terms.ts` when the text changes, and have it reviewed before publishing.

Route titles, descriptions, canonical URLs and JSON-LD are set per route in `src/app/core/seo.service.ts`.

## Swap the logo

The mark in the header and footer is not an image file. It is inline SVG built from the slab geometry in `src/app/shared/plint-mark/plint-mark.ts` (`TIER_HALF_SIZES`, `GOLD_TIER_INDEX`, and the slab helpers in `src/app/shared/slab-geometry.ts`).

- **Same mark, different colour:** change the gold stop colours in `src/app/shared/plint-mark/plint-mark.css`.
- **New SVG artwork:** replace the `<svg>` inside `src/app/shared/plint-mark/plint-mark.html` with the new one. Keep `viewBox`, `aria-hidden="true"` and `focusable="false"` (the link around it carries the accessible name), and keep the `mark`/`wordmark` classes so the header, footer and mobile menu keep their layout.
- **Favicons and social image:** replace the PNG/ICO files in `public/brand/favicons/` and `public/brand/og-image.png` with files of the same name and size. The manifest in `public/site.webmanifest` points at the 192, 512 and maskable icons.
