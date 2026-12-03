import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // '/' for Vercel, Cloudflare Pages and custom domains; '/repo-name/' for GitHub Pages.
  let base = env.VITE_BASE_PATH || '/';
  base = `/${base}/`.replace(/\/+/g, '/');

  return {
    base,
    plugins: [
      react(),
      {
        // GitHub Pages has no rewrite rules: it serves 404.html for deep links.
        name: 'github-pages-spa-fallback',
        closeBundle() {
          if (env.GITHUB_PAGES === 'true') {
            copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'));
          }
        },
      },
    ],
    build: { chunkSizeWarningLimit: 950 },
  };
});
