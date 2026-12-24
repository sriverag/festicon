import { BLADE, BUBBLE, CALENDAR, CART_OPEN, ENVELOPE, FOLDER, FRAME, HOME_SHELL, LEAF, LENS, USER_LOW, WHEELS, dot, heartPath, rays, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const pumpkin = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="b" stroke-width="1.3" d="M0-2.2v-1.4"/><ellipse class="af" cx="0" cy="0" rx="3.1" ry="2.5"/>` +
  '<path class="c" stroke-width=".8" d="M-1-2.2c-.7 1.4-.7 3 0 4.4M1-2.2c.7 1.4.7 3 0 4.4"/></g>';

export const thanksgiving: Theme = {
  id: 'thanksgiving',
  name: 'Thanksgiving',
  colors: ['#d9631e', '#8a5a2b', '#e0a100', '#b83a2e', '#6a994e'],
  icons: {
    // A pumpkin on the step and leaves coming down.
    home:
      HOME_SHELL + '<path d="M16 6.3V4h2.5v4.4M9 20v-5.5h4V20"/>' + pumpkin(16.2, 17.8, 0.75) +
      shape(LEAF, 'af', 4, 5, 4, -20) + shape(LEAF, 'cf', 8.2, 2.4, 3, 25) + shape(LEAF, 'df', 21.4, 13.6, 3.4, 30),
    // The magnifier is a drumstick.
    search:
      LENS + '<path class="c" stroke-width="1.5" d="M7.2 9.2a4.2 4.2 0 0 1 2.8-2.8"/><path class="b" stroke-width="1.4" d="m9.2 13.4 4.2-4.2M11.8 14.6l3-3"/>' +
      '<path d="m16 16 3.6 3.6"/><circle class="kf" cx="21.1" cy="19.3" r="1.5"/><circle class="kf" cx="19.3" cy="21.1" r="1.5"/>',
    // Whoever is cooking.
    user:
      USER_LOW + '<path stroke-width="1.6" d="M9.2 7V5.9a1.9 1.9 0 0 1 .3-3.3 3 3 0 0 1 5 0 1.9 1.9 0 0 1 .3 3.3V7"/><path class="a" stroke-width="1.8" d="M9.2 7.1h5.6"/>' +
      '<path class="af" d="M8.9 15.7c1.9.9 4.3.9 6.2 0l.6 1.7L12 20.2l-3.7-2.8Z"/>',
    // A place setting: the tracks are a fork and a knife.
    settings:
      '<path d="M3 7h13.5"/><path stroke-width="1.5" d="M16.5 5.1v3.8M16.5 5.1H21M16.5 7H21M16.5 8.9H21"/>' +
      '<path d="M3 17h7"/><path stroke-width="1.5" d="M10 15.7h8.3c1.6 0 2.7 1 2.7 2.3H10Z"/>' + pumpkin(9, 7.2, 0.8) +
      '<path class="bf" d="M3.8 16.5c0-1.5 1-2.3 2.2-2.3s2.2.8 2.2 2.3Z"/><path class="cf" d="M4.1 17h3.8c-.1 1.7-.8 2.7-1.9 3.1-1.1-.4-1.8-1.4-1.9-3.1Z"/>',
    // Dinner is served: the bell is a cloche.
    bell:
      '<path d="M4.5 17.5a7.5 7.5 0 0 1 15 0ZM2.5 20.5h19M12 10V9.3"/><circle cx="12" cy="7.9" r="1.3"/>' +
      '<path class="a" stroke-width="1.5" d="M7.5 15.5a4.5 4.5 0 0 1 3-3.8"/><path class="c" stroke-width="1.4" d="M6.5 6c-.8-1 .8-1.7 0-2.9M17.5 6c-.8-1 .8-1.7 0-2.9"/>',
    // A heart-shaped leaf.
    heart:
      `<path d="${heartPath(12, 20, 0.92)}"/>` + '<path class="a" stroke-width="1.4" d="M12 9.5v8.5"/><path class="a" stroke-width="1.2" d="M12 12 8.8 10.2M12 12l3.2-1.8M12 15l-3.4-1.8M12 15l3.4-1.8"/>' +
      '<path class="b" stroke-width="1.8" d="M12 8c0-2 .8-3.5 2.4-4.4"/>',
    // The star is an autumn leaf.
    star:
      `<path d="${starPath(12, 10.8, 8.8)}"/><path class="a" stroke-width="1.3" d="${rays(12, 10.8, 0, 5.6, [0, 72, 144, 216, 288])}"/>` + '<path class="b" stroke-width="1.8" d="M12 14.8V22"/>',
    // The harvest.
    cart:
      CART_OPEN + WHEELS + '<ellipse class="cf" cx="16" cy="10.2" rx="1.3" ry="2.9" transform="rotate(15 16 10.2)"/>' +
      shape(BLADE, 'ef', 15, 12.4, 3.8, -30) + shape(BLADE, 'ef', 17.3, 12.3, 3.8, 40) + pumpkin(11, 11.5, 1.1),
    // The flap is a slice of pumpkin pie.
    mail: ENVELOPE + '<path class="af" d="M5.8 7.3h12.4L12 12Z"/><path class="b" stroke-width="2.2" d="M5.2 6.8h13.6"/>' + dot('cf', 12, 9, 1.2),
    // A day in late autumn, marked with a leaf.
    calendar:
      CALENDAR +
      [12.5, 14.7, 16.9, 19.1].map((y, r) => [5.4, 7.6, 9.8, 12, 14.2, 16.4, 18.6].map((x, c) => (r === 2 && c === 4 ? '' : dot('kf', x, y, 0.5))).join('')).join('') +
      shape(LEAF, 'af', 14.2, 16.9, 3.8),
    // Make a wish.
    chat: BUBBLE + '<path class="c" stroke-width="1.8" d="M12 6.2V8M12 8c-1.3 1.7-2.6 3.3-3 5.7M12 8c1.3 1.7 2.6 3.3 3 5.7"/>',
    // Raking up the leaves.
    trash:
      '<path d="M4.5 9h15M6 9l1 11h10l1-11"/>' + shape(LEAF, 'af', 8.8, 6, 5.2, -20) + shape(LEAF, 'cf', 12.8, 4.8, 5.2, 15) + shape(LEAF, 'df', 16.4, 6.4, 4.4, 40) +
      shape(LEAF, 'af', 21, 14, 3, 20),
    // A pie-crust lattice.
    folder:
      FOLDER + '<path class="c" stroke-width="1.3" d="M5 13l3.8-3.8M5 17.5l8.2-8.2M9.5 17.5l8.2-8.2M14 17.5l5-5"/>' +
      '<path class="b" stroke-width="1.3" d="M19 13l-3.8-3.8M19 17.5l-8.2-8.2M14.5 17.5 6.3 9.3M10 17.5l-5-5"/>',
    // The fields at harvest, late in the day.
    image:
      FRAME + dot('cf', 16.4, 8.8, 2.1) + '<path stroke-width="1.5" d="M4.2 14.8c2.8-1.8 5.5-1.8 8-.4s5 1.5 7.6 0"/>' + pumpkin(9.4, 16.4, 0.95) +
      shape(LEAF, 'df', 6.6, 8.8, 3.4, -20) + shape(LEAF, 'af', 11.4, 7.2, 2.6, 25),
    // ── the second ten ──
    // Three ears of wheat.
    menu:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' +
      [6, 12, 18].map((y) => `<path class="c" stroke-width="1.3" d="${[9, 12.5, 16].map((x) => `M${x} ${y}l-1.7-1.7M${x} ${y}l-1.7 1.7`).join('')}"/>`).join(''),
    // Knife and fork, crossed.
    close:
      '<g transform="rotate(45 12 12)"><path d="M12 20.5v-11M9.5 3.5V7a2.5 2.5 0 0 0 5 0V3.5M12 3.5v6"/><path class="b" d="M12 20.5v-5"/></g>' +
      '<g transform="rotate(-45 12 12)"><path d="M12 20.5v-9"/><path class="kf" d="M11 12.3V3c2.6 2.1 3.2 5.8 2.1 9.3Z"/><path class="b" d="M12 20.5v-5"/></g>',
    // A tick and a fallen leaf.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + shape(LEAF, 'af', 6.8, 6.8, 8.6, -20),
    // Another slice of pie.
    plus: '<path d="M12 5v14M5 12h14"/><path class="af" d="M14.3 9.7v-5a5 5 0 0 1 5 5Z"/><path class="b" stroke-width="1.5" d="M14.3 4.7a5 5 0 0 1 5 5"/>',
    // The wind has the leaves.
    arrow: shape(LEAF, 'af', 5.4, 6.6, 6.4, -30) + shape(LEAF, 'cf', 3.6, 13, 5, 20) + shape(LEAF, 'df', 8.4, 17.8, 5.6, 45) + '<path d="M9.5 12H20.5M15 6.5 20.5 12 15 17.5"/>',
    // Leaves coming down.
    download:
      '<path d="M12 4v11M7 10.5l5 5 5-5"/><path class="b" d="M4 20h16"/>' +
      shape(LEAF, 'af', 5.4, 6, 5.8, -25) + shape(LEAF, 'df', 18.6, 7.6, 5.2, 30) + shape(LEAF, 'cf', 18.6, 15.6, 4.4, -15) + shape(LEAF, 'af', 5, 15.2, 4.2, 20),
    // Three pumpkins.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + pumpkin(18, 6, 0.95) + pumpkin(6, 12.5, 0.95) + pumpkin(18, 19, 0.95),
    // An acorn for a keyhole.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' +
      '<path class="cf" d="M9.4 15.9c0 2.2 1.1 3.7 2.6 4.2 1.5-.5 2.6-2 2.6-4.2Z"/><path class="bf" d="M8.9 15.9a3.1 2.7 0 0 1 6.2 0Z"/>',
    // The hands have cut a slice of pie.
    clock:
      '<circle cx="12" cy="12" r="9"/><circle class="b" cx="12" cy="12" r="6.5" stroke-width="1.3" stroke-dasharray="1.4 1.7"/>' +
      '<path class="af" d="M12 12V5.8a6.2 6.2 0 0 1 5.37 3.1Z"/><path d="M12 12V6.5M12 12l4.3-2.5"/>',
    // Where dinner is.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + pumpkin(12, 10.8, 1.05),
    // ── end ──
  },
};
