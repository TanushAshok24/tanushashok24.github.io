// @ts-check
import { defineConfig } from 'astro/config';

// User site (username.github.io), so it is served from the root: no `base`.
export default defineConfig({
  site: 'https://tanushashok24.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
