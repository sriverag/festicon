import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Relative addresses, so the built shop works from any folder of a site.
  base: './',
  // The built page contains React, Lucide and two fonts, so their licences go with it.
  build: { license: { fileName: 'licenses.md' } },
  // This example lives inside the library's own repository, so let the dev server read the built package.
  server: { fs: { allow: ['../..'] } },
});
