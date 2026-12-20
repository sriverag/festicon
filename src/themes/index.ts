import type { Theme, ThemeId } from './types.js';

export type { Theme, ThemeId } from './types.js';

/*
 * Decorations are drawn in a 12×12 box and placed over the top-right corner
 * of a 24×24 icon, where the icon is knocked out so they never collide.
 *
 * Design rules:
 *  - Flat fills, at most 3 colours, readable at 16px.
 *  - Original, generic motifs only (no characters, logos or brand art).
 *  - Season-neutral: Christmas is in summer for half the world, so no snow.
 *  - Avoid symbols that double as political or national emblems
 *    (e.g. Eid uses a crescent with a sparkle, not the crescent-and-star).
 */

const ink = (mono: boolean, color: string) => (mono ? 'currentColor' : color);
/** Detail strokes that only make sense in colour. */
const detail = (mono: boolean, svg: string) => (mono ? '' : svg);

export const THEMES: Record<ThemeId, Theme> = {
  'new-year': {
    id: 'new-year',
    name: "New Year's",
    accent: '#d4a017',
    decoration: (m) =>
      `<path fill="${ink(m, '#f2b705')}" d="M6.5 0.5 7.9 4.6 12 6 7.9 7.4 6.5 11.5 5.1 7.4 1 6 5.1 4.6Z"/>` +
      `<path fill="${ink(m, '#e85d75')}" d="M2.2 0.6 2.7 1.9 4 2.4 2.7 2.9 2.2 4.2 1.7 2.9 0.4 2.4 1.7 1.9Z"/>` +
      `<circle cx="10.6" cy="10.4" r="1" fill="${ink(m, '#4dabf7')}"/>`,
  },
  'lunar-new-year': {
    id: 'lunar-new-year',
    name: 'Lunar New Year',
    accent: '#c8102e',
    decoration: (m) =>
      `<rect x="4.6" y="0.4" width="2.8" height="1.6" rx="0.5" fill="${ink(m, '#f2b705')}"/>` +
      `<ellipse cx="6" cy="5.6" rx="4.6" ry="3.9" fill="${ink(m, '#d62828')}"/>` +
      detail(m, `<path d="M6 1.9v7.4M3.6 2.6c-1 2-1 4.1 0 6M8.4 2.6c1 2 1 4.1 0 6" fill="none" stroke="#9d0208" stroke-width="0.6"/>`) +
      `<rect x="4.6" y="9.1" width="2.8" height="1.4" rx="0.5" fill="${ink(m, '#f2b705')}"/>` +
      `<path d="M6 10.5v1.4" stroke="${ink(m, '#f2b705')}" stroke-width="0.9" stroke-linecap="round"/>`,
  },
  valentines: {
    id: 'valentines',
    name: "Valentine's Day",
    accent: '#e63946',
    decoration: (m) =>
      `<path fill="${ink(m, '#e63946')}" d="M6 11 1.4 6.4C0 5 0 2.7 1.5 1.5 2.8.5 4.7.7 6 2.2 7.3.7 9.2.5 10.5 1.5 12 2.7 12 5 10.6 6.4Z"/>` +
      detail(m, `<path d="M3 3.2c.5-.6 1.2-.8 1.8-.6" fill="none" stroke="#fff" stroke-width="0.7" stroke-linecap="round" opacity="0.8"/>`),
  },
  carnival: {
    id: 'carnival',
    name: 'Carnival',
    accent: '#7b2cbf',
    decoration: (m) =>
      `<path fill="${ink(m, '#7b2cbf')}" fill-rule="evenodd" d="M.6 4.4C2.4 3.4 4.4 3.6 6 4.6 7.6 3.6 9.6 3.4 11.4 4.4 11.6 7 10.2 9.2 8 9.2 7 9.2 6.4 8.5 6 7.8 5.6 8.5 5 9.2 4 9.2 1.8 9.2.4 7 .6 4.4ZM2.4 5.9C2.9 6.9 4 7.1 4.7 6.3 4 5.4 3 5.3 2.4 5.9ZM9.6 5.9C9.1 6.9 8 7.1 7.3 6.3 8 5.4 9 5.3 9.6 5.9Z"/>` +
      `<path d="M9.2 3.8C9.6 2 10.6.9 11.8.5" fill="none" stroke="${ink(m, '#f2b705')}" stroke-width="1" stroke-linecap="round"/>` +
      `<circle cx="6" cy="10.6" r="0.9" fill="${ink(m, '#2ec4b6')}"/>`,
  },
  'st-patricks': {
    id: 'st-patricks',
    name: "St. Patrick's Day",
    accent: '#2b9348',
    decoration: (m) =>
      `<g fill="${ink(m, '#2b9348')}">` +
      `<circle cx="4.1" cy="3" r="2.4"/><circle cx="7.9" cy="3" r="2.4"/>` +
      `<circle cx="3.6" cy="6.8" r="2.4"/><circle cx="8.4" cy="6.8" r="2.4"/>` +
      `<circle cx="6" cy="5" r="1.8"/></g>` +
      `<path d="M6 6c.2 2.2.9 4 2.2 5.4" fill="none" stroke="${ink(m, '#1e6f36')}" stroke-width="1.1" stroke-linecap="round"/>`,
  },
  holi: {
    id: 'holi',
    name: 'Holi',
    accent: '#ff006e',
    decoration: (m) =>
      `<circle cx="4.3" cy="4.4" r="3.4" fill="${ink(m, '#ff006e')}"${m ? '' : ' opacity="0.9"'}/>` +
      `<circle cx="8" cy="4.2" r="3.2" fill="${ink(m, '#ffbe0b')}"${m ? '' : ' opacity="0.9"'}/>` +
      `<circle cx="6.3" cy="7.7" r="3.3" fill="${ink(m, '#3a86ff')}"${m ? '' : ' opacity="0.85"'}/>` +
      `<circle cx="11" cy="9.6" r="0.9" fill="${ink(m, '#06d6a0')}"/>` +
      `<circle cx="1.2" cy="9.4" r="0.7" fill="${ink(m, '#8338ec')}"/>`,
  },
  nowruz: {
    id: 'nowruz',
    name: 'Nowruz',
    accent: '#38b000',
    decoration: (m) =>
      `<path d="M3.6 7.6C3.2 5 3.4 2.6 4.4.8M6 7.6V.6M8.4 7.6c.4-2.6.2-5-.8-6.8M2.2 7.6C1.6 6 1.4 4.4 1.8 3M9.8 7.6c.6-1.6.8-3.2.4-4.6" fill="none" stroke="${ink(m, '#38b000')}" stroke-width="1.1" stroke-linecap="round"/>` +
      `<path d="M.8 7.4h10.4l-1 3.2c-.2.6-.8 1-1.4 1H3.2c-.6 0-1.2-.4-1.4-1Z" fill="${ink(m, '#2a9d8f')}"/>` +
      detail(m, `<path d="M1.4 9h9.2" stroke="#e63946" stroke-width="0.9"/>`),
  },
  ramadan: {
    id: 'ramadan',
    name: 'Ramadan',
    accent: '#c9a227',
    decoration: (m) =>
      // Fanous (lantern).
      `<path d="M6 .3v1.2" stroke="${ink(m, '#c9a227')}" stroke-width="0.9" stroke-linecap="round"/>` +
      `<path d="M3.4 3.6 6 1.4 8.6 3.6Z" fill="${ink(m, '#c9a227')}"/>` +
      `<path d="M3 3.6h6l-.6 5.2H3.6Z" fill="${ink(m, '#1b998b')}"/>` +
      detail(m, `<path d="M6 3.8v4.8M4.4 3.8l.3 4.8M7.6 3.8l-.3 4.8" stroke="#f6e27f" stroke-width="0.5"/>`) +
      `<path d="M3.2 8.6h5.6L7.8 10.4H4.2Z" fill="${ink(m, '#c9a227')}"/>` +
      `<circle cx="6" cy="11.1" r="0.7" fill="${ink(m, '#c9a227')}"/>`,
  },
  eid: {
    id: 'eid',
    name: 'Eid',
    accent: '#1b998b',
    decoration: (m) =>
      `<path fill="${ink(m, '#c9a227')}" d="M7.4 11.2A5.4 5.4 0 1 1 7.4.8 4.4 4.4 0 1 0 7.4 11.2Z"/>` +
      `<path fill="${ink(m, '#1b998b')}" d="M9.6 3.2 10.1 4.6 11.5 5.1 10.1 5.6 9.6 7 9.1 5.6 7.7 5.1 9.1 4.6Z"/>`,
  },
  easter: {
    id: 'easter',
    name: 'Easter',
    accent: '#8e7dbe',
    decoration: (m) =>
      `<path fill="${ink(m, '#b8a9e3')}" d="M6 .4C8.8.4 10.8 4.4 10.8 7.2 10.8 9.9 8.7 11.6 6 11.6S1.2 9.9 1.2 7.2C1.2 4.4 3.2.4 6 .4Z"/>` +
      detail(m, `<path d="M1.6 6.2 3.2 5l1.4 1.2L6 5l1.4 1.2L8.8 5l1.6 1.2" fill="none" stroke="#ffb703" stroke-width="1.1" stroke-linejoin="round"/>`) +
      detail(m, `<path d="M1.6 8.6h8.8" stroke="#80c3e0" stroke-width="1.1"/>`),
  },
  'orthodox-easter': {
    id: 'orthodox-easter',
    name: 'Pascha',
    accent: '#c1121f',
    // The red Pascha egg.
    decoration: (m) =>
      `<path fill="${ink(m, '#c1121f')}" d="M6 .4C8.8.4 10.8 4.4 10.8 7.2 10.8 9.9 8.7 11.6 6 11.6S1.2 9.9 1.2 7.2C1.2 4.4 3.2.4 6 .4Z"/>` +
      detail(m, `<path d="M3.6 3.4c.5-.9 1.2-1.5 1.9-1.7" fill="none" stroke="#fff" stroke-width="0.8" stroke-linecap="round" opacity="0.7"/>`),
  },
  songkran: {
    id: 'songkran',
    name: 'Songkran',
    accent: '#0096c7',
    decoration: (m) =>
      `<path fill="${ink(m, '#00b4d8')}" d="M5.4.6C7.2 3.2 9.2 5.4 9.2 7.6A3.8 3.8 0 0 1 1.6 7.6C1.6 5.4 3.6 3.2 5.4.6Z"/>` +
      detail(m, `<path d="M3.4 7.6c0 1 .6 1.8 1.4 2.1" fill="none" stroke="#fff" stroke-width="0.8" stroke-linecap="round" opacity="0.8"/>`) +
      `<circle cx="10.6" cy="3.4" r="1" fill="${ink(m, '#48cae4')}"/><circle cx="11" cy="6.2" r="0.6" fill="${ink(m, '#48cae4')}"/>`,
  },
  halloween: {
    id: 'halloween',
    name: 'Halloween',
    accent: '#f77f00',
    decoration: (m) =>
      `<path d="M6 3.2c0-1.2.5-2.2 1.6-2.7" fill="none" stroke="${ink(m, '#4f772d')}" stroke-width="1.2" stroke-linecap="round"/>` +
      `<ellipse cx="6" cy="7.2" rx="5.4" ry="4.3" fill="${ink(m, '#f77f00')}"/>` +
      detail(m, `<path d="M4 3.4c-1.4 2-1.4 5.6 0 7.6M8 3.4c1.4 2 1.4 5.6 0 7.6" fill="none" stroke="#c45e00" stroke-width="0.7"/>`) +
      (m ? '' : `<path fill="#3d1600" d="M3.5 6.6 4.6 5.4 5.4 6.8ZM8.5 6.6 7.4 5.4 6.6 6.8ZM3.6 8.4c1.4 1.3 3.4 1.3 4.8 0L7.4 9.6 6 9 4.6 9.6Z"/>`),
    overrides: {
      // Ghost in place of the person icon.
      user: '<path d="M6 21V10a6 6 0 0 1 12 0v11l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5Z"/><path d="M10 10h.01M14 10h.01"/>',
    },
  },
  'dia-de-muertos': {
    id: 'dia-de-muertos',
    name: 'Día de Muertos',
    accent: '#f48c06',
    // Cempasúchil (marigold).
    decoration: (m) =>
      `<g fill="${ink(m, '#f48c06')}">` +
      Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return `<circle cx="${(6 + Math.cos(a) * 3.6).toFixed(2)}" cy="${(6 + Math.sin(a) * 3.6).toFixed(2)}" r="2.2"/>`;
      }).join('') +
      `</g>` +
      `<circle cx="6" cy="6" r="2.8" fill="${ink(m, '#ffba08')}"/>` +
      detail(m, `<circle cx="6" cy="6" r="1.2" fill="#dc2f02"/>`),
  },
  diwali: {
    id: 'diwali',
    name: 'Diwali',
    accent: '#e85d04',
    // Diya (oil lamp).
    decoration: (m) =>
      `<path fill="${ink(m, '#ffba08')}" d="M6 .4C7.6 2.4 8.2 3.8 8.2 4.9A2.2 2.2 0 0 1 3.8 4.9C3.8 3.8 4.4 2.4 6 .4Z"/>` +
      detail(m, `<path fill="#e85d04" d="M6 3c.7.9 1 1.6 1 2.1a1 1 0 0 1-2 0c0-.5.3-1.2 1-2.1Z"/>`) +
      `<path fill="${ink(m, '#9c4a1a')}" d="M.6 7.4h10.8c-.3 2.4-2.6 4.2-5.4 4.2S.9 9.8.6 7.4Z"/>` +
      detail(m, `<path d="M2.4 8.8h7.2" stroke="#e9c46a" stroke-width="0.8" stroke-dasharray="1 1"/>`),
  },
  thanksgiving: {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    accent: '#bc6c25',
    decoration: (m) =>
      `<path fill="${ink(m, '#dd6b20')}" d="M6 .4 7.2 3 9.4 2.2 9 4.8 11.6 5.2 9.8 7.2 10.6 8.4 7 8.4 6.6 11.6H5.4L5 8.4H1.4L2.2 7.2.4 5.2 3 4.8 2.6 2.2 4.8 3Z"/>` +
      detail(m, `<path d="M6 3.4v6.2M6 6.6 3.8 5.4M6 6.6l2.2-1.2" fill="none" stroke="#9c4221" stroke-width="0.6" stroke-linecap="round"/>`),
  },
  hanukkah: {
    id: 'hanukkah',
    name: 'Hanukkah',
    accent: '#1d4ed8',
    // Dreidel.
    decoration: (m) =>
      `<path d="M6 .3v2.2" stroke="${ink(m, '#1e3a8a')}" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path fill="${ink(m, '#2563eb')}" d="M2.4 2.4h7.2v4.8L6 11.7 2.4 7.2Z"/>` +
      detail(m, `<path d="M2.4 2.4 6 4.2 9.6 2.4M6 4.2v7.5" fill="none" stroke="#93c5fd" stroke-width="0.6"/>`) +
      detail(m, `<path d="M2.4 2.4h7.2" stroke="#1e3a8a" stroke-width="0.6"/>`),
  },
  christmas: {
    id: 'christmas',
    name: 'Christmas',
    accent: '#c1121f',
    // Santa hat.
    decoration: (m) =>
      `<path fill="${ink(m, '#d62828')}" d="M1.6 8.6C2.2 4.4 4.6 1.4 8 1.2 9.8 1.1 11 2.4 11 4.2L10.8 6.6C10.2 5.2 9.2 4.4 8.4 4.8 9.4 6 10 7.4 10.4 8.6Z"/>` +
      `<rect x="0.6" y="8.2" width="10.8" height="3.2" rx="1.6" fill="${ink(m, '#f8f9fa')}"${m ? '' : ' stroke="#adb5bd" stroke-width="0.5"'}/>` +
      `<circle cx="10.8" cy="7.2" r="1.3" fill="${ink(m, '#f8f9fa')}"${m ? '' : ' stroke="#adb5bd" stroke-width="0.5"'}/>`,
  },
};

export function getTheme(id: ThemeId): Theme {
  return THEMES[id];
}
