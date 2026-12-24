import { BUBBLE, CART_OPEN, EGG, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, bin, dot, dots, flame, heartPath, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const catkins = (pts: [number, number][]) => pts.map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx=".95" ry=".8"/>`).join('');

export const orthodoxEaster: Theme = {
  id: 'orthodox-easter',
  name: 'Pascha',
  colors: ['#c1121f', '#8a5a2b', '#e0a100'],
  icons: {
    // The flame carried home from the midnight service.
    home: HOME_SHELL + '<path stroke-width="1.5" d="M9 19.5v-5.5a3 3 0 0 1 6 0v5.5Z"/><path class="b" stroke-width="2" d="M12 18.5v-2.3"/>' + flame('cf', 12, 15.8, 3.2),
    // A red egg, and a sprig of pussy willow for a handle.
    search:
      LENS + shape(EGG, 'af', 11, 10.8, 8.4) + '<path class="c" stroke-width="1.3" d="M8.2 11.8h5.6"/>' +
      '<path class="b" stroke-width="1.8" d="m16 16 5.5 5.5"/>' + catkins([[17.9, 16.3], [17.4, 19.1], [20.3, 18.7], [19.7, 21.4]]),
    // Holding a candle.
    user:
      USER_SHELL + '<path class="b" stroke-width="2.2" stroke-linecap="butt" d="M18 21v-4.6"/><path class="af" d="M16.2 16.8h3.6l-.7 1.8h-2.2Z"/>' + flame('cf', 18, 16, 3.6),
    // Red eggs for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + shape(EGG, 'af', 15.5, 5.9, 6.4) + shape(EGG, 'af', 8.5, 11.9, 6.4) + shape(EGG, 'af', 16, 17.9, 6.4) +
      '<path class="c" stroke-width="1.1" d="M13.7 6.6h3.6M6.7 12.6h3.6M14.2 18.6h3.6"/>',
    // The church bell, swinging from its beam.
    bell:
      '<path class="b" stroke-width="2.6" d="M6.5 4h11"/><path stroke-width="1.5" d="M10 4.5v2.3M14 4.5v2.3"/>' +
      '<path d="M6.5 17v-4.5a5.5 5.5 0 0 1 11 0V17l2 2h-15Z"/><path class="a" stroke-width="1.6" d="M7.5 14.6h9"/>' + dot('cf', 12, 21.3, 1.5) +
      '<path class="c" stroke-width="1.6" d="M2.7 11c.2-1.4.8-2.7 1.7-3.7M21.3 11c-.2-1.4-.8-2.7-1.7-3.7"/>',
    // A braided Easter bread in the shape of a heart, with a red egg baked in.
    heart:
      `<path class="bo" stroke-width="3.6" d="${heartPath(12, 19.4, 0.84)}"/><path class="c" stroke-width="1.2" stroke-dasharray="1 2.1" d="${heartPath(12, 19.4, 0.84)}"/>` +
      shape(EGG, 'af', 12, 11.8, 5.8),
    // A star painted like a pysanka.
    star: `<path d="${starPath(12, 12.5, 9.6)}"/><path class="af" d="${starPath(12, 12.7, 4.6)}"/>` + dot('cf', 12, 12.8, 1.3),
    // Kulich and red eggs, on the way to be blessed.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M9.8 14.2V9h4.4v5.2Z"/>' +
      '<path class="cf" d="M9.3 8.8c0-2.2 1.2-3.4 2.7-3.4s2.7 1.2 2.7 3.4v1c0 .6-.9.6-.9 0V9.3c0-.5-.9-.5-.9 0v1.6c0 .6-.9.6-.9 0V9.3c0-.5-.9-.5-.9 0v.6c0 .6-1.8.6-1.8 0Z"/>' +
      '<path class="a" stroke-width="1.3" d="M12 5.4V4.2"/>' + flame('cf', 12, 4, 2) + shape(EGG, 'af', 16.3, 12.2, 4.6),
    // Sealed with a red egg and a willow sprig.
    mail:
      ENVELOPE + '<path class="b" stroke-width="1.3" d="M14 15.5 19.6 8.4"/>' + catkins([[15.4, 12.8], [17.6, 12.5], [17.1, 10.3], [19.5, 10]]) + shape(EGG, 'af', 12, 13.2, 6.4),
    // Two calendars, old style and new.
    calendar:
      '<path class="b" stroke-width="1.6" d="M7 3h12.5a2 2 0 0 1 2 2v12.5"/>' +
      '<rect x="2.5" y="6" width="16.5" height="15" rx="2"/><path d="M2.5 10.5H19M7 4.5v3M14.5 4.5v3"/>' + shape(EGG, 'af', 10.75, 15.8, 6.4),
    // Egg tapping.
    chat: BUBBLE + shape(EGG, 'af', 9.4, 11, 5.8, 62) + shape(EGG, 'bf', 14.6, 11, 5.8, -62) + `<path class="cf" d="${spark(12, 7.2, 1.5)}"/>`,
    // A wicker bin. Nothing blessed goes in it.
    trash: bin('b') + '<path stroke-width="1.1" d="M6.7 11h10.6M7 14.5h10M7.3 18h9.4M9.5 7.8V20M12 7.8V20M14.5 7.8V20"/>',
    // An embroidered band.
    folder:
      FOLDER + '<path class="c" stroke-width="1.1" d="M5 10.7h14M5 16h14"/>' +
      [6.4, 9.2, 12, 14.8, 17.6].map((x) => `<rect class="af" x="${x - 1}" y="12.35" width="2" height="2" transform="rotate(45 ${x} 13.35)"/>`).join(''),
    // The dome under the Paschal full moon.
    image:
      FRAME + '<path class="c" stroke-width="1.5" d="M12 6.8c-.3 1.5-3 2.6-3 4.9 0 1.5 1.3 2.5 3 2.5s3-1 3-2.5c0-2.3-2.7-3.4-3-4.9Z"/>' +
      '<path stroke-width="1.5" d="M9.8 14.5V19M14.2 14.5V19"/>' + dots([[17.4, 8, 1.6, 'cf']]) + flame('af', 6.2, 18.8, 2.4) + flame('af', 17.8, 18.8, 2.4),
    // ── the second ten ──
    // Three plaits of Easter bread, with a red egg baked in.
    menu:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' +
      [6, 12, 18].map((y) => `<path class="b" stroke-width="1.3" d="${[6, 9.4, 12.8, 16.2].map((x) => `M${x} ${y - 1.7}l1.8 3.4`).join('')}"/>`).join('') +
      shape(EGG, 'af', 12, 11.6, 6),
    // Two red eggs, about to be knocked together.
    close: '<path d="M7.5 18l8.3-8.8M16.5 18 8.2 9.2"/>' + shape(EGG, 'af', 6.8, 6.6, 6.8, -25) + shape(EGG, 'af', 17.2, 6.6, 6.8, 25) + `<path class="cf" d="${spark(12, 5.2, 2.2)}"/>`,
    // A tick and a red egg.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + shape(EGG, 'af', 7, 6.6, 7.6, -15),
    // One more red egg.
    plus: '<path d="M12 4.5v15M4.5 12h15"/>' + shape(EGG, 'af', 12, 12, 9) + `<path class="cf" d="${spark(12, 12.6, 1.9)}"/>`,
    // A willow twig pointing the way.
    arrow:
      '<path d="M4 12h16M14.5 6.5 20 12l-5.5 5.5"/>' +
      ([[5.5, 9.8], [9, 14.2], [11.5, 9.8], [5.5, 14.2]] as const).map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx="1.5" ry="1.1"/>`).join(''),
    // The light arrives between two candles.
    download: '<path d="M12 3v9.5M8 8.5l4 4 4-4M4 20h16"/><path class="a" d="M6.5 20v-3.5M17.5 20v-3.5"/>' + flame('cf', 6.5, 15.6, 3.4) + flame('cf', 17.5, 15.6, 3.4),
    // The flame, passed from candle to candle.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + flame('cf', 18, 8.6, 6) + flame('cf', 6, 15.1, 6) + flame('cf', 18, 21.6, 6),
    // A red egg, kept safe.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + shape(EGG, 'af', 12, 16, 7),
    // A clock under a twig of willow.
    clock:
      '<circle cx="12" cy="13" r="7.8"/><path class="a" d="M12 9v4l2.8 1.6"/><path class="b" stroke-width="1.3" d="M2.8 9.5C4.5 5 8.5 2.5 13 2.5"/>' +
      ([[3.2, 6.3], [5.6, 3.6], [9, 2]] as const).map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx="1.4" ry="1.05"/>`).join(''),
    // Where the candles are lit.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/><path class="a" d="M12 11.8v2.8"/>' + flame('cf', 12, 11, 4.8),
    // ── end ──
  },
};
