import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// `base` matches the GitHub Pages path: https://laurad3.github.io/minicart-react/
export default defineConfig({
  base: '/minicart-react/',
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Lets partials import each other from the scss root, e.g. @import 'includes/env'
        loadPaths: [fileURLToPath(new URL('./src/scss', import.meta.url))],
      },
    },
  },
});
