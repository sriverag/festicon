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
  },
};
