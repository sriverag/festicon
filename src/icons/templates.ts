import type { BaseIconName } from './base.js';
import type { ArtHelpers, MotifKey } from '../themes/types.js';

/*
 * Festive redraws of each base icon. Every icon keeps the outline that makes
 * it recognisable (a cart is still a cart) and is redrawn around a space that
 * carries the festival's motif as part of the drawing: the item in the cart,
 * the seal on the envelope, the picture on the calendar page.
 *
 * Markup conventions (resolved by render.ts):
 *   class="a|b|c"     stroke in accent colour 1/2/3
 *   class="af|bf|cf"  solid fill in accent colour 1/2/3
 *   class="kf"        solid fill in currentColor
 */

export const DEFAULT_MOTIF: Record<BaseIconName, MotifKey> = {
  home: 'a',
  search: 'b',
  user: 'mini',
  settings: 'a', // settings always carries both a and b
  bell: 'mini',
  heart: 'a',
  star: 'mini',
  cart: 'a',
  mail: 'mini',
  calendar: 'a',
  chat: 'b',
  // Rubbish bins stay plain by default: putting a festival's (often sacred)
  // symbol in the trash reads badly. Themes opt in where it is harmless.
  trash: 'none',
  folder: 'b',
  image: 'mini',
};

export const HOME_SHELL = '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/>';
export const USER_SHELL = '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>';
/** Person drawn lower, leaving room for a hat. */
export const USER_LOW = '<circle cx="12" cy="10.6" r="3.2"/><path d="M5.5 21.2c0-3 2.9-4.8 6.5-4.8s6.5 1.8 6.5 4.8"/>';
export const BELL_SHELL = '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z"/>';
export const BELL_CLAPPER = '<path d="M10 21h4"/>';

/** A four-point sparkle. */
export function spark(cx: number, cy: number, r: number, k = 0.3): string {
  const p: string[] = [];
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 ? r * k : r;
    const ang = (-90 + 45 * i) * (Math.PI / 180);
    p.push(`${(cx + rad * Math.cos(ang)).toFixed(2)} ${(cy + rad * Math.sin(ang)).toFixed(2)}`);
  }
  return `M${p.join('L')}Z`;
}

/** A five-point star. */
export function starPath(cx: number, cy: number, R: number, k = 0.45): string {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? R * k : R;
    const ang = (-90 + 36 * i) * (Math.PI / 180);
    p.push(`${(cx + rad * Math.cos(ang)).toFixed(2)} ${(cy + rad * Math.sin(ang)).toFixed(2)}`);
  }
  return `M${p.join('L')}Z`;
}

type Template = (h: ArtHelpers, motif: string | null) => string;

export const TEMPLATES: Record<BaseIconName, Template> = {
  home: (h, m) => HOME_SHELL + (m ? h.G(m, 12, 14.8, 8) : '<path d="M10 20v-6h4v6"/>'),
  search: (h, m) => '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>' + (m ? h.G(m, 11, 11, 8) : ''),
  user: (h, m) => USER_SHELL + (m ? h.G(m, 12, 18.8, 5) : ''),
  // Sliders whose knobs are the two motifs.
  settings: (h) => '<path d="M3 7h5.5M20 7h1M3 17h1M16 17h5"/>' + h.G(h.a, 14, 7, 8) + h.G(h.b, 10, 17, 8),
  bell: (h, m) => BELL_SHELL + BELL_CLAPPER + (m ? h.G(m, 12, 12, 6.5) : ''),
  heart: (h, m) =>
    '<path d="M12 20 4.5 12.5a4.6 4.6 0 0 1 6.5-6.5l1 1 1-1a4.6 4.6 0 0 1 6.5 6.5Z"/>' + (m ? h.G(m, 12, 11.8, 6.5) : ''),
  star: (h, m) =>
    m
      ? `<path d="${starPath(12, 12.5, 9.6)}"/>` + h.G(m, 12, 12.7, 5.6)
      : `<path d="${starPath(11, 13.5, 8.2)}"/><path class="af" d="${spark(19.6, 4.6, 3)}"/><path class="bf" d="${spark(3.6, 4.4, 1.8)}"/>`,
  // Open-topped cart with the motif riding in it.
  cart: (h, m) =>
    (m ? '<path d="M3 4h2l2.4 11h10.2L20 8"/>' + h.G(m, 12.6, 9.2, 8) : '<path d="M3 4h2l2.4 11h10.2L20 8H6.2"/>') +
    '<circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  // Envelope sealed with the motif.
  mail: (h, m) =>
    '<rect x="3" y="5" width="18" height="14" rx="2"/>' +
    (m ? '<path d="m3.5 6.5 3.9 3M20.5 6.5l-3.9 3"/>' + h.G(m, 12, 12.2, 7.5) : '<path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
  calendar: (h, m) =>
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' + (m ? h.G(m, 12, 15.5, 8) : ''),
  chat: (h, m) => '<path d="M4 4h16v12H9l-5 4Z"/>' + (m ? h.G(m, 12, 10, 8.5) : ''),
  trash: (h, m) =>
    '<path class="a" d="M4 7h16M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>' + (m ? h.G(m, 12, 13.6, 7) : ''),
  folder: (h, m) =>
    '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>' + (m ? h.G(m, 12, 13.4, 8) : ''),
  // The motif takes the sun's place in the picture.
  image: (h, m) =>
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m21 16-4.5-4.5L8 20"/>' +
    (m ? h.G(m, 8.6, 9.4, 6.5) : '<circle class="a" cx="9" cy="10" r="2"/>'),
};
