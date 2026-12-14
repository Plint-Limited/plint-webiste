import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const browserDir = 'dist/plint-limited/browser';
const target = join(browserDir, 'sitemap.xml');
const config = readFileSync('src/app/core/site.config.ts', 'utf8');
const website = config.match(/website:\s*'([^']+)'/)?.[1];

if (!website) {
  throw new Error('The website URL was not found in src/app/core/site.config.ts.');
}

/** Every prerendered page except the 404 page becomes a route. */
function collectRoutes(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory()) {
      return [];
    }

    const fullPath = join(directory, entry.name);

    if (entry.name === '404') {
      return [];
    }

    const route = `/${relative(browserDir, fullPath).split('\\').join('/')}/`;
    const nested = collectRoutes(fullPath);

    return existsSync(join(fullPath, 'index.html')) ? [route, ...nested] : nested;
  });
}

const routes = ['/', ...collectRoutes(browserDir).sort()];
const urls = routes.map((route) => `  <url>\n    <loc>${website}${route}</loc>\n  </url>`);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

writeFileSync(target, xml);
console.log(`Sitemap written with ${routes.length} routes.`);
