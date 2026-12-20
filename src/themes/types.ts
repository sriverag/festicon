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

export interface Theme {
  id: ThemeId;
  name: string;
  /** Primary accent colour, used for tinting when `tint` is enabled. */
  accent: string;
  /**
   * SVG markup for the corner decoration, drawn in a 12×12 box.
   * In `mono` mode it must use only `currentColor` so it fits strict design systems.
   */
  decoration(mono: boolean): string;
  /**
   * Optional full replacements for specific base icons (inner markup of a
   * 24×24 stroke icon). Use sparingly: badges scale to any library, overrides don't.
   */
  overrides?: Record<string, string>;
}
