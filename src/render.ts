import { BASE_ICONS, type BaseIconName } from './icons/base.js';
import { THEMES, type ThemeId } from './themes/index.js';

export interface DecorateOptions {
  /** Draw the decoration in `currentColor` only. */
  mono?: boolean;
  /** Recolour the base icon's strokes with the theme accent. Off by default: it can hurt contrast. */
  tint?: boolean;
  /** Put the decoration on the top-left for right-to-left layouts. */
  dir?: 'ltr' | 'rtl';
  /** Decoration size as a fraction of the icon (default 0.5). */
  scale?: number;
}

export interface RenderOptions extends DecorateOptions {
  size?: number | string;
  /** Accessible label; omitted → aria-hidden. */
  title?: string;
  /** Stroke width for built-in icons (default 2). */
  strokeWidth?: number;
  className?: string;
}

let uid = 0;
const nextId = () => `fi${(++uid).toString(36)}`;

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Wrap icon content with a knockout mask and the festive decoration.
 * Works in any viewBox; geometry is designed on a 24-unit grid and scaled.
 */
function compose(inner: string, box: Box, theme: ThemeId | null | undefined, opts: DecorateOptions): string {
  if (!theme) return inner;
  const t = THEMES[theme];
  if (!t) return inner;
  const k = box.w / 24;
  const scale = opts.scale ?? 0.5;
  const deco = 24 * scale; // decoration size in 24-grid units
  const rtl = opts.dir === 'rtl';
  // Decoration box hugs the top corner, overhanging slightly so it reads as a badge.
  const dx = rtl ? -0.5 : 24 - deco + 0.5;
  const dy = -0.5;
  const cx = box.x + (dx + deco / 2) * k;
  const cy = box.y + (dy + deco / 2) * k;
  const r = (deco / 2 + 1.6) * k;
  const id = nextId();
  const tinted = opts.tint ? `<g stroke="${t.accent}">${inner}</g>` : inner;
  return (
    `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}">` +
    `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="#fff"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#000"/></mask></defs>` +
    `<g mask="url(#${id})">${tinted}</g>` +
    `<g class="festive-decoration" fill="none" stroke="none" transform="translate(${box.x + dx * k} ${box.y + dy * k}) scale(${(deco / 12) * k})">` +
    t.decoration(!!opts.mono) +
    `</g>`
  );
}

/** Render a built-in icon, decorated for `theme` (null/undefined → plain). */
export function renderIcon(name: BaseIconName, theme?: ThemeId | null, opts: RenderOptions = {}): string {
  const override = theme ? THEMES[theme]?.overrides?.[name] : undefined;
  const inner = override ?? BASE_ICONS[name];
  if (inner === undefined) throw new Error(`Unknown icon "${name}"`);
  const size = opts.size ?? 24;
  const label = opts.title
    ? `role="img" aria-label="${escapeAttr(opts.title)}"`
    : 'aria-hidden="true"';
  const cls = opts.className ? ` class="${escapeAttr(opts.className)}"` : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="${opts.strokeWidth ?? 2}" stroke-linecap="round" stroke-linejoin="round" ` +
    `${label}${cls} data-festive="${theme ?? 'none'}">` +
    (opts.title ? `<title>${escapeAttr(opts.title)}</title>` : '') +
    compose(inner, { x: 0, y: 0, w: 24, h: 24 }, theme, opts) +
    `</svg>`
  );
}

/**
 * Decorate an SVG string from *any* icon library (Lucide, Heroicons, Tabler,
 * Material Symbols SVGs, your own…). Reads the viewBox and scales to it.
 * Returns the input unchanged when there's no theme.
 */
export function decorateSvg(svg: string, theme?: ThemeId | null, opts: DecorateOptions = {}): string {
  if (!theme) return svg;
  const open = /<svg\b[^>]*>/i.exec(svg);
  const closeAt = svg.toLowerCase().lastIndexOf('</svg>');
  if (!open || closeAt < 0) throw new Error('decorateSvg: input is not an <svg> element');
  const vb = /viewBox\s*=\s*["']\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*["']/i.exec(open[0]);
  const box: Box = vb
    ? { x: +vb[1]!, y: +vb[2]!, w: +vb[3]!, h: +vb[4]! }
    : { x: 0, y: 0, w: +(/width="([\d.]+)/.exec(open[0])?.[1] ?? 24), h: +(/height="([\d.]+)/.exec(open[0])?.[1] ?? 24) };
  const before = svg.slice(0, open.index + open[0].length);
  const inner = svg.slice(open.index + open[0].length, closeAt);
  return before + compose(inner, box, theme, opts) + svg.slice(closeAt);
}

/** Just the decoration as a standalone SVG (for DOM overlays on icon components). */
export function renderDecoration(theme: ThemeId, opts: { mono?: boolean; size?: number | string } = {}): string {
  const s = opts.size ?? '100%';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 12 12" aria-hidden="true" ` +
    `data-festive="${theme}">${THEMES[theme].decoration(!!opts.mono)}</svg>`
  );
}
