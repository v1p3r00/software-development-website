import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seoPages } from './scripts/seo.ts'
import { pageDataDev } from './scripts/pageDataDev.ts'

// https://vite.dev/config/
// the moment of the build: the prerendered pages and the first client render list the
// articles published by then, so hydration matches; the live clock takes over afterwards.
// scripts/build.mjs sets BUILD_NOW once for both builds and the prerenderer.
const BUILD_NOW = JSON.stringify(process.env.BUILD_NOW ?? new Date().toISOString())
process.env.BUILD_NOW ??= JSON.parse(BUILD_NOW)

export default defineConfig({
  define: { __BUILD_NOW__: BUILD_NOW },
  plugins: [react(), seoPages(), pageDataDev()],
  build: {
    // Vite's default CSS target lets the minifier rewrite (min-width: 640px) into
    // range syntax (width>=640px). Safari before 16.4 ignores that, so older
    // iPhones lose every responsive rule, and site checkers report "no media
    // queries". These targets keep the classic min-width/max-width form.
    cssTarget: ['chrome100', 'edge100', 'firefox100', 'safari15'],
    // the prerenderer reads it to preload each page's own code (scripts/prerender.mjs)
    manifest: true,
  },
})
