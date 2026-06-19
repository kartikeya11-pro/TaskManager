const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');

// We use CommonJS or ES modules depending on package type. Since we specified "type": "module" in frontend/package.json, we should write it in ES Module syntax.
// Let's rewrite it in ES Module syntax!
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});
