import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` matches the GitHub Pages path: https://laurad3.github.io/minicart-react/
export default defineConfig({
  base: '/minicart-react/',
  plugins: [react()],
});
