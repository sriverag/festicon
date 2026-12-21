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
    // ── the second ten ──
    // An egg hidden behind every line.
    menu: shape(EGG, 'cf', 7.5, 5, 5.8) + shape(EGG, 'bf', 15.5, 11, 5.8) + shape(EGG, 'af', 10.5, 17, 5.8) + '<path d="M4 7h16M4 13h16M4 19h16"/>',
    // Two carrots, crossed.
    close: (() => {
      const carrot = '<path class="ef" d="M10.300 6.800h3.400L12.600 21h-1.200Z"/><path class="d" stroke-width="1.600" d="M12 6.500V3.200M10.800 6 9.600 3.800M13.200 6l1.200-2.200"/>';
      return `<g transform="rotate(45 12 12)">${carrot}</g><g transform="rotate(-45 12 12)">${carrot}</g>`;
    })(),
    // Found one in the grass.
    check:
      shape(EGG, 'cf', 16.8, 17.4, 6.6, 15) + '<path d="m4.500 11.500 5 5L19.500 6"/>' +
      '<path class="d" stroke-width="1.600" d="M4 21.500l1-2.500M7 21.500v-2.800M10 21.500l-1-2.500M13 21.500l1-2.500M16 21.500v-2.200M19.500 21.500l.8-2.500"/>',
    // A hot cross bun.
    plus: '<circle class="e" cx="12" cy="12" r="9"/><path d="M12 5.500v13M5.500 12h13"/>' + dots([[8.6, 8.6, 0.9, 'af'], [15.400, 15.400, 0.9, 'af'], [15.400, 8.6, 0.9, 'cf'], [8.6, 15.400, 0.9, 'cf']]),
    // The arrow hops.
    arrow: '<path d="M3.500 14q2.200-6.500 4.400 0 2.200-6.500 4.400 0H20M14.500 8.500 20 14l-5.500 5.500"/>' + dots([[5.7, 17.200, 1, 'cf'], [10.100, 17.200, 1, 'cf']]),
    // Into the basket.
    download: '<path d="M12 2.500v7M8.500 6.300l3.500 3.500 3.500-3.500"/><path d="M4 13.500h16l-2 8H6Z"/><path class="e" stroke-width="1.300" d="M5.200 17.400h13.600M9.200 13.500l.6 8M14.800 13.500l-.6 8"/>',
    // Three chicks.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + chick(18, 5.5, 3) + chick(6, 12, 3) + chick(18, 18.5, 3),
    // A padlock painted like an egg.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/><path class="c" stroke-width="1.500" d="M6.800 16.800l1.700-1.700 1.800 1.700 1.700-1.700 1.700 1.700 1.800-1.700 1.700 1.700"/>' +
      dots([[8.5, 13.300, 0.8, 'bf'], [12, 13.300, 0.8, 'af'], [15.500, 13.300, 0.8, 'bf'], [10.200, 19, 0.8, 'af'], [13.800, 19, 0.8, 'af']]),
    // An egg timer.
    clock: `<path transform="translate(1.500 1.200) scale(1.750)" stroke-width="1.143" d="${EGG}"/><path class="a" d="M12 10v4l2.800 1.600"/>`,
    // Where the bunny went.
    location:
      '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' +
      '<ellipse class="cf" cx="10.600" cy="7.800" rx=".95" ry="2.300" transform="rotate(-12 10.600 7.800)"/><ellipse class="cf" cx="13.400" cy="7.800" rx=".95" ry="2.300" transform="rotate(12 13.400 7.800)"/>' +
      dot('cf', 12, 11.6, 2.4) + dot('kf', 11.1, 11.3, 0.4) + dot('kf', 12.9, 11.3, 0.4),
    // ── end ──
  },
};
