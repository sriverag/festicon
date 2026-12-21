import { BELL_CLAPPER, BELL_SHELL, CALENDAR, CART_OPEN, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, WHEELS, bin, dot, dots, heartPath, polar, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const C = ['af', 'bf', 'cf', 'df'];

export const holi: Theme = {
  id: 'holi',
  name: 'Holi',
  colors: ['#ff2e88', '#ffb700', '#3a86ff', '#17b978'],
  icons: {
    // Paint runs down the front of the house.
    home:
      HOME_SHELL + '<path d="M10 20v-4.500h4V20"/>' +
      '<path class="a" stroke-width="1.800" d="M7.500 9.200v2.800"/><path class="b" stroke-width="1.800" d="M10.300 7.400v4.400"/><path class="c" stroke-width="1.800" d="M13.700 7.400v2.600"/>' +
      '<path class="d" stroke-width="1.800" d="M16.500 9.200v3.800"/>' + dots([[4.6, 4.400, 1.3, 'bf'], [19.6, 4.400, 1.1, 'af'], [16.800, 17, 1.4, 'cf'], [7.300, 16.800, 1.200, 'af']]),
    // A splash of colour in the lens; the handle is a pichkari.
    search:
      LENS + dots([[9.5, 10, 3, 'af'], [12.9, 9.800, 2.600, 'bf'], [11.200, 12.900, 2.700, 'cf'], [14.500, 13.800, 0.8, 'df'], [7.300, 14, 0.7, 'bf']]) +
      '<path class="c" stroke-width="3" stroke-linecap="butt" d="m16.300 16.300 3 3"/><path d="m19.300 19.300 1.800 1.800M20 22.200l2.200-2.200"/>',
    // Hands up, colour flying.
    user:
      '<circle cx="12" cy="9.800" r="3"/><path d="M6.500 21c0-2.800 2.400-4.500 5.500-4.500s5.500 1.700 5.500 4.500M7.700 17.400 4.600 12.600M16.300 17.400l3.100-4.800"/>' +
      dots([[3.5, 9.6, 1.7, 'af'], [5.6, 8.200, 1.300, 'af'], [2.600, 7, 0.9, 'bf'], [20.500, 9.600, 1.700, 'cf'], [18.400, 8.200, 1.300, 'cf'], [21.500, 7, 0.9, 'df'],
        [12, 3.400, 1, 'df'], [8.600, 4.600, 0.7, 'bf'], [15.400, 4.400, 0.7, 'af']]),
    // Three sliders, three colours.
    settings:
      '<path class="a" d="M3 6h11"/><path d="M14 6h7"/><path class="b" d="M3 12h5"/><path d="M8 12h13"/><path class="c" d="M3 18h13"/><path d="M16 18h5"/>' +
      dots([[14, 6, 2.6, 'af'], [16.900, 4, 0.8, 'af'], [8, 12, 2.6, 'bf'], [5.400, 9.900, 0.8, 'bf'], [16, 18, 2.6, 'cf'], [18.800, 15.900, 0.8, 'cf']]),
    // A bell dipped in paint.
    bell:
      '<path class="af" d="M7 11a5 5 0 0 1 10 0v1.500c0 .8-1.200.8-1.200 0v-.6c0-.8-1.300-.8-1.300 0v2.600c0 .9-1.400.9-1.400 0v-2c0-.8-1.300-.8-1.300 0v.9c0 .8-1.300.8-1.300 0v-1.500c0-.8-1.200-.8-1.200 0v.8c0 .8-2.300.8-2.300 0Z"/>' +
      BELL_SHELL + BELL_CLAPPER + dots([[19.800, 4.800, 1.100, 'bf'], [4.400, 6.600, 0.9, 'cf'], [21, 8.400, 0.6, 'df']]),
    // A heart caught in the crossfire.
    heart:
      `<path d="${heartPath(12, 20)}"/>` +
      dots([[7.2, 8.400, 2.600, 'af'], [16.400, 13.200, 2.400, 'cf'], [12.600, 11, 1.700, 'bf'], [3.200, 4.200, 0.8, 'bf'], [20.800, 5, 0.8, 'af'], [19.800, 18, 0.7, 'bf'], [4.800, 17.400, 0.7, 'cf'], [12, 3.200, 0.8, 'df']]),
    // A burst of powder around the star.
    star:
      `<path d="${starPath(12, 12.5, 6.200)}"/>` +
      Array.from({ length: 10 }, (_, i) => dot(C[i % 4]!, ...polar(12, 12.5, i % 2 ? 8.4 : 9.9, i * 36 + 18), i % 2 ? 1.4 : 0.9)).join(''),
    // Heaps of gulal, as sold at the market.
    cart:
      '<path class="bf" d="m10.600 14.200 2.900-7 2.900 7Z"/><path class="af" d="m7.600 14.200 2.700-5.400 2.700 5.400Z"/><path class="cf" d="m13.600 14.200 2.200-4.400 2.200 4.400Z"/>' +
      CART_OPEN + WHEELS + dots([[10.300, 6.400, 0.7, 'af'], [16.400, 6.800, 0.7, 'cf'], [13.500, 4.200, 0.8, 'bf']]),
    // Delivered by someone with pink hands.
    mail:
      ENVELOPE + '<ellipse class="af" cx="12" cy="14.200" rx="2.400" ry="2.200"/>' +
      '<path class="a" stroke-width="1.500" d="M10.200 12.600 9.500 9.800M11.500 12.200l-.2-3.300M12.800 12.200l.4-3.200M14 12.800l1-2.600M9.800 14.600 8 13.400"/>' +
      dots([[18, 16.400, 1, 'cf'], [6, 16.800, 0.8, 'bf']]),
    // The full moon of Phalguna.
    calendar: CALENDAR + dot('bf', 12, 15.5, 3) + dots([[6.800, 13, 1.100, 'af'], [17.400, 17.800, 1.200, 'cf'], [17, 12.800, 0.7, 'df'], [7, 18.200, 0.7, 'af']]),
    // A speech bubble that is a puff of powder.
    chat:
      '<path d="M7.500 17a3.500 3.500 0 0 1-1.300-6.750 4 4 0 0 1 6.300-3.550 4.500 4.500 0 0 1 7.500 3.800 3.500 3.500 0 0 1-1.500 6.500h-7l-4 3.500v-3.500Z"/>' +
      dots([[9.400, 12.400, 1.200, 'af'], [12.700, 12.400, 1.200, 'bf'], [16, 12.400, 1.200, 'cf']]),
    // Even the bin gets it.
    trash:
      bin('a') + '<path class="b" stroke-width="1.800" d="M8.800 8.600v3.400"/><path class="c" stroke-width="1.800" d="M11.600 8.600v6"/><path class="d" stroke-width="1.800" d="M14.300 8.600v2.600"/>' +
      '<path class="a" stroke-width="1.800" d="M16.300 8.600v4.400"/>' + dots([[3.200, 13, 1, 'cf'], [20.800, 16, 1.100, 'bf'], [2.600, 18.400, 0.7, 'af']]),
    // Colour seeps out of the folder.
    folder:
      FOLDER + '<path class="a" stroke-width="2" d="M6.200 6.600v4.600M18.300 8.600v4.400"/><path class="b" stroke-width="2" d="M9.200 7v2.600"/>' +
      '<path class="c" stroke-width="2" d="M12.600 8.600v6"/><path class="d" stroke-width="2" d="M15.500 8.600v3"/>',
    // Mountains of powder under a splattered sun.
    image:
      '<path class="af" d="M4.300 19 9 10.500l4.700 8.500Z"/><path class="cf" d="M11.500 19l4.200-6.300 4 6.300Z"/>' + FRAME +
      dots([[16, 8.200, 2, 'bf'], [18.600, 6.800, 0.7, 'bf'], [13.600, 6.600, 0.6, 'bf'], [9, 8.400, 0.9, 'df'], [6.800, 7.400, 0.6, 'af']]),
    // ── the second ten ──
    // Three lines, already splashed.
    menu:
      dots([[5, 5.2, 2, 'af'], [3.4, 8.2, 0.9, 'af'], [7.8, 3.4, 0.8, 'af'], [18.500, 12.800, 2, 'bf'], [21, 10.200, 0.9, 'bf'], [16, 14.800, 0.8, 'bf'], [9, 18.800, 2, 'cf'], [6.2, 20.800, 0.9, 'cf'], [12, 16.200, 0.8, 'df']]) +
      '<path d="M4 6h16M4 12h16M4 18h16"/>',
    // Colour on every corner.
    close:
      dots([[5.6, 5.6, 2.3, 'af'], [3.2, 8.2, 0.8, 'af'], [8.2, 3.2, 0.8, 'af'], [18.400, 5.6, 2.3, 'bf'], [20.800, 8.2, 0.8, 'bf'], [15.800, 3.2, 0.8, 'bf'],
        [5.6, 18.400, 2.3, 'cf'], [3.2, 15.800, 0.8, 'cf'], [8.2, 20.800, 0.8, 'cf'], [18.400, 18.400, 2.3, 'df'], [20.800, 15.800, 0.8, 'df'], [15.800, 20.800, 0.8, 'df']]) +
      '<path d="M7 7l10 10M17 7 7 17"/>',
    // A tick in a cloud of gulal.
    check:
      dots([[6, 6.5, 2.5, 'af'], [9.800, 4.800, 1.3, 'bf'], [4, 10.200, 1, 'cf'], [9.200, 9, 0.9, 'df'], [18, 16.500, 1.7, 'cf'], [20.500, 13.500, 0.9, 'af'], [15.300, 19.200, 0.9, 'bf']]) +
      '<path d="m4.500 12.500 5 5L19.500 7"/>',
    // Four colours meet in the middle.
    plus: '<path class="a" d="M12 12V5"/><path class="b" d="M12 12h7"/><path class="c" d="M12 12v7"/><path class="d" d="M12 12H5"/><circle class="kf" cx="12" cy="12" r="1.800"/>',
    // A pichkari, mid-squirt.
    arrow: '<path d="M3 9.500v5M3 12h13M11 6.500l5.500 5.500-5.500 5.500"/>' + dots([[19.400, 8.4, 1.2, 'af'], [21, 12, 1.3, 'bf'], [19.400, 15.600, 1.2, 'cf']]),
    // Heaps of gulal to dip into.
    download:
      '<path class="af" d="M2.800 21.500a3.200 3.400 0 0 1 6.400 0Z"/><path class="bf" d="M8.800 21.500a3.200 4.800 0 0 1 6.400 0Z"/><path class="cf" d="M14.800 21.500a3.200 3.400 0 0 1 6.400 0Z"/>' +
      '<path d="M12 3v10M7.500 9l4.500 4.500L16.500 9"/>',
    // Pass the colour on.
    share:
      '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' +
      dots([[18, 5.5, 3, 'af'], [6, 12, 3, 'bf'], [18, 18.500, 3, 'cf'], [21.300, 8.8, 0.8, 'af'], [14.300, 3.4, 0.8, 'af'], [3, 8.8, 0.8, 'bf'], [3.8, 15.800, 0.8, 'bf'], [21.500, 15.600, 0.8, 'cf'], [14.500, 21.200, 0.8, 'cf']]),
    // Nothing stays clean, not even the padlock.
    lock:
      dots([[5.5, 11.500, 2.7, 'af'], [2.8, 14.500, 0.9, 'af'], [18.500, 20.500, 2.5, 'cf'], [21.200, 17.500, 0.9, 'cf'], [18, 4.8, 1.4, 'bf'], [20.400, 7.6, 0.8, 'df']]) +
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11M12 15v2"/>',
    // Every quarter of the hour is a different colour.
    clock: '<circle cx="12" cy="12" r="9"/>' + dots([[12, 6, 1.6, 'af'], [18, 12, 1.6, 'bf'], [12, 18, 1.6, 'cf'], [6, 12, 1.6, 'df']]) + '<path d="M12 8.800V12l2.800 1.700"/>',
    // Where the colour fight is.
    location:
      '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' +
      dots([[12, 10.200, 2.7, 'af'], [15.400, 8, 1, 'bf'], [8.6, 8.2, 0.9, 'cf'], [9.2, 13.200, 1, 'df'], [14.800, 13.200, 0.8, 'bf']]),
    // ── end ──
  },
};
