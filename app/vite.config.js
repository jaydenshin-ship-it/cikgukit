import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Send API calls to the Python back end during development.
    proxy: { '/api': 'http://127.0.0.1:8000' },
  },
});
