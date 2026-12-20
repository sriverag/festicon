import type { BaseIconName } from '../icons/base.js';

export type ThemeId =
  | 'new-year'
  | 'lunar-new-year'
  | 'valentines'
  | 'carnival'
  | 'st-patricks'
  | 'holi'
  | 'nowruz'
  | 'ramadan'
  | 'eid'
  | 'easter'
  | 'orthodox-easter'
  | 'songkran'
  | 'halloween'
  | 'dia-de-muertos'
  | 'diwali'
  | 'thanksgiving'
  | 'hanukkah'
  | 'christmas';

/** Which of a theme's motifs an icon carries. `none` keeps the plain outline. */
export type MotifKey = 'a' | 'b' | 'mini' | 'none';

export interface Motifs {
  /** Primary motif (e.g. pumpkin). Solid shape drawn in a 12×12 box. */
  a: string;
  /** Secondary motif (e.g. bat). */
  b: string;
  /** Simplest possible motif, readable at ~5px. */
  mini: string;
}

export interface ArtHelpers extends Motifs {
  /** Place a motif centred at (cx, cy), `size` units wide, on the 24 grid. */
  G(motif: string, cx: number, cy: number, size: number): string;
}

/** Inner SVG markup for a 24×24 icon, or a function that builds it from the theme's motifs. */
export type Art = string | ((h: ArtHelpers) => string);

export interface Theme {
  id: ThemeId;
  name: string;
  /** Accent colours: primary, then optional secondary and tertiary. */
  colors: [string, string?, string?];
  motifs: Motifs;
  /** Per-icon choice of motif, overriding the defaults in icons/templates.ts. */
  use?: Partial<Record<BaseIconName, MotifKey>>;
  /** Icons drawn specially for this theme, replacing the template. */
  icons?: Partial<Record<BaseIconName, Art>>;
}
