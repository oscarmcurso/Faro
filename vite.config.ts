import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// La app siempre se abre en http://localhost:3000.
// strictPort hace que, si el puerto 3000 está ocupado, Vite avise y se pare
// en lugar de cambiarse a otro puerto.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
