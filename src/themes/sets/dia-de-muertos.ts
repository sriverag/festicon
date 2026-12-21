import { BELL_CLAPPER, BELL_SHELL, BLADE, CALENDAR, CART_OPEN, DIAMOND, ENVELOPE, FOLDER, FRAME, HEART, HOME_SHELL, LENS, SKULL, WHEELS, bin, digit, dot, dots, flame, flower, heartPath, polar, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

/** Cempasúchil, the marigold. */
const marigold = (x: number, y: number, s = 1) => flower(x, y, 1.9 * s, 8, 1.15 * s, 'af', 'bf', s);
/** A papel picado flag hanging from (x, y). */
const flag = (cls: string, x: number, y: number, w = 3.2, h = 3.2) => {
  const q = +(w / 4).toFixed(2);
  return `<path class="${cls}" d="M${x} ${y}h${w}v${h - 0.8}l-${q} .8-${q}-.8-${q} .8-${q}-.8Z"/>`;
};

export const diaDeMuertos: Theme = {
  id: 'dia-de-muertos',
  name: 'Día de Muertos',
  colors: ['#f48c06', '#d6336c', '#17b8a6', '#7b2cbf'],
  icons: {
    // Papel picado under the eaves and marigolds at the door.
    home:
      HOME_SHELL + '<path d="M10 20v-3a2 2 0 0 1 4 0v3"/><path stroke-width="1" d="M6 10.500h12"/>' +
      flag('bf', 6.600, 10.500, 3, 3) + flag('cf', 10.500, 10.500, 3, 3) + flag('df', 14.400, 10.500, 3, 3) + marigold(7.400, 17.800, 0.6) + marigold(16.600, 17.800, 0.6),
    // A marigold on its stem.
    search: LENS + flower(11, 11, 3.2, 8, 1.9, 'af', 'bf', 1.800) + '<path class="c" d="m16 16 4.500 4.500"/>' + shape(BLADE, 'cf', 20.200, 16.600, 5, 45),
    // A sugar skull crowned with marigolds.
    user:
      '<path d="M12 4.500c-4.100 0-7 2.800-7 6.400 0 2 .9 3.600 2.300 4.700v2.600a2 2 0 0 0 2 2h5.400a2 2 0 0 0 2-2v-2.600c1.400-1.100 2.300-2.700 2.300-4.700 0-3.600-2.900-6.400-7-6.400Z"/>' +
      '<circle class="af" cx="9.200" cy="11.200" r="1.800"/><circle class="af" cx="14.800" cy="11.200" r="1.800"/><circle class="bf" cx="9.200" cy="11.200" r=".7"/><circle class="bf" cx="14.800" cy="11.200" r=".7"/>' +
      '<path class="b" d="M12 14v.5"/><path stroke-width="1.500" d="M10.200 20.200v-2M12 20.200v-2M13.800 20.200v-2"/>' + marigold(7.600, 4.600, 0.62) + marigold(12, 2.900, 0.62) + marigold(16.400, 4.600, 0.62),
    // A marigold, a calavera and a corazón for knobs.
    settings: '<path d="M4 6h16M4 12h16M4 18h16"/>' + marigold(15.5, 6, 0.95) + shape(SKULL, 'kf', 8.500, 12, 6.800) + shape(HEART, 'bf', 16, 18.200, 5.800),
    // The bell has a calavera's face.
    bell:
      BELL_SHELL + BELL_CLAPPER + flower(9.600, 11.200, 1.1, 6, 0.75, 'af', 'bf', 0.65) + flower(14.400, 11.200, 1.1, 6, 0.75, 'af', 'bf', 0.65) +
      '<path class="kf" d="M12 13l-.7 1.300h1.400Z"/><path stroke-width="1.100" d="M8.600 16.200h6.800M9.800 15.300v1.800M11.300 15.300v1.800M12.700 15.300v1.800M14.200 15.300v1.800"/>',
    // A folk-art corazón.
    heart:
      `<path d="${heartPath(12, 20)}"/><path class="c" stroke-width="1.300" stroke-dasharray="0.01 1.900" d="${heartPath(12, 17.2, 0.68)}"/>` + marigold(12, 11, 0.85) + dot('bf', 12, 15, 0.8),
    // A star cut like papel picado.
    star:
      `<path d="${starPath(12, 12.5, 9.600)}"/>` + [0, 72, 144, 216, 288].map((deg, i) => dot(i % 2 ? 'bf' : 'cf', ...polar(12, 12.5, 5.7, deg), 0.9)).join('') + marigold(12, 12.600, 0.75),
    // A trolley of marigolds from the market.
    cart:
      CART_OPEN + WHEELS + shape(BLADE, 'cf', 8.300, 8.400, 3.800, -40) + shape(BLADE, 'cf', 17.400, 8, 3.800, 40) +
      marigold(10, 11.600, 0.8) + marigold(14.600, 11.600, 0.8) + marigold(12.300, 8, 0.8),
    // A monarch butterfly rides in on the letter.
    mail:
      ENVELOPE +
      '<g transform="rotate(14 17 7)"><path class="af" d="M17 6.500c-1-2.200-3-3-4.200-2.200-.9 1.800.6 3.400 4.200 2.200ZM17 6.500c1-2.200 3-3 4.200-2.200.9 1.800-.6 3.400-4.200 2.200Z"/>' +
      '<path class="bf" d="M17 6.800c-1.400.4-2.400 1.600-2 2.800 1.400.2 2.200-.9 2-2.800ZM17 6.800c1.400.4 2.400 1.600 2 2.800-1.400.2-2.200-.9-2-2.800Z"/>' +
      '<path stroke-width="1.300" d="M17 5.200v4.400"/><path stroke-width=".9" d="m17 5.200-.8-1.500M17 5.200l.8-1.500"/></g>',
    // The first and second of November, under papel picado.
    calendar: CALENDAR + flag('af', 4.900, 10.900, 3.400, 3.200) + flag('bf', 10.300, 10.900, 3.400, 3.200) + flag('cf', 15.700, 10.900, 3.400, 3.200) + digit('1', 8.300, 15.400, 0.7, 'a') + digit('2', 13, 15.400, 0.7, 'b'),
    // A speech bubble cut like a paper banner.
    chat:
      '<path d="M4 4h16v11.500l-1.800 1.400-1.800-1.400-1.800 1.400-1.800-1.400-1.800 1.400-1.800-1.400L4 20Z"/>' +
      shape(DIAMOND, 'cf', 8, 9.600, 3.800) + shape(DIAMOND, 'bf', 12, 9.600, 3.800) + shape(DIAMOND, 'af', 16, 9.600, 3.800),
    // Sweeping up the petals.
    trash: bin('b') + dots([[10, 12.600, 1, 'af'], [13.400, 15, 1.100, 'af'], [11.400, 17.200, 0.7, 'af'], [3.200, 19.800, 0.9, 'af'], [20.800, 20.200, 0.9, 'af'], [19.600, 22, 0.6, 'af']]),
    // A photograph, a candle and a marigold: someone remembered.
    folder:
      FOLDER + '<path class="c" stroke-width="1.400" d="M9.500 9.800h5.500v7H9.500Z"/><circle class="kf" cx="12.250" cy="12.300" r="1.100"/>' +
      '<path stroke-width="1.200" d="M10.600 15.800c.2-1.200.8-1.800 1.650-1.800s1.450.6 1.650 1.800"/><path class="b" stroke-width="1.600" d="M6.600 17.400v-2.800"/>' + flame('af', 6.600, 14.200, 2.200) +
      marigold(17.400, 15.800, 0.55),
    // The ofrenda.
    image:
      FRAME + [-72, -48, -24, 0, 24, 48, 72].map((deg, i) => dot(i % 2 ? 'bf' : 'af', ...polar(12, 14.6, 6.5, deg), 1)).join('') +
      '<circle cx="12" cy="12.600" r="1.700" stroke-width="1.500"/><path stroke-width="1.500" d="M8.800 18.600c.3-2 1.500-3.100 3.200-3.100s2.900 1.100 3.200 3.100"/>' +
      '<path class="c" stroke-width="1.600" d="M6.200 18.600v-2.200M17.800 18.600v-2.200"/>' + flame('af', 6.200, 16, 2) + flame('af', 17.800, 16, 2),
    // ── the second ten ──
    // Three strings of papel picado.
    menu:
      flag('bf', 5, 4.5) + flag('cf', 9.8, 4.5) + flag('df', 14.6, 4.5) + flag('af', 7.4, 11) + flag('bf', 12.2, 11) + flag('cf', 17, 11) + flag('df', 5, 17.5) + flag('af', 9.8, 17.5) + flag('bf', 14.6, 17.5) +
      '<path d="M3.500 4.500h17M3.500 11h17M3.500 17.500h17"/>',
    // Pan de muerto, seen from above.
    close:
      '<circle class="a" cx="12" cy="12" r="9"/><path d="M7.800 7.800l8.400 8.400M16.200 7.800l-8.400 8.400"/>' +
      dots([[7.4, 7.4, 1.6, 'kf'], [16.600, 16.600, 1.6, 'kf'], [16.600, 7.4, 1.6, 'kf'], [7.4, 16.600, 1.6, 'kf'], [12, 12, 2.2, 'kf']]),
    // A tick with a cempasúchil.
    check: '<path d="m4.500 12.500 5 5L19.500 7"/>' + marigold(6.6, 6.6, 1),
    // A marigold where the lines cross.
    plus: '<path d="M12 4.500v15M4.500 12h15"/>' + marigold(12, 12, 1.3),
    // The path of petals that leads home.
    arrow: dots([[4, 12, 1.4, 'af'], [7.4, 12, 1.4, 'bf'], [10.800, 12, 1.4, 'af'], [14.200, 12, 1.4, 'bf']]) + '<path d="M17.500 12H20M14.500 6.500 20 12l-5.500 5.500"/>',
    // An offering for the ofrenda.
    download: '<path d="M12 2.500v9M8 7.500l4 4 4-4"/><path d="M8 16h8M4 20.500h16"/>' + marigold(5, 16.400, 0.75) + marigold(19, 16.400, 0.75),
    // Three calaveras.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + shape(SKULL, 'bf', 18, 5.5, 8) + shape(SKULL, 'cf', 6, 12, 8) + shape(SKULL, 'df', 18, 18.5, 8),
    // A marigold where the key goes.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + marigold(12, 16, 1.05),
    // A clock with a calavera's grin.
    clock:
      '<circle cx="12" cy="12" r="9"/>' + dot('bf', 8.4, 9.4, 1.8) + dot('cf', 15.6, 9.4, 1.8) +
      '<path d="M12 8v4.500l2.600 1.400"/><path stroke-width="1.300" d="M8.200 17.200h7.600M9.800 16.200v2M12 16.200v2M14.200 16.200v2"/>',
    // Where the calaveras gather.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + shape(SKULL, 'bf', 12, 10.1, 8.8),
    // ── end ──
  },
};
