import { BASE_ICONS, ICON_ALIASES, type BaseIconName, type IconName } from './icons/base.js';
import { THEMES, isThemeId, type Theme, type ThemeId } from './themes/index.js';

export interface RenderOptions {
  size?: number | string;
  /** Accessible label; omitted → aria-hidden. */
  title?: string;
  /** Stroke width of the outlines (default 2). */
  strokeWidth?: number;
  /** Draw everything in `currentColor`, for single-colour design systems. */
  mono?: boolean;
  /** Fill a star or a heart, as in a rating or a like button. Other icons ignore it. */
  filled?: boolean;
  className?: string;
}

/** Own keys only: `'constructor' in {}` is true, and names can come from markup or a URL. */
export const own = (o: object, key: string) => Object.prototype.hasOwnProperty.call(o, key);

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Map a name from another icon library (Lucide `house`, Material `shopping_cart`,
 * Heroicons `envelope`…) to the built-in icon with the same meaning.
 */
export function resolveIconName(name: string): BaseIconName | undefined {
  if (typeof name !== 'string') return undefined;
  const full = name.trim().toLowerCase().replace(/[_\s]+/g, '-');
  // Libraries number their variations: Tabler's `home-2`, Bootstrap's `cart4`, Remix's `user-3`.
  for (const key of [full, full.replace(/-?\d+$/, '')]) {
    if (own(BASE_ICONS, key)) return key as BaseIconName;
    if (own(ICON_ALIASES, key)) return ICON_ALIASES[key];
  }
  return undefined;
}

function iconFor(name: IconName): BaseIconName {
  const icon = resolveIconName(name);
  if (!icon) throw new Error(`Unknown icon "${String(name)}"`);
  return icon;
}

/** A filled star counts in a rating and a filled heart is a like: the two icons that are drawn both ways. */
export const canBeFilled = (icon: BaseIconName) => icon === 'star' || icon === 'heart';

const KEYS = ['a', 'b', 'c', 'd', 'e'];

/**
 * Resolve the classes used in the artwork to real attributes: `a`–`e` are lines in the theme's colours,
 * `af`–`ef` are filled with them and `kf` with the text colour. `ao`–`eo` is the icon's own outline in a
 * colour. `G` is a small motif, filled.
 */
function paint(markup: string, theme: Theme, mono: boolean, fillable: boolean): string {
  const color = (key: string) => (mono ? 'currentColor' : theme.colors[KEYS.indexOf(key)] ?? theme.colors[0]);
  return markup.replace(/class="([a-e][fo]?|kf|G)"/g, (_, k: string) => {
    if (k === 'kf') return 'fill="currentColor" stroke="none"';
    if (k === 'G') return `fill="${color('a')}" stroke="${color('a')}" stroke-width="0"`;
    if (k[1] === 'f') return `fill="${color(k[0]!)}" stroke="none"`;
    // Where the outline can be filled, the lines around it say that they are not.
    return `stroke="${color(k[0]!)}"${fillable && !k[1] ? ' fill="none"' : ''}`;
  });
}

/** Inner markup of an icon as drawn for a theme. */
export function festiveArt(name: IconName, themeId: ThemeId, mono = false): string {
  if (!isThemeId(themeId)) throw new Error(`Unknown theme "${String(themeId)}"`);
  const icon = iconFor(name);
  const theme = THEMES[themeId];
  return paint(theme.icons[icon], theme, mono, canBeFilled(icon));
}

/** An icon as drawn for `theme`, before it is written as a string, DOM nodes or React elements. */
export interface Drawing {
  attributes: Record<string, string>;
  title?: string;
  /** What goes inside the <svg>. */
  art: string;
}

export function drawing(name: IconName, theme?: ThemeId | null, opts: RenderOptions = {}): Drawing {
  const icon = iconFor(name);
  // An unknown theme draws the plain icon, and never reaches the markup.
  const set = isThemeId(theme) ? theme : null;
  const size = String(opts.size ?? 24);
  const width = Number(opts.strokeWidth ?? 2);
  return {
    attributes: {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: opts.filled && canBeFilled(icon) ? 'currentColor' : 'none',
      stroke: 'currentColor',
      'stroke-width': String(Number.isFinite(width) && width >= 0 ? width : 2),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      ...(opts.title ? { role: 'img', 'aria-label': opts.title } : { 'aria-hidden': 'true' }),
      ...(opts.className ? { class: opts.className } : {}),
      'data-festive': set ?? 'none',
    },
    title: opts.title || undefined,
    art: set ? festiveArt(icon, set, !!opts.mono) : BASE_ICONS[icon],
  };
}

/** Render an icon as drawn for `theme` (null/undefined → the plain icon). */
export function renderIcon(name: IconName, theme?: ThemeId | null, opts: RenderOptions = {}): string {
  const { attributes, title, art } = drawing(name, theme, opts);
  // Everything that lands in an attribute is escaped: size, label and class can come from markup.
  const written = Object.entries(attributes).map(([k, v]) => `${k}="${escapeAttr(v)}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" ${written.join(' ')}>${title ? `<title>${escapeAttr(title)}</title>` : ''}${art}</svg>`;
}
