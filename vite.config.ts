import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/home/',
  build: { 
    outDir: 'dist',
    chunkSizeWarningLimit: 1000,
    assetsInlineLimit: 0,
  },
  plugins: [react()],
  assetsInclude: [
    'src/Images/**', 'src/Documents/**',
  ],
})
