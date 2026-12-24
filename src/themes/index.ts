import type { Theme, ThemeId } from './types.js';
import { carnival } from './sets/carnival.js';
import { christmas } from './sets/christmas.js';
import { diaDeMuertos } from './sets/dia-de-muertos.js';
import { diwali } from './sets/diwali.js';
import { easter } from './sets/easter.js';
import { eid } from './sets/eid.js';
import { halloween } from './sets/halloween.js';
import { hanukkah } from './sets/hanukkah.js';
import { holi } from './sets/holi.js';
import { lunarNewYear } from './sets/lunar-new-year.js';
import { newYear } from './sets/new-year.js';
import { nowruz } from './sets/nowruz.js';
import { orthodoxEaster } from './sets/orthodox-easter.js';
import { ramadan } from './sets/ramadan.js';
import { songkran } from './sets/songkran.js';
import { stPatricks } from './sets/st-patricks.js';
import { thanksgiving } from './sets/thanksgiving.js';
import { valentines } from './sets/valentines.js';

export type { Art, Theme, ThemeId } from './types.js';

/*
 * One complete icon set per festival. Every icon in every set is its own drawing
 * of something from that festival: there are no templates and no shared
 * decorations. The sets live in ./sets, the drawing kit in ./kit.ts.
 *
 * Design rules:
 *  - Same grid and stroke as the plain set, so festive and plain icons mix.
 *  - Each icon still does its job: a cart is still a cart, a bell still a bell.
 *  - Original, generic drawings only (no characters, logos or brand art).
 *  - Season-neutral: Christmas is in summer for half the world, so no snow.
 *  - No symbols that double as political or national emblems, and never a
 *    crescent paired with a star.
 *  - Nothing sacred goes on the trash icon.
 */
export const THEMES: Record<ThemeId, Theme> = {
  'new-year': newYear,
  'lunar-new-year': lunarNewYear,
  valentines,
  carnival,
  'st-patricks': stPatricks,
  holi,
  nowruz,
  ramadan,
  eid,
  easter,
  'orthodox-easter': orthodoxEaster,
  songkran,
  halloween,
  'dia-de-muertos': diaDeMuertos,
  diwali,
  thanksgiving,
  hanukkah,
  christmas,
};

/**
 * True only for a real theme id. `'constructor' in THEMES` is also true, so a
 * plain `in` check lets a crafted value through to code that expects a theme.
 */
export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(THEMES, value);
}

/**
 * Reads a theme that comes from outside (a URL, an attribute, remote config):
 * `null` for plain icons, undefined to follow the calendar.
 */
export function readTheme(value: unknown): ThemeId | null | undefined {
  if (value === null || value === 'off' || value === 'none') return null;
  return isThemeId(value) ? value : undefined;
}

export function getTheme(id: ThemeId): Theme {
  return THEMES[id];
}
