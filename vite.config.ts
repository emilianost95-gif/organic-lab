import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// base: ruta donde se publica en GitHub Pages -> emilianost95-gif.github.io/organic-lab/
export default defineConfig({
  base: '/organic-lab/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
