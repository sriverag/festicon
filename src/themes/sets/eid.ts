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
      '<path d="M4 13.5 12 7l8 6.5"/><path d="M6 12v9h12v-9"/><path d="M10.3 21v-2.8a1.7 1.7 0 0 1 3.4 0V21"/>' +
      '<path stroke-width="1.4" d="M12 6.8V5"/>' + shape(CRESCENT, 'af', 12, 2.9, 4) +
      '<path class="af" d="M7.6 13.4l1.1 2.3 1.1-2.3Z"/><path class="bf" d="M10.9 13.4l1.1 2.3 1.1-2.3Z"/><path class="cf" d="M14.2 13.4l1.1 2.3 1.1-2.3Z"/>',
    // The lens is a moulded Eid biscuit.
    search: LENS + HANDLE + flower(11, 11, 3.2, 8, 1.3, 'af', 'bf', 1.5),
    // An Eid embrace.
    user:
      '<circle cx="8.4" cy="8.6" r="3"/><path d="M2.5 21c0-3.8 2.6-6.2 5.9-6.2 1.4 0 2.6.4 3.6 1.2"/>' +
      '<circle class="b" cx="15.6" cy="8.6" r="3"/><path class="b" d="M21.5 21c0-3.8-2.6-6.2-5.9-6.2-1.4 0-2.6.4-3.6 1.2"/>' + `<path class="af" d="${spark(12, 3.2, 1.9)}"/>`,
    // Baklava for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + shape(DIAMOND, 'af', 15.5, 6, 6.6, 90) + dot('bf', 15.5, 6, 0.8) + shape(DIAMOND, 'bf', 8.5, 12, 6.6, 90) + dot('af', 8.5, 12, 0.8) +
      shape(DIAMOND, 'cf', 16, 18, 6.6, 90) + dot('af', 16, 18, 0.8),
    // Ringing, with the crescent on top.
    bell:
      BELL_SHELL + BELL_CLAPPER + shape(CRESCENT, 'af', 12, 2.7, 3.8) + '<path class="c" stroke-width="1.6" d="M7 13.5h10"/>' +
      '<path class="b" stroke-width="1.6" d="M3 8.2c.4-1.6 1.2-2.9 2.3-3.9M21 8.2c-.4-1.6-1.2-2.9-2.3-3.9"/>',
    // A heart drawn in henna.
    heart:
      `<path d="${heartPath(12, 20)}"/><path class="b" stroke-width="1.3" stroke-dasharray="0.01 1.9" d="${heartPath(12, 17.2, 0.68)}"/>` +
      flower(12, 11.3, 1.7, 6, 0.95, 'af', 'cf', 0.9),
    // A star in the same henna dots. No crescent beside it.
    star:
      `<path d="${starPath(12, 12.5, 9.6)}"/><path class="b" stroke-width="1.3" stroke-dasharray="0.01 1.9" d="${starPath(12, 12.7, 5.6)}"/>` + dot('af', 12, 12.8, 1.5),
    // Presents.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M8.4 9.6h5.2v4.6H8.4Z"/><path class="a" stroke-width="1.3" d="M11 9.6v4.6"/>' + bow('af', 11, 9.4, 2) +
      '<path class="cf" d="M14.2 11.2h3.4v3h-3.4Z"/><path class="a" stroke-width="1.2" d="M15.9 11.2v3"/>',
    // Eidi: an envelope of coins.
    mail: coin(9.8, 8.6, 2.7) + coin(14.6, 6.6, 2.7) + '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.5Z"/>',
    // The new moon that starts the festival.
    calendar: CALENDAR + shape(CRESCENT, 'af', 11.4, 15.5, 7.4) + dots([[16.8, 13.2, 0.7, 'cf'], [17.6, 17.6, 0.9, 'bf']]),
    // Greetings going both ways.
    chat:
      '<path class="b" d="M8.5 5V3.5H21V12h-2.3"/><path d="M3 8h13v9H8.5L5 20v-3H3Z"/>' +
      '<path class="a" stroke-width="2.2" d="M6.5 12.5h.01M9.5 12.5h.01M12.5 12.5h.01"/>',
    // Wrapping paper and ribbon.
    trash:
      '<path d="M4.5 8.5h15M6 8.5l1 11.5h10l1-11.5"/>' + bow('bf', 12, 5.8, 3.8, 'af') +
      '<path class="b" stroke-width="1.5" d="M12 6.2v1"/><path class="c" stroke-width="1.5" d="M16.8 8.6c1 1.5-.5 2.6.5 4.1"/>',
    // A crescent charm and tassel.
    folder: FOLDER + shape(CRESCENT, 'af', 12, 11.2, 5.4) + '<path class="b" stroke-width="1.3" d="M12 14v1.2"/><path class="bf" d="M11 15h2l.5 2.6h-3Z"/>',
    // The family photo.
    image:
      FRAME + '<circle cx="8" cy="10.8" r="1.9" stroke-width="1.5"/><circle cx="16" cy="10.8" r="1.9" stroke-width="1.5"/>' +
      '<path stroke-width="1.5" d="M4.7 19c.2-2.6 1.5-4.2 3.3-4.2 1 0 1.8.4 2.4 1.1M19.3 19c-.2-2.6-1.5-4.2-3.3-4.2-1 0-1.8.4-2.4 1.1"/>' +
      '<circle class="b" cx="12" cy="13.8" r="1.5" stroke-width="1.5"/><path class="b" stroke-width="1.5" d="M9.8 19c.2-1.5 1-2.2 2.2-2.2s2 .7 2.2 2.2"/>' +
      shape(CRESCENT, 'af', 12, 7.8, 3.4),
    // ── the second ten ──
    // Three trays of sweets.
    menu:
      '<path d="M4 7h16M4 13h16M4 19h16"/>' +
      dots([[7, 4.5, 1.4, 'af'], [10.5, 4.5, 1.4, 'cf'], [14, 4.5, 1.4, 'bf'], [10, 10.5, 1.4, 'cf'], [13.5, 10.5, 1.4, 'bf'], [17, 10.5, 1.4, 'af'], [7, 16.5, 1.4, 'bf'], [10.5, 16.5, 1.4, 'af'], [14, 16.5, 1.4, 'cf']]),
    // Two strings of fairy lights.
    close:
      '<path stroke-width="1.3" d="M6 6l12 12M18 6 6 18"/>' +
      dots([[5.8, 5.8, 1.7, 'bf'], [9, 9, 1.7, 'af'], [15, 15, 1.7, 'cf'], [18.2, 18.2, 1.7, 'bf'], [18.2, 5.8, 1.7, 'af'], [15, 9, 1.7, 'cf'], [9, 15, 1.7, 'bf'], [5.8, 18.2, 1.7, 'af'], [12, 12, 1.7, 'kf']]),
    // A tick with a henna flower.
    check: '<path d="m4.5 12.5 5 5 7.6-8"/>' + flower(18.4, 6.6, 2.1, 6, 1.3, 'cf', 'af', 1.2),
    // Another piece of baklava.
    plus: '<path d="M12 4.5v15M4.5 12h15"/>' + shape(DIAMOND, 'af', 12, 12, 8.6) + dot('cf', 12, 12, 1.3),
    // An arrow done up with a bow.
    arrow: '<path d="M4 12h16M14.5 6.5 20 12l-5.5 5.5"/>' + bow('cf', 8.5, 12, 3.6, 'af'),
    // Something going into the gift box.
    download: '<path d="M12 2.5V10M8.5 6.8l3.5 3.5 3.5-3.5"/><path d="M5 14.5h14v7H5Z"/><path class="c" d="M12 14.5v7"/>' + dots([[7.5, 11.8, 1, 'af'], [16.5, 11.8, 1, 'bf']]),
    // Eidi, handed round.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + coin(18, 5.5, 3) + coin(6, 12, 3) + coin(18, 18.5, 3),
    // A crescent for a keyhole.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + shape(CRESCENT, 'af', 12, 16, 7),
    // Twelve sweets round the dial.
    clock:
      '<circle cx="12" cy="12" r="9"/><path d="M12 9V12l2.3 1.4"/>' +
      Array.from({ length: 12 }, (_, i) => `<circle class="${i % 2 ? 'cf' : 'af'}" cx="${(12 + 6.4 * Math.sin((i * Math.PI) / 6)).toFixed(2)}" cy="${(12 - 6.4 * Math.cos((i * Math.PI) / 6)).toFixed(2)}" r=".95"/>`).join(''),
    // Where everyone is gathering.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + flower(12, 10.2, 2.3, 6, 1.45, 'cf', 'af', 1.3),
    // ── end ──
  },
};
