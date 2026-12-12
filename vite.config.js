import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/link-in-bio-app/',
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./app.html', import.meta.url)),
      },
    },
  },
})
