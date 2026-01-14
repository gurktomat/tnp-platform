import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    proxy: { '/api': 'http://localhost:8000' },
  },
  preview: {
    host: true,
    port: 4173,
    // Allow tunnels (wildcard)
    allowedHosts: ['*'],
  },
})
