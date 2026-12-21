// The drop-in browser build: dist/festicon.js, one minified ES module with no imports.
import { build } from 'esbuild';
import { statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';

const outfile = 'dist/festicon.js';
await build({ entryPoints: ['src/browser.ts'], bundle: true, format: 'esm', minify: true, target: 'es2020', outfile });
const kb = (n) => (n / 1024).toFixed(1);
console.log(`${outfile} (${kb(statSync(outfile).size)} KB, ${kb(gzipSync(readFileSync(outfile)).length)} KB gzipped)`);
