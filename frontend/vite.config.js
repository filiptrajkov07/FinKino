import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// During development (npm run dev) every /api call goes to Spring Boot on 8080.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8080'
    }
  }
})
