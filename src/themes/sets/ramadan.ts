import { BELL_CLAPPER, BELL_SHELL, CALENDAR, CART_OPEN, CRESCENT, DIAMOND, DOTS, ENVELOPE, FOLDER, FRAME, G, HANDLE, HOME_SHELL, LENS, WHEELS, bin, dot, dots, flame, heartPath, rays, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** Fanous: the Ramadan lantern. */
const FANOUS =
  '<path d="M5.400.4h1.200v1.200H5.400Z"/><path d="M3.200 3.800 6 1.400l2.800 2.400Z"/><path class="bf" d="M3 4.300h6l-.6 4.300H3.600Z"/>' +
  '<path d="M3.200 9.100h5.600L7.800 10.600H4.200Z"/><circle cx="6" cy="11.300" r=".6"/>';

export const ramadan: Theme = {
  id: 'ramadan',
  name: 'Ramadan',
  colors: ['#d4a017', '#1b998b', '#8a5a2b'],
  icons: {
    // A lantern in the arched doorway, and the new moon over the roof.
    home:
      HOME_SHELL + '<path d="M9 20v-4.300c0-1.800 1.500-3 3-4.400 1.500 1.400 3 2.600 3 4.400V20"/>' + G(FANOUS, 12, 16.5, 5.600) + shape(CRESCENT, 'af', 19.4, 4, 4.800),
    // Looking for the new moon.
    search: LENS + HANDLE + shape(CRESCENT, 'af', 10.6, 11, 8.400) + dots([[14.800, 7.600, 0.6, 'bf'], [14.400, 14.600, 0.5, 'bf']]),
    // Carrying a lantern.
    user:
      '<circle cx="9.500" cy="8" r="3.700"/><path d="M2.500 21c0-4.100 3-6.700 7-6.700 1.900 0 3.600.6 4.900 1.700"/>' +
      '<path class="a" stroke-width="1.200" d="M17.400 12.300a1.300 1.300 0 0 1 2.400 0"/>' + G(FANOUS, 18.6, 16.200, 8.400),
    // From sunrise to sunset.
    settings:
      '<path d="M3 7h8.800M3 17h1.800M11.800 17H21"/>' + dot('af', 16, 7, 2.3) + `<path class="a" stroke-width="1.300" d="${rays(16, 7, 3.4, 4.6, [0, 45, 90, 135, 180, 225, 270, 315])}"/>` +
      shape(CRESCENT, 'bf', 8, 17, 6.800),
    // The bell is a lantern, lit.
    bell:
      BELL_SHELL + BELL_CLAPPER + '<path class="a" stroke-width="1.400" d="M12 5V3.700"/><circle class="a" cx="12" cy="2.400" r="1.300" stroke-width="1.400"/>' +
      '<path class="b" stroke-width="1.200" d="M9 9.500v7.500M15 9.500v7.500"/>' + flame('af', 12, 16, 5),
    // Giving.
    heart:
      `<path d="${heartPath(12, 13.6, 0.6)}"/>` + shape(CRESCENT, 'af', 12, 8.900, 4.200) +
      '<path class="b" stroke-width="1.700" d="M3.500 16.800c2-.7 4.100-.4 5.700.8l3.200.2c1.300 0 1.800 1.700.3 2.100H9.800M13 19.200l5.200-2.300c1.500-.5 2.500 1.100 1.400 2.100L14 22.300H8.600l-5.100-1.600"/>',
    // An eight-pointed star, as in geometric tilework.
    star:
      `<path d="${starPath(12, 12, 10, 0.765, 8)}"/><path class="af" d="${starPath(12, 12, 4, 0.765, 8)}"/>` + dot('bf', 12, 12, 1.2),
    // Dates and water for iftar.
    cart:
      CART_OPEN + WHEELS + '<ellipse class="cf" cx="9.800" cy="12.300" rx="1.500" ry="2.100" transform="rotate(-20 9.800 12.300)"/>' +
      '<ellipse class="cf" cx="12.500" cy="12.600" rx="1.500" ry="2.100" transform="rotate(20 12.500 12.600)"/><ellipse class="cf" cx="11.100" cy="9.300" rx="1.500" ry="2.100"/>' +
      '<path class="bf" d="M15.200 11h2.900l-.3 3.200h-2.300Z"/><path class="b" stroke-width="1.300" d="M14.900 8.400h3.500l-.6 5.800h-2.300Z"/>',
    // Sealed with the crescent.
    mail: ENVELOPE + dot('bf', 12, 13, 3.2) + shape(CRESCENT, 'af', 11.800, 13, 4.400),
    // Counting the days of the fast.
    calendar:
      CALENDAR +
      [12.8, 15.5, 18.2].map((y, r) => [6.6, 9.3, 12, 14.7, 17.4].map((x, c) => (r * 5 + c < 7 ? dot('af', x, y, 0.95) : dot('bf', x, y, 0.55))).join('')).join('') +
      shape(CRESCENT, 'af', 12, 7.500, 3.400),
    // A speech bubble shaped like an arched window.
    chat: '<path d="M4 16V9.500C4 6.500 8 5.500 12 2.500c4 3 8 4 8 7V16H9l-5 4Z"/>' + DOTS('a', 11.5),
    // A patterned bin; nothing sacred goes near it.
    trash: bin('b') + '<path class="a" stroke-width="1.300" d="m7 11.500 1.700 2 1.600-2 1.700 2 1.700-2 1.600 2 1.700-2"/>',
    // A window onto the night sky.
    folder: FOLDER + '<path class="b" stroke-width="1.400" d="M9.300 17v-4.300c0-1.500 1.400-2.400 2.700-3.500 1.300 1.100 2.700 2 2.700 3.500V17Z"/>' + shape(CRESCENT, 'af', 12, 13.800, 3.800),
    // The skyline at dusk.
    image:
      FRAME + '<path stroke-width="1.600" d="M9.500 19v-3c0-2.200 1.800-3.200 3.500-5 1.700 1.800 3.500 2.800 3.500 5v3M13 11V9.400M5.500 19v-8.800l1-1.800 1 1.800V19"/>' +
      dot('bf', 13, 16.200, 1) + shape(CRESCENT, 'af', 17.600, 7.600, 3.800),
    // ── the second ten ──
    // Lanterns strung along every line.
    menu:
      '<path d="M4 5h16M4 11.500h16M4 18h16"/>' +
      shape(DIAMOND, 'af', 7.5, 7.7, 3.8) + shape(DIAMOND, 'bf', 16, 7.7, 3.8) + shape(DIAMOND, 'bf', 11.5, 14.2, 3.8) + shape(DIAMOND, 'af', 18, 14.2, 3.8) + shape(DIAMOND, 'af', 6, 20.7, 3.8) + shape(DIAMOND, 'bf', 14, 20.7, 3.8),
    // A piece of window lattice.
    close: '<path d="M6 6l12 12M18 6 6 18"/>' + shape(DIAMOND, 'af', 12, 5.2, 4.4) + shape(DIAMOND, 'af', 12, 18.8, 4.4) + shape(DIAMOND, 'bf', 5.2, 12, 4.4) + shape(DIAMOND, 'bf', 18.8, 12, 4.4),
    // Another day of fasting, done.
    check: '<path d="m4.500 13 5 5L19.500 7.500"/>' + shape(CRESCENT, 'af', 7, 6.5, 8.4),
    // Another date for the plate.
    plus:
      '<path d="M12 5v14M5 12h14"/><ellipse class="cf" cx="17.300" cy="6.700" rx="1.800" ry="2.800" transform="rotate(35 17.300 6.700)"/><ellipse class="cf" cx="6.700" cy="17.300" rx="1.800" ry="2.800" transform="rotate(35 6.700 17.300)"/>',
    // From the new moon onwards.
    arrow: shape(CRESCENT, 'af', 5.8, 12, 8.8) + '<path d="M10 12h10M14.500 6.500 20 12l-5.500 5.500"/>',
    // A bowl of dates for iftar.
    download:
      '<path d="M12 2.500V10M8.500 6.800l3.500 3.500 3.500-3.500"/><path d="M4 14.500h16c0 4-3.200 7-8 7s-8-3-8-7Z"/>' +
      '<ellipse class="cf" cx="9.300" cy="17.200" rx="1.900" ry="1.200"/><ellipse class="cf" cx="14.200" cy="16.900" rx="1.900" ry="1.200"/><ellipse class="cf" cx="11.800" cy="19.200" rx="1.900" ry="1.200"/>',
    // Dates, passed round.
    share:
      '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' +
      ([[18, 5.5], [6, 12], [18, 18.5]] as const).map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx="2.200" ry="3.300" transform="rotate(30 ${x} ${y})"/>`).join(''),
    // A padlock lit like a lantern.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/><path class="b" stroke-width="1.100" d="M8.500 11v10M15.500 11v10"/>' + flame('af', 12, 19.4, 5.8),
    // The clock everyone watches at sunset.
    clock: '<circle cx="12" cy="12" r="9"/><path class="af" d="M8.800 16.200a3.200 3.200 0 0 1 6.400 0Z"/><path stroke-width="1.300" d="M5.800 16.200h12.400"/><path d="M12 11.500V6.500M12 11.500l3.300-1.600"/>',
    // Where the lanterns are lit.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + G(FANOUS, 12, 9.900, 8.600),
    // ── end ──
  },
};
