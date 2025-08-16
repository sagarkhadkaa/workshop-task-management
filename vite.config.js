import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite config with React + Tailwind CSS v4 plugin (no postcss.config.js needed)
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
