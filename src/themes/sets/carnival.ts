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
    // ── the second ten ──
    // Three paper streamers, curling at the ends.
    menu:
      '<path d="M4 5.500h11.500a2 2 0 1 1-2 2M4 12h9a2 2 0 1 1-2 2M4 18.500h13a2 2 0 1 0-2-2"/>' +
      dots([[20, 4.2, 1, 'cf'], [19, 10, 1, 'af'], [16.5, 13.5, 1, 'bf'], [20.5, 14.5, 0.8, 'cf'], [7, 15.300, 1, 'af']]),
    // Two plumes, crossed.
    close: '<path d="M7 18.500 15 9M17 18.500 9 9"/>' + shape(BLADE, 'af', 17, 6.6, 8.4, 40) + shape(BLADE, 'cf', 7, 6.6, 8.4, -40) + dots([[12, 12.6, 1.5, 'bf']]),
    // Yes, with confetti.
    check:
      '<path d="m4.500 12.500 5 5L19.500 7"/>' +
      dots([[5, 5.5, 1.2, 'af'], [9.5, 8, 1, 'bf'], [13, 4, 1.1, 'cf'], [17.5, 14.5, 1.2, 'bf'], [20, 18.500, 1, 'af'], [14, 19.500, 1, 'cf']]),
    // A harlequin's diamond, with a bell on every point.
    plus: '<path d="M12 5.500v13M5.500 12h13"/>' + shape(DIAMOND, 'af', 12, 12, 7.6) + dots([[12, 4.2, 1.8, 'bf'], [12, 19.800, 1.8, 'bf'], [4.2, 12, 1.8, 'bf'], [19.800, 12, 1.8, 'bf']]),
    // An arrow trailing ribbons.
    arrow:
      '<path class="a" stroke-width="1.600" d="M9 12c-2-2.500-3.500-1-5.500-3.500"/><path class="b" stroke-width="1.600" d="M9 12c-2 .8-3.500-.8-6 0"/><path class="c" stroke-width="1.600" d="M9 12c-2 2.500-3.500 1-5.500 3.500"/>' +
      '<path d="M9 12h11M14.500 6.500 20 12l-5.500 5.500"/>',
    // Confetti coming down.
    download:
      '<path d="M12 4v11M7 10.500l5 5 5-5"/><path class="b" d="M4 20h16"/>' +
      dots([[5, 5, 1.1, 'af'], [7.5, 8, 0.9, 'cf'], [18.500, 4.5, 1.1, 'cf'], [16.500, 7.5, 0.9, 'af'], [19.500, 12, 1, 'af'], [4.5, 13, 1, 'cf'], [6.5, 16.800, 0.9, 'af'], [17.500, 16.600, 0.9, 'cf']]),
    // Three harlequin diamonds.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + shape(DIAMOND, 'af', 18, 5.5, 7.8) + shape(DIAMOND, 'bf', 6, 12, 7.8) + shape(DIAMOND, 'cf', 18, 18.5, 7.8),
    // The padlock is in disguise.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + shape(MASK, 'af', 12, 15.8, 10.6),
    // A tambourine keeping time.
    clock:
      '<circle cx="12" cy="12" r="8.200"/><path d="M12 7.500V12l3 1.800"/>' +
      [30, 90, 150, 210, 270, 330].map((deg) => { const [x, y] = polar(12, 12, 8.2, deg); return `<circle class="bf" cx="${x}" cy="${y}" r="1.700"/>`; }).join(''),
    // Where the masquerade is.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + shape(MASK, 'af', 12, 10.2, 9.8),
    // ── end ──
  },
};
