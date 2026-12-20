import { BASE_ICONS, ICON_ALIASES, type BaseIconName } from './icons/base.js';
import { THEMES, type Theme, type ThemeId } from './themes/index.js';

export interface RenderOptions {
  size?: number | string;
  /** Accessible label; omitted → aria-hidden. */
  title?: string;
  /** Stroke width of the outlines (default 2). */
  strokeWidth?: number;
  /** Draw everything in `currentColor`, for single-colour design systems. */
  mono?: boolean;
  className?: string;
}

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Map a name from another icon library (Lucide `house`, Material `shopping_cart`,
 * Heroicons `envelope`…) to the built-in icon with the same meaning.
 */
export function resolveIconName(name: string): BaseIconName | undefined {
  const key = name.trim().toLowerCase().replace(/[_\s]+/g, '-');
  if (key in BASE_ICONS) return key as BaseIconName;
  return ICON_ALIASES[key];
}

const KEYS = ['a', 'b', 'c', 'd', 'e'];

/** Resolve the colour classes used in the artwork to real attributes. */
function paint(markup: string, theme: Theme, mono: boolean): string {
  const color = (key: string) => (mono ? 'currentColor' : theme.colors[KEYS.indexOf(key)] ?? theme.colors[0]);
  return markup.replace(/class="([a-e]f?|kf|G)"/g, (_, k: string) => {
    if (k === 'kf') return 'fill="currentColor" stroke="none"';
    if (k === 'G') return `fill="${color('a')}" stroke="${color('a')}" stroke-width="0"`;
    return k.length === 2 ? `fill="${color(k[0]!)}" stroke="none"` : `stroke="${color(k)}"`;
  });
}

/** Inner markup of an icon as drawn for a theme. */
export function festiveArt(name: BaseIconName, themeId: ThemeId, mono = false): string {
  const theme = THEMES[themeId];
  return paint(theme.icons[name], theme, mono);
}

/** Render an icon as drawn for `theme` (null/undefined → the plain icon). */
export function renderIcon(name: BaseIconName, theme?: ThemeId | null, opts: RenderOptions = {}): string {
  if (!(name in BASE_ICONS)) throw new Error(`Unknown icon "${name}"`);
  const inner = theme && THEMES[theme] ? festiveArt(name, theme, !!opts.mono) : BASE_ICONS[name];
  const size = opts.size ?? 24;
  const label = opts.title ? `role="img" aria-label="${escapeAttr(opts.title)}"` : 'aria-hidden="true"';
  const cls = opts.className ? ` class="${escapeAttr(opts.className)}"` : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="${opts.strokeWidth ?? 2}" stroke-linecap="round" stroke-linejoin="round" ` +
    `${label}${cls} data-festive="${theme ?? 'none'}">` +
    (opts.title ? `<title>${escapeAttr(opts.title)}</title>` : '') +
    inner +
    `</svg>`
  );
}
