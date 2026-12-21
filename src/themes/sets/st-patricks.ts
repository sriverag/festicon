import { BELL_CLAPPER, BELL_SHELL, BUBBLE, CALENDAR, FOLDER, FRAME, G, HANDLE, HEART, HOME_SHELL, LENS, USER_LOW, WHEELS, digit, dot, dots, heartPath, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const SHAMROCK =
  '<circle cx="6" cy="3.200" r="2.500"/><circle cx="3.300" cy="6.600" r="2.500"/><circle cx="8.700" cy="6.600" r="2.500"/><circle cx="6" cy="5.800" r="1.600"/>' +
  '<path d="M5.500 7c.1 1.800-.3 3.200-1.400 4.400l1 .5C6.400 10.600 6.800 8.900 6.600 7Z"/>';
const CLOVER =
  '<circle cx="6" cy="2.900" r="2.400"/><circle cx="2.900" cy="6" r="2.400"/><circle cx="9.100" cy="6" r="2.400"/><circle cx="6" cy="9.100" r="2.400"/><circle cx="6" cy="6" r="1.600"/>' +
  '<path d="M7 7.800c1.200 1 2.200 2.300 2.900 3.900l1-.5C10.100 9.400 9 8 7.700 6.900Z"/>';
const coin = (x: number, y: number, r = 2.4) => dot('bf', x, y, r) + `<circle cx="${x}" cy="${y}" r="${+(r * 0.5).toFixed(2)}" stroke-width=".9"/>`;

export const stPatricks: Theme = {
  id: 'st-patricks',
  name: "St. Patrick's Day",
  colors: ['#2b9348', '#e0a100', '#f77f00'],
  icons: {
    // A green door, and a shamrock in the gable.
    home: HOME_SHELL + '<path class="a" d="M9.500 20v-3.500a2.500 2.500 0 0 1 5 0V20"/>' + dot('bf', 13.1, 17.4, 0.7) + G(SHAMROCK, 12, 9, 4.6),
    // Found one: a four-leaf clover.
    search: LENS + HANDLE + G(CLOVER, 11, 11, 8.6) + `<path class="bf" d="${spark(19.6, 4.6, 2.4)}"/>`,
    // A tall green hat with a gold buckle.
    user:
      USER_LOW + '<path class="af" d="M9.400 1.400h5.200v5H9.400Z"/><path stroke-width="1.500" d="M9.400 5h5.200"/><path class="b" stroke-width="1.100" d="M11.100 4.100h1.800v1.800h-1.800Z"/>' +
      '<path class="a" d="M7.800 7h8.400"/>',
    // Gold coins and a shamrock for knobs.
    settings: '<path d="M4 6h16M4 12h16M4 18h16"/>' + coin(15.5, 6) + G(SHAMROCK, 9, 12, 6.400) + coin(16.5, 18),
    // The bell is a hat: green band, gold buckle.
    bell: BELL_SHELL + BELL_CLAPPER + '<path class="af" d="M7 11.800h10v3H7Z"/><path class="b" stroke-width="1.500" d="M10.400 11.300h3.200v4h-3.200Z"/>',
    // A crowned heart, after the Claddagh ring.
    heart:
      `<path d="${heartPath(12, 21, 0.82)}"/>` + shape(HEART, 'af', 12, 14.6, 6.600) +
      '<path class="bf" d="M8.400 7.900 7.800 3.400l2.300 2L12 2.300l1.900 3.100 2.300-2-.6 4.500Z"/>',
    // A lucky star with a rainbow behind it.
    star:
      `<path d="${starPath(15.2, 8.4, 6)}"/>` +
      '<path class="a" stroke-width="1.700" d="M9.800 10.600C6 11.800 3.600 15.500 3.200 20.500"/><path class="b" stroke-width="1.700" d="M11.300 13.800C8.600 14.800 6.600 17.300 6.200 20.500"/>' +
      '<path class="c" stroke-width="1.700" d="M14 14.200c-2.400 1-4.400 3.400-4.800 6.300"/>',
    // The trolley is a pot of gold.
    cart:
      coin(9.6, 5.9, 1.800) + coin(13, 4.700, 1.800) + coin(16.4, 5.900, 1.800) +
      '<path d="M3 4h2l.9 3.600"/><path d="M5.200 8H20M6.600 8c-.9 3.500.4 7 2.900 7h6.500c2.500 0 3.800-3.500 2.900-7"/>' + WHEELS,
    // Stamped and postmarked.
    mail:
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path stroke-width="1.500" d="M6 13h6M6 16h4"/>' +
      '<path class="a" stroke-width="1.200" d="M14 7.400h4.600v5.400H14Z"/>' + G(SHAMROCK, 16.3, 10.1, 3.600) +
      '<path class="b" stroke-width="1.200" d="M6 8.600c.8-.7 1.500.7 2.300 0s1.500.7 2.300 0 1.100.3 1.600.1"/>',
    // The seventeenth.
    calendar: CALENDAR + digit('1', 5.6, 12.4, 1.050) + digit('7', 8.800, 12.400, 1.050) + G(SHAMROCK, 16.4, 15.6, 5.200),
    // A shamrock between two gold coins.
    chat: BUBBLE + coin(7.6, 10, 1.700) + G(SHAMROCK, 12, 10, 5.200) + coin(16.4, 10, 1.700),
    // The snakes are leaving.
    trash:
      '<path d="M4.500 9h15M6 9l1 11h10l1-11M15.800 7.200l5-2"/>' +
      '<path class="a" stroke-width="2.200" d="M10.800 8.300C10 6 14 5.800 13.500 3.800 13.200 2.500 11.700 2.200 10.600 2.800"/>' + dot('af', 9.900, 3.300, 1.500) + dot('bf', 9.500, 3, 0.45) +
      '<path class="c" stroke-width="1" d="m8.600 3.900-1.400.5"/>',
    // Buckled shut like a belt.
    folder: FOLDER + '<path class="af" d="M4 11.400h16v3.400H4Z"/><path class="b" stroke-width="1.600" d="M9.800 10.500h4.400v5.200H9.800Z"/><path class="b" stroke-width="1.400" d="M12 13.100h2"/>',
    // The pot of gold at the end of the rainbow.
    image:
      FRAME + '<path class="a" stroke-width="1.500" d="M4.600 18a5.500 5.500 0 0 1 11 0"/><path class="b" stroke-width="1.500" d="M6.100 18a4 4 0 0 1 8 0"/>' +
      '<path class="c" stroke-width="1.500" d="M7.600 18a2.500 2.500 0 0 1 5 0"/>' + dots([[16.200, 14.900, 0.7, 'bf'], [17.600, 14.900, 0.7, 'bf']]) +
      '<path stroke-width="1.400" d="M15 16.100h3.800M15.400 16.100c-.3 1.500.2 2.700 1 2.700h1c.8 0 1.300-1.200 1-2.700"/>',
    // ── the second ten ──
    // A shamrock has come up on the top line.
    menu: '<path d="M4 6h9.500M4 12h16M4 18h16"/>' + G(SHAMROCK, 17.8, 5.2, 7.6),
    // The X has grown into a four-leaf clover.
    close:
      '<path d="M7.500 7.500l9 9M16.500 7.500l-9 9"/>' +
      shape(HEART, 'af', 17.2, 6.8, 6.6, 45) + shape(HEART, 'af', 6.8, 6.8, 6.6, -45) + shape(HEART, 'af', 17.2, 17.2, 6.6, 135) + shape(HEART, 'af', 6.8, 17.2, 6.6, -135),
    // A lucky tick.
    check: '<path d="m4.500 12.500 5 5L19.500 7"/>' + G(CLOVER, 6.8, 6.6, 8.4),
    // One more coin for the pot.
    plus: '<path d="M12 5v14M5 12h14"/>' + coin(12, 12, 3.6),
    // A rainbow with a point to make.
    arrow:
      '<path class="a" stroke-width="1.800" d="M3.500 9.700H15"/><path class="b" stroke-width="1.800" d="M3.500 12H17"/><path class="c" stroke-width="1.800" d="M3.500 14.300H15"/><path d="M14 6l6 6-6 6"/>',
    // Coins dropping into the pot.
    download:
      '<path d="M12 2.500V10M8.500 6.800l3.500 3.500 3.500-3.500"/><path d="M4.500 14h15M6.300 14c-1.300 4 1 7.500 5.700 7.500s7-3.500 5.700-7.500"/>' + dot('bf', 17.6, 4.6, 1.8) + dot('bf', 18.8, 10, 1.4) + dot('bf', 5.6, 8.6, 1.4),
    // Three leaves, joined like a shamrock.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + shape(HEART, 'af', 18, 5.5, 7.6, 30) + shape(HEART, 'af', 6, 12, 7.6, -90) + shape(HEART, 'af', 18, 18.5, 7.6, 150),
    // Luck, locked in.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + G(SHAMROCK, 12, 16, 7.4),
    // A pocket watch on its gold crown.
    clock:
      '<circle cx="12" cy="13.500" r="7.500"/><path class="a" d="M12 9.500v4l2.800 1.600"/><path class="bf" d="M10.800 3.700h2.400V6h-2.400Z"/><circle class="b" cx="12" cy="2.600" r="1.200" stroke-width="1.300"/>',
    // Where the luck is.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + G(SHAMROCK, 12, 10.2, 8.2),
    // ── end ──
  },
};
