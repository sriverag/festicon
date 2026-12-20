import { BLADE, CALENDAR, CART, DOOR, FOLDER, FRAME, HANDLE, HEART, HOME_SHELL, LENS, TULIP, USER_LOW, WHEELS, bin, bow, dot, dots, heartPath, rays, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const SPROUT = (x: number, y: number, s = 1) =>
  `<path class="af" transform="translate(${x} ${y}) scale(${s})" d="M0 0c-.4-2-1.800-3.200-3.800-3.200.2 2.200 1.600 3.400 3.800 3.200ZM0 0c.4-2 1.800-3.200 3.800-3.200-.2 2.200-1.600 3.400-3.800 3.200Z"/>`;

export const nowruz: Theme = {
  id: 'nowruz',
  name: 'Nowruz',
  colors: ['#2fa84f', '#e63946', '#f77f00', '#4dabf7'],
  icons: {
    // Tulips either side of the door.
    home:
      HOME_SHELL + DOOR + '<path class="a" stroke-width="1.400" d="M7.300 15.200V20M16.700 15.200V20"/>' + shape(TULIP, 'bf', 7.3, 13.6, 3.800) + shape(TULIP, 'bf', 16.7, 13.600, 3.800),
    // The lens is the goldfish bowl from the haft-sin table.
    search:
      LENS + HANDLE + '<path class="d" stroke-width="1.400" d="M4.800 8.400c1.500-1 3 1 4.500 0s3-1 4.500 0 2.300.6 3.200.1"/>' +
      '<ellipse class="cf" cx="10.400" cy="12.600" rx="2.700" ry="1.700"/><path class="cf" d="m12.600 12.600 2.600-2v4Z"/><circle class="kf" cx="9.200" cy="12.200" r=".5"/>' +
      '<circle class="d" cx="7" cy="10.600" r=".6" stroke-width=".8"/>',
    // New growth.
    user: USER_LOW + '<path class="a" stroke-width="1.600" d="M12 7.200V4.200"/>' + SPROUT(12, 4.8),
    // An apple, a coin and a sprout from the haft-sin for knobs.
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/>' + dot('bf', 15.5, 6, 2.5) + '<path stroke-width="1.200" d="M15.500 3.600v-1"/>' + shape(BLADE, 'af', 17, 2.900, 2.800, 60) +
      dot('cf', 9, 12, 2.4) + '<circle cx="9" cy="12" r="1.200" stroke-width=".9"/>' + dot('af', 16, 18.3, 1.300) + SPROUT(16, 18.300),
    // A bell that is a flower.
    bell:
      '<path d="M6 15.500V11a6 6 0 0 1 12 0v4.500l1.500 3.500-3.500-1.500L14 20l-2-2.500L10 20l-2-2.500L4.500 19Z"/>' +
      '<path class="c" stroke-width="1.400" d="M12 16.500v4"/>' + dot('cf', 12, 21.400, 1.100) +
      '<path class="a" stroke-width="1.600" d="M12 5V2.800c0-1 .8-1.700 2-1.700"/>' + shape(BLADE, 'af', 9.500, 4.200, 4.400, -70) + shape(BLADE, 'af', 14.500, 4.200, 4.400, 70),
    // The heart is an apple.
    heart:
      `<path d="${heartPath(12, 20.5, 0.9)}"/>` + shape(HEART, 'bf', 12, 14.200, 7.200) +
      '<path d="M12 8.800V6.400c0-1.300.6-2.300 1.800-2.900"/>' + shape(BLADE, 'af', 16.200, 5.200, 5.600, 65),
    // A star in flower.
    star:
      `<path d="${starPath(12, 8.6, 6.600)}"/>` + dot('cf', 12, 8.800, 1.400) + '<path class="a" d="M12 13.500v8"/>' +
      shape(BLADE, 'af', 8.700, 17.800, 5.800, -55) + shape(BLADE, 'af', 15.300, 17.800, 5.800, 55),
    // Sabzeh: sprouted greens, tied with a red ribbon.
    cart:
      '<path class="a" stroke-width="1.500" d="M8.500 7.200C8.300 5.300 8.600 3.700 9.500 2.500M11 7.200V2.300M13.500 7.200c.2-1.900.1-3.600-.6-4.800M16 7.200c.3-1.700.9-3.100 1.800-4.100M18.300 7.200c.1-1.100.5-2.100 1.100-2.800M6.800 7.200c-.3-1.100-.2-2.200.2-3.100"/>' +
      CART + WHEELS + '<path class="b" stroke-width="1.700" d="M7.600 11.500h10.700"/>' + bow('bf', 12.8, 11.500, 2.400),
    // Tulips by post.
    mail:
      '<path class="a" stroke-width="1.400" d="M12 15.500V7.200M11.500 15 8.400 8.700M12.500 15l3.100-6.300"/>' + shape(TULIP, 'bf', 12, 5, 4.800) + shape(TULIP, 'cf', 7.600, 6.800, 4.400, -25) +
      shape(TULIP, 'cf', 16.400, 6.800, 4.400, 25) + '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.500Z"/>',
    // "New day": the sun comes up on the calendar.
    calendar: CALENDAR + '<path class="cf" d="M8.500 18.500a3.500 3.500 0 0 1 7 0Z"/>' + `<path class="c" stroke-width="1.400" d="${rays(12, 18.5, 4.8, 6.3, [-62, -31, 0, 31, 62])}"/>` + '<path class="a" stroke-width="1.400" d="M6 18.500h12"/>',
    // A speech bubble with a leaf for a tail.
    chat:
      shape(BLADE, 'af', 7.200, 17.800, 6.600, 215) + '<rect x="4" y="4" width="16" height="11.500" rx="3"/>' +
      dots([[9, 9.750, 1.200, 'af'], [12, 9.750, 1.200, 'bf'], [15, 9.750, 1.200, 'cf']]),
    // Something is growing out of the compost.
    trash: bin('a') + '<path class="a" stroke-width="1.400" d="M12 4V2.800"/>' + SPROUT(12, 3.200, 0.85) + shape(BLADE, 'af', 12, 13.600, 5.600),
    // A tulip pressed in the folder.
    folder:
      '<path class="a" stroke-width="1.400" d="M15.500 4.800V7"/>' + shape(TULIP, 'bf', 15.500, 3.200, 4.600) + FOLDER +
      '<path class="a" stroke-width="1.400" d="M12 16.800v-2.400"/>' + SPROUT(12, 14.800, 1.100),
    // The mountains in spring.
    image:
      FRAME + '<path stroke-width="1.600" d="M4 16.500 9.500 9l3.500 4.500 2.500-2.500 4.500 5.500"/>' + dot('cf', 16.800, 7.600, 1.700) +
      '<path class="a" stroke-width="1.200" d="M7.500 17.400V19M11.500 17.800V19M15.800 17.400V19"/>' + shape(TULIP, 'bf', 7.500, 16.400, 2.800) + shape(TULIP, 'bf', 11.500, 16.800, 2.800) + shape(TULIP, 'bf', 15.800, 16.400, 2.800),
  },
};
