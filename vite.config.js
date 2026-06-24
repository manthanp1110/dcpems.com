import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // or vue/svelte if you use those

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'https://dcpems.com'
    ]
  }
})
