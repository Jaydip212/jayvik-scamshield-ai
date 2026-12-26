// Vite config: frontend 3000, /api request backend 4000 kade pathavte (proxy)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    proxy: { '/api': 'http://localhost:4000' },
  },
});
