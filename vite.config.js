import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { portfolioFallback } from './build/portfolioFallback.js';

export default defineConfig({
  plugins: [react(), portfolioFallback()],

  server: {
    host: '127.0.0.1',
    strictPort: true,
    allowedHosts: [
      'paradisaical-finn-uncolourably.ngrok-free.dev',
    ],
  },

  preview: {
    host: '127.0.0.1',
    strictPort: true,
  },
});
