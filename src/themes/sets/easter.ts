import { CALENDAR, CART_OPEN, EGG, ENVELOPE, FRAME, USER_LOW, WHEELS, bin, bow, dot, dots, heartPath, mirror, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const chick = (x: number, y: number, r: number) =>
  dot('bf', x, y, r) + dot('kf', x - r * 0.37, y - r * 0.2, 0.36) + dot('kf', x + r * 0.37, y - r * 0.2, 0.36) +
  `<path class="ef" d="M${x - 0.55} ${+(y + r * 0.15).toFixed(2)}h1.100l-.55.9Z"/>`;
const wing =
  '<path class="bf" transform="translate(1.100 -4.600)" d="M6.200 17.600C4.800 15 3.200 12.400 1.200 10.400c-.3 1.600 0 2.800.7 3.800-.5.2-.9.6-1 1.200.9.2 1.500.7 1.900 1.300-.3.4-.4.9-.3 1.400 1.300.3 2.600.2 3.700-.5Z"/>';
const eggTop = (x: number, cls: string) => `<path class="${cls}" d="M${+(x - 1.7).toFixed(2)} 6c0-1.900.7-3.400 1.700-3.400s1.700 1.500 1.700 3.400Z"/>`;
const shell = (cls: string, t: string) => `<path class="${cls}" transform="${t}" d="M-2.200 0l1.100 1 1.100-1 1.100 1 1.100-1c0 2-1 3.200-2.200 3.200S-2.200 2-2.200 0Z"/>`;

export const easter: Theme = {
  id: 'easter',
  name: 'Easter',
  colors: ['#9b7fe0', '#ffb703', '#f497b6', '#57b36a', '#f08a24'],
  icons: {
    // A nesting box, with a chick looking out.
    home:
      '<path class="a" d="M3 10.500 12 3l9 7.500"/><path d="M5 9v11h14V9"/>' + chick(12, 13.4, 2.1) + '<circle cx="12" cy="13" r="2.900"/>' +
      '<path d="M12 17.500v.010"/>',
    // The egg hunt: an egg in the grass, and a carrot for a handle.
    search:
      shape(EGG, 'cf', 11, 10.4, 8) + '<path class="a" stroke-width="1.200" d="m8.500 10.800 1.200-1.200 1.300 1.200 1.300-1.200 1.200 1.200"/>' +
      '<path class="d" stroke-width="1.200" d="m6.600 15 .7-2 .8 2 .8-2.600.8 2.600.8-2 .8 2 .8-2.600.8 2.600.8-2 .7 2"/>' +
      '<circle cx="11" cy="11" r="7"/><path class="ef" d="M15.900 15.900 21.700 19.500 19.500 21.700Z"/><circle class="ef" cx="20.600" cy="20.600" r="1.550"/>' +
      '<path class="d" stroke-width="1.300" d="m21.400 21.400 1.600.3M21.400 21.400l.3 1.600M21.400 21.400l1.300 1.300"/>',
    // Bunny ears.
    user:
      USER_LOW + '<path stroke-width="1.700" d="M10.400 7.600C9.200 5.400 9 2.800 10 1.600c1.200.8 1.800 3 1.400 5.600M13.600 7.600c1.200-2.200 1.400-4.800.4-6-1.200.8-1.800 3-1.400 5.600"/>' +
      '<path class="c" stroke-width="1.300" d="M10.400 3.800v2.200M13.600 3.800v2.200"/>',
    // Painted eggs for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + shape(EGG, 'af', 15.5, 5.900, 6.400) + shape(EGG, 'bf', 8.500, 11.900, 6.400) + shape(EGG, 'cf', 16, 17.900, 6.400) +
      dots([[15.5, 6.4, 0.7, 'bf'], [8.5, 12.4, 0.7, 'cf'], [16, 18.4, 0.7, 'af']]),
    // The Easter bells fly back on wings.
    bell:
      '<path d="M7.500 16v-4.500a4.500 4.500 0 0 1 9 0V16l1.500 2H6Z"/><path d="M10.500 21h3"/>' + wing + mirror(wing) + bow('cf', 12, 6.4, 2.800, 'af'),
    // A chick hatching out of the heart.
    heart:
      chick(12, 10.300, 2) + `<path d="${heartPath(12, 20)}"/>` +
      '<path class="a" stroke-width="1.500" d="m5.600 13.600 2.200-1.900 2.100 1.900 2.100-1.900 2.100 1.900 2.100-1.900 2.200 1.900"/>' + dots([[9.400, 15.800, 0.8, 'cf'], [12, 17.200, 0.8, 'cf'], [14.600, 15.800, 0.8, 'cf']]),
    // A star hatching from its shell.
    star:
      `<path d="${starPath(12, 10.300, 7)}"/>` +
      '<path class="cf" d="m5.500 15.600 1.800 1.800 1.600-1.800 1.600 1.800 1.500-1.800 1.500 1.800 1.600-1.800 1.600 1.800 1.800-1.800c0 3.800-2.800 6.300-6.500 6.300s-6.500-2.500-6.500-6.300Z"/>' +
      '<path class="a" stroke-width="1.300" d="M8.500 19.400h7"/>',
    // The trolley is an Easter basket.
    cart:
      shape(EGG, 'af', 10, 11.500, 5.400) + shape(EGG, 'bf', 14.600, 11.500, 5.400) + shape(EGG, 'cf', 12.300, 8.200, 5.400) +
      '<path stroke-width="1.500" d="M7.300 7.800C8 3.300 17.800 3.300 19 7.800"/>' + CART_OPEN + WHEELS,
    // The envelope is a rabbit.
    mail:
      '<path stroke-width="1.700" d="M9.500 4.800C8.500 3.100 8.600 1.400 9.600.8c1 .9 1.300 2.500.9 4M14.500 4.800c1-1.700.9-3.400-.1-4-1 .9-1.300 2.500-.9 4"/>' +
      '<path class="c" stroke-width="1.200" d="M9.700 2.500v1.500M14.300 2.500v1.500"/>' + ENVELOPE + dots([[9.600, 8.400, 0.75, 'kf'], [14.400, 8.400, 0.75, 'kf'], [12, 13, 1.200, 'cf']]) +
      '<path stroke-width="1.100" d="m8.300 14.600-2.500.5M15.700 14.600l2.500.5"/>',
    // The week runs up to Easter Sunday.
    calendar:
      CALENDAR + [0, 1, 2, 3, 4, 5].map((i) => dot('kf', 4.9 + i * 1.75, 15.6, 0.65)).join('') + shape(EGG, 'af', 16.800, 15.400, 6.400) +
      '<path class="b" stroke-width="1.100" d="m15.200 15.900 .8-.8.8.8.8-.8.8.8"/>',
    // An egg-shaped speech bubble.
    chat:
      `<path stroke-width="1.330" transform="translate(3 2.400) scale(1.500)" d="${EGG}"/><path d="M7.600 17.600 5 21.500l4.800-2.200"/>` +
      '<path class="a" stroke-width="1.500" d="m5.800 11.700 2.100-1.800 2 1.800 2.100-1.800 2.100 1.800 2-1.800 2.100 1.800"/>' +
      dots([[9, 14.800, 0.9, 'cf'], [12, 15.600, 0.9, 'cf'], [15, 14.800, 0.9, 'cf'], [10.400, 7, 0.8, 'bf'], [13.600, 7, 0.8, 'bf']]),
    // Eggshells.
    trash: bin('c') + shell('af', 'translate(10 11.400) rotate(-15) scale(1.200)') + shell('bf', 'translate(14 16.600) rotate(165) scale(1.100)'),
    // Eggs tucked in the folder.
    folder:
      eggTop(12.9, 'cf') + eggTop(15.8, 'bf') + eggTop(18.7, 'af') +
      '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>' +
      '<path class="c" stroke-width="1.500" d="m5.500 13.800 1.800-1.800 1.900 1.800 1.800-1.800 1.900 1.800 1.800-1.800 1.900 1.800 1.900-1.800"/>',
    // A rabbit behind the hill, and eggs in the grass.
    image:
      dot('cf', 9.200, 12.800, 1.900) + '<path class="c" stroke-width="1.500" d="M8.400 11.200c-.6-1.500-.6-3 0-4M10 11.200c.6-1.500.6-3 0-4"/>' +
      '<path class="df" d="M4 19v-2.500c3-2.500 6-3 9-2 2.500.8 5 .5 7-.8V19Z"/>' + shape(EGG, 'af', 14.300, 16.900, 3) + shape(EGG, 'bf', 17.300, 17.300, 2.600) +
      dot('bf', 16.600, 8, 1.700) + FRAME,
  },
};
