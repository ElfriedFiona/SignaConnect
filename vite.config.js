import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base './' : l'application fonctionne depuis n'importe quel sous-dossier d'un hébergement statique.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
    css: false
  }
});
