import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Keep generated asset URLs relative so the app works at both the Vercel
  // domain root and when hosted under a repository subpath.
  base: './',
  plugins: [react()],
})
