import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Full reload on save so WebGL/Canvas updates are visible (HMR often fails with 3D)
    hmr: false,
  },
})
