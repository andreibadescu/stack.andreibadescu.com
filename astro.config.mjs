// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://stack.andreibadescu.com',
  // /cni is served from cni.html, so the page lives at exactly that URL.
  build: { format: 'file', inlineStylesheets: 'never' },
  // No inline assets: the CSP allows only files from this origin.
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
