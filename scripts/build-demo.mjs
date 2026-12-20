// Bundles the demo into a single self-contained HTML file: demo/dist/index.html
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const names = ['house', 'search', 'bell', 'shopping-cart', 'mail', 'settings', 'user', 'calendar'];
const lucide = Object.fromEntries(
  names.map((n) => [n, readFileSync(`node_modules/lucide-static/icons/${n}.svg`, 'utf8').replace(/<!--.*?-->/s, '').replace(/width="24"/, 'width="32"').replace(/height="24"/, 'height="32"').trim()]),
);
writeFileSync('demo/lucide.generated.ts', `export const LUCIDE: Record<string, string> = ${JSON.stringify(lucide, null, 2)};\n`);

const out = await build({ entryPoints: ['demo/main.ts'], bundle: true, format: 'esm', minify: false, write: false, target: 'es2020' });
const js = out.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
const html = readFileSync('demo/index.html', 'utf8').replace('<!--APP-->', `<script type="module">${js}</script>`);
mkdirSync('demo/dist', { recursive: true });
writeFileSync('demo/dist/index.html', html);
console.log(`demo/dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);
