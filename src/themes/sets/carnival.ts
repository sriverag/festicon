import { BELL_CLAPPER, BELL_SHELL, BLADE, BUBBLE, CALENDAR, CART_OPEN, DIAMOND, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, dots, heartPath, polar, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const MASK =
  'M.6 4.4C2.4 3.4 4.4 3.6 6 4.6 7.6 3.6 9.6 3.4 11.4 4.4 11.6 7 10.2 9.2 8 9.2 7 9.2 6.4 8.5 6 7.8 5.6 8.5 5 9.2 4 9.2 1.8 9.2.4 7 .6 4.4ZM2.4 5.9C2.9 6.9 4 7.1 4.7 6.3 4 5.4 3 5.3 2.4 5.9ZM9.6 5.9C9.1 6.9 8 7.1 7.3 6.3 8 5.4 9 5.3 9.6 5.9Z';

export const carnival: Theme = {
  id: 'carnival',
  name: 'Carnival',
  colors: ['#8e44ec', '#f2b705', '#17b8a6'],
  icons: {
    // Bunting across the front and confetti in the air.
    home:
      HOME_SHELL + '<path class="a" stroke-width="1.2" d="M6 11.5c3.5 1.6 8.5 1.6 12 0"/>' +
      '<path class="af" d="M7 12.3l1 2.5 1.2-1.9Z"/><path class="bf" d="M10.8 13l1.2 2.6 1.2-2.6Z"/><path class="cf" d="M14.8 12.9l1.2 1.9 1-2.5Z"/>' +
      '<path d="M10.5 20v-2.5h3V20"/>' + dots([[4.4, 4.4, 0.8, 'bf'], [19.4, 3.6, 0.8, 'cf'], [17, 6, 0.7, 'af'], [7.4, 2.4, 0.7, 'cf']]),
    // A maraca, mid-shake.
    search:
      LENS + '<path class="b" stroke-width="1.5" d="m4.8 11.5 2.1-2 2.1 2 2-2 2 2 2.1-2 2.1 2"/>' +
      dots([[8, 14.4, 0.8, 'cf'], [11, 15.2, 0.8, 'cf'], [14, 14.4, 0.8, 'cf'], [9.2, 6.6, 0.8, 'af'], [12.8, 6.6, 0.8, 'af']]) +
      '<path class="a" stroke-width="2.8" d="m16.3 16.3 4.2 4.2"/><path class="c" stroke-width="1.4" d="M16.5 3.1a9.6 9.6 0 0 1 3.2 3.8M19.3 1.8a12.6 12.6 0 0 1 2.3 3"/>',
    // A masked reveller with plumes.
    user:
      USER_SHELL +
      '<path class="af" transform="translate(0 -1.2)" d="M8.3 8.2c1.2-.5 2.6-.3 3.7.4 1.1-.7 2.5-.9 3.7-.4.1 1.5-.8 2.6-2 2.6-.8 0-1.3-.4-1.7-1-.4.6-.9 1-1.7 1-1.2 0-2.1-1.1-2-2.6Z"/>' +
      '<path class="b" stroke-width="1.5" d="M15.6 6.2c.5-2 1.5-3.2 3-3.9"/><path class="c" stroke-width="1.5" d="M14.8 5.4c0-1.9.6-3.3 1.8-4.3"/>',
    // Strings of beads, with harlequin diamonds for knobs.
    settings:
      '<path stroke-width="1.8" stroke-dasharray="0.01 2.57" d="M3 6h18M3 12h18M3 18h18"/>' +
      shape(DIAMOND, 'af', 15.9, 6, 6.6) + shape(DIAMOND, 'bf', 8.3, 12, 6.6) + shape(DIAMOND, 'cf', 15.9, 18, 6.6),
    // A bell in a jester's cap.
    bell:
      BELL_SHELL + BELL_CLAPPER +
      '<path class="a" stroke-width="1.6" d="M12 5c-1-2-3-3-5-2.5"/><path class="c" stroke-width="1.6" d="M12 5c1-2 3-3 5-2.5"/><path class="b" stroke-width="1.6" d="M12 5V2.2"/>' +
      dots([[6.6, 2.6, 1.1, 'bf'], [17.4, 2.6, 1.1, 'bf'], [12, 1.5, 1.1, 'af']]) +
      shape(DIAMOND, 'af', 9.3, 12.6, 3.8) + shape(DIAMOND, 'bf', 12, 12.6, 3.8) + shape(DIAMOND, 'cf', 14.7, 12.6, 3.8),
    // A heart in disguise.
    heart:
      `<path d="${heartPath(12, 20)}"/>` + shape(MASK, 'af', 12, 10.6, 12.4) +
      '<path class="b" stroke-width="1.5" d="M17.6 8.2c.8-2 2-3.4 3.6-4.2"/><path class="c" stroke-width="1.5" d="M16.6 7.7c.2-1.9 1-3.4 2.2-4.5"/>',
    // A star trailing streamers.
    star:
      `<path d="${starPath(14, 9, 6.6)}"/>` +
      '<path class="a" stroke-width="1.5" d="M9.5 13c-1.5.5-1 2-2.5 2.5s-1 2-2.5 2.5"/><path class="b" stroke-width="1.5" d="M12 15.2c-1 1 .3 2-.8 3s.2 2-.9 3"/>' +
      '<path class="c" stroke-width="1.5" d="M7.3 10.5c-1.5 0-1.5 1.5-3 1.5s-1.5 1.2-2.6 1.3"/>',
    // A parade float.
    cart:
      CART_OPEN + WHEELS + '<path stroke-width="1.5" d="M17.2 13.5V2.5"/><path class="af" d="M17.2 2.5 12.6 4.2 17.2 6Z"/>' +
      '<path class="c" stroke-width="1.4" d="M9.5 9.5c.8-1.5-.6-2.4.2-3.8"/><path class="b" stroke-width="1.4" d="M12.6 10c.8-1.2-.4-2 .2-3.2"/>' +
      dots([[9.6, 12.6, 0.9, 'af'], [12, 11.8, 0.9, 'bf'], [14.5, 12.8, 0.9, 'cf'], [11, 13.8, 0.7, 'cf'], [15.6, 10.6, 0.7, 'af']]),
    // An invitation to the masquerade.
    mail:
      ENVELOPE + shape(MASK, 'af', 12, 11.8, 10.4) +
      '<path class="b" stroke-width="1.5" d="M16.6 9.8c.4-2.4 1.6-4.4 3.6-5.8"/><path class="c" stroke-width="1.5" d="M15.8 9.4c0-2.6.8-4.6 2.2-6.2"/>',
    // Pennants hanging from the calendar.
    calendar:
      CALENDAR + '<path class="af" d="M5.5 10.8l1.5 3.2 1.5-3.2Z"/><path class="bf" d="M10.5 10.8l1.5 3.2 1.5-3.2Z"/><path class="cf" d="M15.5 10.8l1.5 3.2 1.5-3.2Z"/>' +
      dots([[7, 17.4, 0.9, 'bf'], [10.3, 18.3, 0.7, 'cf'], [13.6, 16.8, 0.9, 'af'], [17, 17.8, 0.7, 'bf']]),
    // Music.
    chat:
      BUBBLE + '<ellipse class="af" cx="8.5" cy="12.3" rx="1.5" ry="1.2"/><ellipse class="af" cx="12.4" cy="11.5" rx="1.5" ry="1.2"/>' +
      '<path class="a" stroke-width="1.4" d="M9.9 12.3V7.5l3.9-.8v4.8"/>' +
      '<ellipse class="cf" cx="16" cy="11.8" rx="1.3" ry="1.1"/><path class="c" stroke-width="1.4" d="M17.2 11.8V7.4"/>' + dots([[6.3, 7, 0.8, 'bf']]),
    // The morning after the parade.
    trash:
      '<path d="M4.5 8.5h15M6 8.5l1 11.5h10l1-11.5"/>' +
      '<path class="a" stroke-width="1.5" d="M9 7.2c-.5-2 1.5-2.5 1-4.5"/><path class="c" stroke-width="1.5" d="M12.5 7.2c1-1.8-.8-2.8.2-4.8"/>' +
      '<path class="b" stroke-width="1.5" d="M15.5 7.2c1.5-1 .5-2.8 2-3.6"/>' + dots([[5, 4.6, 0.8, 'bf'], [20, 5.4, 0.8, 'af'], [7, 2.6, 0.7, 'cf']]),
    // Harlequin diamonds.
    folder: FOLDER + [6.9, 10.3, 13.7, 17.1].map((x, i) => shape(DIAMOND, ['af', 'bf', 'cf', 'af'][i]!, x, 13.2, 5.2)).join(''),
    // A dancer in a feathered headdress.
    image:
      FRAME +
      [-60, -30, 0, 30, 60].map((deg, i) => shape(BLADE, ['cf', 'bf', 'af', 'bf', 'cf'][i]!, ...polar(12, 13.6, 5.3, deg), 6.4, deg)).join('') +
      '<circle class="kf" cx="12" cy="14.6" r="2.1"/><path stroke-width="1.6" d="M8.4 19c.3-1.5 1.7-2.3 3.6-2.3s3.3.8 3.6 2.3"/>',
    // ── the second ten ──
    // Three paper streamers, curling at the ends.
    menu:
      '<path d="M4 5.5h11.5a2 2 0 1 1-2 2M4 12h9a2 2 0 1 1-2 2M4 18.5h13a2 2 0 1 0-2-2"/>' +
      dots([[20, 4.2, 1, 'cf'], [19, 10, 1, 'af'], [16.5, 13.5, 1, 'bf'], [20.5, 14.5, 0.8, 'cf'], [7, 15.3, 1, 'af']]),
    // Two plumes, crossed.
    close: '<path d="M7 18.5 15 9M17 18.5 9 9"/>' + shape(BLADE, 'af', 17, 6.6, 8.4, 40) + shape(BLADE, 'cf', 7, 6.6, 8.4, -40) + dots([[12, 12.6, 1.5, 'bf']]),
    // Yes, with confetti.
    check:
      '<path d="m4.5 12.5 5 5L19.5 7"/>' +
      dots([[5, 5.5, 1.2, 'af'], [9.5, 8, 1, 'bf'], [13, 4, 1.1, 'cf'], [17.5, 14.5, 1.2, 'bf'], [20, 18.5, 1, 'af'], [14, 19.5, 1, 'cf']]),
    // A harlequin's diamond, with a bell on every point.
    plus: '<path d="M12 5.5v13M5.5 12h13"/>' + shape(DIAMOND, 'af', 12, 12, 7.6) + dots([[12, 4.2, 1.8, 'bf'], [12, 19.8, 1.8, 'bf'], [4.2, 12, 1.8, 'bf'], [19.8, 12, 1.8, 'bf']]),
    // An arrow trailing ribbons.
    arrow:
      '<path class="a" stroke-width="1.6" d="M9 12c-2-2.5-3.5-1-5.5-3.5"/><path class="b" stroke-width="1.6" d="M9 12c-2 .8-3.5-.8-6 0"/><path class="c" stroke-width="1.6" d="M9 12c-2 2.5-3.5 1-5.5 3.5"/>' +
      '<path d="M9 12h11M14.5 6.5 20 12l-5.5 5.5"/>',
    // Confetti coming down.
    download:
      '<path d="M12 4v11M7 10.5l5 5 5-5"/><path class="b" d="M4 20h16"/>' +
      dots([[5, 5, 1.1, 'af'], [7.5, 8, 0.9, 'cf'], [18.5, 4.5, 1.1, 'cf'], [16.5, 7.5, 0.9, 'af'], [19.5, 12, 1, 'af'], [4.5, 13, 1, 'cf'], [6.5, 16.8, 0.9, 'af'], [17.5, 16.6, 0.9, 'cf']]),
    // Three harlequin diamonds.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + shape(DIAMOND, 'af', 18, 5.5, 7.8) + shape(DIAMOND, 'bf', 6, 12, 7.8) + shape(DIAMOND, 'cf', 18, 18.5, 7.8),
    // The padlock is in disguise.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + shape(MASK, 'af', 12, 15.8, 10.6),
    // A tambourine keeping time.
    clock:
      '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 1.8"/>' +
      [30, 90, 150, 210, 270, 330].map((deg) => { const [x, y] = polar(12, 12, 8.2, deg); return `<circle class="bf" cx="${x}" cy="${y}" r="1.7"/>`; }).join(''),
    // Where the masquerade is.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + shape(MASK, 'af', 12, 10.2, 9.8),
    // ── end ──
  },
};
