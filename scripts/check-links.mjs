#!/usr/bin/env node
/**
 * Fails on broken internal links in dist/: every site-relative href/src/srcset
 * must resolve to a built file, and every #fragment to an id on the target page.
 * External links are not fetched.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { walk } from './lib.mjs';

const DIST = path.resolve('dist');
const SITE = 'https://tanushashok24.github.io';
if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const pages = new Map(); // abs file -> cheerio doc
const load = (file) => {
  if (!pages.has(file)) pages.set(file, cheerio.load(fs.readFileSync(file, 'utf8')));
  return pages.get(file);
};

/** Map a URL path to the file GitHub Pages would serve, or null. */
function resolveFile(urlPath) {
  const p = path.join(DIST, decodeURIComponent(urlPath));
  if (!p.startsWith(DIST)) return null;
  for (const c of [p, path.join(p, 'index.html'), `${p}.html`]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

const broken = [];
const htmlFiles = walk(DIST, ['.html']);

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file);
  const $ = load(file);
  const pageUrl = new URL('/' + rel.replace(/index\.html$/, '').replace(/\\/g, '/'), SITE);

  const refs = [];
  $('a[href], link[href]').each((_, el) => refs.push($(el).attr('href')));
  $('img[src], script[src], source[src]').each((_, el) => refs.push($(el).attr('src')));
  $('img[srcset], source[srcset]').each((_, el) =>
    $(el).attr('srcset').split(',').forEach((s) => refs.push(s.trim().split(/\s+/)[0])),
  );

  for (const ref of refs) {
    if (!ref || /^(mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    const url = new URL(ref, pageUrl);
    if (url.origin !== SITE) continue; // external: not checked
    const target = resolveFile(url.pathname);
    if (!target) {
      broken.push(`${rel}: ${ref} (no file for ${url.pathname})`);
      continue;
    }
    if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (load(target)(`[id="${id}"]`).length === 0) broken.push(`${rel}: ${ref} (no #${id} on target)`);
    }
  }
}

if (broken.length) {
  console.error(`check-links: ${broken.length} broken internal link(s):\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-links: ${htmlFiles.length} pages, no broken internal links`);
