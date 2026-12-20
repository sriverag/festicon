import { BELL_CLAPPER, BELL_SHELL, BLADE, BUBBLE, CALENDAR, CART_OPEN, DIAMOND, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, dots, heartPath, polar, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const MASK =
  'M.6 4.400C2.400 3.400 4.400 3.600 6 4.600 7.600 3.600 9.600 3.400 11.400 4.400 11.600 7 10.200 9.200 8 9.200 7 9.200 6.400 8.500 6 7.800 5.600 8.500 5 9.200 4 9.200 1.800 9.200.4 7 .6 4.400ZM2.400 5.900C2.900 6.900 4 7.100 4.700 6.300 4 5.400 3 5.300 2.400 5.900ZM9.600 5.900C9.100 6.900 8 7.100 7.300 6.300 8 5.400 9 5.300 9.600 5.900Z';

export const carnival: Theme = {
  id: 'carnival',
  name: 'Carnival',
  colors: ['#8e44ec', '#f2b705', '#17b8a6'],
  icons: {
    // Bunting across the front and confetti in the air.
    home:
      HOME_SHELL + '<path class="a" stroke-width="1.200" d="M6 11.500c3.500 1.600 8.500 1.600 12 0"/>' +
      '<path class="af" d="M7 12.300l1 2.500 1.200-1.900Z"/><path class="bf" d="M10.800 13l1.200 2.600 1.200-2.600Z"/><path class="cf" d="M14.800 12.900l1.200 1.900 1-2.500Z"/>' +
      '<path d="M10.500 20v-2.500h3V20"/>' + dots([[4.4, 4.4, 0.8, 'bf'], [19.4, 3.6, 0.8, 'cf'], [17, 6, 0.7, 'af'], [7.4, 2.4, 0.7, 'cf']]),
    // A maraca, mid-shake.
    search:
      LENS + '<path class="b" stroke-width="1.500" d="m4.800 11.500 2.100-2 2.100 2 2-2 2 2 2.100-2 2.100 2"/>' +
      dots([[8, 14.4, 0.8, 'cf'], [11, 15.2, 0.8, 'cf'], [14, 14.4, 0.8, 'cf'], [9.2, 6.6, 0.8, 'af'], [12.8, 6.600, 0.8, 'af']]) +
      '<path class="a" stroke-width="2.800" d="m16.300 16.300 4.200 4.200"/><path class="c" stroke-width="1.400" d="M16.500 3.100a9.600 9.600 0 0 1 3.200 3.800M19.300 1.800a12.600 12.600 0 0 1 2.300 3"/>',
    // A masked reveller with plumes.
    user:
      USER_SHELL +
      '<path class="af" transform="translate(0 -1.200)" d="M8.300 8.200c1.200-.5 2.600-.3 3.700.4 1.100-.7 2.500-.9 3.700-.4.1 1.500-.8 2.600-2 2.600-.8 0-1.300-.4-1.700-1-.4.6-.9 1-1.700 1-1.200 0-2.100-1.100-2-2.600Z"/>' +
      '<path class="b" stroke-width="1.500" d="M15.600 6.200c.5-2 1.500-3.200 3-3.900"/><path class="c" stroke-width="1.500" d="M14.800 5.400c0-1.900.6-3.300 1.800-4.300"/>',
    // Strings of beads, with harlequin diamonds for knobs.
    settings:
      '<path stroke-width="1.800" stroke-dasharray="0.01 2.570" d="M3 6h18M3 12h18M3 18h18"/>' +
      shape(DIAMOND, 'af', 15.9, 6, 6.6) + shape(DIAMOND, 'bf', 8.3, 12, 6.6) + shape(DIAMOND, 'cf', 15.900, 18, 6.600),
    // A bell in a jester's cap.
    bell:
      BELL_SHELL + BELL_CLAPPER +
      '<path class="a" stroke-width="1.600" d="M12 5c-1-2-3-3-5-2.500"/><path class="c" stroke-width="1.600" d="M12 5c1-2 3-3 5-2.500"/><path class="b" stroke-width="1.600" d="M12 5V2.200"/>' +
      dots([[6.6, 2.6, 1.1, 'bf'], [17.4, 2.6, 1.1, 'bf'], [12, 1.5, 1.1, 'af']]) +
      shape(DIAMOND, 'af', 9.3, 12.6, 3.800) + shape(DIAMOND, 'bf', 12, 12.6, 3.800) + shape(DIAMOND, 'cf', 14.7, 12.600, 3.800),
    // A heart in disguise.
    heart:
      `<path d="${heartPath(12, 20)}"/>` + shape(MASK, 'af', 12, 10.6, 12.400) +
      '<path class="b" stroke-width="1.500" d="M17.600 8.200c.8-2 2-3.400 3.600-4.200"/><path class="c" stroke-width="1.500" d="M16.600 7.700c.2-1.900 1-3.400 2.200-4.500"/>',
    // A star trailing streamers.
    star:
      `<path d="${starPath(14, 9, 6.600)}"/>` +
      '<path class="a" stroke-width="1.500" d="M9.500 13c-1.500.5-1 2-2.500 2.500s-1 2-2.500 2.500"/><path class="b" stroke-width="1.500" d="M12 15.200c-1 1 .3 2-.8 3s.2 2-.9 3"/>' +
      '<path class="c" stroke-width="1.500" d="M7.300 10.500c-1.500 0-1.500 1.500-3 1.500s-1.500 1.200-2.600 1.300"/>',
    // A parade float.
    cart:
      CART_OPEN + WHEELS + '<path stroke-width="1.500" d="M17.200 13.500V2.500"/><path class="af" d="M17.200 2.500 12.600 4.200 17.200 6Z"/>' +
      '<path class="c" stroke-width="1.400" d="M9.500 9.500c.8-1.500-.6-2.400.2-3.800"/><path class="b" stroke-width="1.400" d="M12.600 10c.8-1.200-.4-2 .2-3.200"/>' +
      dots([[9.6, 12.6, 0.9, 'af'], [12, 11.800, 0.9, 'bf'], [14.5, 12.8, 0.9, 'cf'], [11, 13.800, 0.7, 'cf'], [15.6, 10.600, 0.7, 'af']]),
    // An invitation to the masquerade.
    mail:
      ENVELOPE + shape(MASK, 'af', 12, 11.8, 10.400) +
      '<path class="b" stroke-width="1.500" d="M16.600 9.800c.4-2.400 1.600-4.400 3.600-5.800"/><path class="c" stroke-width="1.500" d="M15.800 9.400c0-2.600.8-4.600 2.200-6.200"/>',
    // Pennants hanging from the calendar.
    calendar:
      CALENDAR + '<path class="af" d="M5.500 10.800l1.500 3.200 1.500-3.200Z"/><path class="bf" d="M10.500 10.800l1.500 3.200 1.500-3.200Z"/><path class="cf" d="M15.500 10.800l1.500 3.200 1.500-3.200Z"/>' +
      dots([[7, 17.4, 0.9, 'bf'], [10.300, 18.300, 0.7, 'cf'], [13.600, 16.800, 0.9, 'af'], [17, 17.800, 0.7, 'bf']]),
    // Music.
    chat:
      BUBBLE + '<ellipse class="af" cx="8.500" cy="12.300" rx="1.500" ry="1.200"/><ellipse class="af" cx="12.400" cy="11.500" rx="1.500" ry="1.200"/>' +
      '<path class="a" stroke-width="1.400" d="M9.900 12.300V7.500l3.900-.8v4.800"/>' +
      '<ellipse class="cf" cx="16" cy="11.800" rx="1.300" ry="1.100"/><path class="c" stroke-width="1.400" d="M17.200 11.800V7.400"/>' + dots([[6.300, 7, 0.8, 'bf']]),
    // The morning after the parade.
    trash:
      '<path d="M4.500 8.500h15M6 8.500l1 11.500h10l1-11.500"/>' +
      '<path class="a" stroke-width="1.500" d="M9 7.200c-.5-2 1.500-2.500 1-4.500"/><path class="c" stroke-width="1.500" d="M12.500 7.200c1-1.800-.8-2.800.2-4.800"/>' +
      '<path class="b" stroke-width="1.500" d="M15.500 7.200c1.500-1 .5-2.800 2-3.600"/>' + dots([[5, 4.600, 0.8, 'bf'], [20, 5.400, 0.8, 'af'], [7, 2.600, 0.7, 'cf']]),
    // Harlequin diamonds.
    folder: FOLDER + [6.9, 10.3, 13.7, 17.1].map((x, i) => shape(DIAMOND, ['af', 'bf', 'cf', 'af'][i]!, x, 13.2, 5.200)).join(''),
    // A dancer in a feathered headdress.
    image:
      FRAME +
      [-60, -30, 0, 30, 60].map((deg, i) => shape(BLADE, ['cf', 'bf', 'af', 'bf', 'cf'][i]!, ...polar(12, 13.6, 5.3, deg), 6.4, deg)).join('') +
      '<circle class="kf" cx="12" cy="14.600" r="2.100"/><path stroke-width="1.600" d="M8.400 19c.3-1.500 1.700-2.300 3.600-2.300s3.300.8 3.600 2.300"/>',
  },
};
