#!/usr/bin/env node
/**
 * Visual check: screenshots every page at 390 / 768 / 1440 px in light and dark,
 * headless, from the built site in dist/. Fails on horizontal overflow, console
 * errors, failed requests, or images without alt text.
 *
 *   npm run build && npm run screenshots
 *
 * Output goes to screenshots/ (gitignored). Needs a Chromium that matches the
 * pinned playwright version: `npx playwright install chromium` once, locally.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST = path.resolve('dist');
const OUT = path.resolve('screenshots');
const WIDTHS = [390, 768, 1440];
const SCHEMES = ['light', 'dark'];
const PAGES = [
  ['home', '/'],
  ['beyond', '/beyond/'],
  ['solver', '/projects/hypersonic-panel-solver/'],
  ['404', '/this-page-does-not-exist/'],
];

if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.pdf': 'application/pdf', '.txt': 'text/plain',
};

// Minimal static server that behaves like GitHub Pages (dir/index.html, 404.html).
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = path.join(DIST, url);
  if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  let status = 200;
  if (!fs.existsSync(file)) { file = path.join(DIST, '404.html'); status = 404; }
  res.writeHead(status, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ headless: true });
const problems = [];

try {
  for (const scheme of SCHEMES) {
    for (const width of WIDTHS) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: scheme,
        reducedMotion: 'reduce',
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      for (const [name, route] of PAGES) {
        const tag = `${name} @ ${width}px ${scheme}`;
        page.removeAllListeners('console');
        page.removeAllListeners('requestfailed');
        page.on('console', (m) => {
          if (m.type() !== 'error') return;
          // The 404 route's own document is a 404 by design.
          if (name === '404' && /status of 404/.test(m.text()) && m.location().url === base + route) return;
          problems.push(`${tag}: console error: ${m.text()}`);
        });
        page.on('requestfailed', (r) => problems.push(`${tag}: request failed: ${r.url()}`));

        await page.goto(base + route, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 0) problems.push(`${tag}: horizontal overflow of ${overflow}px`);

        const noAlt = await page.locator('img:not([alt]), img[alt=""]').count();
        if (noAlt > 0) problems.push(`${tag}: ${noAlt} image(s) without alt text`);

        await page.screenshot({ path: path.join(OUT, `${name}-${width}-${scheme}.png`), fullPage: true });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}

const shots = PAGES.length * WIDTHS.length * SCHEMES.length;
if (problems.length) {
  console.error(`Screenshot check failed (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`OK: ${shots} screenshots in ${path.relative(process.cwd(), OUT)}/`);
