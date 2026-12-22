import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // This example lives inside the library's own repository, so let the dev server read the built package.
  server: { fs: { allow: ['../..'] } },
});
