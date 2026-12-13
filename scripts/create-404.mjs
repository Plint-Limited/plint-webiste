import { copyFileSync, existsSync } from 'node:fs';

const source = 'dist/plint-limited/browser/404/index.html';
const target = 'dist/plint-limited/browser/404.html';

if (!existsSync(source)) {
  throw new Error(`The prerendered 404 page was not found at ${source}.`);
}

copyFileSync(source, target);
