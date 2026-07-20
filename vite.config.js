import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standalone landing page — no backend, no proxy needed.
export default defineConfig({
  plugins: [react()],
});
