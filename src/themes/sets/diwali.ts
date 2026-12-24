import { BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, dot, dots, flame, flower, heartPath, polar, rays, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** A diya: an oil lamp, with its bowl's rim at (x, y). */
const diya = (x: number, y: number, s = 1) =>
  `<path class="af" transform="translate(${x} ${y}) scale(${s})" d="M-3.2 0h6.4c-.2 1.9-1.5 3-3.2 3S-3 1.9-3.2 0Z"/>` + flame('bf', x, y - 0.2 * s, 3 * s);
const rocket = (x: number, rot: number, cls: string, top = 7) =>
  `<g transform="rotate(${rot} ${x} 14)"><path stroke-width="1.2" d="M${x} 14V${top}"/><path class="${cls}" d="M${x - 1.1} ${top + 1.6}V${top - 2}l1.1-1.8 1.1 1.8v3.6Z"/></g>`;

export const diwali: Theme = {
  id: 'diwali',
  name: 'Diwali',
  colors: ['#e85d04', '#ffb703', '#c2255c', '#7b2cbf'],
  icons: {
    // A garland over the door and a lamp either side of it.
    home:
      HOME_SHELL + '<path d="M10 20v-5.5h4V20"/><path class="c" stroke-width="1.3" d="M8.5 12.4c.9 1.3 2.6 1.3 3.5 0 .9 1.3 2.6 1.3 3.5 0"/>' +
      dots([[8.5, 12.3, 0.8, 'bf'], [12, 12.3, 0.8, 'bf'], [15.5, 12.3, 0.8, 'bf']]) + diya(7.3, 17.6, 0.55) + diya(16.7, 17.6, 0.55),
    // A rangoli in the lens, and a lit sparkler for a handle.
    search:
      LENS + flower(11, 11, 3.7, 8, 1.2, 'cf') + flower(11, 11, 1.7, 6, 0.9, 'af', 'bf', 0.9) +
      '<path stroke-width="1.5" d="m16 16 3.2 3.2"/>' + `<path class="b" stroke-width="1.3" d="${rays(20.4, 20.4, 1, 2.7, [0, 45, 90, 135, 180, 225, 270, 315])}"/>` + dot('af', 20.4, 20.4, 0.8),
    // Holding a lamp.
    user: USER_SHELL + diya(12, 18.4, 0.8),
    // The cog is a chakri, the spinning firework.
    settings:
      [0, 45, 90, 135, 180, 225, 270, 315]
        .map((deg, i) => {
          const p = (r: number, a: number) => polar(12, 12, r, a).join(' ');
          return `<path class="${'abc'[i % 3]}" stroke-width="1.7" d="M${p(4.8, deg)}Q${p(7.4, deg + 6)} ${p(9, deg + 30)}"/>`;
        })
        .join('') + '<circle cx="12" cy="12" r="2.8"/>' + dot('bf', 12, 12, 1),
    // A brass temple bell on its ring.
    bell:
      BELL_SHELL + '<path class="b" stroke-width="1.4" d="M12 5V3.7"/><circle class="b" cx="12" cy="2.4" r="1.3" stroke-width="1.4"/>' +
      '<path class="b" stroke-width="1.6" d="M7 13.8h10"/>' + dots([[9, 10.8, 0.75, 'cf'], [12, 10.8, 0.75, 'cf'], [15, 10.8, 0.75, 'cf'], [12, 21, 1.5, 'cf']]) +
      '<path stroke-width="1.4" d="M12 18v1.6"/><path class="a" stroke-width="1.6" d="M2.6 8.2c.4-1.7 1.3-3.2 2.5-4.3M21.4 8.2c-.4-1.7-1.3-3.2-2.5-4.3"/>',
    // The lamp's flame is a heart.
    heart:
      `<path d="${heartPath(12, 13.4, 0.62)}"/>` + flame('bf', 12, 11.4, 3.8) + '<path stroke-width="1.3" d="M12 13.4V15"/>' +
      '<path class="af" d="M4.5 15h15c-.5 3.8-3.4 6-7.5 6s-7-2.2-7.5-6Z"/>',
    // A kandil: the star-shaped paper lantern, with its streamers.
    star:
      '<path class="c" stroke-width="1.6" d="M7.8 16.4v5.2M16.2 16.4v5.2"/><path class="b" stroke-width="1.6" d="M10 15v5M14 15v5"/><path class="a" stroke-width="1.6" d="M12 13.8v8.4"/>' +
      `<path d="${starPath(12, 9.6, 7.6)}"/><path class="bf" d="${starPath(12, 9.8, 3.2)}"/>` + '<path class="c" stroke-width="1.3" d="M12 2V.8"/>',
    // Stocking up on rockets.
    cart: rocket(10, -14, 'cf') + rocket(12.8, 3, 'af', 5.6) + rocket(15.4, 17, 'df') + CART_OPEN + WHEELS + dots([[8, 2.6, 0.6, 'bf'], [17.8, 2.8, 0.6, 'bf']]),
    // Sealed with a rangoli.
    mail: ENVELOPE + flower(12, 13, 2.7, 8, 1.05, 'cf') + flower(12, 13, 1.2, 6, 0.7, 'af', 'bf', 0.8),
    // Five days of lights, the third the brightest.
    calendar:
      CALENDAR + flame('af', 5.9, 18.4, 2.6) + flame('af', 8.9, 18.4, 3.2) + flame('bf', 12, 18.4, 5) + flame('af', 15.1, 18.4, 3.2) + flame('af', 18.1, 18.4, 2.6) +
      '<path class="c" stroke-width="1.3" d="M5 19h14"/>',
    // Three little flames.
    chat: BUBBLE + flame('af', 8.8, 12.2, 4.6) + flame('bf', 12, 12.2, 4.6) + flame('af', 15.2, 12.2, 4.6),
    // Spent rocket sticks, the morning after.
    trash:
      '<path stroke-width="1.3" d="M10 8 8.5 2.5M13 8l.5-6M15.5 8l2-4.8"/><path class="c" stroke-width="2" stroke-linecap="butt" d="M13.5 2v1.8"/>' +
      '<path class="d" stroke-width="2" stroke-linecap="butt" d="m8.5 2.5.5 1.8"/><path d="M4.5 8.5h15M6 8.5l1 11.5h10l1-11.5"/>',
    // A box of sweets.
    folder:
      FOLDER + [8.2, 12, 15.8].map((x) => dot('bf', x, 11.4, 1.6) + dot('af', x, 11.4, 0.6)).join('') +
      '<rect class="cf" x="6.8" y="14.2" width="2.8" height="2.8" rx=".5"/><rect class="af" x="10.6" y="14.2" width="2.8" height="2.8" rx=".5"/><rect class="df" x="14.4" y="14.2" width="2.8" height="2.8" rx=".5"/>',
    // An anar, the fountain firework, with lamps either side.
    image:
      FRAME + '<path class="cf" d="M10.6 19l1.4-3 1.4 3Z"/><path class="b" stroke-width="1.3" d="M12 15.5V8.2"/>' +
      '<path class="a" stroke-width="1.3" d="M12 15.5c-.5-3-2-5-4.5-5.8M12 15.5c.5-3 2-5 4.5-5.8"/><path class="c" stroke-width="1.3" d="M12 15.5c-1-2-3-3-5.5-2.8M12 15.5c1-2 3-3 5.5-2.8"/>' +
      dots([[12, 7.3, 0.7, 'bf'], [7.1, 9.4, 0.7, 'bf'], [16.9, 9.4, 0.7, 'bf'], [5.9, 12.6, 0.7, 'bf'], [18.1, 12.6, 0.7, 'bf']]) + diya(6.2, 17.4, 0.42) + diya(17.8, 17.4, 0.42),
    // ── the second ten ──
    // A lamp on every step.
    menu: '<path d="M4 8h16M4 14h16M4 20h16"/>' + diya(7, 4.9, 0.7) + diya(12.5, 10.9, 0.7) + diya(17, 16.9, 0.7),
    // A rangoli drawn around the X.
    close:
      '<path class="b" stroke-width="1.4" d="M6 6Q12 9.5 18 6 14.5 12 18 18 12 14.5 6 18 9.5 12 6 6Z"/><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>' +
      dots([[12, 4.6, 1.2, 'cf'], [19.4, 12, 1.2, 'cf'], [12, 19.4, 1.2, 'cf'], [4.6, 12, 1.2, 'cf']]),
    // The last lamp, lit.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + diya(6.6, 6.6, 1),
    // One more lamp.
    plus: '<path d="M12 5v14M5 12h14"/>' + diya(17.9, 6.4, 1.1),
    // A sparkler, lit at the tip.
    arrow: `<path d="M3.5 12h13M11.5 6.5 17 12l-5.5 5.5"/><path class="b" stroke-width="1.5" d="${rays(17, 12, 2.6, 5.2, [40, 65, 90, 115, 140])}"/>`,
    // Oil for the lamp.
    download: '<path d="M12 2.5V10M8.5 6.8l3.5 3.5 3.5-3.5"/><path class="af" d="M4 14.5h16c-.5 4-3.7 7-8 7s-7.5-3-8-7Z"/><path d="M4 14.5h16"/>' + flame('bf', 19.4, 13.3, 3.6),
    // A box of laddoos, shared out.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' +
      dots([[18, 5.5, 3, 'bf'], [6, 12, 3, 'bf'], [18, 18.5, 3, 'bf'], [18, 5.5, 0.9, 'cf'], [6, 12, 0.9, 'cf'], [18, 18.5, 0.9, 'cf']]),
    // A rangoli flower for a keyhole.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + flower(12, 16, 2, 8, 1.15, 'cf', 'bf', 1.1),
    // A lamp that keeps the hour.
    clock: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.8 1.6"/>' + flame('bf', 12, 5.4, 4.6) + dots([[17.2, 13.5, 0.9, 'cf'], [12, 18.7, 0.9, 'cf'], [6.8, 13.5, 0.9, 'cf']]),
    // Where the lamps are.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + diya(12, 10.6, 1.05),
    // ── end ──
  },
};
