import { BELL_SHELL, BLADE, BUBBLE, CALENDAR, CART_OPEN, FOLDER, FRAME, LENS, USER_SHELL, WHEELS, dot, dots, flower, heartPath, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** A dumpling, pleated along the top, sitting on a slider track. */
const dumpling = (x: number, y: number) =>
  `<g transform="translate(${x} ${y + 0.4})"><path class="bf" d="M-3.4 1.5C-3.4-1.2-1.8-2.7 0-2.7S3.4-1.2 3.4 1.5Z"/>` +
  '<path stroke-width="1" d="M-1.7-.9v1.2M0-1.4v1.5M1.7-.9v1.2"/></g>';

const blossom = (x: number, y: number, s = 1) => flower(x, y, 1.9 * s, 5, 1.3 * s, 'af', 'bf', 0.9 * s);

export const lunarNewYear: Theme = {
  id: 'lunar-new-year',
  name: 'Lunar New Year',
  colors: ['#d62828', '#e9a800', '#2d8a4e'],
  icons: {
    // Upturned eaves, a lantern in the doorway and couplets either side.
    home:
      '<path d="M2 11c3-.5 6.5-3.5 10-8 3.5 4.5 7 7.5 10 8"/><path d="M5 10.5V20h14v-9.5"/>' +
      '<path class="b" stroke-width="1.4" d="M12 10.5v2M12 17.4v1.8"/><ellipse class="af" cx="12" cy="15" rx="2.8" ry="2.5"/>' +
      '<path class="a" stroke-width="1.6" d="M7.3 13v4.5M16.7 13v4.5"/>',
    // An old coin for a lens, on a knotted red cord.
    search:
      LENS + '<rect class="b" x="8.7" y="8.7" width="4.6" height="4.6" rx=".5" stroke-width="1.7"/>' +
      dots([[11, 6.2, 0.6, 'bf'], [15.8, 11, 0.6, 'bf'], [11, 15.8, 0.6, 'bf'], [6.2, 11, 0.6, 'bf']]) +
      '<path class="a" d="m16 16 2.3 2.3"/><circle class="bf" cx="18.6" cy="18.6" r="1.4"/>' +
      '<path class="a" stroke-width="1.4" d="M19.4 19 22.3 20.3M19.3 19.3l2.2 2.2M19 19.4l1.3 2.9"/>',
    // Someone with a red envelope.
    user:
      USER_SHELL + '<path class="a" stroke-width="1.6" d="m9.8 15.3 2.2 2.1 2.2-2.1"/>' +
      '<g transform="rotate(12 18 17.5)"><rect class="af" x="15.6" y="14.3" width="4.8" height="6.4" rx=".7"/><circle class="bf" cx="18" cy="16.7" r="1"/></g>',
    // Chopsticks for sliders, dumplings for knobs.
    settings:
      '<path d="M3 7.5h15.5M3 16.5h15.5"/><path class="a" d="M18.5 7.5H21M18.5 16.5H21"/>' + dumpling(13.5, 7.5) + dumpling(8, 16.5),
    // A bell with a knot above and a tassel below.
    bell:
      '<path d="M6 16.5v-5a6 6 0 0 1 12 0v5l2 2H4Z"/><path class="b" stroke-width="1.6" d="M7 14h10"/>' +
      '<path class="a" stroke-width="1.5" d="M12 5.5V3.8M12 18.5v1.7"/><rect class="bf" x="10.8" y="1" width="2.4" height="2.4" rx=".4" transform="rotate(45 12 2.2)"/>' +
      '<path class="af" d="M10.7 20h2.6l.5 3.2h-3.6Z"/>',
    // A heart hung like a knotted charm, with a plum blossom.
    heart:
      `<path d="${heartPath(12, 18.6, 0.8)}"/>` + blossom(12, 12.6) +
      '<path class="a" stroke-width="1.5" d="M12 8V4.7M12 18.6v1.6"/><circle class="b" cx="12" cy="3.3" r="1.3" stroke-width="1.4"/>' +
      '<path class="af" d="M10.8 20h2.4l.5 3.2h-3.4Z"/>',
    // A firecracker going off.
    star:
      `<path d="${starPath(12, 12.2, 9.8, 0.62, 8)}"/>` +
      '<g transform="rotate(35 12 12.2)"><rect class="af" x="10.3" y="8.8" width="3.4" height="7" rx=".7"/>' +
      '<path class="b" stroke-width="1.2" d="M10.3 10.6h3.4M10.3 14h3.4"/><path class="b" stroke-width="1.2" d="M12 8.8V7.6c0-.7.5-1.1 1.2-1.1"/></g>',
    // A trolley of mandarins.
    cart:
      CART_OPEN + WHEELS + dots([[10.2, 11.9, 2.2, 'bf'], [14.8, 11.9, 2.2, 'bf'], [12.5, 8.1, 2.2, 'bf']]) +
      shape(BLADE, 'cf', 14, 5.3, 3.6, 50) + '<path class="c" stroke-width="1.1" d="M12.5 6.2v-1"/>',
    // The red envelope.
    mail:
      '<rect x="6.5" y="3" width="11" height="18" rx="1.6"/><path class="af" d="M7.8 4.3h8.4v3.6c-2.5 2.5-5.9 2.5-8.4 0Z"/>' +
      '<circle class="bf" cx="12" cy="9.8" r="1.7"/><path class="a" stroke-width="1.5" d="M9.8 15h4.4M9.8 17.8h4.4"/>',
    // A lunar calendar: new moon to full moon.
    calendar:
      CALENDAR + '<circle class="b" cx="7" cy="15.5" r="1.5" stroke-width="1.2"/>' +
      '<circle class="b" cx="12" cy="15.5" r="1.5" stroke-width="1.2"/><path class="bf" d="M12 14a1.5 1.5 0 0 1 0 3Z"/>' + dot('bf', 17, 15.5, 2.1) +
      '<path class="a" stroke-width="1.5" d="M8 3v4M16 3v4"/>',
    // Lanterns strung across the bubble.
    chat:
      BUBBLE + '<path class="b" stroke-width="1.2" d="M6 6.6c3.8 1.5 8.2 1.5 12 0"/>' +
      [8.3, 12, 15.7].map((x, i) => `<ellipse class="af" cx="${x}" cy="${i === 1 ? 10.6 : 10}" rx="1.6" ry="1.9"/><path class="b" stroke-width="1.1" d="M${x} ${i === 1 ? 12.5 : 11.9}v1.2"/>`).join(''),
    // Sweeping out the old year.
    trash:
      '<path class="a" d="M2.5 7h11M6 7V4h4v3"/><path d="M4 7l.9 13h6.2L12 7"/>' +
      '<path d="M21.5 3 18.3 14.3"/><path class="bf" d="M16.2 14.1l4.2 1.2-.3 5.7h-5.8Z"/><path class="a" stroke-width="1.6" d="m16.1 14.4 4.4 1.3"/>',
    // A lucky red diamond on the front.
    folder:
      FOLDER + '<rect class="af" x="9.1" y="10.1" width="5.8" height="5.8" rx=".5" transform="rotate(45 12 13)"/>' +
      '<rect class="bf" x="10.9" y="11.9" width="2.2" height="2.2" transform="rotate(45 12 13)"/>',
    // A plum branch in blossom.
    image:
      FRAME + '<path stroke-width="1.6" d="M4.5 18c3-1 5-3 6.5-5.5s3.5-3.8 6.5-4.3M10.3 13.5c1.6.6 3.2.4 4.6-.5"/>' +
      blossom(7.6, 15.4, 0.62) + blossom(13.2, 8.6, 0.62) + blossom(15.6, 12.4, 0.62) + blossom(18, 7.6, 0.5) + dot('bf', 16.8, 16.2, 1.9),
    // ── the second ten ──
    // Three firecrackers.
    menu: [6, 12, 18].map((y) =>
      `<path class="a" stroke-width="3.4" stroke-linecap="butt" d="M4.5 ${y}h12"/><path class="b" stroke-width="1.2" stroke-linecap="butt" d="M6.3 ${y - 1.7}v3.4M14.7 ${y - 1.7}v3.4"/>` +
      `<path stroke-width="1.3" d="M16.5 ${y}q1.5-1.8 3.5-.6"/>`).join(''),
    // Two plum branches, crossed and in flower.
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>' + blossom(6.2, 6.2, 0.8) + blossom(17.8, 6.2, 0.8) + dot('af', 6.2, 17.8, 1.4) + dot('af', 17.8, 17.8, 1.4),
    // A lucky coin for a tick.
    check: '<path d="m4.5 12.5 5 5 7.2-7.6"/><circle class="bf" cx="18.6" cy="7.2" r="3.5"/><path class="kf" d="M17.5 6.1h2.2v2.2h-2.2Z"/>',
    // The plus sits on a lucky red diamond.
    plus: '<path class="a" d="M12 2.5 21.5 12 12 21.5 2.5 12Z"/><path d="M12 7.5v9M7.5 12h9"/>' + dots([[9, 9, 0.9, 'bf'], [15, 9, 0.9, 'bf'], [9, 15, 0.9, 'bf'], [15, 15, 0.9, 'bf']]),
    // The arrow moves like a dragon.
    arrow:
      '<path d="M3.5 13q2-4 4 0t4 0 4 0H20M14.5 7.5 20 13l-5.5 5.5"/>' + dots([[5.5, 9.2, 1.1, 'af'], [13.5, 9.2, 1.1, 'af'], [9.5, 16.8, 1.1, 'af']]) +
      '<path class="b" stroke-width="1.3" d="M20 13c1.2-.3 2-1.2 2.2-2.4M20 13c1.2.3 2 1.2 2.2 2.4"/>',
    // A red envelope, arriving.
    download:
      '<rect class="af" x="8.6" y="1.5" width="6.8" height="7.6" rx="1"/><circle class="bf" cx="12" cy="5.3" r="1.5"/><path d="M12 11.5v5M8 13l4 4 4-4"/><path class="b" d="M4 21h16"/>',
    // Three lanterns on one string.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' +
      ([[18, 5.5], [6, 12], [18, 18.5]] as const).map(([x, y]) =>
        `<ellipse class="af" cx="${x}" cy="${y}" rx="3" ry="2.6"/><path class="bf" d="M${x - 1.2} ${y - 3.6}h2.4v1.2h-2.4ZM${x - 1.2} ${y + 2.4}h2.4v1.2h-2.4Z"/>`).join(''),
    // A padlock with a plum blossom on it.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + blossom(12, 16, 1),
    // A lantern that tells the time.
    clock:
      '<circle cx="12" cy="11.5" r="7.5"/><path d="M12 7.5v4l2.8 1.6"/><path class="bf" d="M9.5 1.8h5V4h-5ZM10.3 19h3.4v1.6h-3.4Z"/><path class="a" d="M12 20.6v2"/>',
    // Where the family dinner is.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + dumpling(12, 9.8),
    // ── end ──
  },
};
