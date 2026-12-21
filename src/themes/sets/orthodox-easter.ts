import { BUBBLE, CART_OPEN, EGG, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, bin, dot, dots, flame, heartPath, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const catkins = (pts: [number, number][]) => pts.map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx=".95" ry=".8"/>`).join('');

export const orthodoxEaster: Theme = {
  id: 'orthodox-easter',
  name: 'Pascha',
  colors: ['#c1121f', '#8a5a2b', '#e0a100'],
  icons: {
    // The flame carried home from the midnight service.
    home: HOME_SHELL + '<path stroke-width="1.500" d="M9 19.500v-5.500a3 3 0 0 1 6 0v5.500Z"/><path class="b" stroke-width="2" d="M12 18.500v-2.300"/>' + flame('cf', 12, 15.800, 3.200),
    // A red egg, and a sprig of pussy willow for a handle.
    search:
      LENS + shape(EGG, 'af', 11, 10.800, 8.400) + '<path class="c" stroke-width="1.300" d="M8.200 11.800h5.600"/>' +
      '<path class="b" stroke-width="1.800" d="m16 16 5.500 5.500"/>' + catkins([[17.900, 16.300], [17.400, 19.100], [20.300, 18.700], [19.700, 21.400]]),
    // Holding a candle.
    user:
      USER_SHELL + '<path class="b" stroke-width="2.200" stroke-linecap="butt" d="M18 21v-4.600"/><path class="af" d="M16.200 16.800h3.600l-.7 1.800h-2.200Z"/>' + flame('cf', 18, 16, 3.600),
    // Red eggs for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + shape(EGG, 'af', 15.5, 5.900, 6.400) + shape(EGG, 'af', 8.500, 11.900, 6.400) + shape(EGG, 'af', 16, 17.900, 6.400) +
      '<path class="c" stroke-width="1.100" d="M13.700 6.600h3.600M6.700 12.600h3.600M14.200 18.600h3.600"/>',
    // The church bell, swinging from its beam.
    bell:
      '<path class="b" stroke-width="2.600" d="M6.500 4h11"/><path stroke-width="1.500" d="M10 4.500v2.300M14 4.500v2.300"/>' +
      '<path d="M6.500 17v-4.500a5.500 5.500 0 0 1 11 0V17l2 2h-15Z"/><path class="a" stroke-width="1.600" d="M7.500 14.600h9"/>' + dot('cf', 12, 21.300, 1.500) +
      '<path class="c" stroke-width="1.600" d="M2.700 11c.2-1.400.8-2.700 1.700-3.700M21.300 11c-.2-1.400-.8-2.700-1.700-3.700"/>',
    // A braided Easter bread in the shape of a heart, with a red egg baked in.
    heart:
      `<path class="b" stroke-width="3.600" d="${heartPath(12, 19.4, 0.84)}"/><path class="c" stroke-width="1.200" stroke-dasharray="1 2.100" d="${heartPath(12, 19.4, 0.84)}"/>` +
      shape(EGG, 'af', 12, 11.800, 5.800),
    // A star painted like a pysanka.
    star: `<path d="${starPath(12, 12.5, 9.600)}"/><path class="af" d="${starPath(12, 12.700, 4.600)}"/>` + dot('cf', 12, 12.800, 1.300),
    // Kulich and red eggs, on the way to be blessed.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M9.800 14.200V9h4.400v5.200Z"/>' +
      '<path class="cf" d="M9.300 8.800c0-2.200 1.200-3.400 2.700-3.400s2.700 1.200 2.700 3.400v1c0 .6-.9.6-.9 0V9.300c0-.5-.9-.5-.9 0v1.600c0 .6-.9.6-.9 0V9.300c0-.5-.9-.5-.9 0v.6c0 .6-1.800.6-1.800 0Z"/>' +
      '<path class="a" stroke-width="1.300" d="M12 5.400V4.200"/>' + flame('cf', 12, 4, 2) + shape(EGG, 'af', 16.300, 12.200, 4.600),
    // Sealed with a red egg and a willow sprig.
    mail:
      ENVELOPE + '<path class="b" stroke-width="1.300" d="M14 15.500 19.600 8.400"/>' + catkins([[15.400, 12.800], [17.600, 12.500], [17.100, 10.300], [19.500, 10]]) + shape(EGG, 'af', 12, 13.200, 6.400),
    // Two calendars, old style and new.
    calendar:
      '<path class="b" stroke-width="1.600" d="M7 3h12.500a2 2 0 0 1 2 2v12.500"/>' +
      '<rect x="2.500" y="6" width="16.500" height="15" rx="2"/><path d="M2.500 10.500H19M7 4.500v3M14.500 4.500v3"/>' + shape(EGG, 'af', 10.750, 15.800, 6.400),
    // Egg tapping.
    chat: BUBBLE + shape(EGG, 'af', 9.400, 11, 5.800, 62) + shape(EGG, 'bf', 14.600, 11, 5.800, -62) + `<path class="cf" d="${spark(12, 7.2, 1.500)}"/>`,
    // A wicker bin. Nothing blessed goes in it.
    trash: bin('b') + '<path stroke-width="1.100" d="M6.700 11h10.600M7 14.500h10M7.300 18h9.400M9.500 7.800V20M12 7.800V20M14.500 7.800V20"/>',
    // An embroidered band.
    folder:
      FOLDER + '<path class="c" stroke-width="1.100" d="M5 10.700h14M5 16h14"/>' +
      [6.4, 9.2, 12, 14.8, 17.6].map((x) => `<rect class="af" x="${x - 1}" y="12.350" width="2" height="2" transform="rotate(45 ${x} 13.350)"/>`).join(''),
    // The dome under the Paschal full moon.
    image:
      FRAME + '<path class="c" stroke-width="1.500" d="M12 6.800c-.3 1.500-3 2.600-3 4.900 0 1.500 1.300 2.500 3 2.500s3-1 3-2.500c0-2.300-2.700-3.400-3-4.900Z"/>' +
      '<path stroke-width="1.500" d="M9.800 14.500V19M14.200 14.500V19"/>' + dots([[17.400, 8, 1.600, 'cf']]) + flame('af', 6.200, 18.800, 2.400) + flame('af', 17.800, 18.800, 2.400),
    // ── the second ten ──
    // Three plaits of Easter bread, with a red egg baked in.
    menu:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' +
      [6, 12, 18].map((y) => `<path class="b" stroke-width="1.300" d="${[6, 9.4, 12.8, 16.2].map((x) => `M${x} ${y - 1.7}l1.800 3.400`).join('')}"/>`).join('') +
      shape(EGG, 'af', 12, 11.6, 6),
    // Two red eggs, about to be knocked together.
    close: '<path d="M7.500 18l8.300-8.800M16.500 18 8.200 9.200"/>' + shape(EGG, 'af', 6.8, 6.6, 6.8, -25) + shape(EGG, 'af', 17.2, 6.6, 6.8, 25) + `<path class="cf" d="${spark(12, 5.2, 2.2)}"/>`,
    // A tick and a red egg.
    check: '<path d="m4.500 12.500 5 5L19.500 7"/>' + shape(EGG, 'af', 7, 6.6, 7.6, -15),
    // One more red egg.
    plus: '<path d="M12 4.500v15M4.500 12h15"/>' + shape(EGG, 'af', 12, 12, 9) + `<path class="cf" d="${spark(12, 12.6, 1.9)}"/>`,
    // A willow twig pointing the way.
    arrow:
      '<path d="M4 12h16M14.500 6.500 20 12l-5.500 5.500"/>' +
      ([[5.5, 9.8], [9, 14.200], [11.500, 9.8], [5.5, 14.200]] as const).map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx="1.500" ry="1.100"/>`).join(''),
    // The light arrives between two candles.
    download: '<path d="M12 3v9.500M8 8.500l4 4 4-4M4 20h16"/><path class="a" d="M6.500 20v-3.500M17.500 20v-3.500"/>' + flame('cf', 6.5, 15.6, 3.4) + flame('cf', 17.5, 15.6, 3.4),
    // The flame, passed from candle to candle.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + flame('cf', 18, 8.6, 6) + flame('cf', 6, 15.1, 6) + flame('cf', 18, 21.6, 6),
    // A red egg, kept safe.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + shape(EGG, 'af', 12, 16, 7),
    // A clock under a twig of willow.
    clock:
      '<circle cx="12" cy="13" r="7.800"/><path class="a" d="M12 9v4l2.800 1.600"/><path class="b" stroke-width="1.300" d="M2.800 9.500C4.500 5 8.500 2.500 13 2.500"/>' +
      ([[3.2, 6.3], [5.6, 3.6], [9, 2]] as const).map(([x, y]) => `<ellipse class="cf" cx="${x}" cy="${y}" rx="1.400" ry="1.050"/>`).join(''),
    // Where the candles are lit.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/><path class="a" d="M12 11.800v2.800"/>' + flame('cf', 12, 11, 4.8),
    // ── end ──
  },
};
