import { BLADE, BUBBLE, CALENDAR, CART_OPEN, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LEAF, LENS, USER_LOW, WHEELS, dot, heartPath, polar, rays, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const pumpkin = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="b" stroke-width="1.300" d="M0-2.200v-1.400"/><ellipse class="af" cx="0" cy="0" rx="3.100" ry="2.500"/>` +
  '<path class="c" stroke-width=".8" d="M-1-2.200c-.7 1.400-.7 3 0 4.400M1-2.200c.7 1.400.7 3 0 4.400"/></g>';

export const thanksgiving: Theme = {
  id: 'thanksgiving',
  name: 'Thanksgiving',
  colors: ['#d9631e', '#8a5a2b', '#e0a100', '#b83a2e', '#6a994e'],
  icons: {
    // A pumpkin on the step and leaves coming down.
    home:
      HOME_SHELL + '<path d="M16 6.300V4h2.500v4.400M9 20v-5.500h4V20"/>' + pumpkin(16.200, 17.800, 0.75) +
      shape(LEAF, 'af', 4, 5, 4, -20) + shape(LEAF, 'cf', 8.200, 2.400, 3, 25) + shape(LEAF, 'df', 21.400, 13.600, 3.400, 30),
    // The magnifier is a drumstick.
    search:
      LENS + '<path class="c" stroke-width="1.500" d="M7.200 9.200a4.200 4.200 0 0 1 2.800-2.800"/><path class="b" stroke-width="1.400" d="m9.200 13.400 4.200-4.200M11.800 14.600l3-3"/>' +
      '<path d="m16 16 3.600 3.600"/><circle class="kf" cx="21.100" cy="19.300" r="1.500"/><circle class="kf" cx="19.300" cy="21.100" r="1.500"/>',
    // Someone with a turkey's tail.
    user:
      [-75, -45, -15, 15, 45, 75].map((deg, i) => shape(BLADE, ['df', 'af', 'cf', 'cf', 'af', 'df'][i]!, ...polar(12, 11.2, 7.3, deg), 5.6, deg)).join('') + USER_LOW,
    // A place setting: the tracks are a fork and a knife.
    settings:
      '<path d="M3 7h13.500"/><path stroke-width="1.500" d="M16.500 5.100v3.800M16.500 5.100H21M16.500 7H21M16.500 8.900H21"/>' +
      '<path d="M3 17h7"/><path stroke-width="1.500" d="M10 15.700h8.300c1.600 0 2.700 1 2.700 2.300H10Z"/>' + pumpkin(9, 7.200, 0.8) +
      '<path class="bf" d="M3.800 16.500c0-1.500 1-2.300 2.200-2.300s2.200.8 2.200 2.300Z"/><path class="cf" d="M4.100 17h3.800c-.1 1.700-.8 2.700-1.900 3.100-1.100-.4-1.800-1.400-1.900-3.100Z"/>',
    // Dinner is served: the bell is a cloche.
    bell:
      '<path d="M4.500 17.500a7.500 7.500 0 0 1 15 0ZM2.500 20.500h19M12 10V9.300"/><circle cx="12" cy="7.900" r="1.300"/>' +
      '<path class="a" stroke-width="1.500" d="M7.500 15.500a4.500 4.500 0 0 1 3-3.800"/><path class="c" stroke-width="1.400" d="M6.500 6c-.8-1 .8-1.700 0-2.900M17.500 6c-.8-1 .8-1.700 0-2.900"/>',
    // A heart-shaped leaf.
    heart:
      `<path d="${heartPath(12, 20, 0.92)}"/>` + '<path class="a" stroke-width="1.400" d="M12 9.500v8.500"/><path class="a" stroke-width="1.200" d="M12 12 8.800 10.200M12 12l3.200-1.800M12 15l-3.400-1.800M12 15l3.400-1.800"/>' +
      '<path class="b" stroke-width="1.800" d="M12 8c0-2 .8-3.500 2.400-4.400"/>',
    // The star is an autumn leaf.
    star:
      `<path d="${starPath(12, 10.8, 8.800)}"/><path class="a" stroke-width="1.300" d="${rays(12, 10.8, 0, 5.6, [0, 72, 144, 216, 288])}"/>` + '<path class="b" stroke-width="1.800" d="M12 14.800V22"/>',
    // The harvest.
    cart:
      CART_OPEN + WHEELS + '<ellipse class="cf" cx="16" cy="10.200" rx="1.300" ry="2.900" transform="rotate(15 16 10.200)"/>' +
      shape(BLADE, 'ef', 15, 12.400, 3.800, -30) + shape(BLADE, 'ef', 17.300, 12.300, 3.800, 40) + pumpkin(11, 11.500, 1.100),
    // The flap is a slice of pumpkin pie.
    mail: ENVELOPE + '<path class="af" d="M5.800 7.300h12.400L12 12Z"/><path class="b" stroke-width="2.200" d="M5.200 6.800h13.600"/>' + dot('cf', 12, 9, 1.200),
    // A day in late autumn, marked with a leaf.
    calendar:
      CALENDAR +
      [12.5, 14.7, 16.9, 19.1].map((y, r) => [5.4, 7.6, 9.8, 12, 14.2, 16.4, 18.6].map((x, c) => (r === 2 && c === 4 ? '' : dot('kf', x, y, 0.5))).join('')).join('') +
      shape(LEAF, 'af', 14.200, 16.900, 3.800),
    // Make a wish.
    chat: BUBBLE + '<path class="c" stroke-width="1.800" d="M12 6.200V8M12 8c-1.300 1.700-2.600 3.300-3 5.700M12 8c1.300 1.700 2.600 3.300 3 5.700"/>',
    // Raking up the leaves.
    trash:
      '<path d="M4.500 9h15M6 9l1 11h10l1-11"/>' + shape(LEAF, 'af', 8.800, 6, 5.200, -20) + shape(LEAF, 'cf', 12.800, 4.800, 5.200, 15) + shape(LEAF, 'df', 16.400, 6.400, 4.400, 40) +
      shape(LEAF, 'af', 21, 14, 3, 20),
    // A pie-crust lattice.
    folder:
      FOLDER + '<path class="c" stroke-width="1.300" d="M5 13l3.800-3.800M5 17.500l8.200-8.200M9.500 17.500l8.200-8.200M14 17.500l5-5"/>' +
      '<path class="b" stroke-width="1.300" d="M19 13l-3.800-3.800M19 17.500l-8.200-8.200M14.500 17.500 6.300 9.300M10 17.500l-5-5"/>',
    // The fields at harvest, late in the day.
    image:
      FRAME + dot('cf', 16.400, 8.800, 2.100) + '<path stroke-width="1.500" d="M4.200 14.800c2.800-1.800 5.500-1.800 8-.4s5 1.500 7.600 0"/>' + pumpkin(9.400, 16.400, 0.95) +
      shape(LEAF, 'df', 6.600, 8.800, 3.400, -20) + shape(LEAF, 'af', 11.400, 7.200, 2.600, 25),
  },
};
