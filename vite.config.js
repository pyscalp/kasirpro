import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        pos: resolve(__dirname, 'pos.html'),
        master: resolve(__dirname, 'master.html'),
        laporan: resolve(__dirname, 'laporan.html'),
        stok: resolve(__dirname, 'stok.html'),
      }
    }
  },
  server: {
    port: 3000
  }
});