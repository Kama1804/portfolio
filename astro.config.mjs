// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

/** Dev only: serve the standalone diary page at /diary-maintenance/ so the menu link works locally. */
const diaryPreview = {
  name: 'diary-preview',
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    server.middlewares.use('/diary-maintenance', (req, res, next) => {
      if (req.url !== '/' && req.url !== '/index.html') return next();
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(readFileSync(new URL('./diary-maintenance/index.html', import.meta.url)));
    });
  }
};

export default defineConfig({
  site: 'https://kamaputra.site',
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss(), diaryPreview] }
});
