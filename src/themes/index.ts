import { BELL_CLAPPER, BELL_SHELL, HOME_SHELL, USER_LOW, USER_SHELL, spark, starPath } from '../icons/templates.js';
import type { Theme, ThemeId } from './types.js';

export type { Art, ArtHelpers, MotifKey, Motifs, Theme, ThemeId } from './types.js';

/*
 * One icon set per festival.
 *
 * Each theme defines its motifs (solid shapes in a 12×12 box) and any icons
 * drawn specially for it. Icons without a special drawing are built from the
 * templates in icons/templates.ts, which redraw the icon around a motif.
 *
 * Design rules:
 *  - Same grid and stroke as the base set, so festive and plain icons mix.
 *  - Original, generic motifs only (no characters, logos or brand art).
 *  - Season-neutral: Christmas is in summer for half the world, so no snow.
 *  - Avoid symbols that double as political or national emblems
 *    (a crescent with a sparkle, never the crescent-and-star).
 *  - Sacred symbols never go on the trash icon.
 *
 * Colour classes are explained in icons/templates.ts.
 */

const HEART = 'M6 10.8 1.5 6.3C.2 5 .2 2.8 1.6 1.7 2.9.7 4.8 1 6 2.4 7.2 1 9.1.7 10.4 1.7c1.4 1.1 1.4 3.3.1 4.6Z';
const EGG = 'M6 .6c2.6 0 4.6 3.8 4.6 6.5 0 2.5-2 4.3-4.6 4.3S1.4 9.6 1.4 7.1C1.4 4.4 3.4.6 6 .6Z';
const DROP = 'M6 .8C7.8 3.4 9.8 5.6 9.8 7.6a3.8 3.8 0 0 1-7.6 0C2.2 5.6 4.2 3.4 6 .8Z';
const FLAME = 'M6 .5C7.5 2.4 8.1 3.7 8.1 4.7a2.1 2.1 0 0 1-4.2 0C3.9 3.7 4.5 2.4 6 .5Z';
const CRESCENT = 'M8.64 1.78A5.2 5.2 0 1 0 8.64 10.22 4.3 4.3 0 1 1 8.64 1.78Z';
const LEAF = 'M6 .4 7.2 3 9.4 2.2 9 4.8 11.6 5.2 9.8 7.2 10.6 8.4 7 8.4 6.6 11.6H5.4L5 8.4H1.4L2.2 7.2.4 5.2 3 4.8 2.6 2.2 4.8 3Z';
const STEM = 'M5.4 3.2C5.4 2 5.9 1 7 .4l.8 1C7 1.8 6.7 2.4 6.7 3.2Z';
const FANOUS =
  '<path d="M5.4.4h1.2v1.2H5.4Z"/><path d="M3.2 3.8 6 1.4l2.8 2.4Z"/><path class="bf" d="M3 4.3h6l-.6 4.3H3.6Z"/>' +
  '<path d="M3.2 9.1h5.6L7.8 10.6H4.2Z"/><circle cx="6" cy="11.3" r=".6"/>';
const CANDLE = `<path class="cf" d="M6 .6c1 1.2 1.5 2.1 1.5 2.9a1.5 1.5 0 0 1-3 0c0-.8.5-1.7 1.5-2.9Z"/><rect x="4.8" y="5.6" width="2.4" height="6" rx=".6"/>`;
const SHAMROCK =
  '<circle cx="6" cy="3.2" r="2.5"/><circle cx="3.3" cy="6.6" r="2.5"/><circle cx="8.7" cy="6.6" r="2.5"/><circle cx="6" cy="5.8" r="1.6"/>' +
  '<path d="M5.5 7c.1 1.8-.3 3.2-1.4 4.4l1 .5C6.4 10.6 6.8 8.9 6.6 7Z"/>';
const SPROUT =
  '<path d="M6 11.5V6" fill="none" stroke-width="1.3"/><path d="M6 6.4C5.6 3.6 3.6 2 1 2c.2 2.8 2.2 4.6 5 4.4Z"/>' +
  '<path d="M6 6.4c.4-2.8 2.4-4.4 5-4.4-.2 2.8-2.2 4.6-5 4.4Z"/>';

const ring = (n: number, R: number, r: number, cls = '') =>
  Array.from({ length: n }, (_, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return `<circle${cls} cx="${(6 + R * Math.cos(a)).toFixed(2)}" cy="${(6 + R * Math.sin(a)).toFixed(2)}" r="${r}"/>`;
  }).join('');

const burst = Array.from(
  { length: 8 },
  (_, i) => `<rect${i % 2 ? ' class="bf"' : ''} x="5.3" y=".6" width="1.4" height="3.4" rx=".7" transform="rotate(${45 * i} 6 6)"/>`,
).join('');

const splats = (pts: [number, number, number, 'af' | 'bf' | 'cf'][]) =>
  pts.map(([x, y, r, c]) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`).join('');

export const THEMES: Record<ThemeId, Theme> = {
  'new-year': {
    id: 'new-year',
    name: "New Year's",
    colors: ['#e0a100', '#e85d75', '#4dabf7'],
    motifs: { a: `<path d="${spark(6, 6, 5.6)}"/>`, b: burst, mini: `<path d="${spark(6, 6, 5.6)}"/>` },
    use: { trash: 'b', cart: 'b', home: 'b' },
    icons: {
      // Party hat.
      user: USER_LOW + '<path class="af" d="M9.3 7.5 12.9 1.8l1.9 6.1Z"/><circle class="bf" cx="12.9" cy="1.7" r="1.2"/>',
      // Ringing in the new year.
      bell: BELL_SHELL + BELL_CLAPPER + '<path class="a" d="M2.5 7.5c.4-1.8 1.3-3.3 2.6-4.4M21.5 7.5c-.4-1.8-1.3-3.3-2.6-4.4"/>',
    },
  },

  'lunar-new-year': {
    id: 'lunar-new-year',
    name: 'Lunar New Year',
    colors: ['#d62828', '#e9a800'],
    motifs: {
      a:
        '<rect class="bf" x="4.5" y=".6" width="3" height="1.6" rx=".5"/><ellipse cx="6" cy="5.6" rx="4.6" ry="3.6"/>' +
        '<rect class="bf" x="4.5" y="9" width="3" height="1.4" rx=".5"/><rect class="bf" x="5.5" y="10.4" width="1" height="1.4" rx=".5"/>',
      b: ring(5, 3.4, 1.9) + '<circle class="bf" cx="6" cy="6" r="1.2"/>',
      mini: '<ellipse cx="6" cy="6" rx="5" ry="4"/><rect class="bf" x="4.6" y=".4" width="2.8" height="1.6" rx=".5"/><rect class="bf" x="4.6" y="10" width="2.8" height="1.6" rx=".5"/>',
    },
    icons: {
      // Upturned eaves, with a lantern hanging in the doorway.
      home:
        '<path d="M2 11c3-.5 6.5-3.5 10-8 3.5 4.500 7 7.500 10 8"/><path d="M5 10.5V20h14v-9.500"/>' +
        '<path class="b" stroke-width="1.4" d="M12 10.500v2M12 17.400v1.800"/><ellipse class="af" cx="12" cy="15" rx="2.800" ry="2.500"/>',
      // Knotted collar.
      user: USER_SHELL + '<path class="a" stroke-width="1.6" d="m9.800 15.300 2.200 2.100 2.200-2.100"/><path class="a" d="M12 20v.010"/>',
      // Bell with a tassel.
      bell: BELL_SHELL + '<path class="b" stroke-width="1.6" d="M7 13.500h10"/><path class="a" stroke-width="1.6" d="M12 18v2.200"/><path class="af" d="M10.600 20h2.800l.5 3.200h-3.800Z"/>',
    },
  },

  valentines: {
    id: 'valentines',
    name: "Valentine's Day",
    colors: ['#e63946', '#ff8fa3'],
    motifs: {
      a: `<path d="${HEART}"/>`,
      b: `<path transform="translate(0 2.6) scale(.78)" d="${HEART}"/><path class="bf" transform="translate(6.6 0) scale(.45)" d="${HEART}"/>`,
      mini: `<path d="${HEART}"/>`,
    },
    icons: {
      // Heart-shaped clapper.
      bell: ({ a, G }) => BELL_SHELL + G(a, 12, 21.2, 4.6),
      // A heart rising from the chimney.
      home: ({ a, G }) => HOME_SHELL + G(a, 12, 14.8, 8) + G(a.replace('<path', '<path class="bf"'), 18.5, 3.6, 4),
    },
  },

  carnival: {
    id: 'carnival',
    name: 'Carnival',
    colors: ['#8e44ec', '#f2b705', '#17b8a6'],
    motifs: {
      a:
        '<path fill-rule="evenodd" d="M.6 4.400C2.400 3.400 4.400 3.600 6 4.600 7.600 3.600 9.600 3.400 11.400 4.400 11.600 7 10.200 9.200 8 9.200 7 9.200 6.400 8.500 6 7.800 5.600 8.500 5 9.200 4 9.200 1.800 9.200.4 7 .6 4.400ZM2.400 5.900C2.900 6.900 4 7.100 4.700 6.300 4 5.400 3 5.300 2.400 5.900ZM9.600 5.900C9.100 6.900 8 7.100 7.300 6.300 8 5.400 9 5.300 9.600 5.900Z"/>' +
        '<path class="b" fill="none" stroke-width="1.1" d="M9.200 3.800C9.600 2 10.600.9 11.800.5"/>',
      b:
        '<rect x="1" y="1.500" width="2.600" height="2.600" rx=".5" transform="rotate(20 2.300 2.800)"/><circle class="bf" cx="8.600" cy="2.600" r="1.500"/>' +
        '<path class="cf" d="M4.600 5.600 7.400 6.600 5.400 8.600Z"/><circle cx="9.600" cy="8" r="1.200"/>' +
        '<rect class="bf" x="1.600" y="8.400" width="2.400" height="2.400" rx=".5" transform="rotate(-15 2.800 9.600)"/><path class="cf" d="M7 10.200h2.600v1.300H7Z"/>',
      mini: '<path d="M6 .8 10 6 6 11.200 2 6Z"/>',
    },
    use: { heart: 'mini', trash: 'b', cart: 'b' },
    icons: {
      // Masked reveller.
      user:
        USER_SHELL +
        '<path class="af" transform="translate(0 -1.2)" d="M8.300 8.200c1.200-.5 2.600-.3 3.700.4 1.100-.7 2.500-.9 3.700-.4.1 1.500-.8 2.600-2 2.600-.8 0-1.300-.4-1.700-1-.4.6-.9 1-1.700 1-1.200 0-2.100-1.100-2-2.600Z"/>' +
        '<path class="b" stroke-width="1.5" d="M15.600 6.200c.5-2 1.500-3.200 3-3.900"/>',
      // Bunting across the front.
      home:
        HOME_SHELL +
        '<path class="a" stroke-width="1.2" d="M6 11.500c3.500 1.600 8.500 1.600 12 0"/>' +
        '<path class="af" d="M7 12.300l1 2.500 1.200-1.900Z"/><path class="bf" d="M10.800 13l1.200 2.600 1.200-2.600Z"/><path class="cf" d="M14.800 12.900l1.200 1.900 1-2.500Z"/>' +
        '<path d="M10.500 20v-2.500h3V20"/>',
      // Harlequin stripes.
      bell: BELL_SHELL + BELL_CLAPPER + '<path class="a" stroke-width="1.6" d="M10 7.600v8.800"/><path class="b" stroke-width="1.6" d="M14 7.600v8.800"/>',
    },
  },

  'st-patricks': {
    id: 'st-patricks',
    name: "St. Patrick's Day",
    colors: ['#2b9348', '#e0a100'],
    motifs: {
      a: SHAMROCK,
      b: '<path d="M3.200 1.600h5.600l.2 6.600H3Z"/><rect class="bf" x="3.050" y="5.400" width="5.900" height="1.500"/><rect x=".8" y="8.700" width="10.400" height="1.800" rx=".9"/>',
      mini: SHAMROCK,
    },
    icons: {
      // Top hat.
      user:
        USER_LOW +
        '<path class="af" d="M9.400 1.600h5.200v4.600H9.400Z"/><path class="b" stroke-width="1.300" d="M9.400 4.900h5.200"/><path class="a" d="M7.800 7h8.400"/>',
    },
  },

  holi: {
    id: 'holi',
    name: 'Holi',
    colors: ['#ff2e88', '#ffb700', '#3a86ff'],
    motifs: {
      a:
        '<circle cx="4.400" cy="4.600" r="3.300"/><circle class="bf" cx="8.200" cy="4.400" r="2.900"/><circle class="cf" cx="6.400" cy="8" r="3"/>' +
        '<circle cx="10.800" cy="9.600" r=".9"/><circle class="bf" cx="1.400" cy="9.800" r=".8"/>',
      b: '<path class="bf" d="M2.600 5.600C3.400 3 4.800 1.600 6 1.600S8.600 3 9.400 5.600Z"/><path d="M.8 6.600h10.400c-.2 2.600-2.400 4.600-5.200 4.600S1 9.200.8 6.600Z"/>',
      mini: '<circle cx="6" cy="6.600" r="3.800"/><circle class="bf" cx="2" cy="2" r="1.400"/><circle class="cf" cx="10.200" cy="2.400" r="1.200"/>',
    },
    icons: {
      // Everything gets splashed with colour.
      home: HOME_SHELL + '<path d="M10 20v-5h4v5"/>' + splats([[7.5, 12.5, 1.6, 'af'], [16.4, 16.6, 1.9, 'bf'], [16, 11.6, 1.1, 'cf'], [4.2, 4.6, 1.3, 'bf'], [19.6, 4.2, 1, 'af']]),
      user: USER_SHELL + splats([[9.2, 6.4, 1.6, 'af'], [15.8, 17.6, 1.8, 'bf'], [8.4, 18.6, 1.2, 'cf'], [18.6, 4.6, 1.2, 'bf'], [5, 10.6, 0.9, 'cf']]),
      bell: BELL_SHELL + BELL_CLAPPER + splats([[9.4, 10, 1.6, 'af'], [14.6, 13.6, 1.9, 'cf'], [18.6, 4.4, 1.2, 'bf'], [4.6, 6, 1, 'cf']]),
    },
  },

  nowruz: {
    id: 'nowruz',
    name: 'Nowruz',
    colors: ['#2fa84f', '#e63946', '#f77f00'],
    motifs: {
      // Sabzeh: sprouted greens tied with a ribbon.
      a:
        '<path fill="none" stroke-width="1.200" d="M3.600 7C3.200 4.800 3.400 2.600 4.400 1M6 7V.8M8.400 7c.4-2.200.2-4.400-.8-6M1.800 7C1.400 5.600 1.400 4.200 1.800 3M10.200 7c.4-1.400.4-2.800 0-4"/>' +
        '<path class="bf" d="M.8 7.400h10.400l-.9 3.200c-.2.6-.8 1-1.400 1H3.100c-.6 0-1.200-.4-1.400-1Z"/>',
      // The haft-sin goldfish.
      b: '<path class="cf" fill-rule="evenodd" d="M1 6c1.400-2.400 3.400-3.400 5.200-3.400 1.600 0 2.800.9 3.600 2.200L11.600 3v6L9.800 7.200C9 8.500 7.800 9.400 6.200 9.400 4.400 9.400 2.400 8.400 1 6ZM3.600 4.800a.8.8 0 1 0 .010 0Z"/>',
      mini: SPROUT,
    },
    icons: {
      // New growth.
      user:
        USER_LOW +
        '<path class="a" stroke-width="1.6" d="M12 7.200V4.200"/><path class="af" d="M12 4.800C11.600 2.800 10.200 1.600 8.200 1.600c.2 2.200 1.600 3.400 3.800 3.200ZM12 4.800c.4-2 1.800-3.200 3.800-3.200-.2 2.200-1.600 3.400-3.800 3.200Z"/>',
    },
  },

  ramadan: {
    id: 'ramadan',
    name: 'Ramadan',
    colors: ['#d4a017', '#1b998b'],
    // Fanous lantern and crescent.
    motifs: { a: FANOUS, b: `<path d="${CRESCENT}"/>`, mini: `<path d="${CRESCENT}"/>` },
    // A plain star with sparkles, so it never pairs a star with a crescent.
    use: { star: 'none', heart: 'mini' },
  },

  eid: {
    id: 'eid',
    name: 'Eid',
    colors: ['#d4a017', '#1b998b'],
    motifs: {
      a: `<path d="${CRESCENT}"/><path class="bf" d="${spark(8.4, 5.6, 2.4)}"/>`,
      b: FANOUS,
      mini: `<path d="${CRESCENT}"/>`,
    },
    use: { star: 'none', cart: 'b' },
  },

  easter: {
    id: 'easter',
    name: 'Easter',
    colors: ['#9b7fe0', '#ffb703', '#f497b6'],
    motifs: {
      a: `<path d="${EGG}"/><path class="b" fill="none" stroke-width="1.1" stroke-linejoin="round" d="M2 6.600 3.400 5.400l1.300 1.200L6 5.400l1.300 1.200 1.300-1.200L10 6.600"/>`,
      b:
        '<ellipse class="cf" cx="4.300" cy="3.300" rx="1.300" ry="2.900" transform="rotate(-10 4.300 3.300)"/><ellipse class="cf" cx="7.700" cy="3.300" rx="1.300" ry="2.900" transform="rotate(10 7.700 3.300)"/>' +
        '<circle class="cf" cx="6" cy="8.200" r="3.400"/>',
      mini: `<path d="${EGG}"/>`,
    },
    icons: {
      // Bunny ears.
      user:
        USER_LOW +
        '<path class="c" d="M10.400 7.600C9.200 5.400 9 2.800 10 1.600c1.200.8 1.800 3 1.400 5.600M13.600 7.600c1.200-2.200 1.400-4.800.4-6-1.200.8-1.800 3-1.400 5.600"/>',
    },
  },

  'orthodox-easter': {
    id: 'orthodox-easter',
    name: 'Pascha',
    colors: ['#c1121f', '#8a5a2b', '#e0a100'],
    // The red Pascha egg and a candle.
    motifs: { a: `<path d="${EGG}"/>`, b: CANDLE.replace('<rect ', '<rect class="bf" '), mini: `<path d="${EGG}"/>` },
  },

  songkran: {
    id: 'songkran',
    name: 'Songkran',
    colors: ['#0aa5d6', '#56cfe1'],
    motifs: {
      a: `<path d="${DROP}"/>`,
      b:
        `<path transform="translate(-1.6 1.6) scale(.85)" d="${DROP}"/><path class="bf" transform="translate(6.4 .2) scale(.45)" d="${DROP}"/>` +
        `<path class="bf" transform="translate(7.2 6.4) scale(.4)" d="${DROP}"/>`,
      mini: `<path d="${DROP}"/>`,
    },
    use: { trash: 'none', cart: 'b' },
    icons: {
      // Caught in the water fight.
      user:
        USER_SHELL +
        `<path class="af" transform="translate(15.6 1) scale(.42)" d="${DROP}"/><path class="bf" transform="translate(3.4 2.6) scale(.34)" d="${DROP}"/>` +
        `<path class="af" transform="translate(9.6 15.800) scale(.4)" d="${DROP}"/>`,
    },
  },

  halloween: {
    id: 'halloween',
    name: 'Halloween',
    colors: ['#f77f00', '#8e44ec', '#4f9d2d'],
    motifs: {
      // Jack-o'-lantern.
      a:
        `<path class="cf" d="${STEM}"/>` +
        '<path fill-rule="evenodd" d="M6 2.900c3 0 5.500 1.900 5.500 4.300S9 11.600 6 11.600.5 9.600.5 7.200 3 2.900 6 2.900ZM3.400 6.700 4.600 5.300l.9 1.600ZM8.600 6.700 7.400 5.300l-.9 1.600ZM3.400 8.200c1.500 1.500 3.700 1.500 5.200 0L7.600 9.500 6 8.900l-1.600.6Z"/>',
      // Bat.
      b: '<path class="bf" d="M6 5 5.200 3.400 4.800 5.200C3.400 4 1.800 4.200.4 5.400c1.400.2 2.200 1 2.400 2.600 1-.6 2-.4 3.200 1.200C7.200 7.600 8.200 7.400 9.200 8c.2-1.600 1-2.400 2.400-2.600C10.200 4.200 8.600 4 7.200 5.200L6.800 3.400Z"/>',
      mini: `<ellipse cx="6" cy="7.300" rx="5.400" ry="4.200"/><path class="cf" d="${STEM}"/>`,
    },
    use: { trash: 'b' },
    icons: {
      // Haunted house: a crooked roof, lit windows and a bat overhead.
      home: ({ b, G }) =>
        '<path d="M2.500 11 10.500 3l11 8"/><path d="M5 9.500V20h14V9.500"/>' +
        '<path class="af" d="M8 12.400h2.400v2.400H8ZM13.600 12.400H16v2.400h-2.400Z"/><path class="a" d="M10.500 20v-1.500a1.500 1.500 0 0 1 3 0V20"/>' +
        G(b, 18.6, 3.6, 6),
      // Ghost.
      user: '<path d="M6 21V10a6 6 0 0 1 12 0v11l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500Z"/><path class="a" stroke-width="2.4" d="M10 10h.010M14 10h.010"/>',
      // Witch's hat on the bell.
      bell:
        '<path d="M6.500 17v-3.500a5.500 5.500 0 0 1 11 0V17l2 2h-15Z"/>' + BELL_CLAPPER.replace('M10 21', 'M10 22') +
        '<path class="bf" d="M8.800 7.400 12.600.8l2.600 6.600Z"/><path class="b" d="M6.600 7.800h10.800"/>',
    },
  },

  'dia-de-muertos': {
    id: 'dia-de-muertos',
    name: 'Día de Muertos',
    colors: ['#f48c06', '#d6336c', '#17b8a6'],
    motifs: {
      // Cempasúchil (marigold).
      a: ring(8, 3.6, 2.1) + '<circle class="bf" cx="6" cy="6" r="2"/>',
      // Calavera.
      b: '<path class="kf" fill-rule="evenodd" d="M6 1C3.200 1 1.400 3 1.400 5.400c0 1.400.6 2.400 1.600 3.100V10c0 .6.4 1 1 1h4c.6 0 1-.4 1-1V8.500c1-.7 1.600-1.700 1.600-3.100C10.600 3 8.800 1 6 1ZM4.200 4a1.300 1.300 0 1 0 .010 0ZM7.800 4a1.300 1.300 0 1 0 .010 0ZM6 6.800l-.7 1.400h1.400Z"/>',
      mini: ring(6, 3.4, 2.3) + '<circle class="bf" cx="6" cy="6" r="1.800"/>',
    },
    icons: {
      // Sugar skull with marigold eyes.
      user:
        '<path d="M12 3C7.600 3 4.500 6 4.500 10c0 2.200 1 4 2.500 5.200V18a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2.800c1.500-1.200 2.500-3 2.500-5.200 0-4-3.100-7-7.500-7Z"/>' +
        '<circle class="af" cx="9" cy="10.500" r="1.900"/><circle class="af" cx="15" cy="10.500" r="1.900"/><circle class="bf" cx="9" cy="10.500" r=".7"/><circle class="bf" cx="15" cy="10.500" r=".7"/>' +
        '<path class="b" d="M12 13.600v.6"/><path stroke-width="1.5" d="M10 20v-2M12 20v-2M14 20v-2"/>',
    },
  },

  diwali: {
    id: 'diwali',
    name: 'Diwali',
    colors: ['#e85d04', '#ffb703', '#c2255c'],
    motifs: {
      // Diya (oil lamp).
      a: `<path class="bf" d="${FLAME}"/><path d="M.6 7.600h10.800c-.3 2.300-2.600 4-5.400 4S.9 9.900.6 7.600Z"/>`,
      // Rangoli.
      b:
        '<rect class="cf" x="2.500" y="2.500" width="7" height="7" rx=".6"/><rect class="cf" x="2.500" y="2.500" width="7" height="7" rx=".6" transform="rotate(45 6 6)"/>' +
        '<circle class="bf" cx="6" cy="6" r="1.800"/>',
      mini: `<path class="bf" transform="translate(-1.8 0) scale(1.3)" d="${FLAME}"/>`,
    },
    icons: {
      // Lamps in every window.
      home: ({ a, G }) => HOME_SHELL + G(a, 8.3, 16.2, 4.6) + G(a, 12, 13.4, 4.6) + G(a, 15.7, 16.2, 4.6),
    },
  },

  thanksgiving: {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    colors: ['#d9631e', '#8a5a2b'],
    motifs: {
      a: `<path d="${LEAF}"/>`,
      // Acorn.
      b:
        '<path class="bf" d="M5.500.4h1v1.800h-1ZM1.600 5.200C1.600 3 3.600 1.800 6 1.800s4.400 1.200 4.400 3.400c0 .5-.4.8-.8.8H2.400c-.4 0-.8-.3-.8-.8Z"/>' +
        '<path d="M2.600 6.800h6.800C9.200 9.400 7.800 11 6 11.600 4.200 11 2.800 9.400 2.600 6.800Z"/>',
      mini: `<path d="${LEAF}"/>`,
    },
    use: { cart: 'b' },
  },

  hanukkah: {
    id: 'hanukkah',
    name: 'Hanukkah',
    colors: ['#2563eb', '#60a5fa', '#f2b705'],
    motifs: {
      // Dreidel and candle.
      a: '<rect class="bf" x="5.300" y=".3" width="1.400" height="2.600" rx=".7"/><path d="M2.400 2.600h7.200v4.600L6 11.700 2.400 7.200Z"/>',
      b: CANDLE,
      mini: '<rect class="bf" x="5.300" y=".3" width="1.400" height="2.600" rx=".7"/><path d="M2.400 2.600h7.200v4.600L6 11.700 2.400 7.200Z"/>',
    },
    use: { bell: 'b', mail: 'b', image: 'b' },
  },

  christmas: {
    id: 'christmas',
    name: 'Christmas',
    colors: ['#d62828', '#2d8a4e', '#e9a800'],
    motifs: {
      // Tree, gift and bauble.
      a: '<path class="bf" d="M6 .6 8.600 4H7.400l2.400 3.200H8.200l2.600 3.200H6.800v1.200H5.200v-1.200H1.200l2.600-3.200H2.200L4.600 4H3.400Z"/>',
      b:
        '<path d="M1.600 5.800h8.800v5.400H1.600ZM.8 3h10.400v2.200H.8Z"/><path class="cf" d="M5.200 3h1.600v8.200H5.200Z"/>' +
        '<path class="cf" d="M6 3C5 1 3.400.6 3 1.600 2.600 2.600 4 3 6 3ZM6 3c1-2 2.600-2.400 3-1.400C9.400 2.600 8 3 6 3Z"/>',
      mini: '<circle cx="6" cy="7.200" r="4.400"/><rect class="cf" x="4.900" y=".8" width="2.200" height="2.200" rx=".4"/>',
    },
    use: { cart: 'b', search: 'a', chat: 'mini', mail: 'b' },
    icons: {
      // Santa hat.
      user:
        USER_LOW +
        '<path class="af" d="M8.500 6.500C9 3.500 10.900 1.500 13.300 1.500c2.100 0 3.600 1.600 3.800 3.900l-1.300.3c-.3-.9-.8-1.500-1.500-1.800.6.900 1 1.700 1.200 2.600Z"/>' +
        '<path stroke-width="2.200" d="M8.200 7.300h7.600"/><circle class="kf" cx="17" cy="6.300" r="1.300"/>',
      // Chimney and a wreath.
      home:
        HOME_SHELL +
        '<path d="M16 6.300V4h2.500v4.400"/><circle class="b" cx="12" cy="14.300" r="2.700"/><path class="af" d="M12 16c-1.300.2-2.200 1-2.200 2 1 .3 1.900-.3 2.200-1.200.3.900 1.200 1.500 2.200 1.200 0-1-.9-1.800-2.200-2Z"/>',
      // Bell with a bow.
      bell:
        '<path d="M6.500 17v-4a5.500 5.500 0 0 1 11 0v4l2 2h-15Z"/>' + BELL_CLAPPER.replace('M10 21', 'M10 22') +
        '<path class="af" d="M12 6.200C10.400 3.800 8 3 7.400 4.400 6.800 5.800 9 6.800 12 6.200ZM12 6.200c1.600-2.400 4-3.200 4.600-1.800.6 1.400-1.600 2.400-4.600 1.800Z"/><circle class="cf" cx="12" cy="6" r="1.100"/>',
      // Tree-topper star with rays.
      star:
        `<path d="${starPath(12, 12.5, 7.2)}"/>` +
        '<path class="c" stroke-width="1.6" d="' +
        [-54, 18, 90, 162, 234]
          .map((deg) => {
            const a = (deg * Math.PI) / 180;
            const p = (r: number) => `${(12 + r * Math.cos(a)).toFixed(1)} ${(12.5 + r * Math.sin(a)).toFixed(1)}`;
            return `M${p(7.4)}L${p(9.8)}`;
          })
          .join('') +
        '"/>',
    },
  },
};

export function getTheme(id: ThemeId): Theme {
  return THEMES[id];
}
