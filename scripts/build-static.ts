/**
 * Pre-render every icon × theme as static SVG files, plus a manifest, for
 * consumers that can't run JS (emails, native apps, CDNs):
 *
 *   dist-static/<theme|none>/<icon>.svg
 *   dist-static/manifest.json   (today's theme per region — regenerate daily)
 *
 * Usage: npm run icons:static [-- --out dir] [-- --date YYYY-MM-DD]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BASE_ICON_NAMES, REGIONS, THEMES, getActiveFestival, parseDay, renderIcon, toCalendarDay, formatDay, type ThemeId } from '../src/index.js';

const arg = (k: string) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; };
const out = arg('--out') ?? 'dist-static';
const date = arg('--date') ? parseDay(arg('--date')!) : toCalendarDay(new Date());

for (const theme of [null, ...(Object.keys(THEMES) as ThemeId[])]) {
  const dir = join(out, theme ?? 'none');
  mkdirSync(dir, { recursive: true });
  for (const name of BASE_ICON_NAMES) writeFileSync(join(dir, `${name}.svg`), renderIcon(name, theme));
}

const regions = Object.fromEntries(
  Object.keys(REGIONS).map((r) => {
    const a = getActiveFestival(date, { region: r });
    return [r, a ? { theme: a.theme, festival: a.festival.id, phase: a.phase } : null];
  }),
);
writeFileSync(join(out, 'manifest.json'), JSON.stringify({ date: formatDay(date), fallback: getActiveFestival(date)?.theme ?? null, regions }, null, 2));
console.log(`Wrote ${BASE_ICON_NAMES.length * (Object.keys(THEMES).length + 1)} SVGs and manifest.json for ${formatDay(date)} to ${out}/`);
