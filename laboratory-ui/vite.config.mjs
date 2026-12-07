import { defineConfig } from 'vite';

export default defineConfig({
  base: '/lab-assets/',
  build: {
    manifest: true,
    outDir: 'build/vite',
    rollupOptions: {
      input: 'src/main.tsx'
    }
  }
});
