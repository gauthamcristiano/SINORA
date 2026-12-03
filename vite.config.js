import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // For a GitHub Pages project site, change this to '/your-repository-name/'.
  // For Vercel or Cloudflare Pages, keep '/'.
  base: '/'
})
