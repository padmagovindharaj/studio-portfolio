import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'client',
  publicDir: 'public',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
  server: {
    port: 5173,
    // The frontend imports validation rules from /shared.
    fs: { allow: ['..'] },
    proxy: { '/api': `http://localhost:${process.env.API_PORT ?? 3001}` },
  },
  preview: { proxy: { '/api': `http://localhost:${process.env.API_PORT ?? 3001}` } },
});
