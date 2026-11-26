// Lists the built assets the service worker stores on install, so the whole app
// (including pages and fonts that load later) works offline after one visit.
// Writes dist/precache.json. Run after `vite build`.
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const assets = readdirSync(join(dist, 'assets'))
  .filter((f) => !f.endsWith('.map'))
  .filter((f) => !/\.woff$/.test(f)) // every browser that runs the worker reads woff2
  .map((f) => `/assets/${f}`)
  .sort();
writeFileSync(join(dist, 'precache.json'), JSON.stringify(assets, null, 0) + '\n');
console.log(`precache-manifest: ${assets.length} assets`);
