import { BELL_SHELL, BLADE, BUBBLE, CALENDAR, CART_OPEN, FOLDER, FRAME, LENS, USER_SHELL, WHEELS, dot, dots, flower, heartPath, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** A dumpling, pleated along the top, sitting on a slider track. */
const dumpling = (x: number, y: number) =>
  `<g transform="translate(${x} ${y + 0.4})"><path class="bf" d="M-3.400 1.500C-3.400-1.200-1.800-2.700 0-2.700S3.400-1.200 3.400 1.500Z"/>` +
  '<path stroke-width="1" d="M-1.700-.9v1.200M0-1.400v1.500M1.700-.9v1.200"/></g>';

const blossom = (x: number, y: number, s = 1) => flower(x, y, 1.9 * s, 5, 1.3 * s, 'af', 'bf', 0.9 * s);

export const lunarNewYear: Theme = {
  id: 'lunar-new-year',
  name: 'Lunar New Year',
  colors: ['#d62828', '#e9a800', '#2d8a4e'],
  icons: {
    // Upturned eaves, a lantern in the doorway and couplets either side.
    home:
      '<path d="M2 11c3-.5 6.500-3.500 10-8 3.500 4.500 7 7.500 10 8"/><path d="M5 10.500V20h14v-9.500"/>' +
      '<path class="b" stroke-width="1.400" d="M12 10.500v2M12 17.400v1.800"/><ellipse class="af" cx="12" cy="15" rx="2.800" ry="2.500"/>' +
      '<path class="a" stroke-width="1.600" d="M7.300 13v4.500M16.700 13v4.500"/>',
    // An old coin for a lens, on a knotted red cord.
    search:
      LENS + '<rect class="b" x="8.700" y="8.700" width="4.600" height="4.600" rx=".5" stroke-width="1.700"/>' +
      dots([[11, 6.2, 0.6, 'bf'], [15.8, 11, 0.6, 'bf'], [11, 15.8, 0.6, 'bf'], [6.2, 11, 0.6, 'bf']]) +
      '<path class="a" d="m16 16 2.300 2.300"/><circle class="bf" cx="18.600" cy="18.600" r="1.400"/>' +
      '<path class="a" stroke-width="1.400" d="M19.400 19 22.300 20.300M19.300 19.300l2.200 2.200M19 19.400l1.300 2.900"/>',
    // Someone with a red envelope.
    user:
      USER_SHELL + '<path class="a" stroke-width="1.600" d="m9.800 15.300 2.200 2.100 2.200-2.100"/>' +
      '<g transform="rotate(12 18 17.500)"><rect class="af" x="15.600" y="14.300" width="4.800" height="6.400" rx=".7"/><circle class="bf" cx="18" cy="16.700" r="1"/></g>',
    // Chopsticks for sliders, dumplings for knobs.
    settings:
      '<path d="M3 7.500h15.500M3 16.500h15.500"/><path class="a" d="M18.500 7.500H21M18.500 16.500H21"/>' + dumpling(13.5, 7.5) + dumpling(8, 16.5),
    // A bell with a knot above and a tassel below.
    bell:
      '<path d="M6 16.500v-5a6 6 0 0 1 12 0v5l2 2H4Z"/><path class="b" stroke-width="1.600" d="M7 14h10"/>' +
      '<path class="a" stroke-width="1.500" d="M12 5.500V3.800M12 18.500v1.700"/><rect class="bf" x="10.800" y="1" width="2.400" height="2.400" rx=".4" transform="rotate(45 12 2.200)"/>' +
      '<path class="af" d="M10.700 20h2.600l.5 3.200h-3.600Z"/>',
    // A heart hung like a knotted charm, with a plum blossom.
    heart:
      `<path d="${heartPath(12, 18.6, 0.8)}"/>` + blossom(12, 12.6) +
      '<path class="a" stroke-width="1.500" d="M12 8V4.700M12 18.600v1.600"/><circle class="b" cx="12" cy="3.300" r="1.300" stroke-width="1.400"/>' +
      '<path class="af" d="M10.800 20h2.400l.5 3.200h-3.400Z"/>',
    // A firecracker going off.
    star:
      `<path d="${starPath(12, 12.2, 9.8, 0.62, 8)}"/>` +
      '<g transform="rotate(35 12 12.200)"><rect class="af" x="10.300" y="8.800" width="3.400" height="7" rx=".7"/>' +
      '<path class="b" stroke-width="1.200" d="M10.300 10.600h3.400M10.300 14h3.400"/><path class="b" stroke-width="1.200" d="M12 8.800V7.600c0-.7.5-1.100 1.200-1.100"/></g>',
    // A trolley of mandarins.
    cart:
      CART_OPEN + WHEELS + dots([[10.2, 11.9, 2.2, 'bf'], [14.8, 11.9, 2.2, 'bf'], [12.5, 8.1, 2.2, 'bf']]) +
      shape(BLADE, 'cf', 14, 5.3, 3.6, 50) + '<path class="c" stroke-width="1.100" d="M12.500 6.200v-1"/>',
    // The red envelope.
    mail:
      '<rect x="6.500" y="3" width="11" height="18" rx="1.600"/><path class="af" d="M7.800 4.300h8.400v3.600c-2.500 2.500-5.900 2.500-8.400 0Z"/>' +
      '<circle class="bf" cx="12" cy="9.800" r="1.700"/><path class="a" stroke-width="1.500" d="M9.800 15h4.400M9.800 17.800h4.400"/>',
    // A lunar calendar: new moon to full moon.
    calendar:
      CALENDAR + '<circle class="b" cx="7" cy="15.500" r="1.500" stroke-width="1.200"/>' +
      '<circle class="b" cx="12" cy="15.500" r="1.500" stroke-width="1.200"/><path class="bf" d="M12 14a1.500 1.500 0 0 1 0 3Z"/>' + dot('bf', 17, 15.5, 2.1) +
      '<path class="a" stroke-width="1.500" d="M8 3v4M16 3v4"/>',
    // Lanterns strung across the bubble.
    chat:
      BUBBLE + '<path class="b" stroke-width="1.200" d="M6 6.600c3.800 1.500 8.200 1.500 12 0"/>' +
      [8.3, 12, 15.7].map((x, i) => `<ellipse class="af" cx="${x}" cy="${i === 1 ? 10.6 : 10}" rx="1.600" ry="1.900"/><path class="b" stroke-width="1.100" d="M${x} ${i === 1 ? 12.5 : 11.9}v1.200"/>`).join(''),
    // Sweeping out the old year.
    trash:
      '<path class="a" d="M2.500 7h11M6 7V4h4v3"/><path d="M4 7l.9 13h6.200L12 7"/>' +
      '<path d="M21.500 3 18.300 14.300"/><path class="bf" d="M16.200 14.100l4.200 1.200-.3 5.700h-5.800Z"/><path class="a" stroke-width="1.600" d="m16.100 14.400 4.400 1.300"/>',
    // A lucky red diamond on the front.
    folder:
      FOLDER + '<rect class="af" x="9.100" y="10.100" width="5.800" height="5.800" rx=".5" transform="rotate(45 12 13)"/>' +
      '<rect class="bf" x="10.900" y="11.900" width="2.200" height="2.200" transform="rotate(45 12 13)"/>',
    // A plum branch in blossom.
    image:
      FRAME + '<path stroke-width="1.600" d="M4.500 18c3-1 5-3 6.500-5.500s3.500-3.800 6.500-4.300M10.300 13.500c1.600.6 3.200.4 4.600-.5"/>' +
      blossom(7.6, 15.4, 0.62) + blossom(13.2, 8.6, 0.62) + blossom(15.6, 12.4, 0.62) + blossom(18, 7.6, 0.5) + dot('bf', 16.8, 16.2, 1.9),
    // ── the second ten ──
    // Three firecrackers.
    menu: [6, 12, 18].map((y) =>
      `<path class="a" stroke-width="3.400" stroke-linecap="butt" d="M4.500 ${y}h12"/><path class="b" stroke-width="1.200" stroke-linecap="butt" d="M6.300 ${y - 1.7}v3.400M14.700 ${y - 1.7}v3.400"/>` +
      `<path stroke-width="1.300" d="M16.500 ${y}q1.500-1.800 3.500-.6"/>`).join(''),
    // Two plum branches, crossed and in flower.
    close: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>' + blossom(6.2, 6.2, 0.8) + blossom(17.8, 6.2, 0.8) + dot('af', 6.2, 17.8, 1.4) + dot('af', 17.8, 17.8, 1.4),
    // A lucky coin for a tick.
    check: '<path d="m4.500 12.500 5 5 7.200-7.600"/><circle class="bf" cx="18.600" cy="7.200" r="3.500"/><path class="kf" d="M17.500 6.100h2.200v2.200h-2.200Z"/>',
    // The plus sits on a lucky red diamond.
    plus: '<path class="a" d="M12 2.500 21.500 12 12 21.500 2.500 12Z"/><path d="M12 7.500v9M7.500 12h9"/>' + dots([[9, 9, 0.9, 'bf'], [15, 9, 0.9, 'bf'], [9, 15, 0.9, 'bf'], [15, 15, 0.9, 'bf']]),
    // The arrow moves like a dragon.
    arrow:
      '<path d="M3.500 13q2-4 4 0t4 0 4 0H20M14.500 7.500 20 13l-5.500 5.500"/>' + dots([[5.5, 9.2, 1.1, 'af'], [13.5, 9.2, 1.1, 'af'], [9.5, 16.800, 1.1, 'af']]) +
      '<path class="b" stroke-width="1.300" d="M20 13c1.200-.3 2-1.200 2.200-2.400M20 13c1.200.3 2 1.200 2.200 2.400"/>',
    // A red envelope, arriving.
    download:
      '<rect class="af" x="8.600" y="1.500" width="6.800" height="7.600" rx="1"/><circle class="bf" cx="12" cy="5.300" r="1.500"/><path d="M12 11.500v5M8 13l4 4 4-4"/><path class="b" d="M4 21h16"/>',
    // Three lanterns on one string.
    share:
      '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' +
      ([[18, 5.5], [6, 12], [18, 18.5]] as const).map(([x, y]) =>
        `<ellipse class="af" cx="${x}" cy="${y}" rx="3" ry="2.600"/><path class="bf" d="M${x - 1.2} ${y - 3.6}h2.400v1.200h-2.400ZM${x - 1.2} ${y + 2.4}h2.400v1.200h-2.400Z"/>`).join(''),
    // A padlock with a plum blossom on it.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + blossom(12, 16, 1),
    // A lantern that tells the time.
    clock:
      '<circle cx="12" cy="11.500" r="7.500"/><path d="M12 7.500v4l2.800 1.600"/><path class="bf" d="M9.500 1.800h5V4h-5ZM10.300 19h3.400v1.600h-3.400Z"/><path class="a" d="M12 20.600v2"/>',
    // Where the family dinner is.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + dumpling(12, 9.8),
    // ── end ──
  },
};
