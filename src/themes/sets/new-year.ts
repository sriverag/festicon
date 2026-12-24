import { BELL_CLAPPER, BELL_SHELL, BUBBLE, CALENDAR, CART_OPEN, FOLDER, FRAME, LENS, USER_LOW, WHEELS, burst, dateNumber, digit, dots, heartPath, rays, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const ALL = [0, 45, 90, 135, 180, 225, 270, 315];

export const newYear: Theme = {
  id: 'new-year',
  name: "New Year's",
  colors: ['#e0a100', '#e85d75', '#4dabf7'],
  icons: {
    // Fireworks going off over the roof.
    home:
      '<path d="M4 13.5 12 7l8 6.5"/><path d="M6 12v9h12v-9"/><path d="M10.5 21v-4h3v4"/>' +
      `<path class="a" stroke-width="1.4" d="${rays(6.3, 4.6, 1.2, 3.2, ALL)}"/><path class="b" stroke-width="1.4" d="${rays(17.6, 4.4, 1.1, 2.9, ALL)}"/>` +
      dots([[12, 2.6, 0.8, 'cf'], [21.6, 9, 0.7, 'cf'], [2.4, 9.6, 0.7, 'bf']]),
    // The lens is a clock at five to midnight; the handle is a party horn.
    search:
      LENS + '<path class="b" stroke-width="1.6" d="M11 5.8v.9M16.2 11h-.9M11 16.2v-.9M5.8 11h.9"/>' +
      '<path class="a" stroke-width="1.8" d="M11 11 8.7 7M11 11l-.3-3.3"/>' +
      '<path class="bf" d="M15.7 16.8 16.8 15.7 22.8 19.6 19.6 22.8Z"/><path class="c" stroke-width="1.4" d="M18 20.3 20.3 18"/>',
    // Party hat, and confetti in the air.
    user:
      USER_LOW + '<path class="af" d="M9.3 7.5 12.9 1.8l1.9 6.1Z"/><path class="c" stroke-width="1.3" d="m10.9 5.2 3.2.8"/>' +
      '<circle class="bf" cx="12.9" cy="1.7" r="1.2"/>' +
      dots([[5, 6, 0.8, 'cf'], [19.2, 4.6, 0.8, 'af'], [18.8, 10.4, 0.7, 'bf'], [4.6, 12.4, 0.7, 'af']]),
    // Two lit sparklers for sliders.
    settings:
      '<path d="M3 7h9.2M18.8 7H21M3 17h3.2M12.8 17H21"/>' +
      `<path class="a" stroke-width="1.4" d="${rays(15.5, 7, 1.3, 3.5, ALL)}"/><circle class="af" cx="15.5" cy="7" r="1"/>` +
      `<path class="b" stroke-width="1.4" d="${rays(9.5, 17, 1.3, 3.5, ALL)}"/><circle class="bf" cx="9.5" cy="17" r="1"/>`,
    // Ringing in the new year.
    bell:
      BELL_SHELL + BELL_CLAPPER + '<path class="a" d="M2.5 7.5c.4-1.8 1.3-3.3 2.6-4.4M21.5 7.5c-.4-1.8-1.3-3.3-2.6-4.4"/>' +
      `<path class="bf" d="${spark(12, 2.3, 2)}"/>` + '<path class="c" stroke-width="1.6" d="M9 13.5h6"/>',
    // A heart in a party hat.
    heart:
      `<path d="${heartPath(12, 21, 0.88)}"/>` +
      '<path class="af" d="M5.2 8.3 8.3 1.6l3.3 5.6Z"/><path class="c" stroke-width="1.3" d="m7 5.6 3.1-.6"/><circle class="bf" cx="8.3" cy="1.6" r="1.2"/>' +
      dots([[17.6, 3.2, 0.8, 'cf'], [20.6, 5.6, 0.7, 'bf'], [15, 5, 0.7, 'af']]) + '<path class="b" stroke-width="1.5" d="M9.5 14.2c1.5 1.4 3.5 1.4 5 0"/>',
    // The star goes off like a firework.
    star: `<path d="${starPath(12, 12.2, 5.4)}"/>` + burst(12, 12.2, 7.6, 10.2, 10, ['a', 'b', 'c'], 1.6, 0),
    // A bottle popping its cork in the trolley.
    cart:
      CART_OPEN + WHEELS +
      '<g transform="rotate(18 12 14)"><path class="cf" d="M10 14V8.5c0-1.2 1.2-1.6 1.2-3V3.5h1.6v2c0 1.4 1.2 1.8 1.2 3V14Z"/>' +
      '<path class="af" d="M11.2 3.3h1.6v1.8h-1.6ZM10 10h4v2.2h-4Z"/><circle class="af" cx="12" cy=".9" r="1"/></g>' +
      dots([[19, 3.6, 0.7, 'bf'], [13.4, 1.8, 0.7, 'bf'], [19.6, 6.6, 0.6, 'cf']]),
    // An envelope that goes off like a party popper.
    mail:
      '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.5Z"/>' +
      '<path class="b" stroke-width="1.5" d="M12 12.5c-1.2-1.8 1.4-2.8.4-4.8S10 5.4 11 3"/><path class="c" stroke-width="1.5" d="M15.5 10.5c1-1.5-.6-2.5.4-4"/>' +
      `<path class="af" d="${spark(7.4, 5.6, 2.2)}"/>` + dots([[17.6, 3.4, 0.8, 'af'], [8.6, 10.2, 0.7, 'cf'], [14.4, 3, 0.7, 'bf'], [5, 2.6, 0.7, 'bf']]),
    // The first of January.
    calendar: CALENDAR + dateNumber('1', 15.5, 1.3) + `<path class="bf" d="${spark(17.2, 13.4, 1.7)}"/><path class="cf" d="${spark(7, 18, 1.3)}"/>`,
    // Counting down.
    chat: BUBBLE + digit('3', 6.5, 7.6, 0.8, 'c') + digit('2', 10.8, 7.6, 0.8, 'b') + digit('1', 15.2, 7.6, 0.8, 'a'),
    // The morning after: an empty bottle and a stray streamer.
    trash:
      '<path d="M4.5 8.5h15M6 8.5l1 11.5h10l1-11.5"/>' +
      '<path class="c" stroke-width="2.8" stroke-linecap="butt" d="M13 7.3 15.2 3.2"/><path class="a" stroke-width="2.8" stroke-linecap="butt" d="M15.2 3.2 15.9 1.9"/>' +
      '<path class="b" stroke-width="1.5" d="M9 7.3c-.6-1.6-2.2-1.2-2.2.2s-1.8 1.6-2.2.2"/>' + dots([[19.4, 4.6, 0.8, 'af'], [5.4, 3.4, 0.7, 'cf']]),
    // New Year's resolutions: two kept, one to go.
    folder:
      FOLDER +
      '<path class="a" stroke-width="1.5" d="m6.3 10.7 1 1 1.8-2"/><path class="b" stroke-width="1.5" d="m6.3 13.9 1 1 1.8-2"/>' +
      '<path class="c" stroke-width="1.3" d="M6.5 15.9h2.2v2.2H6.5Z"/><path stroke-width="1.5" d="M11.5 11h6M11.5 14.2h6M11.5 17h4"/>',
    // Fireworks over the skyline.
    image:
      FRAME + '<path stroke-width="1.6" d="M4.5 19v-3h3v-2.5h3V17h2.5v-4h3v3h3V19"/>' +
      `<path class="a" stroke-width="1.4" d="${rays(8.4, 8.6, 1, 2.7, ALL)}"/><path class="b" stroke-width="1.4" d="${rays(16, 8.4, 0.9, 2.3, ALL)}"/>` +
      dots([[12.2, 6.4, 0.6, 'cf']]),
    // ── the second ten ──
    // Three sparklers.
    menu: '<path d="M4 6h10.5M4 12h10.5M4 18h10.5"/>' + burst(18.2, 6, 0.9, 2.3, 8, ['a', 'b'], 1.2) + burst(18.2, 12, 0.9, 2.3, 8, ['c', 'a'], 1.2) + burst(18.2, 18, 0.9, 2.3, 8, ['b', 'c'], 1.2),
    // The X goes off like a firework.
    close:
      `<path d="M7 7l10 10M17 7 7 17"/><path class="a" stroke-width="1.6" d="${rays(12, 12, 6.5, 9.5, [0, 90, 180, 270])}"/>` +
      dots([[4.2, 4.2, 1, 'bf'], [19.8, 4.2, 1, 'cf'], [4.2, 19.8, 1, 'cf'], [19.8, 19.8, 1, 'bf']]),
    // A resolution kept.
    check: `<path d="m4.5 12.5 5 5L19.5 7"/><path class="af" d="${spark(18.5, 16.5, 3)}"/><path class="cf" d="${spark(6.5, 6, 2.5)}"/>` + dots([[12.5, 4.5, 0.9, 'bf']]),
    // One more year.
    plus: '<path d="M9.5 6.5v11M4 12h11"/>' + digit('1', 16.6, 6.9, 1.7, 'a'),
    // A rocket with its fuse lit.
    arrow:
      '<path class="af" d="M14.5 6.5 20 12l-5.5 5.5Z"/><path d="M6 12h14M14.5 6.5 20 12l-5.5 5.5"/><path class="b" d="M6.5 12 4 9M6.5 12 4 15"/>' +
      dots([[2.2, 12, 1, 'cf'], [1.7, 8.6, 0.8, 'af'], [1.7, 15.4, 0.8, 'af']]),
    // The ball drops at midnight.
    download:
      '<path d="M12 9.5v6M7.5 11.5l4.5 4.5 4.5-4.5M4 20.5h16"/><circle class="af" cx="12" cy="5.3" r="3.3"/><path stroke-width=".9" d="M9.2 4.3h5.6M9.2 6.4h5.6"/>' +
      `<path class="c" stroke-width="1.4" d="${rays(12, 5.3, 4.7, 6.2, [300, 270, 240, 60, 90, 120])}"/>`,
    // One firework sets off the next.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' +
      ([[18, 5.5, 'a'], [6, 12, 'b'], [18, 18.5, 'c']] as const).map(([x, y, c]) => burst(x, y, 1.5, 3.1, 8, [c], 1.2) + dots([[x, y, 1.1, c + 'f']])).join(''),
    // A padlock with a spark for a keyhole.
    lock:
      `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><path class="af" d="${spark(12, 16, 3.6)}"/>` +
      dots([[4.5, 6, 0.9, 'bf'], [19.5, 5, 0.9, 'cf'], [20, 9, 0.7, 'af'], [4, 9.5, 0.7, 'cf']]),
    // Midnight, exactly.
    clock:
      `<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V8.8"/><circle class="af" cx="12" cy="13.5" r="1.5"/><path class="b" stroke-width="1.5" d="${rays(12, 13.5, 9.4, 11.4, [-32, 0, 32])}"/>`,
    // Where the fireworks are.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + burst(12, 10, 1.2, 3.5, 8, ['a', 'b', 'c'], 1.3),
    // ── end ──
  },
};
