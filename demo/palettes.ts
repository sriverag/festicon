import type { BaseIconName, ThemeId } from '../src/index.js';

/**
 * The page's own colours for each festival. `bg`/`fg` are the colour field and
 * the text on it; `card`/`ink` are the paper the icons sit on; `accent` is for
 * the headline word and the main button.
 */
export interface Palette {
  bg: string; fg: string; card: string; ink: string; accent: string; onAccent: string;
  dark: boolean;
  /** The icon that stands for the set in the picker. */
  sign: BaseIconName;
}

export const PLAIN: Palette = { bg: '#e7eaf0', fg: '#141821', card: '#ffffff', ink: '#141821', accent: '#141821', onAccent: '#ffffff', dark: false, sign: 'star' };

export const PALETTES: Record<ThemeId, Palette> = {
  'new-year':        { bg: '#0b0d1a', fg: '#f6f1e1', card: '#181c33', ink: '#f6f1e1', accent: '#f2c14e', onAccent: '#0b0d1a', dark: true,  sign: 'star' },
  'lunar-new-year':  { bg: '#b3151b', fg: '#ffeec4', card: '#fff6e0', ink: '#3a0d0d', accent: '#ffd24a', onAccent: '#5c0a0a', dark: true,  sign: 'mail' },
  valentines:        { bg: '#ffd3dc', fg: '#5a0f24', card: '#fff8f9', ink: '#5a0f24', accent: '#c81e3a', onAccent: '#ffffff', dark: false, sign: 'heart' },
  carnival:          { bg: '#5b21b6', fg: '#fdf3c4', card: '#fffdf2', ink: '#2a1150', accent: '#f6c21c', onAccent: '#2a1150', dark: true,  sign: 'user' },
  'st-patricks':     { bg: '#126b34', fg: '#ffffff', card: '#f6fbef', ink: '#0b3b24', accent: '#fde047', onAccent: '#0b3b24', dark: true,  sign: 'search' },
  holi:              { bg: '#ffc800', fg: '#2a1440', card: '#ffffff', ink: '#2a1440', accent: '#c4106a', onAccent: '#ffffff', dark: false, sign: 'heart' },
  nowruz:            { bg: '#dff3d6', fg: '#12351c', card: '#ffffff', ink: '#12351c', accent: '#c62631', onAccent: '#ffffff', dark: false, sign: 'bell' },
  ramadan:           { bg: '#0d1b3d', fg: '#f3e6c0', card: '#f7f0dc', ink: '#14224a', accent: '#e2b33c', onAccent: '#0d1b3d', dark: true,  sign: 'bell' },
  eid:               { bg: '#0d665f', fg: '#f3fdf6', card: '#fbfaf0', ink: '#0c3b37', accent: '#f6c453', onAccent: '#0c3b37', dark: true,  sign: 'home' },
  easter:            { bg: '#e9e0ff', fg: '#2d2150', card: '#fffef7', ink: '#2d2150', accent: '#6a47cf', onAccent: '#ffffff', dark: false, sign: 'user' },
  'orthodox-easter': { bg: '#fbf3e0', fg: '#4a1014', card: '#ffffff', ink: '#4a1014', accent: '#b3111c', onAccent: '#ffffff', dark: false, sign: 'search' },
  songkran:          { bg: '#00668f', fg: '#f0fbff', card: '#f4fdff', ink: '#06384d', accent: '#ffd23f', onAccent: '#06384d', dark: true,  sign: 'star' },
  halloween:         { bg: '#150e24', fg: '#f4ecff', card: '#24183d', ink: '#f4ecff', accent: '#ff8a1f', onAccent: '#1b0f2e', dark: true,  sign: 'user' },
  'dia-de-muertos':  { bg: '#b8155a', fg: '#fff6e5', card: '#fff8ea', ink: '#33102a', accent: '#ffc233', onAccent: '#33102a', dark: true,  sign: 'user' },
  diwali:            { bg: '#1e1147', fg: '#ffe8b0', card: '#fff6e0', ink: '#2a124f', accent: '#ff9f1c', onAccent: '#2a124f', dark: true,  sign: 'heart' },
  thanksgiving:      { bg: '#8a3b12', fg: '#fdebd0', card: '#fff7e8', ink: '#40200d', accent: '#f6b24a', onAccent: '#40200d', dark: true,  sign: 'star' },
  hanukkah:          { bg: '#123a8c', fg: '#eef4ff', card: '#f7faff', ink: '#0f2557', accent: '#ffd166', onAccent: '#0f2557', dark: true,  sign: 'chat' },
  christmas:         { bg: '#0c3b24', fg: '#fdf6e3', card: '#fffaf0', ink: '#173321', accent: '#ff6b5e', onAccent: '#2a0705', dark: true,  sign: 'user' },
};
