import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: {
      '/v1': {
        target: 'https://YOUR-WORKER.workers.dev',
        changeOrigin: true,
      }
    }
  }
})
