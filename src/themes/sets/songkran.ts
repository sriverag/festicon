import { BELL_CLAPPER, BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, DOOR, DROP, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, bin, dateNumber, dot, dots, flower, heartPath, polar, shape } from '../kit.js';
import type { Theme } from '../types.js';

const drop = (cls: string, x: number, y: number, size: number, rot = 0) => shape(DROP, cls, x, y, size, rot);
const wave = (y: number) => `M3 ${y}q2.250-2 4.500 0t4.500 0 4.500 0 4.500 0`;

/** A five-petalled frangipani as one outline. */
const frangipani = (cx: number, cy: number) => {
  const P = (r: number, deg: number) => polar(cx, cy, r, deg).join(' ');
  let d = `M${P(2.6, -36)}`;
  for (let i = 0; i < 5; i++) {
    const t = 72 * i;
    d += `Q${P(9.6, t - 27)} ${P(9.6, t)}Q${P(9.6, t + 27)} ${P(2.6, t + 36)}`;
  }
  return `<path d="${d}Z"/>`;
};

export const songkran: Theme = {
  id: 'songkran',
  name: 'Songkran',
  colors: ['#0aa5d6', '#56cfe1', '#f2b705', '#f06595'],
  icons: {
    // A jasmine garland over the door, and water in the air.
    home:
      HOME_SHELL + DOOR + '<path class="c" stroke-width="1.100" d="M8 9.600c1.300 1.800 6.700 1.800 8 0"/>' +
      dots([[8.500, 10.300, 0.8, 'cf'], [10.200, 11, 0.8, 'df'], [12, 11.200, 0.8, 'cf'], [13.800, 11, 0.8, 'df'], [15.500, 10.300, 0.8, 'cf']]) +
      drop('af', 2.600, 15, 3) + drop('bf', 21.400, 14, 3) + drop('af', 20, 3.600, 3.400) + drop('bf', 4.400, 4, 2.800),
    // A bowl of scented water with a flower floating in it.
    search:
      LENS + '<circle class="b" cx="11" cy="11" r="4.700" stroke-width="1.200"/>' + flower(11, 11, 1.7, 5, 1.150, 'cf', 'df', 0.8) +
      '<path class="a" d="m20 20-4-4"/>' + drop('bf', 20.800, 13.600, 2.800),
    // Garlanded, and caught in the water fight.
    user:
      USER_SHELL +
      dots([[8.700, 15.400, 0.85, 'cf'], [9.500, 16.800, 0.85, 'df'], [10.600, 17.900, 0.85, 'cf'], [12, 18.300, 0.85, 'df'], [13.400, 17.900, 0.85, 'cf'], [14.500, 16.800, 0.85, 'df'], [15.300, 15.400, 0.85, 'cf']]) +
      drop('af', 19, 3.600, 3.600) + drop('bf', 4.400, 5, 3) + drop('bf', 20.800, 10, 2.600),
    // Rippling tracks, with droplets for knobs.
    settings: `<path d="${wave(6)}${wave(12)}${wave(18)}"/>` + drop('af', 15.5, 5.800, 6.800) + drop('bf', 8.500, 11.800, 6.800) + drop('af', 16, 17.800, 6.800),
    // A bell with water in it, splashing.
    bell:
      '<path class="bf" d="M7 13.800c1.700-1 3.300 1 5 0s3.300-1 5 0V17H7Z"/>' + BELL_SHELL + BELL_CLAPPER +
      drop('af', 3.200, 7.400, 3.400, -35) + drop('af', 20.800, 7.400, 3.400, 35) + drop('bf', 12, 2.200, 3),
    // A heart half full of water.
    heart:
      '<path class="bf" d="M6.600 13.400c1.800-1.200 3.600 1.200 5.400 0s3.600-1.200 5.400 0L12 18.700Z"/>' + `<path d="${heartPath(12, 20)}"/>` + drop('af', 12, 9.800, 3.800) + drop('bf', 20.200, 4, 2.800),
    // A frangipani for a star.
    star: frangipani(12, 12.4) + dot('cf', 12, 12.400, 2.300) + dot('df', 12, 12.400, 0.9),
    // A bucket of water in the trolley.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M9.600 10h6.400l-.5 4h-5.400Z"/><path class="a" stroke-width="1.600" d="M9 8h7.600l-.8 6.200h-6Z"/>' +
      '<path class="a" stroke-width="1.200" d="M9.500 8c.5-2.400 6-2.400 6.600 0"/>' + drop('af', 12.800, 3.200, 2.800) + drop('bf', 17.200, 4.600, 2.400) + drop('bf', 8.800, 4.800, 2.400),
    // Sealed in a waterproof pouch.
    mail:
      '<path class="b" stroke-width="1.300" d="M9.500 5.500C9.500 2 14.500 2 14.500 5.500"/><rect class="a" x="4.500" y="5.500" width="15" height="16" rx="2.500"/>' +
      '<path class="a" stroke-width="1.400" d="M4.500 9h15"/><rect x="7.500" y="11.700" width="9" height="6.600" rx="1" stroke-width="1.600"/><path stroke-width="1.600" d="m8 12.500 4 2.900 4-2.900"/>' +
      drop('bf', 21.800, 12.500, 2.400),
    // The thirteenth of April.
    calendar: CALENDAR + dateNumber('13', 15.5, 1.1) + drop('bf', 18.300, 18, 2.600) + drop('bf', 5.700, 13.200, 2.200),
    // Dripping.
    chat: BUBBLE + drop('af', 8.800, 10, 3.800) + drop('bf', 12, 10, 3.800) + drop('af', 15.200, 10, 3.800) + drop('bf', 14.500, 19.300, 2.800) + drop('af', 18, 18.800, 2.200),
    // Soaked.
    trash:
      bin('a') + '<path class="b" stroke-width="1.600" d="M9.500 10v3M14 10v5"/><path class="b" stroke-width="1.400" d="M2.500 21.500c3 1 16 1 19 0"/>' +
      drop('af', 21, 11, 3) + drop('bf', 3, 12.500, 2.600),
    // A flowered shirt.
    folder:
      FOLDER + flower(8, 12, 1.3, 5, 0.85, 'cf', 'df', 0.6) + flower(13, 15.300, 1.3, 5, 0.85, 'df', 'cf', 0.6) + flower(16.600, 10.800, 1.100, 5, 0.75, 'cf', 'df', 0.5) +
      dots([[11.200, 10.400, 0.55, 'af'], [9.200, 16.300, 0.55, 'bf'], [17.300, 16, 0.55, 'af']]),
    // A sand pagoda with flags.
    image:
      FRAME + '<path class="cf" d="M6.300 19l1.400-3.200h8.600l1.400 3.200ZM8.700 15.300l1-2.600h4.600l1 2.600ZM10.500 12.200 12 9.400l1.500 2.800Z"/>' +
      '<path stroke-width="1.300" d="M12 9.400V6.200M8.300 12.700v-2.400M15.700 12.700v-2.400"/>' +
      '<path class="df" d="M12 6l2.800 1-2.800 1Z"/><path class="af" d="M8.300 10.100l-2 .7 2 .7Z"/><path class="df" d="M15.700 10.100l2 .7-2 .7Z"/>' + drop('bf', 17.600, 7.200, 2.600) + drop('af', 6, 7, 2.200),
  },
};
