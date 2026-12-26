import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Security note: API keys are intentionally NOT injected via `define`.
// Client bundles are public; any LLM calls must go through a backend proxy.
export default defineConfig({
  server: {
    port: 3000,
    host: '127.0.0.1',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
