import { defineConfig } from 'vite';
import nunjucks from 'nunjucks';

export default defineConfig({
  root: '.',
  server: {
    open: true
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: 'index.html'
    }
  }
});
