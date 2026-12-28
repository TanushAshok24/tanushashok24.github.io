// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { todoMarkdown } from './src/lib/todo-markdown.mjs';

// User site (username.github.io), so it is served from the root: no `base`.
export default defineConfig({
  site: 'https://tanushashok24.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  markdown: {
    processor: satteri({ hastPlugins: [todoMarkdown] }),
  },
});
