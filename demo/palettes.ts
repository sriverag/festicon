import type { BaseIconName, ThemeId } from '../src/index.js';

/**
 * The icon that stands for each set in the picker and the year list.
 * The page's colours for each celebration are in css/tokens.css, one block per set.
 */
export const SIGNS: Record<ThemeId, BaseIconName> = {
  'new-year': 'star',
  'lunar-new-year': 'mail',
  valentines: 'heart',
  carnival: 'user',
  'st-patricks': 'search',
  holi: 'heart',
  nowruz: 'bell',
  ramadan: 'bell',
  eid: 'home',
  easter: 'user',
  'orthodox-easter': 'search',
  songkran: 'star',
  halloween: 'user',
  'dia-de-muertos': 'user',
  diwali: 'heart',
  thanksgiving: 'star',
  hanukkah: 'chat',
  christmas: 'user',
};
