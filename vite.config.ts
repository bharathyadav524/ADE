import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' + HashRouter = the same build works on
//   https://bharathyadav524.github.io/            (user site repo)
//   https://bharathyadav524.github.io/<repo>/     (project repo)
// without any configuration change.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] },
      },
    },
  },
});
