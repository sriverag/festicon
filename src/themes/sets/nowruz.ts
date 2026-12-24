import { BLADE, CALENDAR, CART, DOOR, EGG, FOLDER, FRAME, HANDLE, HEART, HOME_SHELL, LENS, TULIP, USER_LOW, WHEELS, bin, bow, dot, dots, heartPath, rays, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const SPROUT = (x: number, y: number, s = 1) =>
  `<path class="af" transform="translate(${x} ${y}) scale(${s})" d="M0 0c-.4-2-1.8-3.2-3.8-3.2.2 2.2 1.6 3.4 3.8 3.2ZM0 0c.4-2 1.8-3.2 3.8-3.2-.2 2.2-1.6 3.4-3.8 3.2Z"/>`;

export const nowruz: Theme = {
  id: 'nowruz',
  name: 'Nowruz',
  colors: ['#2fa84f', '#e63946', '#f77f00', '#4dabf7'],
  icons: {
    // Tulips either side of the door.
    home:
      HOME_SHELL + DOOR + '<path class="a" stroke-width="1.4" d="M7.3 15.2V20M16.7 15.2V20"/>' + shape(TULIP, 'bf', 7.3, 13.6, 3.8) + shape(TULIP, 'bf', 16.7, 13.6, 3.8),
    // The lens is the goldfish bowl from the haft-sin table.
    search:
      LENS + HANDLE + '<path class="d" stroke-width="1.4" d="M4.8 8.4c1.5-1 3 1 4.5 0s3-1 4.5 0 2.3.6 3.2.1"/>' +
      '<ellipse class="cf" cx="10.4" cy="12.6" rx="2.7" ry="1.7"/><path class="cf" d="m12.6 12.6 2.6-2v4Z"/><circle class="kf" cx="9.2" cy="12.2" r=".5"/>' +
      '<circle class="d" cx="7" cy="10.6" r=".6" stroke-width=".8"/>',
    // New growth.
    user: USER_LOW + '<path class="a" stroke-width="1.6" d="M12 7.2V4.2"/>' + SPROUT(12, 4.8),
    // An apple, a coin and a sprout from the haft-sin for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + dot('bf', 15.5, 6, 2.5) + '<path stroke-width="1.2" d="M15.5 3.6v-1"/>' + shape(BLADE, 'af', 17, 2.9, 2.8, 60) +
      dot('cf', 9, 12, 2.4) + '<circle cx="9" cy="12" r="1.2" stroke-width=".9"/>' + dot('af', 16, 18.3, 1.3) + SPROUT(16, 18.3),
    // A bell that is a flower.
    bell:
      '<path d="M6 15.5V11a6 6 0 0 1 12 0v4.5l1.5 3.5-3.5-1.5L14 20l-2-2.5L10 20l-2-2.5L4.5 19Z"/>' +
      '<path class="c" stroke-width="1.4" d="M12 16.5v4"/>' + dot('cf', 12, 21.4, 1.1) +
      '<path class="a" stroke-width="1.6" d="M12 5V2.8c0-1 .8-1.7 2-1.7"/>' + shape(BLADE, 'af', 9.5, 4.2, 4.4, -70) + shape(BLADE, 'af', 14.5, 4.2, 4.4, 70),
    // The heart is an apple.
    heart:
      `<path d="${heartPath(12, 20.5, 0.9)}"/>` + shape(HEART, 'bf', 12, 14.2, 7.2) +
      '<path d="M12 8.8V6.4c0-1.3.6-2.3 1.8-2.9"/>' + shape(BLADE, 'af', 16.2, 5.2, 5.6, 65),
    // A star in flower.
    star:
      `<path d="${starPath(12, 8.6, 6.6)}"/>` + dot('cf', 12, 8.8, 1.4) + '<path class="a" d="M12 13.5v8"/>' +
      shape(BLADE, 'af', 8.7, 17.8, 5.8, -55) + shape(BLADE, 'af', 15.3, 17.8, 5.8, 55),
    // Sabzeh: sprouted greens, tied with a red ribbon.
    cart:
      '<path class="a" stroke-width="1.5" d="M8.5 7.2C8.3 5.3 8.6 3.7 9.5 2.5M11 7.2V2.3M13.5 7.2c.2-1.9.1-3.6-.6-4.8M16 7.2c.3-1.7.9-3.1 1.8-4.1M18.3 7.2c.1-1.1.5-2.1 1.1-2.8M6.8 7.2c-.3-1.1-.2-2.2.2-3.1"/>' +
      CART + WHEELS + '<path class="b" stroke-width="1.7" d="M7.6 11.5h10.7"/>' + bow('bf', 12.8, 11.5, 2.4),
    // Tulips by post.
    mail:
      '<path class="a" stroke-width="1.4" d="M12 15.5V7.2M11.5 15 8.4 8.7M12.5 15l3.1-6.3"/>' + shape(TULIP, 'bf', 12, 5, 4.8) + shape(TULIP, 'cf', 7.6, 6.8, 4.4, -25) +
      shape(TULIP, 'cf', 16.4, 6.8, 4.4, 25) + '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.5Z"/>',
    // "New day": the sun comes up on the calendar.
    calendar: CALENDAR + '<path class="cf" d="M8.5 18.5a3.5 3.5 0 0 1 7 0Z"/>' + `<path class="c" stroke-width="1.4" d="${rays(12, 18.5, 4.8, 6.3, [-62, -31, 0, 31, 62])}"/>` + '<path class="a" stroke-width="1.4" d="M6 18.5h12"/>',
    // A speech bubble with a leaf for a tail.
    chat:
      shape(BLADE, 'af', 7.2, 17.8, 6.6, 215) + '<rect x="4" y="4" width="16" height="11.5" rx="3"/>' +
      dots([[9, 9.75, 1.2, 'af'], [12, 9.75, 1.2, 'bf'], [15, 9.75, 1.2, 'cf']]),
    // Something is growing out of the compost.
    trash: bin('a') + '<path class="a" stroke-width="1.4" d="M12 4V2.8"/>' + SPROUT(12, 3.2, 0.85) + shape(BLADE, 'af', 12, 13.6, 5.6),
    // A tulip pressed in the folder.
    folder:
      '<path class="a" stroke-width="1.4" d="M15.5 4.8V7"/>' + shape(TULIP, 'bf', 15.5, 3.2, 4.6) + FOLDER +
      '<path class="a" stroke-width="1.4" d="M12 16.8v-2.4"/>' + SPROUT(12, 14.8, 1.1),
    // The mountains in spring.
    image:
      FRAME + '<path stroke-width="1.6" d="M4 16.5 9.5 9l3.5 4.5 2.5-2.5 4.5 5.5"/>' + dot('cf', 16.8, 7.6, 1.7) +
      '<path class="a" stroke-width="1.2" d="M7.5 17.4V19M11.5 17.8V19M15.8 17.4V19"/>' + shape(TULIP, 'bf', 7.5, 16.4, 2.8) + shape(TULIP, 'bf', 11.5, 16.8, 2.8) + shape(TULIP, 'bf', 15.8, 16.4, 2.8),
    // ── the second ten ──
    // Sprouts coming up on every line.
    menu: '<path d="M4 7h16M4 13h16M4 19h16"/>' + SPROUT(8, 6.6, 0.8) + SPROUT(15.5, 12.6, 0.8) + SPROUT(10.5, 18.6, 0.8),
    // Two blades of sabzeh, tied with a ribbon.
    close: '<path d="M7 17.5 16 8M17 17.5 8 8"/>' + shape(BLADE, 'af', 17.4, 6.5, 6.4, 45) + shape(BLADE, 'af', 6.6, 6.5, 6.4, -45) + bow('bf', 12, 12.6, 3.6, 'kf'),
    // The tick has put out its first leaves.
    check: '<path d="m4.5 12.5 5 5 8.3-8.8"/>' + `<g transform="rotate(44 18 8.5)">${SPROUT(18, 8.5, 1.05)}</g>`,
    // An apple from the haft-sin table.
    plus:
      '<path d="M12 5v14M5 12h14"/><path class="bf" d="M12 9.6c1-.9 2.3-.8 3.1 0 1.2 1.2.9 3.5-.4 4.9-.8.9-1.8 1.1-2.7.5-.9.6-1.9.4-2.7-.5-1.3-1.4-1.6-3.7-.4-4.9.8-.8 2.1-.9 3.1 0Z"/>' +
      '<path class="af" d="M12.2 8.9c-1.7.3-3-.5-3.3-2.1 1.7-.3 3 .5 3.3 2.1Z"/>',
    // A goldfish, swimming the right way.
    arrow: '<path class="cf" d="M8.5 12 2.8 7.8v8.4ZM10 11.5c1.2-2.8 3.2-3.6 5.4-2.9l-2 2.9Z"/><path d="M8 12h12M14.5 6.5 20 12l-5.5 5.5"/>',
    // A seed going into the ground.
    download: '<ellipse class="cf" cx="12" cy="3.2" rx="1.5" ry="2"/><path d="M12 7v6.5M8 9.8l4 4 4-4M4 19.5h16"/>' + SPROUT(6.8, 19.1, 0.9) + SPROUT(17.2, 19.1, 0.9),
    // Three painted eggs.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + shape(EGG, 'bf', 18, 5.5, 7.8) + shape(EGG, 'cf', 6, 12, 7.8) + shape(EGG, 'df', 18, 18.5, 7.8),
    // The padlock has sprouted.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.8a4 4 0 0 1 8 0V11"/>' + SPROUT(12, 3.6, 0.85) +
      '<circle class="bf" cx="12" cy="15.3" r="1.6"/><path class="b" d="M12 16v2.3"/>',
    // The exact moment the year turns.
    clock: `<circle cx="12" cy="12" r="6.2"/><path d="M12 8.8V12l2.3 1.4"/><path class="c" stroke-width="1.8" d="${rays(12, 12, 8.6, 10.4, [0, 45, 90, 135, 180, 225, 270, 315])}"/>`,
    // Where the tulips are out.
    location:
      '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + shape(TULIP, 'bf', 12, 8.8, 6.8) +
      '<path class="a" stroke-width="1.4" d="M12 11.5v3.2M12 14c-1.3 0-2.1-.6-2.4-1.7M12 14c1.3 0 2.1-.6 2.4-1.7"/>',
    // ── end ──
  },
};
