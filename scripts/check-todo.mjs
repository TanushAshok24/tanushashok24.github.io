#!/usr/bin/env node
/**
 * Fails if any visible TODO remains in the built site (dist/).
 * Looks at rendered text (not scripts, styles, or comments), user-visible
 * attributes, meta descriptions and titles, and any [data-todo] placeholder.
 *
 *   node scripts/check-todo.mjs            # fail on any TODO (deploy)
 *   node scripts/check-todo.mjs --report   # list them, exit 0 (CI on draft work)
 */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { walk } from './lib.mjs';

const REPORT_ONLY = process.argv.includes('--report');
const DIST = path.resolve('dist');
const PATTERN = /\bTODO\b/;
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder', 'value'];
const META = 'meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]';

if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const hits = [];
const snip = (s) => s.replace(/\s+/g, ' ').trim().slice(0, 100);

for (const file of walk(DIST, ['.html'])) {
  const rel = path.relative(DIST, file);
  const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
  $('script, style, noscript, template').remove();

  $('[data-todo]').each((_, el) => hits.push(`${rel}: placeholder "${snip($(el).text())}"`));
  $('[data-todo]').remove();

  const title = $('title').text();
  if (PATTERN.test(title)) hits.push(`${rel}: <title> "${snip(title)}"`);

  $(META).each((_, el) => {
    const content = $(el).attr('content') ?? '';
    if (PATTERN.test(content)) hits.push(`${rel}: ${$(el).attr('name') ?? $(el).attr('property')} "${snip(content)}"`);
  });

  $('body *').each((_, el) => {
    for (const attr of ATTRS) {
      const v = $(el).attr(attr);
      if (v && PATTERN.test(v)) hits.push(`${rel}: ${attr}="${snip(v)}"`);
    }
  });

  // Text left after placeholders are removed: TODOs that skipped the <Todo> markup.
  $('body')
    .find('*')
    .addBack()
    .contents()
    .each((_, node) => {
      if (node.type === 'text' && PATTERN.test(node.data)) hits.push(`${rel}: text "${snip(node.data)}"`);
    });
}

if (hits.length === 0) {
  console.log('check-todo: no visible TODOs in dist/');
  process.exit(0);
}

const msg = `check-todo: ${hits.length} visible TODO(s) in dist/:\n  ${hits.join('\n  ')}`;
if (REPORT_ONLY) {
  console.log(msg);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${hits.length} visible TODO(s)\n\n${hits.map((h) => `- \`${h}\``).join('\n')}\n`);
  }
  process.exit(0);
}
console.error(`${msg}\n\nResolve them, or mark unfinished entries draft: true, before deploying.`);
process.exit(1);
