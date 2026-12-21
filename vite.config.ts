import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// BASE_PATH : "/" pour un domaine perso ou un dépôt <user>.github.io,
// "/<nom-du-depot>/" pour un site de projet GitHub Pages.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(id)) return 'react'
          if (id.includes('node_modules/three') || id.includes('@react-three') || id.includes('three-stdlib')) return 'three'
          if (id.includes('gsap') || id.includes('lenis') || id.includes('framer-motion')) return 'motion'
        },
      },
    },
  },
})
