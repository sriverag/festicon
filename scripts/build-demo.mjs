// Builds the site into demo/dist: the landing page as a single self-contained HTML file (index.html),
// and, through build-sets.mjs, a static page per celebration with its drawings as SVG files, and sitemap.xml.
import { build } from 'esbuild';
import { readFileSync, readdirSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { buildSets } from './build-sets.mjs';
import { readmeImage } from './readme-image.mjs';

// Lucide's own SVGs, inlined, to show a third-party library being auto-swapped.
const names = [
  'house', 'search', 'user', 'settings', 'bell', 'heart', 'star', 'shopping-cart', 'mail', 'calendar', 'message-square', 'trash-2', 'folder', 'image',
  'menu', 'x', 'check', 'plus', 'arrow-right', 'download', 'share-2', 'lock', 'clock', 'map-pin',
];
const lucide = Object.fromEntries(
  names.map((n) => [n, readFileSync(`node_modules/lucide-static/icons/${n}.svg`, 'utf8').replace(/<!--.*?-->/s, '').replace(/\s+width="24"/, '').replace(/\s+height="24"/, '').replace(/\n\s*/g, ' ').trim()]),
);
writeFileSync('demo/lucide.generated.ts', `export const LUCIDE: Record<string, string> = ${JSON.stringify(lucide, null, 2)};\n`);

// What each icon turned into: the one-line note above every drawing in src/themes/sets.
const icons = [
  'home', 'search', 'user', 'settings', 'bell', 'heart', 'star', 'cart', 'mail', 'calendar', 'chat', 'trash', 'folder', 'image',
  'menu', 'close', 'check', 'plus', 'arrow', 'download', 'share', 'lock', 'clock', 'location',
];
const captions = {};
for (const file of readdirSync('src/themes/sets')) {
  const src = readFileSync(`src/themes/sets/${file}`, 'utf8');
  const set = {};
  for (const m of src.matchAll(/((?:^[ \t]*\/\/.*\n)+)[ \t]*(\w+):/gm)) {
    if (icons.includes(m[2])) set[m[2]] = m[1].split('\n').map((l) => l.replace(/^\s*\/\/\s?/, '')).filter((l) => !l.startsWith('──')).join(' ').trim();
  }
  const missing = icons.filter((n) => !set[n]);
  if (missing.length) throw new Error(`${file}: no note above ${missing.join(', ')}`);
  captions[file.replace(/\.ts$/, '')] = set;
}
writeFileSync('demo/captions.generated.ts', `export const CAPTIONS: Record<string, Record<string, string>> = ${JSON.stringify(captions, null, 2)};\n`);

const out = await build({ entryPoints: ['demo/main.ts'], bundle: true, format: 'esm', minify: false, write: false, target: 'es2020' });
const js = out.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
// One self-contained file: the stylesheets are inlined where page.css imports them.
const css = readFileSync('demo/css/page.css', 'utf8').replace(/@import url\("\.\/([\w.-]+)"\);/g, (_, f) => readFileSync(`demo/css/${f}`, 'utf8').trim());
// The page carries copies of Lucide's icons, so it carries their licence too.
const notice = `/*\nThis page inlines ${names.length} icons from lucide-static, unmodified. Their licence:\n\n${readFileSync('node_modules/lucide-static/LICENSE', 'utf8').trim().replace(/\*\//g, '* /')}\n*/`;
const page = readFileSync('demo/index.html', 'utf8');
mkdirSync('demo/dist', { recursive: true });

// The set pages are written from the library itself, bundled here so this script can import it.
const bundled = await build({ stdin: { contents: "export * from './src/index.ts'; export { SIGNS } from './demo/palettes.ts';", resolveDir: '.', loader: 'ts' }, bundle: true, format: 'esm', write: false, target: 'es2022' });
const lib = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
const strips = buildSets({
  lib, captions, signs: lib.SIGNS,
  css: `${css.trim()}\n${readFileSync('demo/css/sets.css', 'utf8').trim()}`,
  fonts: page.match(/<link rel="preconnect"[\s\S]*?rel="stylesheet">/)[0],
});

// The numbers on the page are counted here, so they are always today's.
const whole = await build({ entryPoints: ['src/browser.ts'], bundle: true, format: 'esm', minify: true, target: 'es2020', write: false });
const numbers = {
  KB: Math.round(gzipSync(whole.outputFiles[0].contents).length / 1024),
  FESTIVALS: lib.FESTIVALS.length,
  COUNTRIES: Object.keys(lib.REGIONS).length,
};

const html = page
  .replace(/\{\{(\w+)\}\}/g, (_, name) => numbers[name] ?? name)
  .replace('<!--STRIPS-->', () => strips)
  .replace('/*CSS*/', () => `${css.trim()}\n${notice}`)
  .replace('<!--APP-->', () => `<script type="module">${js}</script>`);
writeFileSync('demo/dist/index.html', html);
writeFileSync('demo/dist/readme.svg', readmeImage(lib));
// What search engines and link previews fetch alongside the page: the favicon and the social card.
cpSync('demo/static', 'demo/dist', { recursive: true });
console.log(`demo/dist/index.html (${(html.length / 1024).toFixed(1)} KB), ${Object.keys(lib.THEMES).length} set pages, sitemap.xml`);
