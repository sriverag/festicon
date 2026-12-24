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
      HOME_SHELL + '<path d="M10 20v-4.5h4V20"/>' +
      '<path class="a" stroke-width="1.8" d="M7.5 9.2v2.8"/><path class="b" stroke-width="1.8" d="M10.3 7.4v4.4"/><path class="c" stroke-width="1.8" d="M13.7 7.4v2.6"/>' +
      '<path class="d" stroke-width="1.8" d="M16.5 9.2v3.8"/>' + dots([[4.6, 4.4, 1.3, 'bf'], [19.6, 4.4, 1.1, 'af'], [16.8, 17, 1.4, 'cf'], [7.3, 16.8, 1.2, 'af']]),
    // A splash of colour in the lens; the handle is a pichkari.
    search:
      LENS + dots([[9.5, 10, 3, 'af'], [12.9, 9.8, 2.6, 'bf'], [11.2, 12.9, 2.7, 'cf'], [14.5, 13.8, 0.8, 'df'], [7.3, 14, 0.7, 'bf']]) +
      '<path class="c" stroke-width="3" stroke-linecap="butt" d="m16.3 16.3 3 3"/><path d="m19.3 19.3 1.8 1.8M20 22.2l2.2-2.2"/>',
    // Hands up, colour flying.
    user:
      '<circle cx="12" cy="9.8" r="3"/><path d="M6.5 21c0-2.8 2.4-4.5 5.5-4.5s5.5 1.7 5.5 4.5M7.7 17.4 4.6 12.6M16.3 17.4l3.1-4.8"/>' +
      dots([[3.5, 9.6, 1.7, 'af'], [5.6, 8.2, 1.3, 'af'], [2.6, 7, 0.9, 'bf'], [20.5, 9.6, 1.7, 'cf'], [18.4, 8.2, 1.3, 'cf'], [21.5, 7, 0.9, 'df'],
        [12, 3.4, 1, 'df'], [8.6, 4.6, 0.7, 'bf'], [15.4, 4.4, 0.7, 'af']]),
    // Three sliders, three colours.
    settings:
      '<path class="a" d="M3 6h11"/><path d="M14 6h7"/><path class="b" d="M3 12h5"/><path d="M8 12h13"/><path class="c" d="M3 18h13"/><path d="M16 18h5"/>' +
      dots([[14, 6, 2.6, 'af'], [16.9, 4, 0.8, 'af'], [8, 12, 2.6, 'bf'], [5.4, 9.9, 0.8, 'bf'], [16, 18, 2.6, 'cf'], [18.8, 15.9, 0.8, 'cf']]),
    // A bell dipped in paint.
    bell:
      '<path class="af" d="M7 11a5 5 0 0 1 10 0v1.5c0 .8-1.2.8-1.2 0v-.6c0-.8-1.3-.8-1.3 0v2.6c0 .9-1.4.9-1.4 0v-2c0-.8-1.3-.8-1.3 0v.9c0 .8-1.3.8-1.3 0v-1.5c0-.8-1.2-.8-1.2 0v.8c0 .8-2.3.8-2.3 0Z"/>' +
      BELL_SHELL + BELL_CLAPPER + dots([[19.8, 4.8, 1.1, 'bf'], [4.4, 6.6, 0.9, 'cf'], [21, 8.4, 0.6, 'df']]),
    // A heart caught in the crossfire.
    heart:
      `<path d="${heartPath(12, 20)}"/>` +
      dots([[7.2, 8.4, 2.6, 'af'], [16.4, 13.2, 2.4, 'cf'], [12.6, 11, 1.7, 'bf'], [3.2, 4.2, 0.8, 'bf'], [20.8, 5, 0.8, 'af'], [19.8, 18, 0.7, 'bf'], [4.8, 17.4, 0.7, 'cf'], [12, 3.2, 0.8, 'df']]),
    // A burst of powder around the star.
    star:
      `<path d="${starPath(12, 12.5, 6.2)}"/>` +
      Array.from({ length: 10 }, (_, i) => dot(C[i % 4]!, ...polar(12, 12.5, i % 2 ? 8.4 : 9.9, i * 36 + 18), i % 2 ? 1.4 : 0.9)).join(''),
    // Heaps of gulal, as sold at the market.
    cart:
      '<path class="bf" d="m10.6 14.2 2.9-7 2.9 7Z"/><path class="af" d="m7.6 14.2 2.7-5.4 2.7 5.4Z"/><path class="cf" d="m13.6 14.2 2.2-4.4 2.2 4.4Z"/>' +
      CART_OPEN + WHEELS + dots([[10.3, 6.4, 0.7, 'af'], [16.4, 6.8, 0.7, 'cf'], [13.5, 4.2, 0.8, 'bf']]),
    // Delivered by someone with pink hands.
    mail:
      ENVELOPE + '<ellipse class="af" cx="12" cy="14.2" rx="2.4" ry="2.2"/>' +
      '<path class="a" stroke-width="1.5" d="M10.2 12.6 9.5 9.8M11.5 12.2l-.2-3.3M12.8 12.2l.4-3.2M14 12.8l1-2.6M9.8 14.6 8 13.4"/>' +
      dots([[18, 16.4, 1, 'cf'], [6, 16.8, 0.8, 'bf']]),
    // The full moon of Phalguna.
    calendar: CALENDAR + dot('bf', 12, 15.5, 3) + dots([[6.8, 13, 1.1, 'af'], [17.4, 17.8, 1.2, 'cf'], [17, 12.8, 0.7, 'df'], [7, 18.2, 0.7, 'af']]),
    // A speech bubble that is a puff of powder.
    chat:
      '<path d="M7.5 17a3.5 3.5 0 0 1-1.3-6.75 4 4 0 0 1 6.3-3.55 4.5 4.5 0 0 1 7.5 3.8 3.5 3.5 0 0 1-1.5 6.5h-7l-4 3.5v-3.5Z"/>' +
      dots([[9.4, 12.4, 1.2, 'af'], [12.7, 12.4, 1.2, 'bf'], [16, 12.4, 1.2, 'cf']]),
    // Even the bin gets it.
    trash:
      bin('a') + '<path class="b" stroke-width="1.8" d="M8.8 8.6v3.4"/><path class="c" stroke-width="1.8" d="M11.6 8.6v6"/><path class="d" stroke-width="1.8" d="M14.3 8.6v2.6"/>' +
      '<path class="a" stroke-width="1.8" d="M16.3 8.6v4.4"/>' + dots([[3.2, 13, 1, 'cf'], [20.8, 16, 1.1, 'bf'], [2.6, 18.4, 0.7, 'af']]),
    // Colour seeps out of the folder.
    folder:
      FOLDER + '<path class="a" stroke-width="2" d="M6.2 6.6v4.6M18.3 8.6v4.4"/><path class="b" stroke-width="2" d="M9.2 7v2.6"/>' +
      '<path class="c" stroke-width="2" d="M12.6 8.6v6"/><path class="d" stroke-width="2" d="M15.5 8.6v3"/>',
    // Mountains of powder under a splattered sun.
    image:
      '<path class="af" d="M4.3 19 9 10.5l4.7 8.5Z"/><path class="cf" d="M11.5 19l4.2-6.3 4 6.3Z"/>' + FRAME +
      dots([[16, 8.2, 2, 'bf'], [18.6, 6.8, 0.7, 'bf'], [13.6, 6.6, 0.6, 'bf'], [9, 8.4, 0.9, 'df'], [6.8, 7.4, 0.6, 'af']]),
    // ── the second ten ──
    // Three lines, already splashed.
    menu:
      dots([[5, 5.2, 2, 'af'], [3.4, 8.2, 0.9, 'af'], [7.8, 3.4, 0.8, 'af'], [18.5, 12.8, 2, 'bf'], [21, 10.2, 0.9, 'bf'], [16, 14.8, 0.8, 'bf'], [9, 18.8, 2, 'cf'], [6.2, 20.8, 0.9, 'cf'], [12, 16.2, 0.8, 'df']]) +
      '<path d="M4 6h16M4 12h16M4 18h16"/>',
    // Colour on every corner.
    close:
      dots([[5.6, 5.6, 2.3, 'af'], [3.2, 8.2, 0.8, 'af'], [8.2, 3.2, 0.8, 'af'], [18.4, 5.6, 2.3, 'bf'], [20.8, 8.2, 0.8, 'bf'], [15.8, 3.2, 0.8, 'bf'],
        [5.6, 18.4, 2.3, 'cf'], [3.2, 15.8, 0.8, 'cf'], [8.2, 20.8, 0.8, 'cf'], [18.4, 18.4, 2.3, 'df'], [20.8, 15.8, 0.8, 'df'], [15.8, 20.8, 0.8, 'df']]) +
      '<path d="M7 7l10 10M17 7 7 17"/>',
    // A tick in a cloud of gulal.
    check:
      dots([[6, 6.5, 2.5, 'af'], [9.8, 4.8, 1.3, 'bf'], [4, 10.2, 1, 'cf'], [9.2, 9, 0.9, 'df'], [18, 16.5, 1.7, 'cf'], [20.5, 13.5, 0.9, 'af'], [15.3, 19.2, 0.9, 'bf']]) +
      '<path d="m4.5 12.5 5 5L19.5 7"/>',
    // Four colours meet in the middle.
    plus: '<path class="a" d="M12 12V5"/><path class="b" d="M12 12h7"/><path class="c" d="M12 12v7"/><path class="d" d="M12 12H5"/><circle class="kf" cx="12" cy="12" r="1.8"/>',
    // A pichkari, mid-squirt.
    arrow: '<path d="M3 9.5v5M3 12h13M11 6.5l5.5 5.5-5.5 5.5"/>' + dots([[19.4, 8.4, 1.2, 'af'], [21, 12, 1.3, 'bf'], [19.4, 15.6, 1.2, 'cf']]),
    // Heaps of gulal to dip into.
    download:
      '<path class="af" d="M2.8 21.5a3.2 3.4 0 0 1 6.4 0Z"/><path class="bf" d="M8.8 21.5a3.2 4.8 0 0 1 6.4 0Z"/><path class="cf" d="M14.8 21.5a3.2 3.4 0 0 1 6.4 0Z"/>' +
      '<path d="M12 3v10M7.5 9l4.5 4.5L16.5 9"/>',
    // Pass the colour on.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' +
      dots([[18, 5.5, 3, 'af'], [6, 12, 3, 'bf'], [18, 18.5, 3, 'cf'], [21.3, 8.8, 0.8, 'af'], [14.3, 3.4, 0.8, 'af'], [3, 8.8, 0.8, 'bf'], [3.8, 15.8, 0.8, 'bf'], [21.5, 15.6, 0.8, 'cf'], [14.5, 21.2, 0.8, 'cf']]),
    // Nothing stays clean, not even the padlock.
    lock:
      dots([[5.5, 11.5, 2.7, 'af'], [2.8, 14.5, 0.9, 'af'], [18.5, 20.5, 2.5, 'cf'], [21.2, 17.5, 0.9, 'cf'], [18, 4.8, 1.4, 'bf'], [20.4, 7.6, 0.8, 'df']]) +
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11M12 15v2"/>',
    // Every quarter of the hour is a different colour.
    clock: '<circle cx="12" cy="12" r="9"/>' + dots([[12, 6, 1.6, 'af'], [18, 12, 1.6, 'bf'], [12, 18, 1.6, 'cf'], [6, 12, 1.6, 'df']]) + '<path d="M12 8.8V12l2.8 1.7"/>',
    // Where the colour fight is.
    location:
      '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' +
      dots([[12, 10.2, 2.7, 'af'], [15.4, 8, 1, 'bf'], [8.6, 8.2, 0.9, 'cf'], [9.2, 13.2, 1, 'df'], [14.8, 13.2, 0.8, 'bf']]),
    // ── end ──
  },
};
