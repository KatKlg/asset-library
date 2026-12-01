import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { output: { manualChunks(id) {
    if (id.includes('/node_modules/three/src/')) return 'three-math';
    if (id.includes('/node_modules/three/build/three.core')) return 'three-math';
    if (id.includes('/node_modules/three/build/')) return 'three-renderer';
    if (id.includes('/node_modules/react') || id.includes('/node_modules/scheduler')) return 'react-ui';
  } } } },
  server: { host: '0.0.0.0', port: 18068, strictPort: true, watch: { usePolling: true, interval: 350, ignored: ['**/validation/**', '**/dist/**', '**/.server-pid'] } },
  preview: { host: '0.0.0.0', port: 18068, strictPort: true },
});
