import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

/** Serve /work/<slug> from the case-study entry in dev and preview, mirroring
 *  the Vercel rewrite in vercel.json. */
const SERVICE_ROUTE = /^\/(ai-agent-development|healthcare-ai-agents|ai-automation-small-business|ai-for-law-firms|rag-development)\/?(\?.*)?$/

const caseStudyRoutes = (): Plugin => {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url && /^\/work\/[^/?#]+\/?(\?.*)?$/.test(req.url)) req.url = '/project-detail.html'
    else if (req.url && SERVICE_ROUTE.test(req.url)) req.url = '/service.html'
    next()
  }
  return {
    name: 'case-study-routes',
    configureServer: server => { server.middlewares.use(rewrite) },
    configurePreviewServer: server => { server.middlewares.use(rewrite) },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), caseStudyRoutes()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  // The build-time renderer bundles these, so Node never has to resolve their
  // CommonJS/ESM exports at prerender time.
  ssr: { noExternal: ['react-helmet-async', 'framer-motion', '@studio-freight/lenis', '@vercel/analytics'] },
  server: {
    port: 5173,
    host: true,
    open: true,
    hmr: {
      overlay: true,
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Never ship sourcemaps: Vercel does not set NODE_ENV for the build step,
    // so the previous `NODE_ENV !== 'production'` check leaked maps to prod.
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'project-detail': resolve(__dirname, 'project-detail.html'),
        service: resolve(__dirname, 'service.html'),
      },
      output: {
        // React gets its own long-cached vendor chunk.
        manualChunks(id) {
          if (id.includes('vite/preload-helper')) return 'react-vendor'
          if (!id.includes('node_modules')) return
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor'
        },
      },
    },
  },
})
