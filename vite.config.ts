import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png': path.resolve(
        __dirname,
        './src/assets/0a68532fb3fe4db35b6d3f780da996b6c124df81.png'
      ),
      '@': path.resolve(__dirname, './src'),
      '@contracts': path.resolve(__dirname, './contracts/v1'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
  },
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});