import {
  BELL_CLAPPER, BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, FOLDER, FRAME, LENS, USER_LOW, WHEELS,
  burst, dateNumber, digit, dots, heartPath, rays, spark, starPath,
} from '../kit.js';
import type { Theme } from '../types.js';

const ALL = [0, 45, 90, 135, 180, 225, 270, 315];

export const newYear: Theme = {
  id: 'new-year',
  name: "New Year's",
  colors: ['#e0a100', '#e85d75', '#4dabf7'],
  icons: {
    // Fireworks going off over the roof.
    home:
      '<path d="M4 13.500 12 7l8 6.500"/><path d="M6 12v9h12v-9"/><path d="M10.500 21v-4h3v4"/>' +
      `<path class="a" stroke-width="1.400" d="${rays(6.3, 4.6, 1.2, 3.2, ALL)}"/><path class="b" stroke-width="1.400" d="${rays(17.6, 4.4, 1.1, 2.9, ALL)}"/>` +
      dots([[12, 2.6, 0.8, 'cf'], [21.6, 9, 0.7, 'cf'], [2.4, 9.6, 0.7, 'bf']]),
    // The lens is a clock at five to midnight; the handle is a party horn.
    search:
      LENS + '<path class="b" stroke-width="1.600" d="M11 5.800v.9M16.200 11h-.9M11 16.200v-.9M5.800 11h.9"/>' +
      '<path class="a" stroke-width="1.800" d="M11 11 8.700 7M11 11l-.3-3.300"/>' +
      '<path class="bf" d="M15.700 16.800 16.800 15.700 22.800 19.600 19.600 22.800Z"/><path class="c" stroke-width="1.400" d="M18 20.300 20.300 18"/>',
    // Party hat, and confetti in the air.
    user:
      USER_LOW + '<path class="af" d="M9.300 7.500 12.900 1.800l1.900 6.100Z"/><path class="c" stroke-width="1.300" d="m10.900 5.200 3.200.8"/>' +
      '<circle class="bf" cx="12.900" cy="1.700" r="1.200"/>' +
      dots([[5, 6, 0.8, 'cf'], [19.2, 4.6, 0.8, 'af'], [18.8, 10.4, 0.7, 'bf'], [4.6, 12.4, 0.7, 'af']]),
    // Two lit sparklers for sliders.
    settings:
      '<path d="M3 7h9.200M18.800 7H21M3 17h3.200M12.800 17H21"/>' +
      `<path class="a" stroke-width="1.400" d="${rays(15.5, 7, 1.3, 3.5, ALL)}"/><circle class="af" cx="15.500" cy="7" r="1"/>` +
      `<path class="b" stroke-width="1.400" d="${rays(9.5, 17, 1.3, 3.5, ALL)}"/><circle class="bf" cx="9.500" cy="17" r="1"/>`,
    // Ringing in the new year.
    bell:
      BELL_SHELL + BELL_CLAPPER + '<path class="a" d="M2.500 7.500c.4-1.800 1.300-3.300 2.600-4.400M21.500 7.500c-.4-1.800-1.300-3.300-2.600-4.400"/>' +
      `<path class="bf" d="${spark(12, 2.3, 2)}"/>` + '<path class="c" stroke-width="1.600" d="M9 13.500h6"/>',
    // A heart in a party hat.
    heart:
      `<path d="${heartPath(12, 21, 0.88)}"/>` +
      '<path class="af" d="M5.200 8.300 8.300 1.600l3.300 5.600Z"/><path class="c" stroke-width="1.300" d="m7 5.600 3.100-.6"/><circle class="bf" cx="8.300" cy="1.600" r="1.200"/>' +
      dots([[17.6, 3.2, 0.8, 'cf'], [20.6, 5.6, 0.7, 'bf'], [15, 5, 0.7, 'af']]) + '<path class="b" stroke-width="1.500" d="M9.500 14.200c1.500 1.400 3.500 1.400 5 0"/>',
    // The star goes off like a firework.
    star: `<path d="${starPath(12, 12.2, 5.4)}"/>` + burst(12, 12.2, 7.6, 10.2, 10, ['a', 'b', 'c'], 1.6, 0),
    // A bottle popping its cork in the trolley.
    cart:
      CART_OPEN + WHEELS +
      '<g transform="rotate(18 12 14)"><path class="cf" d="M10 14V8.500c0-1.200 1.200-1.600 1.200-3V3.500h1.600v2c0 1.400 1.200 1.800 1.200 3V14Z"/>' +
      '<path class="af" d="M11.200 3.300h1.600v1.800h-1.600ZM10 10h4v2.200h-4Z"/><circle class="af" cx="12" cy=".9" r="1"/></g>' +
      dots([[19, 3.6, 0.7, 'bf'], [13.4, 1.8, 0.7, 'bf'], [19.6, 6.6, 0.6, 'cf']]),
    // An envelope that goes off like a party popper.
    mail:
      '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.500Z"/>' +
      '<path class="b" stroke-width="1.500" d="M12 12.500c-1.200-1.800 1.400-2.800.4-4.800S10 5.400 11 3"/><path class="c" stroke-width="1.500" d="M15.500 10.500c1-1.500-.6-2.500.4-4"/>' +
      `<path class="af" d="${spark(7.4, 5.6, 2.2)}"/>` + dots([[17.6, 3.4, 0.8, 'af'], [8.6, 10.2, 0.7, 'cf'], [14.4, 3, 0.7, 'bf'], [5, 2.6, 0.7, 'bf']]),
    // The first of January.
    calendar: CALENDAR + dateNumber('1', 15.5, 1.3) + `<path class="bf" d="${spark(17.2, 13.4, 1.7)}"/><path class="cf" d="${spark(7, 18, 1.3)}"/>`,
    // Counting down.
    chat: BUBBLE + digit('3', 6.5, 7.6, 0.8, 'c') + digit('2', 10.8, 7.6, 0.8, 'b') + digit('1', 15.2, 7.6, 0.8, 'a'),
    // The morning after: an empty bottle and a stray streamer.
    trash:
      '<path d="M4.500 8.500h15M6 8.500l1 11.500h10l1-11.500"/>' +
      '<path class="c" stroke-width="2.800" stroke-linecap="butt" d="M13 7.300 15.200 3.200"/><path class="a" stroke-width="2.800" stroke-linecap="butt" d="M15.200 3.200 15.900 1.900"/>' +
      '<path class="b" stroke-width="1.500" d="M9 7.300c-.6-1.600-2.200-1.200-2.200.2s-1.800 1.600-2.200.2"/>' + dots([[19.4, 4.6, 0.8, 'af'], [5.4, 3.4, 0.7, 'cf']]),
    // New Year's resolutions: two kept, one to go.
    folder:
      FOLDER +
      '<path class="a" stroke-width="1.500" d="m6.300 10.700 1 1 1.800-2"/><path class="b" stroke-width="1.500" d="m6.300 13.900 1 1 1.800-2"/>' +
      '<path class="c" stroke-width="1.300" d="M6.500 15.900h2.200v2.200H6.500Z"/><path stroke-width="1.500" d="M11.500 11h6M11.500 14.200h6M11.500 17h4"/>',
    // Fireworks over the skyline.
    image:
      FRAME + '<path stroke-width="1.600" d="M4.500 19v-3h3v-2.500h3V17h2.500v-4h3v3h3V19"/>' +
      `<path class="a" stroke-width="1.400" d="${rays(8.4, 8.6, 1, 2.7, ALL)}"/><path class="b" stroke-width="1.400" d="${rays(16, 8.4, 0.9, 2.3, ALL)}"/>` +
      dots([[12.2, 6.4, 0.6, 'cf']]),
  },
};
