import { BELL_CLAPPER, BELL_SHELL, CALENDAR, CART_OPEN, CRESCENT, DIAMOND, DOTS, ENVELOPE, FOLDER, FRAME, G, HANDLE, HOME_SHELL, LENS, WHEELS, bin, dot, dots, flame, heartPath, rays, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** Fanous: the Ramadan lantern. */
const FANOUS =
  '<path d="M5.4.4h1.2v1.2H5.4Z"/><path d="M3.2 3.8 6 1.4l2.8 2.4Z"/><path class="bf" d="M3 4.3h6l-.6 4.3H3.6Z"/>' +
  '<path d="M3.2 9.1h5.6L7.8 10.6H4.2Z"/><circle cx="6" cy="11.3" r=".6"/>';

export const ramadan: Theme = {
  id: 'ramadan',
  name: 'Ramadan',
  colors: ['#d4a017', '#1b998b', '#8a5a2b'],
  icons: {
    // A lantern in the arched doorway, and the new moon over the roof.
    home:
      HOME_SHELL + '<path d="M9 20v-4.3c0-1.8 1.5-3 3-4.4 1.5 1.4 3 2.6 3 4.4V20"/>' + G(FANOUS, 12, 16.5, 5.6) + shape(CRESCENT, 'af', 19.4, 4, 4.8),
    // Looking for the new moon.
    search: LENS + HANDLE + shape(CRESCENT, 'af', 10.6, 11, 8.4) + dots([[14.8, 7.6, 0.6, 'bf'], [14.4, 14.6, 0.5, 'bf']]),
    // Carrying a lantern.
    user:
      '<circle cx="9.5" cy="8" r="3.7"/><path d="M2.5 21c0-4.1 3-6.7 7-6.7 1.9 0 3.6.6 4.9 1.7"/>' +
      '<path class="a" stroke-width="1.2" d="M17.4 12.3a1.3 1.3 0 0 1 2.4 0"/>' + G(FANOUS, 18.6, 16.2, 8.4),
    // From sunrise to sunset.
    settings:
      '<path d="M3 7h8.8M3 17h1.8M11.8 17H21"/>' + dot('af', 16, 7, 2.3) + `<path class="a" stroke-width="1.3" d="${rays(16, 7, 3.4, 4.6, [0, 45, 90, 135, 180, 225, 270, 315])}"/>` +
      shape(CRESCENT, 'bf', 8, 17, 6.8),
    // The bell is a lantern, lit.
    bell:
      BELL_SHELL + BELL_CLAPPER + '<path class="a" stroke-width="1.4" d="M12 5V3.7"/><circle class="a" cx="12" cy="2.4" r="1.3" stroke-width="1.4"/>' +
      '<path class="b" stroke-width="1.2" d="M9 9.5v7.5M15 9.5v7.5"/>' + flame('af', 12, 16, 5),
    // Giving.
    heart:
      `<path d="${heartPath(12, 13.6, 0.6)}"/>` + shape(CRESCENT, 'af', 12, 8.9, 4.2) +
      '<path class="b" stroke-width="1.7" d="M3.5 16.8c2-.7 4.1-.4 5.7.8l3.2.2c1.3 0 1.8 1.7.3 2.1H9.8M13 19.2l5.2-2.3c1.5-.5 2.5 1.1 1.4 2.1L14 22.3H8.6l-5.1-1.6"/>',
    // An eight-pointed star, as in geometric tilework.
    star:
      `<path d="${starPath(12, 12, 10, 0.765, 8)}"/><path class="af" d="${starPath(12, 12, 4, 0.765, 8)}"/>` + dot('bf', 12, 12, 1.2),
    // Dates and water for iftar.
    cart:
      CART_OPEN + WHEELS + '<ellipse class="cf" cx="9.8" cy="12.3" rx="1.5" ry="2.1" transform="rotate(-20 9.8 12.3)"/>' +
      '<ellipse class="cf" cx="12.5" cy="12.6" rx="1.5" ry="2.1" transform="rotate(20 12.5 12.6)"/><ellipse class="cf" cx="11.1" cy="9.3" rx="1.5" ry="2.1"/>' +
      '<path class="bf" d="M15.2 11h2.9l-.3 3.2h-2.3Z"/><path class="b" stroke-width="1.3" d="M14.9 8.4h3.5l-.6 5.8h-2.3Z"/>',
    // Sealed with the crescent.
    mail: ENVELOPE + dot('bf', 12, 13, 3.2) + shape(CRESCENT, 'af', 11.8, 13, 4.4),
    // Counting the days of the fast.
    calendar:
      CALENDAR +
      [12.8, 15.5, 18.2].map((y, r) => [6.6, 9.3, 12, 14.7, 17.4].map((x, c) => (r * 5 + c < 7 ? dot('af', x, y, 0.95) : dot('bf', x, y, 0.55))).join('')).join('') +
      shape(CRESCENT, 'af', 12, 7.5, 3.4),
    // A speech bubble shaped like an arched window.
    chat: '<path d="M4 16V9.5C4 6.5 8 5.5 12 2.5c4 3 8 4 8 7V16H9l-5 4Z"/>' + DOTS('a', 11.5),
    // A patterned bin; nothing sacred goes near it.
    trash: bin('b') + '<path class="a" stroke-width="1.3" d="m7 11.5 1.7 2 1.6-2 1.7 2 1.7-2 1.6 2 1.7-2"/>',
    // A window onto the night sky.
    folder: FOLDER + '<path class="b" stroke-width="1.4" d="M9.3 17v-4.3c0-1.5 1.4-2.4 2.7-3.5 1.3 1.1 2.7 2 2.7 3.5V17Z"/>' + shape(CRESCENT, 'af', 12, 13.8, 3.8),
    // The skyline at dusk.
    image:
      FRAME + '<path stroke-width="1.6" d="M9.5 19v-3c0-2.2 1.8-3.2 3.5-5 1.7 1.8 3.5 2.8 3.5 5v3M13 11V9.4M5.5 19v-8.8l1-1.8 1 1.8V19"/>' +
      dot('bf', 13, 16.2, 1) + shape(CRESCENT, 'af', 17.6, 7.6, 3.8),
    // ── the second ten ──
    // Lanterns strung along every line.
    menu:
      '<path d="M4 5h16M4 11.5h16M4 18h16"/>' +
      shape(DIAMOND, 'af', 7.5, 7.7, 3.8) + shape(DIAMOND, 'bf', 16, 7.7, 3.8) + shape(DIAMOND, 'bf', 11.5, 14.2, 3.8) + shape(DIAMOND, 'af', 18, 14.2, 3.8) + shape(DIAMOND, 'af', 6, 20.7, 3.8) + shape(DIAMOND, 'bf', 14, 20.7, 3.8),
    // A piece of window lattice.
    close: '<path d="M6 6l12 12M18 6 6 18"/>' + shape(DIAMOND, 'af', 12, 5.2, 4.4) + shape(DIAMOND, 'af', 12, 18.8, 4.4) + shape(DIAMOND, 'bf', 5.2, 12, 4.4) + shape(DIAMOND, 'bf', 18.8, 12, 4.4),
    // Another day of fasting, done.
    check: '<path d="m4.5 13 5 5L19.5 7.5"/>' + shape(CRESCENT, 'af', 7, 6.5, 8.4),
    // Another date for the plate.
    plus:
      '<path d="M12 5v14M5 12h14"/><ellipse class="cf" cx="17.3" cy="6.7" rx="1.8" ry="2.8" transform="rotate(35 17.3 6.7)"/><ellipse class="cf" cx="6.7" cy="17.3" rx="1.8" ry="2.8" transform="rotate(35 6.7 17.3)"/>',
    // From the new moon onwards.
    arrow: shape(CRESCENT, 'af', 5.8, 12, 8.8) + '<path d="M10 12h10M14.5 6.5 20 12l-5.5 5.5"/>',
    // A bowl of dates for iftar.
    download:
      '<path d="M12 2.5V10M8.5 6.8l3.5 3.5 3.5-3.5"/><path d="M4 14.5h16c0 4-3.2 7-8 7s-8-3-8-7Z"/>' +
      '<ellipse class="cf" cx="9.3" cy="17.2" rx="1.9" ry="1.2"/><ellipse class="cf" cx="14.2" cy="16.9" rx="1.9" ry="1.2"/><ellipse class="cf" cx="11.8" cy="19.2" rx="1.9" ry="1.2"/>',
    // Dates, passed round.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' +
      ([[18, 5.5], [6, 12], [18, 18.5]] as const).map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx="2.2" ry="3.3" transform="rotate(30 ${x} ${y})"/>`).join(''),
    // A padlock lit like a lantern.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><path class="b" stroke-width="1.1" d="M8.5 11v10M15.5 11v10"/>' + flame('af', 12, 19.4, 5.8),
    // The clock everyone watches at sunset.
    clock: '<circle cx="12" cy="12" r="9"/><path class="af" d="M8.8 16.2a3.2 3.2 0 0 1 6.4 0Z"/><path stroke-width="1.3" d="M5.8 16.2h12.4"/><path d="M12 11.5V6.5M12 11.5l3.3-1.6"/>',
    // Where the lanterns are lit.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + G(FANOUS, 12, 9.9, 8.6),
    // ── end ──
  },
};
