#!/usr/bin/env node
/**
 * Visual check: screenshots every page at 390 / 768 / 1440 px in light and dark,
 * headless, from the built site in dist/. Fails on horizontal overflow, console
 * errors, failed requests, images without alt text, or any text below WCAG AA
 * 4.5:1 contrast (applied to all text, large or not). Reports the lowest contrast
 * ratio and smallest font size per color scheme.
 *
 *   npm run build && npm run screenshots
 *   SCREENSHOT_SCALE=2 npm run screenshots   # sharper images for people to look at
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
const SCALE = Number(process.env.SCREENSHOT_SCALE) || 1;
const AA = 4.5;
const PAGES = [
  ['home', '/'],
  ['beyond', '/beyond/'],
  ['solver', '/projects/hypersonic-panel-solver/'],
  ['research-intelligence', '/projects/research-intelligence-system/'],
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
const audit = Object.fromEntries(SCHEMES.map((s) => [s, { contrast: null, font: null }]));

/** In-page: every element with its own visible text -> color, effective background, size. */
function measureText() {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { r, g, b, a };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    for (let n = el; n; n = n.parentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('.visually-hidden, .skip-link')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    const fg = parse(cs.color);
    const bg = bgOf(el);
    // Blend semi-transparent text over its background.
    const mix = { r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a) };
    const [l1, l2] = [lum(mix), lum(bg)].sort((a, b) => b - a);
    out.push({
      ratio: (l1 + 0.05) / (l2 + 0.05),
      size: parseFloat(cs.fontSize),
      text: [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim().slice(0, 50),
      tag: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''),
    });
  }
  return out;
}

try {
  for (const scheme of SCHEMES) {
    for (const width of WIDTHS) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: scheme,
        reducedMotion: 'reduce',
        deviceScaleFactor: SCALE,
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

        for (const t of await page.evaluate(measureText)) {
          const a = audit[scheme];
          if (!a.contrast || t.ratio < a.contrast.ratio) a.contrast = { ...t, where: tag };
          if (!a.font || t.size < a.font.size) a.font = { ...t, where: tag };
          if (t.ratio < AA) problems.push(`${tag}: contrast ${t.ratio.toFixed(2)}:1 on ${t.tag} "${t.text}"`);
        }

        await page.screenshot({ path: path.join(OUT, `${name}-${width}-${scheme}.png`), fullPage: true });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}

for (const [scheme, a] of Object.entries(audit)) {
  console.log(
    `${scheme}: lowest contrast ${a.contrast.ratio.toFixed(2)}:1 (${a.contrast.tag} "${a.contrast.text}"), ` +
      `smallest text ${a.font.size}px (${a.font.tag} "${a.font.text}")`,
  );
}

const shots = PAGES.length * WIDTHS.length * SCHEMES.length;
if (problems.length) {
  console.error(`Screenshot check failed (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`OK: ${shots} screenshots in ${path.relative(process.cwd(), OUT)}/`);
