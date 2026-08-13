import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works unmodified on GitHub Pages (project subpath),
// Vercel (root domain) and localhost preview alike.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 1000
  }
})
