import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: '127.0.0.1',
    /* source photos are not part of the site; watching them while they are copied stops the server */
    watch: { ignored: ['**/assets-src/**', '**/dist/**'] },
  },
});
