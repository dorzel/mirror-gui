import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Lightning CSS does not provide native binaries for ppc64le or s390x.
    cssMinify: 'esbuild',
    outDir: 'dist',
    sourcemap: true,
  },
});
