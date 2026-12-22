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

/** Inner SVG markup for a 24×24 icon. Colour classes are explained in themes/kit.ts. */
export type Art = string;

/** A complete icon set for one festival: every icon has a drawing of its own. */
export interface Theme {
  id: ThemeId;
  name: string;
  /** Accent colours, most important first (up to five). */
  colors: [string, ...string[]];
  icons: Record<BaseIconName, Art>;
}
