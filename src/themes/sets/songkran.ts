import { BELL_CLAPPER, BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, DOOR, DROP, FOLDER, FRAME, HOME_SHELL, LENS, USER_SHELL, WHEELS, bin, dateNumber, dot, dots, flower, heartPath, polar, shape } from '../kit.js';
import type { Theme } from '../types.js';

const drop = (cls: string, x: number, y: number, size: number, rot = 0) => shape(DROP, cls, x, y, size, rot);
const wave = (y: number) => `M3 ${y}q2.25-2 4.5 0t4.5 0 4.5 0 4.5 0`;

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
      HOME_SHELL + DOOR + '<path class="c" stroke-width="1.1" d="M8 9.6c1.3 1.8 6.7 1.8 8 0"/>' +
      dots([[8.5, 10.3, 0.8, 'cf'], [10.2, 11, 0.8, 'df'], [12, 11.2, 0.8, 'cf'], [13.8, 11, 0.8, 'df'], [15.5, 10.3, 0.8, 'cf']]) +
      drop('af', 2.6, 15, 3) + drop('bf', 21.4, 14, 3) + drop('af', 20, 3.6, 3.4) + drop('bf', 4.4, 4, 2.8),
    // A bowl of scented water with a flower floating in it.
    search:
      LENS + '<circle class="b" cx="11" cy="11" r="4.7" stroke-width="1.2"/>' + flower(11, 11, 1.7, 5, 1.15, 'cf', 'df', 0.8) +
      '<path class="a" d="m20 20-4-4"/>' + drop('bf', 20.8, 13.6, 2.8),
    // Garlanded, and caught in the water fight.
    user:
      USER_SHELL +
      dots([[8.7, 15.4, 0.85, 'cf'], [9.5, 16.8, 0.85, 'df'], [10.6, 17.9, 0.85, 'cf'], [12, 18.3, 0.85, 'df'], [13.4, 17.9, 0.85, 'cf'], [14.5, 16.8, 0.85, 'df'], [15.3, 15.4, 0.85, 'cf']]) +
      drop('af', 19, 3.6, 3.6) + drop('bf', 4.4, 5, 3) + drop('bf', 20.8, 10, 2.6),
    // Rippling tracks, with droplets for knobs.
    settings: `<path d="${wave(6)}${wave(12)}${wave(18)}"/>` + drop('af', 15.5, 5.8, 6.8) + drop('bf', 8.5, 11.8, 6.8) + drop('af', 16, 17.8, 6.8),
    // A bell with water in it, splashing.
    bell:
      '<path class="bf" d="M7 13.8c1.7-1 3.3 1 5 0s3.3-1 5 0V17H7Z"/>' + BELL_SHELL + BELL_CLAPPER +
      drop('af', 3.2, 7.4, 3.4, -35) + drop('af', 20.8, 7.4, 3.4, 35) + drop('bf', 12, 2.2, 3),
    // A heart half full of water.
    heart:
      '<path class="bf" d="M6.6 13.4c1.8-1.2 3.6 1.2 5.4 0s3.6-1.2 5.4 0L12 18.7Z"/>' + `<path d="${heartPath(12, 20)}"/>` + drop('af', 12, 9.8, 3.8) + drop('bf', 20.2, 4, 2.8),
    // A frangipani for a star.
    star: frangipani(12, 12.4) + dot('cf', 12, 12.4, 2.3) + dot('df', 12, 12.4, 0.9),
    // A bucket of water in the trolley.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M9.6 10h6.4l-.5 4h-5.4Z"/><path class="a" stroke-width="1.6" d="M9 8h7.6l-.8 6.2h-6Z"/>' +
      '<path class="a" stroke-width="1.2" d="M9.5 8c.5-2.4 6-2.4 6.6 0"/>' + drop('af', 12.8, 3.2, 2.8) + drop('bf', 17.2, 4.6, 2.4) + drop('bf', 8.8, 4.8, 2.4),
    // Sealed in a waterproof pouch.
    mail:
      '<path class="b" stroke-width="1.3" d="M9.5 5.5C9.5 2 14.5 2 14.5 5.5"/><rect class="a" x="4.5" y="5.5" width="15" height="16" rx="2.5"/>' +
      '<path class="a" stroke-width="1.4" d="M4.5 9h15"/><rect x="7.5" y="11.7" width="9" height="6.6" rx="1" stroke-width="1.6"/><path stroke-width="1.6" d="m8 12.5 4 2.9 4-2.9"/>' +
      drop('bf', 21.8, 12.5, 2.4),
    // The thirteenth of April.
    calendar: CALENDAR + dateNumber('13', 15.5, 1.1) + drop('bf', 18.3, 18, 2.6) + drop('bf', 5.7, 13.2, 2.2),
    // Dripping.
    chat: BUBBLE + drop('af', 8.8, 10, 3.8) + drop('bf', 12, 10, 3.8) + drop('af', 15.2, 10, 3.8) + drop('bf', 14.5, 19.3, 2.8) + drop('af', 18, 18.8, 2.2),
    // Soaked.
    trash:
      bin('a') + '<path class="b" stroke-width="1.6" d="M9.5 10v3M14 10v5"/><path class="b" stroke-width="1.4" d="M2.5 21.5c3 1 16 1 19 0"/>' +
      drop('af', 21, 11, 3) + drop('bf', 3, 12.5, 2.6),
    // A flowered shirt.
    folder:
      FOLDER + flower(8, 12, 1.3, 5, 0.85, 'cf', 'df', 0.6) + flower(13, 15.3, 1.3, 5, 0.85, 'df', 'cf', 0.6) + flower(16.6, 10.8, 1.1, 5, 0.75, 'cf', 'df', 0.5) +
      dots([[11.2, 10.4, 0.55, 'af'], [9.2, 16.3, 0.55, 'bf'], [17.3, 16, 0.55, 'af']]),
    // A sand pagoda with flags.
    image:
      FRAME + '<path class="cf" d="M6.3 19l1.4-3.2h8.6l1.4 3.2ZM8.7 15.3l1-2.6h4.6l1 2.6ZM10.5 12.2 12 9.4l1.5 2.8Z"/>' +
      '<path stroke-width="1.3" d="M12 9.4V6.2M8.3 12.7v-2.4M15.7 12.7v-2.4"/>' +
      '<path class="df" d="M12 6l2.8 1-2.8 1Z"/><path class="af" d="M8.3 10.1l-2 .7 2 .7Z"/><path class="df" d="M15.7 10.1l2 .7-2 .7Z"/>' + drop('bf', 17.6, 7.2, 2.6) + drop('af', 6, 7, 2.2),
    // ── the second ten ──
    // Three waves.
    menu: `<path d="${wave(7)}${wave(13)}${wave(19)}"/>` + drop('af', 16.5, 9.8, 3.2) + drop('bf', 7.5, 15.8, 3.2),
    // A splash, thrown in four directions.
    close: '<path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>' + drop('af', 5.4, 5.4, 5.4, 135) + drop('bf', 18.6, 5.4, 5.4, -135) + drop('af', 18.6, 18.6, 5.4, -45) + drop('bf', 5.4, 18.6, 5.4, 45),
    // A tick with a frangipani.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + flower(6.6, 6.6, 2, 5, 1.5, 'df', 'cf', 1.1),
    // Water in every direction.
    plus: '<path d="M12 6v12M6 12h12"/>' + drop('bf', 7.2, 7.2, 4.8, 135) + drop('af', 16.8, 7.2, 4.8, -135) + drop('bf', 16.8, 16.8, 4.8, -45) + drop('af', 7.2, 16.8, 4.8, 45),
    // A jet of water.
    arrow: '<path class="a" stroke-dasharray="2.6 3" d="M3.5 12h12"/><path d="M17.5 12H20M14.5 6.5 20 12l-5.5 5.5"/>' + dots([[6, 8.4, 0.9, 'bf'], [10.5, 15.6, 0.9, 'bf'], [3.5, 15.2, 0.7, 'bf']]),
    // Straight into the water.
    download: `<path d="M12 3v10.5M7.5 9l4.5 4.5L16.5 9"/><path class="a" d="${wave(20)}"/>` + drop('bf', 5.5, 15, 3.4) + drop('bf', 18.5, 15, 3.4),
    // Pass the water on.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + drop('af', 18, 5.2, 8) + drop('bf', 6, 11.7, 8) + drop('af', 18, 18.2, 8),
    // Waterproof, luckily.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11M12 15v2"/>' + drop('af', 3.8, 5.4, 4.6) + drop('bf', 20, 4.4, 3.8) + drop('af', 20.6, 9.4, 3),
    // The clock is filling up.
    clock: '<path class="bf" d="M4.2 14q1.95-1.6 3.9 0t3.9 0 3.9 0 3.9 0A8.05 8.05 0 0 1 4.2 14Z"/><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    // Where you will get soaked.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + drop('af', 12, 10, 7.8),
    // ── end ──
  },
};
