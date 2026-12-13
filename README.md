# PLINT LIMITED

The website of PLINT LIMITED, built with Angular, Tailwind CSS v4, GSAP and Lenis.

`PROJECT_SPEC.md` is the single source of truth. `reference/PLINT LIMITED _ Hero prototype.html` is the approved visual and motion reference.

## Structure

```
src/app/
  content/    typed copy and data, one file per subject
  core/       site config, SEO, motion, palette
  layout/     site header, footer, mobile menu, command palette
  pages/      one lazy-loaded folder per route
  shared/     reusable standalone components and directives
public/       brand assets, robots.txt, sitemap.xml, site.webmanifest, _headers
```

## Development

```bash
npm start
```

The app is served at `http://localhost:4200/`.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

The production build is statically prerendered into `dist/plint-limited/browser/`.

## Contact form delivery

The `/contact` form sends submissions to Web3Forms. Create an account for `info@plintlimited.com` in the Web3Forms dashboard and create an access key for that inbox. Restrict the key to `www.plintlimited.com` in the dashboard before launch. The key is public in the browser bundle, so this restriction is required. Put the key in `web3formsKey` in `src/environments/environment.ts`; use a separate key or the placeholder in `src/environments/environment.development.ts` for local work. Do not commit a real key. The environment files contain `YOUR_WEB3FORMS_ACCESS_KEY` as a placeholder.
