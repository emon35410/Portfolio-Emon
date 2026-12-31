import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        // Static 404 page — Netlify/Vercel serve dist/404.html for unknown URLs
        notFound: resolve(__dirname, '404.html'),
      },
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('\\react\\')) {
            return 'react-vendor'
          }
          if (id.includes('framer-motion')) return 'motion-vendor'
          if (id.includes('lucide-react') || id.includes('react-icons')) return 'icons-vendor'
          if (id.includes('ogl') || id.includes('@studio-freight/lenis')) return 'fx-vendor'
          return 'vendor'
        },
      },
    },
  },
})
