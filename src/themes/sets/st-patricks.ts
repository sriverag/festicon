import { BELL_CLAPPER, BELL_SHELL, BUBBLE, CALENDAR, FOLDER, FRAME, G, HANDLE, HEART, HOME_SHELL, LENS, USER_LOW, WHEELS, digit, dot, dots, heartPath, shape, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const SHAMROCK =
  '<circle cx="6" cy="3.2" r="2.5"/><circle cx="3.3" cy="6.6" r="2.5"/><circle cx="8.7" cy="6.6" r="2.5"/><circle cx="6" cy="5.8" r="1.6"/>' +
  '<path d="M5.5 7c.1 1.8-.3 3.2-1.4 4.4l1 .5C6.4 10.6 6.8 8.9 6.6 7Z"/>';
const CLOVER =
  '<circle cx="6" cy="2.9" r="2.4"/><circle cx="2.9" cy="6" r="2.4"/><circle cx="9.1" cy="6" r="2.4"/><circle cx="6" cy="9.1" r="2.4"/><circle cx="6" cy="6" r="1.6"/>' +
  '<path d="M7 7.8c1.2 1 2.2 2.3 2.9 3.9l1-.5C10.1 9.4 9 8 7.7 6.9Z"/>';
const coin = (x: number, y: number, r = 2.4) => dot('bf', x, y, r) + `<circle cx="${x}" cy="${y}" r="${+(r * 0.5).toFixed(2)}" stroke-width=".9"/>`;

export const stPatricks: Theme = {
  id: 'st-patricks',
  name: "St. Patrick's Day",
  colors: ['#2b9348', '#e0a100', '#f77f00'],
  icons: {
    // A green door, and a shamrock in the gable.
    home: HOME_SHELL + '<path class="a" d="M9.5 20v-3.5a2.5 2.5 0 0 1 5 0V20"/>' + dot('bf', 13.1, 17.4, 0.7) + G(SHAMROCK, 12, 9, 4.6),
    // Found one: a four-leaf clover.
    search: LENS + HANDLE + G(CLOVER, 11, 11, 8.6) + `<path class="bf" d="${spark(19.6, 4.6, 2.4)}"/>`,
    // A tall green hat with a gold buckle.
    user:
      USER_LOW + '<path class="af" d="M9.4 1.4h5.2v5H9.4Z"/><path stroke-width="1.5" d="M9.4 5h5.2"/><path class="b" stroke-width="1.1" d="M11.1 4.1h1.8v1.8h-1.8Z"/>' +
      '<path class="a" d="M7.8 7h8.4"/>',
    // Gold coins and a shamrock for knobs.
    settings: '<path d="M4 6h16M4 12h16M4 18h16"/>' + coin(15.5, 6) + G(SHAMROCK, 9, 12, 6.4) + coin(16.5, 18),
    // The bell is a hat: green band, gold buckle.
    bell: BELL_SHELL + BELL_CLAPPER + '<path class="af" d="M7 11.8h10v3H7Z"/><path class="b" stroke-width="1.5" d="M10.4 11.3h3.2v4h-3.2Z"/>',
    // A crowned heart, after the Claddagh ring.
    heart:
      `<path d="${heartPath(12, 21, 0.82)}"/>` + shape(HEART, 'af', 12, 14.6, 6.6) +
      '<path class="bf" d="M8.4 7.9 7.8 3.4l2.3 2L12 2.3l1.9 3.1 2.3-2-.6 4.5Z"/>',
    // A lucky star with a rainbow behind it.
    star:
      `<path d="${starPath(15.2, 8.4, 6)}"/>` +
      '<path class="a" stroke-width="1.7" d="M9.8 10.6C6 11.8 3.6 15.5 3.2 20.5"/><path class="b" stroke-width="1.7" d="M11.3 13.8C8.6 14.8 6.6 17.3 6.2 20.5"/>' +
      '<path class="c" stroke-width="1.7" d="M14 14.2c-2.4 1-4.4 3.4-4.8 6.3"/>',
    // The trolley is a pot of gold.
    cart:
      coin(9.6, 5.9, 1.8) + coin(13, 4.7, 1.8) + coin(16.4, 5.9, 1.8) +
      '<path d="M3 4h2l.9 3.6"/><path d="M5.2 8H20M6.6 8c-.9 3.5.4 7 2.9 7h6.5c2.5 0 3.8-3.5 2.9-7"/>' + WHEELS,
    // Stamped and postmarked.
    mail:
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path stroke-width="1.5" d="M6 13h6M6 16h4"/>' +
      '<path class="a" stroke-width="1.2" d="M14 7.4h4.6v5.4H14Z"/>' + G(SHAMROCK, 16.3, 10.1, 3.6) +
      '<path class="b" stroke-width="1.2" d="M6 8.6c.8-.7 1.5.7 2.3 0s1.5.7 2.3 0 1.1.3 1.6.1"/>',
    // The seventeenth.
    calendar: CALENDAR + digit('1', 5.6, 12.4, 1.05) + digit('7', 8.8, 12.4, 1.05) + G(SHAMROCK, 16.4, 15.6, 5.2),
    // A shamrock between two gold coins.
    chat: BUBBLE + coin(7.6, 10, 1.7) + G(SHAMROCK, 12, 10, 5.2) + coin(16.4, 10, 1.7),
    // The snakes are leaving.
    trash:
      '<path d="M4.5 9h15M6 9l1 11h10l1-11M15.8 7.2l5-2"/>' +
      '<path class="a" stroke-width="2.2" d="M10.8 8.3C10 6 14 5.8 13.5 3.8 13.2 2.5 11.7 2.2 10.6 2.8"/>' + dot('af', 9.9, 3.3, 1.5) + dot('bf', 9.5, 3, 0.45) +
      '<path class="c" stroke-width="1" d="m8.6 3.9-1.4.5"/>',
    // Buckled shut like a belt.
    folder: FOLDER + '<path class="af" d="M4 11.4h16v3.4H4Z"/><path class="b" stroke-width="1.6" d="M9.8 10.5h4.4v5.2H9.8Z"/><path class="b" stroke-width="1.4" d="M12 13.1h2"/>',
    // The pot of gold at the end of the rainbow.
    image:
      FRAME + '<path class="a" stroke-width="1.5" d="M4.6 18a5.5 5.5 0 0 1 11 0"/><path class="b" stroke-width="1.5" d="M6.1 18a4 4 0 0 1 8 0"/>' +
      '<path class="c" stroke-width="1.5" d="M7.6 18a2.5 2.5 0 0 1 5 0"/>' + dots([[16.2, 14.9, 0.7, 'bf'], [17.6, 14.9, 0.7, 'bf']]) +
      '<path stroke-width="1.4" d="M15 16.1h3.8M15.4 16.1c-.3 1.5.2 2.7 1 2.7h1c.8 0 1.3-1.2 1-2.7"/>',
    // ── the second ten ──
    // A shamrock has come up on the top line.
    menu: '<path d="M4 6h9.5M4 12h16M4 18h16"/>' + G(SHAMROCK, 17.8, 5.2, 7.6),
    // The X has grown into a four-leaf clover.
    close:
      '<path d="M7.5 7.5l9 9M16.5 7.5l-9 9"/>' +
      shape(HEART, 'af', 17.2, 6.8, 6.6, 45) + shape(HEART, 'af', 6.8, 6.8, 6.6, -45) + shape(HEART, 'af', 17.2, 17.2, 6.6, 135) + shape(HEART, 'af', 6.8, 17.2, 6.6, -135),
    // A lucky tick.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + G(CLOVER, 6.8, 6.6, 8.4),
    // One more coin for the pot.
    plus: '<path d="M12 5v14M5 12h14"/>' + coin(12, 12, 3.6),
    // A rainbow with a point to make.
    arrow:
      '<path class="a" stroke-width="1.8" d="M3.5 9.7H15"/><path class="b" stroke-width="1.8" d="M3.5 12H17"/><path class="c" stroke-width="1.8" d="M3.5 14.3H15"/><path d="M14 6l6 6-6 6"/>',
    // Coins dropping into the pot.
    download:
      '<path d="M12 2.5V10M8.5 6.8l3.5 3.5 3.5-3.5"/><path d="M4.5 14h15M6.3 14c-1.3 4 1 7.5 5.7 7.5s7-3.5 5.7-7.5"/>' + dot('bf', 17.6, 4.6, 1.8) + dot('bf', 18.8, 10, 1.4) + dot('bf', 5.6, 8.6, 1.4),
    // Three leaves, joined like a shamrock.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + shape(HEART, 'af', 18, 5.5, 7.6, 30) + shape(HEART, 'af', 6, 12, 7.6, -90) + shape(HEART, 'af', 18, 18.5, 7.6, 150),
    // Luck, locked in.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + G(SHAMROCK, 12, 16, 7.4),
    // A pocket watch on its gold crown.
    clock:
      '<circle cx="12" cy="13.5" r="7.5"/><path class="a" d="M12 9.5v4l2.8 1.6"/><path class="bf" d="M10.8 3.7h2.4V6h-2.4Z"/><circle class="b" cx="12" cy="2.6" r="1.2" stroke-width="1.3"/>',
    // Where the luck is.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + G(SHAMROCK, 12, 10.2, 8.2),
    // ── end ──
  },
};
