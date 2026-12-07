import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { articleMeta } from './scripts/articleMeta.ts'

// server build of the app, used only by scripts/prerender.mjs at build time
// the moment of the build: the prerendered pages and the first client render list the
// articles published by then, so hydration matches; the live clock takes over afterwards
const BUILD_NOW = JSON.stringify(process.env.BUILD_NOW ?? new Date().toISOString())
process.env.BUILD_NOW ??= JSON.parse(BUILD_NOW)

export default defineConfig({
  define: { __BUILD_NOW__: BUILD_NOW },
  plugins: [articleMeta(), react()],
  publicDir: false,
  build: { ssr: 'src/entry-server.tsx', outDir: 'node_modules/.prerender', emptyOutDir: true, copyPublicDir: false },
  ssr: { noExternal: true },
})
