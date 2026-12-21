import { BELL_CLAPPER, BELL_SHELL, CALENDAR, CART_OPEN, CRESCENT, DIAMOND, FOLDER, FRAME, HANDLE, LENS, WHEELS, bow, dot, dots, flower, heartPath, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const coin = (x: number, y: number, r: number) => dot('af', x, y, r) + `<circle cx="${x}" cy="${y}" r="${+(r * 0.5).toFixed(2)}" stroke-width=".9"/>`;

export const eid: Theme = {
  id: 'eid',
  name: 'Eid',
  colors: ['#d4a017', '#1b998b', '#e4572e'],
  icons: {
    // The house dressed for visitors: a crescent on the roof and bunting over the door.
    home:
      '<path d="M4 13.500 12 7l8 6.500"/><path d="M6 12v9h12v-9"/><path d="M10.300 21v-2.800a1.700 1.700 0 0 1 3.400 0V21"/>' +
      '<path stroke-width="1.400" d="M12 6.800V5"/>' + shape(CRESCENT, 'af', 12, 2.900, 4) +
      '<path class="af" d="M7.600 13.400l1.100 2.300 1.100-2.300Z"/><path class="bf" d="M10.900 13.400l1.100 2.300 1.100-2.300Z"/><path class="cf" d="M14.200 13.400l1.100 2.300 1.100-2.300Z"/>',
    // The lens is a moulded Eid biscuit.
    search: LENS + HANDLE + flower(11, 11, 3.2, 8, 1.3, 'af', 'bf', 1.500),
    // An Eid embrace.
    user:
      '<circle cx="8.400" cy="8.600" r="3"/><path d="M2.500 21c0-3.800 2.600-6.200 5.900-6.200 1.400 0 2.600.4 3.600 1.200"/>' +
      '<circle class="b" cx="15.600" cy="8.600" r="3"/><path class="b" d="M21.500 21c0-3.800-2.600-6.200-5.900-6.200-1.400 0-2.600.4-3.600 1.200"/>' + `<path class="af" d="${spark(12, 3.2, 1.9)}"/>`,
    // Baklava for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + shape(DIAMOND, 'af', 15.5, 6, 6.6, 90) + dot('bf', 15.5, 6, 0.8) + shape(DIAMOND, 'bf', 8.500, 12, 6.600, 90) + dot('af', 8.5, 12, 0.8) +
      shape(DIAMOND, 'cf', 16, 18, 6.600, 90) + dot('af', 16, 18, 0.8),
    // Ringing, with the crescent on top.
    bell:
      BELL_SHELL + BELL_CLAPPER + shape(CRESCENT, 'af', 12, 2.700, 3.800) + '<path class="c" stroke-width="1.600" d="M7 13.500h10"/>' +
      '<path class="b" stroke-width="1.600" d="M3 8.200c.4-1.600 1.200-2.900 2.300-3.900M21 8.200c-.4-1.600-1.200-2.900-2.300-3.900"/>',
    // A heart drawn in henna.
    heart:
      `<path d="${heartPath(12, 20)}"/><path class="b" stroke-width="1.300" stroke-dasharray="0.01 1.900" d="${heartPath(12, 17.2, 0.68)}"/>` +
      flower(12, 11.300, 1.7, 6, 0.95, 'af', 'cf', 0.9),
    // A star in the same henna dots. No crescent beside it.
    star:
      `<path d="${starPath(12, 12.5, 9.600)}"/><path class="b" stroke-width="1.300" stroke-dasharray="0.01 1.900" d="${starPath(12, 12.700, 5.600)}"/>` + dot('af', 12, 12.800, 1.500),
    // Presents.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M8.400 9.600h5.200v4.600H8.400Z"/><path class="a" stroke-width="1.300" d="M11 9.600v4.600"/>' + bow('af', 11, 9.4, 2) +
      '<path class="cf" d="M14.200 11.200h3.400v3h-3.400Z"/><path class="a" stroke-width="1.200" d="M15.900 11.200v3"/>',
    // Eidi: an envelope of coins.
    mail: coin(9.8, 8.6, 2.700) + coin(14.600, 6.600, 2.700) + '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.500Z"/>',
    // The new moon that starts the festival.
    calendar: CALENDAR + shape(CRESCENT, 'af', 11.4, 15.5, 7.400) + dots([[16.800, 13.200, 0.7, 'cf'], [17.600, 17.600, 0.9, 'bf']]),
    // Greetings going both ways.
    chat:
      '<path class="b" d="M8.500 5V3.500H21V12h-2.300"/><path d="M3 8h13v9H8.500L5 20v-3H3Z"/>' +
      '<path class="a" stroke-width="2.200" d="M6.500 12.500h.010M9.500 12.500h.010M12.500 12.500h.010"/>',
    // Wrapping paper and ribbon.
    trash:
      '<path d="M4.500 8.500h15M6 8.500l1 11.500h10l1-11.500"/>' + bow('bf', 12, 5.800, 3.800, 'af') +
      '<path class="b" stroke-width="1.500" d="M12 6.200v1"/><path class="c" stroke-width="1.500" d="M16.800 8.600c1 1.500-.5 2.600.5 4.100"/>',
    // A crescent charm and tassel.
    folder: FOLDER + shape(CRESCENT, 'af', 12, 11.200, 5.400) + '<path class="b" stroke-width="1.300" d="M12 14v1.200"/><path class="bf" d="M11 15h2l.5 2.600h-3Z"/>',
    // The family photo.
    image:
      FRAME + '<circle cx="8" cy="10.800" r="1.900" stroke-width="1.500"/><circle cx="16" cy="10.800" r="1.900" stroke-width="1.500"/>' +
      '<path stroke-width="1.500" d="M4.700 19c.2-2.600 1.500-4.200 3.300-4.200 1 0 1.800.4 2.400 1.100M19.300 19c-.2-2.600-1.500-4.200-3.300-4.200-1 0-1.800.4-2.400 1.100"/>' +
      '<circle class="b" cx="12" cy="13.800" r="1.500" stroke-width="1.500"/><path class="b" stroke-width="1.500" d="M9.800 19c.2-1.500 1-2.200 2.200-2.200s2 .7 2.200 2.200"/>' +
      shape(CRESCENT, 'af', 12, 7.800, 3.400),
    // ── the second ten ──
    // Three trays of sweets.
    menu:
      '<path d="M4 7h16M4 13h16M4 19h16"/>' +
      dots([[7, 4.5, 1.4, 'af'], [10.500, 4.5, 1.4, 'cf'], [14, 4.5, 1.4, 'bf'], [10, 10.500, 1.4, 'cf'], [13.500, 10.500, 1.4, 'bf'], [17, 10.500, 1.4, 'af'], [7, 16.500, 1.4, 'bf'], [10.500, 16.500, 1.4, 'af'], [14, 16.500, 1.4, 'cf']]),
    // Two strings of fairy lights.
    close:
      '<path stroke-width="1.300" d="M6 6l12 12M18 6 6 18"/>' +
      dots([[5.8, 5.8, 1.7, 'bf'], [9, 9, 1.7, 'af'], [15, 15, 1.7, 'cf'], [18.200, 18.200, 1.7, 'bf'], [18.200, 5.8, 1.7, 'af'], [15, 9, 1.7, 'cf'], [9, 15, 1.7, 'bf'], [5.8, 18.200, 1.7, 'af'], [12, 12, 1.7, 'kf']]),
    // A tick with a henna flower.
    check: '<path d="m4.500 12.500 5 5 7.600-8"/>' + flower(18.4, 6.6, 2.1, 6, 1.3, 'cf', 'af', 1.2),
    // Another piece of baklava.
    plus: '<path d="M12 4.500v15M4.500 12h15"/>' + shape(DIAMOND, 'af', 12, 12, 8.6) + dot('cf', 12, 12, 1.3),
    // An arrow done up with a bow.
    arrow: '<path d="M4 12h16M14.500 6.500 20 12l-5.500 5.500"/>' + bow('cf', 8.5, 12, 3.6, 'af'),
    // Something going into the gift box.
    download: '<path d="M12 2.500V10M8.500 6.800l3.500 3.500 3.500-3.500"/><path d="M5 14.500h14v7H5Z"/><path class="c" d="M12 14.500v7"/>' + dots([[7.5, 11.800, 1, 'af'], [16.500, 11.800, 1, 'bf']]),
    // Eidi, handed round.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + coin(18, 5.5, 3) + coin(6, 12, 3) + coin(18, 18.5, 3),
    // A crescent for a keyhole.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + shape(CRESCENT, 'af', 12, 16, 7),
    // Twelve sweets round the dial.
    clock:
      '<circle cx="12" cy="12" r="9"/><path d="M12 9V12l2.300 1.400"/>' +
      Array.from({ length: 12 }, (_, i) => `<circle class="${i % 2 ? 'cf' : 'af'}" cx="${(12 + 6.4 * Math.sin((i * Math.PI) / 6)).toFixed(2)}" cy="${(12 - 6.4 * Math.cos((i * Math.PI) / 6)).toFixed(2)}" r=".95"/>`).join(''),
    // Where everyone is gathering.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + flower(12, 10.2, 2.3, 6, 1.45, 'cf', 'af', 1.3),
    // ── end ──
  },
};
