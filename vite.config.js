import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // IMPORTANT: This must match your GitHub repository name exactly.
  base: '/TicketVarifierTicketEvolution/', 
  plugins: [react()],
})
