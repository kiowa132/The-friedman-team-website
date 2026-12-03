// scripts/indexnow-ping.mjs
//
// Tells Bing (and through it ChatGPT search, Copilot, DuckDuckGo, Yandex)
// about new or changed pages right away instead of waiting for a crawl.
// IndexNow: https://www.indexnow.org. The key file lives at
// public/e1d2054b83f9c67a.txt so the search engines can verify the site.
//
// Usage:
//   node scripts/indexnow-ping.mjs                 every URL in public/sitemap.xml
//   node scripts/indexnow-ping.mjs /guides/x /blog/y   just these paths
//
// Run it after a new guide, blog post or big page change has gone live.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const HOST = 'www.friedmanreteam.com';
const KEY = 'e1d2054b83f9c67a';

let urls = process.argv.slice(2).map((p) => (p.startsWith('http') ? p : `https://${HOST}${p.startsWith('/') ? p : `/${p}`}`));
if (!urls.length) {
  const xml = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: sent ${urls.length} URL(s), response ${res.status} ${res.statusText}`);
if (res.status >= 400) {
  console.log(await res.text());
  process.exitCode = 1;
}
