import { BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, DIAMOND, DREIDEL, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, WHEELS, bin, dot, dots, flame, heartPath, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const gelt = (x: number, y: number, r: number) => dot('cf', x, y, r) + `<circle cx="${x}" cy="${y}" r="${+(r * 0.52).toFixed(2)}" stroke-width=".8"/>`;

/** A nine-branched hanukkiah: `r` is the spacing between branches, flames at height `top`. */
const menorah = (cx: number, top: number, r: number, base: number, sw: number, f: number) => {
  let arcs = '';
  for (let k = 1; k <= 4; k++) arcs += `M${cx - k * r} ${top}v${r * 0.6}a${k * r} ${k * r} 0 0 0 ${2 * k * r} 0v-${r * 0.6}`;
  let lights = flame('cf', cx, top - r * 0.9, f * 1.15);
  for (let k = 1; k <= 4; k++) lights += flame('cf', cx - k * r, top - 0.3, f) + flame('cf', cx + k * r, top - 0.3, f);
  return `<path class="a" stroke-width="${sw}" d="${arcs}M${cx} ${top - r * 0.6}V${base}M${cx - 2.2} ${base}h4.400"/>` + lights;
};

export const hanukkah: Theme = {
  id: 'hanukkah',
  name: 'Hanukkah',
  colors: ['#2563eb', '#60a5fa', '#f2b705', '#e0457b'],
  icons: {
    // The menorah goes in the window.
    home: HOME_SHELL + menorah(12, 12.6, 1.35, 19.2, 1.1, 1.5),
    // Chocolate gelt for a lens and a twisted candle for a handle.
    search:
      LENS + '<circle class="c" cx="11" cy="11" r="4.700" stroke-width="1.700" stroke-dasharray="1.230 1.230" stroke-linecap="butt"/>' + dot('cf', 11, 11, 1.800) +
      '<path class="a" stroke-width="2.800" d="m16.300 16.300 4.400 4.400"/><path class="b" stroke-width="1.100" d="m17.300 18.700 1.400-1.400M19.300 20.700l1.400-1.400"/>',
    // The player is the dreidel.
    user: '<circle cx="12" cy="6.200" r="3"/><path d="M12 9.200v2.200M6.500 11.400h11v5.400L12 22l-5.500-5.200Z"/>' + shape(DIAMOND, 'cf', 12, 15.400, 4.600),
    // Candles of different heights for sliders.
    settings:
      '<path d="M3.500 21h17"/><path class="a" stroke-width="2.200" stroke-linecap="butt" d="M6 20.500v-9M12 20.500V8M18 20.500v-7"/>' +
      flame('cf', 6, 11, 4.200) + flame('cf', 12, 7.500, 4.400) + flame('cf', 18, 13, 4.200),
    // A dreidel for a clapper.
    bell:
      `<g transform="translate(0 -1.500)">${BELL_SHELL}</g>` + '<path class="b" stroke-width="1.600" d="M7 11.500h10"/>' + shape(DREIDEL, 'af', 12, 19.900, 5.600) +
      `<path class="cf" d="${spark(20, 4.200, 2.200)}"/>`,
    // A jam doughnut of a heart.
    heart:
      `<path d="${heartPath(12, 20)}"/>` + '<ellipse class="df" cx="12" cy="11" rx="3" ry="1.900"/><path class="d" stroke-width="1.600" d="M13.600 11.800v2.300"/>' +
      dots([[8, 9.800, 0.6, 'bf'], [16.200, 9.800, 0.6, 'bf'], [9.400, 14, 0.6, 'bf'], [15.200, 14.400, 0.6, 'bf'], [12, 17.200, 0.6, 'bf'], [7.200, 12.200, 0.5, 'bf'], [16.800, 12.200, 0.5, 'bf']]),
    // A star carrying three lights.
    star: `<path d="${starPath(12, 13.6, 7.600)}"/>` + flame('cf', 12, 5.600, 3.800) + flame('cf', 4.770, 10.200, 3.200) + flame('cf', 19.230, 10.200, 3.200) + dot('bf', 12, 14, 1.300),
    // Gelt and a dreidel.
    cart: CART_OPEN + WHEELS + gelt(9.6, 12.300, 1.900) + gelt(13.200, 12.500, 1.900) + gelt(11.300, 9.400, 1.900) + shape(DREIDEL, 'af', 16.300, 9.200, 6.200, 20),
    // Sealed with a chocolate coin.
    mail: ENVELOPE + gelt(12, 13, 3) + '<path class="b" stroke-width="1.500" d="M6 16.500h2.600M15.400 16.500H18"/>',
    // Eight nights: five candles lit so far.
    calendar:
      CALENDAR +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => {
          const x = 6.6 + (i % 4) * 3.6;
          const y = i < 4 ? 15.3 : 19.7;
          return `<path class="${i < 5 ? 'a' : 'b'}" stroke-width="1.500" stroke-linecap="butt" d="M${x} ${y}v-1.700"/>` + (i < 5 ? flame('cf', x, y - 1.9, 1.900) : '');
        })
        .join(''),
    // A dreidel, spinning.
    chat: BUBBLE + shape(DREIDEL, 'af', 12, 9.800, 7.600, 15) + '<path class="b" stroke-width="1.300" d="M7 11.600c.3 1.200 1.200 2.100 2.400 2.500M17 8c-.3-1.200-1.200-2.100-2.400-2.500"/>',
    // Gelt wrappers.
    trash:
      bin('a') + '<circle class="c" cx="10" cy="12.400" r="1.900" stroke-width="1.300"/><path class="cf" d="M12.400 16.300a2 2 0 1 1 3.500 1.400Z"/>' +
      '<path class="c" stroke-width="1.300" d="m9 12 1 1 1.200-1.400"/>',
    // The jug of oil.
    folder:
      FOLDER + '<path class="cf" d="M12 10c-2.200 0-3.200 1.700-3.200 3.500s1.300 3.700 3.200 3.700 3.200-1.900 3.200-3.700S14.200 10 12 10Z"/>' +
      '<path class="c" stroke-width="1.300" d="M11 10.200V8.800h2v1.400"/><path class="c" stroke-width="1.100" d="M9.200 11.800c-1.100-.2-1.500-1.500-.6-2.200M14.800 11.800c1.100-.2 1.500-1.500.6-2.200"/>' + dot('af', 12, 13.800, 0.9),
    // All nine lights.
    image: FRAME + menorah(12, 10, 1.65, 18.2, 1.3, 1.9),
  },
};
