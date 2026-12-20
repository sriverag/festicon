import { BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, dot, dots, flame, flower, heartPath, polar, rays, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** A diya: an oil lamp, with its bowl's rim at (x, y). */
const diya = (x: number, y: number, s = 1) =>
  `<path class="af" transform="translate(${x} ${y}) scale(${s})" d="M-3.200 0h6.400c-.2 1.900-1.500 3-3.200 3S-3 1.900-3.200 0Z"/>` + flame('bf', x, y - 0.2 * s, 3 * s);
const rocket = (x: number, rot: number, cls: string, top = 7) =>
  `<g transform="rotate(${rot} ${x} 14)"><path stroke-width="1.200" d="M${x} 14V${top}"/><path class="${cls}" d="M${x - 1.1} ${top + 1.6}V${top - 2}l1.100-1.800 1.100 1.800v3.600Z"/></g>`;

export const diwali: Theme = {
  id: 'diwali',
  name: 'Diwali',
  colors: ['#e85d04', '#ffb703', '#c2255c', '#7b2cbf'],
  icons: {
    // A garland over the door and a lamp either side of it.
    home:
      HOME_SHELL + '<path d="M10 20v-5.500h4V20"/><path class="c" stroke-width="1.300" d="M8.500 12.400c.9 1.300 2.600 1.300 3.500 0 .9 1.300 2.600 1.300 3.500 0"/>' +
      dots([[8.500, 12.300, 0.8, 'bf'], [12, 12.300, 0.8, 'bf'], [15.500, 12.300, 0.8, 'bf']]) + diya(7.300, 17.600, 0.55) + diya(16.700, 17.600, 0.55),
    // A rangoli in the lens, and a lit sparkler for a handle.
    search:
      LENS + flower(11, 11, 3.7, 8, 1.2, 'cf') + flower(11, 11, 1.7, 6, 0.9, 'af', 'bf', 0.9) +
      '<path stroke-width="1.500" d="m16 16 3.200 3.200"/>' + `<path class="b" stroke-width="1.300" d="${rays(20.4, 20.4, 1, 2.7, [0, 45, 90, 135, 180, 225, 270, 315])}"/>` + dot('af', 20.400, 20.400, 0.8),
    // Holding a lamp.
    user: USER_SHELL + diya(12, 18.400, 0.8),
    // The cog is a chakri, the spinning firework.
    settings:
      [0, 45, 90, 135, 180, 225, 270, 315]
        .map((deg, i) => {
          const p = (r: number, a: number) => polar(12, 12, r, a).join(' ');
          return `<path class="${'abc'[i % 3]}" stroke-width="1.700" d="M${p(4.8, deg)}Q${p(7.4, deg + 6)} ${p(9, deg + 30)}"/>`;
        })
        .join('') + '<circle cx="12" cy="12" r="2.800"/>' + dot('bf', 12, 12, 1),
    // A brass temple bell on its ring.
    bell:
      BELL_SHELL + '<path class="b" stroke-width="1.400" d="M12 5V3.700"/><circle class="b" cx="12" cy="2.400" r="1.300" stroke-width="1.400"/>' +
      '<path class="b" stroke-width="1.600" d="M7 13.800h10"/>' + dots([[9, 10.800, 0.75, 'cf'], [12, 10.800, 0.75, 'cf'], [15, 10.800, 0.75, 'cf'], [12, 21, 1.500, 'cf']]) +
      '<path stroke-width="1.400" d="M12 18v1.600"/><path class="a" stroke-width="1.600" d="M2.600 8.200c.4-1.700 1.300-3.200 2.500-4.300M21.400 8.200c-.4-1.700-1.300-3.200-2.500-4.300"/>',
    // The lamp's flame is a heart.
    heart:
      `<path d="${heartPath(12, 13.400, 0.62)}"/>` + flame('bf', 12, 11.400, 3.800) + '<path stroke-width="1.300" d="M12 13.400V15"/>' +
      '<path class="af" d="M4.500 15h15c-.5 3.800-3.400 6-7.500 6s-7-2.200-7.500-6Z"/>',
    // A kandil: the star-shaped paper lantern, with its streamers.
    star:
      '<path class="c" stroke-width="1.600" d="M7.800 16.400v5.200M16.200 16.400v5.200"/><path class="b" stroke-width="1.600" d="M10 15v5M14 15v5"/><path class="a" stroke-width="1.600" d="M12 13.800v8.400"/>' +
      `<path d="${starPath(12, 9.6, 7.600)}"/><path class="bf" d="${starPath(12, 9.800, 3.200)}"/>` + '<path class="c" stroke-width="1.300" d="M12 2V.8"/>',
    // Stocking up on rockets.
    cart: rocket(10, -14, 'cf') + rocket(12.800, 3, 'af', 5.600) + rocket(15.400, 17, 'df') + CART_OPEN + WHEELS + dots([[8, 2.600, 0.6, 'bf'], [17.800, 2.800, 0.6, 'bf']]),
    // Sealed with a rangoli.
    mail: ENVELOPE + flower(12, 13, 2.700, 8, 1.050, 'cf') + flower(12, 13, 1.200, 6, 0.7, 'af', 'bf', 0.8),
    // Five days of lights, the third the brightest.
    calendar:
      CALENDAR + flame('af', 5.900, 18.400, 2.600) + flame('af', 8.900, 18.400, 3.200) + flame('bf', 12, 18.400, 5) + flame('af', 15.100, 18.400, 3.200) + flame('af', 18.100, 18.400, 2.600) +
      '<path class="c" stroke-width="1.300" d="M5 19h14"/>',
    // Three little flames.
    chat: BUBBLE + flame('af', 8.800, 12.200, 4.600) + flame('bf', 12, 12.200, 4.600) + flame('af', 15.200, 12.200, 4.600),
    // Spent rocket sticks, the morning after.
    trash:
      '<path stroke-width="1.300" d="M10 8 8.500 2.500M13 8l.5-6M15.500 8l2-4.800"/><path class="c" stroke-width="2" stroke-linecap="butt" d="M13.500 2v1.800"/>' +
      '<path class="d" stroke-width="2" stroke-linecap="butt" d="m8.500 2.500.5 1.800"/><path d="M4.500 8.500h15M6 8.500l1 11.500h10l1-11.500"/>',
    // A box of sweets.
    folder:
      FOLDER + [8.2, 12, 15.8].map((x) => dot('bf', x, 11.400, 1.600) + dot('af', x, 11.400, 0.6)).join('') +
      '<rect class="cf" x="6.800" y="14.200" width="2.800" height="2.800" rx=".5"/><rect class="af" x="10.600" y="14.200" width="2.800" height="2.800" rx=".5"/><rect class="df" x="14.400" y="14.200" width="2.800" height="2.800" rx=".5"/>',
    // An anar, the fountain firework, with lamps either side.
    image:
      FRAME + '<path class="cf" d="M10.600 19l1.400-3 1.400 3Z"/><path class="b" stroke-width="1.300" d="M12 15.500V8.200"/>' +
      '<path class="a" stroke-width="1.300" d="M12 15.500c-.5-3-2-5-4.500-5.800M12 15.500c.5-3 2-5 4.500-5.800"/><path class="c" stroke-width="1.300" d="M12 15.500c-1-2-3-3-5.500-2.800M12 15.500c1-2 3-3 5.500-2.800"/>' +
      dots([[12, 7.300, 0.7, 'bf'], [7.100, 9.400, 0.7, 'bf'], [16.900, 9.400, 0.7, 'bf'], [5.900, 12.600, 0.7, 'bf'], [18.100, 12.600, 0.7, 'bf']]) + diya(6.200, 17.400, 0.42) + diya(17.800, 17.400, 0.42),
  },
};
