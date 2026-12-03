// scripts/generate-blog-bodies.mjs
//
// Writes src/data/blogBodies.json: { slug: html } for every blog post, so
// middleware.ts can hand the FULL article to AI crawlers (ChatGPT,
// Perplexity, Claude ...). Those crawlers do not run JavaScript, so without
// this they only saw a post's title and description. Added 12/3/2026.
//
// Kept small for the edge bundle: images, inline styles, scripts and
// iframes are removed; text, headings, lists, tables and links stay.
// Runs before every build (package.json "prebuild").
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { marked } from 'marked';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'content/blog');

function bodyOf(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const m = normalized.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/);
  return m ? m[1] : normalized;
}

function slim(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/\s(style|class|width|height|loading|decoding)="[^"]*"/gi, '')
    .replace(/<div>\s*<\/div>/gi, '')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

const out = {};
if (fs.existsSync(DIR)) {
  for (const entry of fs.readdirSync(DIR, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const slug = entry.name.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(DIR, entry.name), 'utf-8');
    out[slug] = slim(marked.parse(bodyOf(raw), { async: false }));
  }
}
const outPath = path.join(ROOT, 'src/data/blogBodies.json');
fs.writeFileSync(outPath, JSON.stringify(out));
console.log(`Generated blogBodies.json with ${Object.keys(out).length} posts (${fs.statSync(outPath).size} bytes) -> ${path.relative(ROOT, outPath)}`);
