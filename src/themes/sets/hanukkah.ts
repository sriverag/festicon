import { BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, DIAMOND, DREIDEL, ENVELOPE, FLAME, FOLDER, FRAME, HOME_SHELL, LENS, WHEELS, bin, dot, dots, flame, heartPath, polar, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const gelt = (x: number, y: number, r: number) => dot('cf', x, y, r) + `<circle cx="${x}" cy="${y}" r="${+(r * 0.52).toFixed(2)}" stroke-width=".8"/>`;

/** A nine-branched hanukkiah: `r` is the spacing between branches, flames at height `top`. */
const menorah = (cx: number, top: number, r: number, base: number, sw: number, f: number) => {
  let arcs = '';
  for (let k = 1; k <= 4; k++) arcs += `M${cx - k * r} ${top}v${r * 0.6}a${k * r} ${k * r} 0 0 0 ${2 * k * r} 0v-${r * 0.6}`;
  let lights = flame('cf', cx, top - r * 0.9, f * 1.15);
  for (let k = 1; k <= 4; k++) lights += flame('cf', cx - k * r, top - 0.3, f) + flame('cf', cx + k * r, top - 0.3, f);
  return `<path class="a" stroke-width="${sw}" d="${arcs}M${cx} ${top - r * 0.6}V${base}M${cx - 2.2} ${base}h4.4"/>` + lights;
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
      LENS + '<circle class="c" cx="11" cy="11" r="4.7" stroke-width="1.7" stroke-dasharray="1.23 1.23" stroke-linecap="butt"/>' + dot('cf', 11, 11, 1.8) +
      '<path class="a" stroke-width="2.8" d="m16.3 16.3 4.4 4.4"/><path class="b" stroke-width="1.1" d="m17.3 18.7 1.4-1.4M19.3 20.7l1.4-1.4"/>',
    // The player is the dreidel.
    user: '<circle cx="12" cy="6.2" r="3"/><path d="M12 9.2v2.2M6.5 11.4h11v5.4L12 22l-5.5-5.2Z"/>' + shape(DIAMOND, 'cf', 12, 15.4, 4.6),
    // Candles of different heights for sliders.
    settings:
      '<path d="M3.5 21h17"/><path class="a" stroke-width="2.2" stroke-linecap="butt" d="M6 20.5v-9M12 20.5V8M18 20.5v-7"/>' +
      flame('cf', 6, 11, 4.2) + flame('cf', 12, 7.5, 4.4) + flame('cf', 18, 13, 4.2),
    // A dreidel for a clapper.
    bell:
      `<g transform="translate(0 -1.5)">${BELL_SHELL}</g>` + '<path class="b" stroke-width="1.6" d="M7 11.5h10"/>' + shape(DREIDEL, 'af', 12, 19.9, 5.6) +
      `<path class="cf" d="${spark(20, 4.2, 2.2)}"/>`,
    // A jam doughnut of a heart.
    heart:
      `<path d="${heartPath(12, 20)}"/>` + '<ellipse class="df" cx="12" cy="11" rx="3" ry="1.9"/><path class="d" stroke-width="1.6" d="M13.6 11.8v2.3"/>' +
      dots([[8, 9.8, 0.6, 'bf'], [16.2, 9.8, 0.6, 'bf'], [9.4, 14, 0.6, 'bf'], [15.2, 14.4, 0.6, 'bf'], [12, 17.2, 0.6, 'bf'], [7.2, 12.2, 0.5, 'bf'], [16.8, 12.2, 0.5, 'bf']]),
    // A star carrying three lights.
    star: `<path d="${starPath(12, 13.6, 7.6)}"/>` + flame('cf', 12, 5.6, 3.8) + flame('cf', 4.77, 10.2, 3.2) + flame('cf', 19.23, 10.2, 3.2) + dot('bf', 12, 14, 1.3),
    // Gelt and a dreidel.
    cart: CART_OPEN + WHEELS + gelt(9.6, 12.3, 1.9) + gelt(13.2, 12.5, 1.9) + gelt(11.3, 9.4, 1.9) + shape(DREIDEL, 'af', 16.3, 9.2, 6.2, 20),
    // Sealed with a chocolate coin.
    mail: ENVELOPE + gelt(12, 13, 3) + '<path class="b" stroke-width="1.5" d="M6 16.5h2.6M15.4 16.5H18"/>',
    // Eight nights: five candles lit so far.
    calendar:
      CALENDAR +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => {
          const x = 6.6 + (i % 4) * 3.6;
          const y = i < 4 ? 15.3 : 19.7;
          return `<path class="${i < 5 ? 'a' : 'b'}" stroke-width="1.5" stroke-linecap="butt" d="M${x} ${y}v-1.7"/>` + (i < 5 ? flame('cf', x, y - 1.9, 1.9) : '');
        })
        .join(''),
    // A dreidel, spinning.
    chat: BUBBLE + shape(DREIDEL, 'af', 12, 9.8, 7.6, 15) + '<path class="b" stroke-width="1.3" d="M7 11.6c.3 1.2 1.2 2.1 2.4 2.5M17 8c-.3-1.2-1.2-2.1-2.4-2.5"/>',
    // Gelt wrappers.
    trash:
      bin('a') + '<circle class="c" cx="10" cy="12.4" r="1.9" stroke-width="1.3"/><path class="cf" d="M12.4 16.3a2 2 0 1 1 3.5 1.4Z"/>' +
      '<path class="c" stroke-width="1.3" d="m9 12 1 1 1.2-1.4"/>',
    // The jug of oil.
    folder:
      FOLDER + '<path class="cf" d="M12 10c-2.2 0-3.2 1.7-3.2 3.5s1.3 3.7 3.2 3.7 3.2-1.9 3.2-3.7S14.2 10 12 10Z"/>' +
      '<path class="c" stroke-width="1.3" d="M11 10.2V8.8h2v1.4"/><path class="c" stroke-width="1.1" d="M9.2 11.8c-1.1-.2-1.5-1.5-.6-2.2M14.8 11.8c1.1-.2 1.5-1.5.6-2.2"/>' + dot('af', 12, 13.8, 0.9),
    // All nine lights.
    image: FRAME + menorah(12, 10, 1.65, 18.2, 1.3, 1.9),
    // ── the second ten ──
    // Three candles, lit.
    menu:
      '<path d="M4 6h11.5M4 12h11.5M4 18h11.5"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.6 2.6" d="M5.5 6H15M5.5 12H15M5.5 18H15"/>' +
      shape(FLAME, 'cf', 18.6, 6, 5.6, 90) + shape(FLAME, 'cf', 18.6, 12, 5.6, 90) + shape(FLAME, 'cf', 18.6, 18, 5.6, 90),
    // Two candles, crossed.
    close:
      '<path d="M7 19 15.5 9.5M17 19 8.5 9.5"/><path class="b" stroke-linecap="butt" stroke-dasharray="1.6 2.6" d="M7.7 18.2 15.5 9.5M16.3 18.2 8.5 9.5"/>' +
      flame('cf', 16.8, 8.2, 4.8) + flame('cf', 7.2, 8.2, 4.8),
    // A tick and a spinning dreidel.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + shape(DREIDEL, 'af', 6.8, 6.6, 8.6, -18),
    // Another candle tonight.
    plus: '<path d="M12 8.5V19M5 12.5h14"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.5 2.4" d="M12 14.5V19"/>' + flame('cf', 12, 7.2, 5),
    // A candle that lights the next one.
    arrow:
      '<path d="M3.5 12h14M12 6.5l5.5 5.5-5.5 5.5"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.6 2.6" d="M4.5 12h8"/>' + shape(FLAME, 'cf', 20.6, 12, 5.2, 90),
    // Jam going into the doughnut.
    download:
      '<path d="M12 2.5v8M8.5 7l3.5 3.5 3.5-3.5"/><ellipse cx="12" cy="17.3" rx="8" ry="4.2"/><circle class="df" cx="12" cy="14.8" r="1.7"/>' +
      dots([[7.4, 17.6, 0.65, 'bf'], [10, 19.3, 0.65, 'bf'], [14.5, 19.2, 0.65, 'bf'], [16.8, 17.3, 0.65, 'bf']]),
    // Three dreidels, still spinning.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + shape(DREIDEL, 'af', 18, 5.5, 8.2, 15) + shape(DREIDEL, 'bf', 6, 12, 8.2, -15) + shape(DREIDEL, 'df', 18, 18.5, 8.2, 10),
    // Gelt, kept safe.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + gelt(12, 16, 2.9),
    // Eight lights round the dial.
    clock:
      '<circle cx="12" cy="12" r="6.2"/><path d="M12 8.8V12l2.3 1.4"/>' +
      Array.from({ length: 8 }, (_, i) => { const [x, y] = polar(12, 12, 9.4, 45 * i); return dot('cf', x, y, 1.3); }).join(''),
    // Where the menorah stands.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + menorah(12, 8.2, 1.15, 14.2, 0.75, 1.5),
    // ── end ──
  },
};
