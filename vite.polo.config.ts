import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The T-shirt studio (apps/polotervezo): a standalone app with its own page, styles and
// data. Relative asset paths, so the same build runs under /polotervezo/ or any other folder.
export default defineConfig({
  root: 'apps/polotervezo',
  base: './',
  plugins: [react()],
  // the app has its own plain CSS: keep the site's Tailwind out of it
  css: { postcss: { plugins: [] } },
  build: {
    outDir: '../../dist/polotervezo',
    emptyOutDir: true,
    cssTarget: ['chrome100', 'edge100', 'firefox100', 'safari15'],
    chunkSizeWarningLimit: 1200,
  },
})
