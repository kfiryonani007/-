import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative, not absolute: makes the built dist/index.html work when opened
  // directly as a file (file://) and not only when served by a web server.
  // If deploying to a sub-path host (e.g. GitHub Pages), '/repo-name/' also
  // works there.
  base: './',
});
