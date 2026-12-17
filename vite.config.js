import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-m2s1/
export default defineConfig({
  base: '/joye-m2s1/',
  server: {
    port: 5187,
    open: false
  },
  preview: {
    port: 4187
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
