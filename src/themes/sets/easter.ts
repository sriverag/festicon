import { CALENDAR, CART_OPEN, EGG, ENVELOPE, FRAME, USER_LOW, WHEELS, bin, bow, dot, dots, heartPath, mirror, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const chick = (x: number, y: number, r: number) =>
  dot('bf', x, y, r) + dot('kf', x - r * 0.37, y - r * 0.2, 0.36) + dot('kf', x + r * 0.37, y - r * 0.2, 0.36) +
  `<path class="ef" d="M${x - 0.55} ${+(y + r * 0.15).toFixed(2)}h1.1l-.55.9Z"/>`;
const wing =
  '<path class="bf" transform="translate(1.1 -4.6)" d="M6.2 17.6C4.8 15 3.2 12.4 1.2 10.4c-.3 1.6 0 2.8.7 3.8-.5.2-.9.6-1 1.2.9.2 1.5.7 1.9 1.3-.3.4-.4.9-.3 1.4 1.3.3 2.6.2 3.7-.5Z"/>';
const eggTop = (x: number, cls: string) => `<path class="${cls}" d="M${+(x - 1.7).toFixed(2)} 6c0-1.9.7-3.4 1.7-3.4s1.7 1.5 1.7 3.4Z"/>`;
const shell = (cls: string, t: string) => `<path class="${cls}" transform="${t}" d="M-2.2 0l1.1 1 1.1-1 1.1 1 1.1-1c0 2-1 3.2-2.2 3.2S-2.2 2-2.2 0Z"/>`;

export const easter: Theme = {
  id: 'easter',
  name: 'Easter',
  colors: ['#9b7fe0', '#ffb703', '#f497b6', '#57b36a', '#f08a24'],
  icons: {
    // A nesting box, with a chick looking out.
    home:
      '<path class="a" d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/>' + chick(12, 13.4, 2.1) + '<circle cx="12" cy="13" r="2.9"/>' +
      '<path d="M12 17.5v.01"/>',
    // The egg hunt: an egg in the grass, and a carrot for a handle.
    search:
      shape(EGG, 'cf', 11, 10.4, 8) + '<path class="a" stroke-width="1.2" d="m8.5 10.8 1.2-1.2 1.3 1.2 1.3-1.2 1.2 1.2"/>' +
      '<path class="d" stroke-width="1.2" d="m6.6 15 .7-2 .8 2 .8-2.6.8 2.6.8-2 .8 2 .8-2.6.8 2.6.8-2 .7 2"/>' +
      '<circle cx="11" cy="11" r="7"/><path class="ef" d="M15.9 15.9 21.7 19.5 19.5 21.7Z"/><circle class="ef" cx="20.6" cy="20.6" r="1.55"/>' +
      '<path class="d" stroke-width="1.3" d="m21.4 21.4 1.6.3M21.4 21.4l.3 1.6M21.4 21.4l1.3 1.3"/>',
    // Bunny ears.
    user:
      USER_LOW + '<path stroke-width="1.7" d="M10.4 7.6C9.2 5.4 9 2.8 10 1.6c1.2.8 1.8 3 1.4 5.6M13.6 7.6c1.2-2.2 1.4-4.8.4-6-1.2.8-1.8 3-1.4 5.6"/>' +
      '<path class="c" stroke-width="1.3" d="M10.4 3.8v2.2M13.6 3.8v2.2"/>',
    // Painted eggs for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + shape(EGG, 'af', 15.5, 5.9, 6.4) + shape(EGG, 'bf', 8.5, 11.9, 6.4) + shape(EGG, 'cf', 16, 17.9, 6.4) +
      dots([[15.5, 6.4, 0.7, 'bf'], [8.5, 12.4, 0.7, 'cf'], [16, 18.4, 0.7, 'af']]),
    // The Easter bells fly back on wings.
    bell:
      '<path d="M7.5 16v-4.5a4.5 4.5 0 0 1 9 0V16l1.5 2H6Z"/><path d="M10.5 21h3"/>' + wing + mirror(wing) + bow('cf', 12, 6.4, 2.8, 'af'),
    // A chick hatching out of the heart.
    heart:
      chick(12, 10.3, 2) + `<path d="${heartPath(12, 20)}"/>` +
      '<path class="a" stroke-width="1.5" d="m5.6 13.6 2.2-1.9 2.1 1.9 2.1-1.9 2.1 1.9 2.1-1.9 2.2 1.9"/>' + dots([[9.4, 15.8, 0.8, 'cf'], [12, 17.2, 0.8, 'cf'], [14.6, 15.8, 0.8, 'cf']]),
    // A star hatching from its shell.
    star:
      `<path d="${starPath(12, 10.3, 7)}"/>` +
      '<path class="cf" d="m5.5 15.6 1.8 1.8 1.6-1.8 1.6 1.8 1.5-1.8 1.5 1.8 1.6-1.8 1.6 1.8 1.8-1.8c0 3.8-2.8 6.3-6.5 6.3s-6.5-2.5-6.5-6.3Z"/>' +
      '<path class="a" stroke-width="1.3" d="M8.5 19.4h7"/>',
    // The trolley is an Easter basket.
    cart:
      shape(EGG, 'af', 10, 11.5, 5.4) + shape(EGG, 'bf', 14.6, 11.5, 5.4) + shape(EGG, 'cf', 12.3, 8.2, 5.4) +
      '<path stroke-width="1.5" d="M7.3 7.8C8 3.3 17.8 3.3 19 7.8"/>' + CART_OPEN + WHEELS,
    // The envelope is a rabbit.
    mail:
      '<path stroke-width="1.7" d="M9.5 4.8C8.5 3.1 8.6 1.4 9.6.8c1 .9 1.3 2.5.9 4M14.5 4.8c1-1.7.9-3.4-.1-4-1 .9-1.3 2.5-.9 4"/>' +
      '<path class="c" stroke-width="1.2" d="M9.7 2.5v1.5M14.3 2.5v1.5"/>' + ENVELOPE + dots([[9.6, 8.4, 0.75, 'kf'], [14.4, 8.4, 0.75, 'kf'], [12, 13, 1.2, 'cf']]) +
      '<path stroke-width="1.1" d="m8.3 14.6-2.5.5M15.7 14.6l2.5.5"/>',
    // The week runs up to Easter Sunday.
    calendar:
      CALENDAR + [0, 1, 2, 3, 4, 5].map((i) => dot('kf', 4.9 + i * 1.75, 15.6, 0.65)).join('') + shape(EGG, 'af', 16.8, 15.4, 6.4) +
      '<path class="b" stroke-width="1.1" d="m15.2 15.9 .8-.8.8.8.8-.8.8.8"/>',
    // An egg-shaped speech bubble.
    chat:
      `<path stroke-width="1.33" transform="translate(3 2.4) scale(1.5)" d="${EGG}"/><path d="M7.6 17.6 5 21.5l4.8-2.2"/>` +
      '<path class="a" stroke-width="1.5" d="m5.8 11.7 2.1-1.8 2 1.8 2.1-1.8 2.1 1.8 2-1.8 2.1 1.8"/>' +
      dots([[9, 14.8, 0.9, 'cf'], [12, 15.6, 0.9, 'cf'], [15, 14.8, 0.9, 'cf'], [10.4, 7, 0.8, 'bf'], [13.6, 7, 0.8, 'bf']]),
    // Eggshells.
    trash: bin('c') + shell('af', 'translate(10 11.4) rotate(-15) scale(1.2)') + shell('bf', 'translate(14 16.6) rotate(165) scale(1.1)'),
    // Eggs tucked in the folder.
    folder:
      eggTop(12.9, 'cf') + eggTop(15.8, 'bf') + eggTop(18.7, 'af') +
      '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>' +
      '<path class="c" stroke-width="1.5" d="m5.5 13.8 1.8-1.8 1.9 1.8 1.8-1.8 1.9 1.8 1.8-1.8 1.9 1.8 1.9-1.8"/>',
    // A rabbit behind the hill, and eggs in the grass.
    image:
      dot('cf', 9.2, 12.8, 1.9) + '<path class="c" stroke-width="1.5" d="M8.4 11.2c-.6-1.5-.6-3 0-4M10 11.2c.6-1.5.6-3 0-4"/>' +
      '<path class="df" d="M4 19v-2.5c3-2.5 6-3 9-2 2.5.8 5 .5 7-.8V19Z"/>' + shape(EGG, 'af', 14.3, 16.9, 3) + shape(EGG, 'bf', 17.3, 17.3, 2.6) +
      dot('bf', 16.6, 8, 1.7) + FRAME,
    // ── the second ten ──
    // An egg hidden behind every line.
    menu: shape(EGG, 'cf', 7.5, 5, 5.8) + shape(EGG, 'bf', 15.5, 11, 5.8) + shape(EGG, 'af', 10.5, 17, 5.8) + '<path d="M4 7h16M4 13h16M4 19h16"/>',
    // Two carrots, crossed.
    close: (() => {
      const carrot = '<path class="ef" d="M10.3 6.8h3.4L12.6 21h-1.2Z"/><path class="d" stroke-width="1.6" d="M12 6.5V3.2M10.8 6 9.6 3.8M13.2 6l1.2-2.2"/>';
      return `<g transform="rotate(45 12 12)">${carrot}</g><g transform="rotate(-45 12 12)">${carrot}</g>`;
    })(),
    // Found one in the grass.
    check:
      shape(EGG, 'cf', 16.8, 17.4, 6.6, 15) + '<path d="m4.5 11.5 5 5L19.5 6"/>' +
      '<path class="d" stroke-width="1.6" d="M4 21.5l1-2.5M7 21.5v-2.8M10 21.5l-1-2.5M13 21.5l1-2.5M16 21.5v-2.2M19.5 21.5l.8-2.5"/>',
    // A hot cross bun.
    plus: '<circle class="e" cx="12" cy="12" r="9"/><path d="M12 5.5v13M5.5 12h13"/>' + dots([[8.6, 8.6, 0.9, 'af'], [15.4, 15.4, 0.9, 'af'], [15.4, 8.6, 0.9, 'cf'], [8.6, 15.4, 0.9, 'cf']]),
    // The arrow hops.
    arrow: '<path d="M3.5 14q2.2-6.5 4.4 0 2.2-6.5 4.4 0H20M14.5 8.5 20 14l-5.5 5.5"/>' + dots([[5.7, 17.2, 1, 'cf'], [10.1, 17.2, 1, 'cf']]),
    // Into the basket.
    download: '<path d="M12 2.5v7M8.5 6.3l3.5 3.5 3.5-3.5"/><path d="M4 13.5h16l-2 8H6Z"/><path class="e" stroke-width="1.3" d="M5.2 17.4h13.6M9.2 13.5l.6 8M14.8 13.5l-.6 8"/>',
    // Three chicks.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + chick(18, 5.5, 3) + chick(6, 12, 3) + chick(18, 18.5, 3),
    // A padlock painted like an egg.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><path class="c" stroke-width="1.5" d="M6.8 16.8l1.7-1.7 1.8 1.7 1.7-1.7 1.7 1.7 1.8-1.7 1.7 1.7"/>' +
      dots([[8.5, 13.3, 0.8, 'bf'], [12, 13.3, 0.8, 'af'], [15.5, 13.3, 0.8, 'bf'], [10.2, 19, 0.8, 'af'], [13.8, 19, 0.8, 'af']]),
    // An egg timer.
    clock: `<path transform="translate(1.5 1.2) scale(1.75)" stroke-width="1.143" d="${EGG}"/><path class="a" d="M12 10v4l2.8 1.6"/>`,
    // Where the bunny went.
    location:
      '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' +
      '<ellipse class="cf" cx="10.6" cy="7.8" rx=".95" ry="2.3" transform="rotate(-12 10.6 7.8)"/><ellipse class="cf" cx="13.4" cy="7.8" rx=".95" ry="2.3" transform="rotate(12 13.4 7.8)"/>' +
      dot('cf', 12, 11.6, 2.4) + dot('kf', 11.1, 11.3, 0.4) + dot('kf', 12.9, 11.3, 0.4),
    // ── end ──
  },
};
