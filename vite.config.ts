import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['@dimforge/rapier3d-compat'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@pixiv/three-vrm'],
          physics: ['@dimforge/rapier3d-compat'],
          network: ['trystero', '@supabase/supabase-js'],
        },
      },
    },
  },
});
