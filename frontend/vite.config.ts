import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Local dev only: with VITE_API_BASE_URL=/api, calls go through Vite to the
  // live API, so the browser doesn't hit the API's CORS rules on localhost.
  server: {
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET ?? 'https://portfolio-api-on29.onrender.com',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Libraries in their own files: they change less often than the site,
        // so browsers keep them cached between deploys.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          styled: ['styled-components'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },
})
