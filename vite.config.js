import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function resolveBase() {
  if (process.env.VITE_BASE_PATH) {
    const base = process.env.VITE_BASE_PATH;
    return base.endsWith('/') ? base : `${base}/`;
  }
  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository) return '/';
  const [owner, name] = repository.split('/');
  return name === `${owner}.github.io` ? '/' : `/${name}/`;
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    clearMocks: true,
    restoreMocks: true
  }
});
