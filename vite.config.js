import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // <-- Add this
import path from 'path';

export default defineConfig({
  plugins: [react()], // <-- Enable React & new JSX transform
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});