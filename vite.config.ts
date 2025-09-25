import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/mi_club_app/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

