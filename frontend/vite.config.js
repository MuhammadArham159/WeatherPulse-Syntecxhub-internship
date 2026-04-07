import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react:    ['react','react-dom'],
          router:   ['react-router-dom'],
          motion:   ['framer-motion'],
          vendor:   ['axios','zustand'],
          icons:    ['lucide-react'],
        },
      },
    },
  },
  optimizeDeps: {
    include: ['react','react-dom','axios','zustand','lucide-react'],
  },
})