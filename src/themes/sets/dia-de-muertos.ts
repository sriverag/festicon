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
      HOME_SHELL + '<path d="M10 20v-3a2 2 0 0 1 4 0v3"/><path stroke-width="1" d="M6 10.5h12"/>' +
      flag('bf', 6.6, 10.5, 3, 3) + flag('cf', 10.5, 10.5, 3, 3) + flag('df', 14.4, 10.5, 3, 3) + marigold(7.4, 17.8, 0.6) + marigold(16.6, 17.8, 0.6),
    // A marigold on its stem.
    search: LENS + flower(11, 11, 3.2, 8, 1.9, 'af', 'bf', 1.8) + '<path class="c" d="m16 16 4.5 4.5"/>' + shape(BLADE, 'cf', 20.2, 16.6, 5, 45),
    // A sugar skull crowned with marigolds.
    user:
      '<path d="M12 4.5c-4.1 0-7 2.8-7 6.4 0 2 .9 3.6 2.3 4.7v2.6a2 2 0 0 0 2 2h5.4a2 2 0 0 0 2-2v-2.6c1.4-1.1 2.3-2.7 2.3-4.7 0-3.6-2.9-6.4-7-6.4Z"/>' +
      '<circle class="af" cx="9.2" cy="11.2" r="1.8"/><circle class="af" cx="14.8" cy="11.2" r="1.8"/><circle class="bf" cx="9.2" cy="11.2" r=".7"/><circle class="bf" cx="14.8" cy="11.2" r=".7"/>' +
      '<path class="b" d="M12 14v.5"/><path stroke-width="1.5" d="M10.2 20.2v-2M12 20.2v-2M13.8 20.2v-2"/>' + marigold(7.6, 4.6, 0.62) + marigold(12, 2.9, 0.62) + marigold(16.4, 4.6, 0.62),
    // A marigold, a calavera and a corazón for knobs.
    settings: '<path d="M4 6h16M4 12h16M4 18h16"/>' + marigold(15.5, 6, 0.95) + shape(SKULL, 'kf', 8.5, 12, 6.8) + shape(HEART, 'bf', 16, 18.2, 5.8),
    // The bell has a calavera's face.
    bell:
      BELL_SHELL + BELL_CLAPPER + flower(9.6, 11.2, 1.1, 6, 0.75, 'af', 'bf', 0.65) + flower(14.4, 11.2, 1.1, 6, 0.75, 'af', 'bf', 0.65) +
      '<path class="kf" d="M12 13l-.7 1.3h1.4Z"/><path stroke-width="1.1" d="M8.6 16.2h6.8M9.8 15.3v1.8M11.3 15.3v1.8M12.7 15.3v1.8M14.2 15.3v1.8"/>',
    // A folk-art corazón.
    heart:
      `<path d="${heartPath(12, 20)}"/><path class="c" stroke-width="1.3" stroke-dasharray="0.01 1.9" d="${heartPath(12, 17.2, 0.68)}"/>` + marigold(12, 11, 0.85) + dot('bf', 12, 15, 0.8),
    // A star cut like papel picado.
    star:
      `<path d="${starPath(12, 12.5, 9.6)}"/>` + [0, 72, 144, 216, 288].map((deg, i) => dot(i % 2 ? 'bf' : 'cf', ...polar(12, 12.5, 5.7, deg), 0.9)).join('') + marigold(12, 12.6, 0.75),
    // A trolley of marigolds from the market.
    cart:
      CART_OPEN + WHEELS + shape(BLADE, 'cf', 8.3, 8.4, 3.8, -40) + shape(BLADE, 'cf', 17.4, 8, 3.8, 40) +
      marigold(10, 11.6, 0.8) + marigold(14.6, 11.6, 0.8) + marigold(12.3, 8, 0.8),
    // A monarch butterfly rides in on the letter.
    mail:
      ENVELOPE +
      '<g transform="rotate(14 17 7)"><path class="af" d="M17 6.5c-1-2.2-3-3-4.2-2.2-.9 1.8.6 3.4 4.2 2.2ZM17 6.5c1-2.2 3-3 4.2-2.2.9 1.8-.6 3.4-4.2 2.2Z"/>' +
      '<path class="bf" d="M17 6.8c-1.4.4-2.4 1.6-2 2.8 1.4.2 2.2-.9 2-2.8ZM17 6.8c1.4.4 2.4 1.6 2 2.8-1.4.2-2.2-.9-2-2.8Z"/>' +
      '<path stroke-width="1.3" d="M17 5.2v4.4"/><path stroke-width=".9" d="m17 5.2-.8-1.5M17 5.2l.8-1.5"/></g>',
    // The first and second of November, under papel picado.
    calendar: CALENDAR + flag('af', 4.9, 10.9, 3.4, 3.2) + flag('bf', 10.3, 10.9, 3.4, 3.2) + flag('cf', 15.7, 10.9, 3.4, 3.2) + digit('1', 8.3, 15.4, 0.7, 'a') + digit('2', 13, 15.4, 0.7, 'b'),
    // A speech bubble cut like a paper banner.
    chat:
      '<path d="M4 4h16v11.5l-1.8 1.4-1.8-1.4-1.8 1.4-1.8-1.4-1.8 1.4-1.8-1.4L4 20Z"/>' +
      shape(DIAMOND, 'cf', 8, 9.6, 3.8) + shape(DIAMOND, 'bf', 12, 9.6, 3.8) + shape(DIAMOND, 'af', 16, 9.6, 3.8),
    // Sweeping up the petals.
    trash: bin('b') + dots([[10, 12.6, 1, 'af'], [13.4, 15, 1.1, 'af'], [11.4, 17.2, 0.7, 'af'], [3.2, 19.8, 0.9, 'af'], [20.8, 20.2, 0.9, 'af'], [19.6, 22, 0.6, 'af']]),
    // A photograph, a candle and a marigold: someone remembered.
    folder:
      FOLDER + '<path class="c" stroke-width="1.4" d="M9.5 9.8h5.5v7H9.5Z"/><circle class="kf" cx="12.25" cy="12.3" r="1.1"/>' +
      '<path stroke-width="1.2" d="M10.6 15.8c.2-1.2.8-1.8 1.65-1.8s1.45.6 1.65 1.8"/><path class="b" stroke-width="1.6" d="M6.6 17.4v-2.8"/>' + flame('af', 6.6, 14.2, 2.2) +
      marigold(17.4, 15.8, 0.55),
    // The ofrenda.
    image:
      FRAME + [-72, -48, -24, 0, 24, 48, 72].map((deg, i) => dot(i % 2 ? 'bf' : 'af', ...polar(12, 14.6, 6.5, deg), 1)).join('') +
      '<circle cx="12" cy="12.6" r="1.7" stroke-width="1.5"/><path stroke-width="1.5" d="M8.8 18.6c.3-2 1.5-3.1 3.2-3.1s2.9 1.1 3.2 3.1"/>' +
      '<path class="c" stroke-width="1.6" d="M6.2 18.6v-2.2M17.8 18.6v-2.2"/>' + flame('af', 6.2, 16, 2) + flame('af', 17.8, 16, 2),
    // ── the second ten ──
    // Three strings of papel picado.
    menu:
      flag('bf', 5, 4.5) + flag('cf', 9.8, 4.5) + flag('df', 14.6, 4.5) + flag('af', 7.4, 11) + flag('bf', 12.2, 11) + flag('cf', 17, 11) + flag('df', 5, 17.5) + flag('af', 9.8, 17.5) + flag('bf', 14.6, 17.5) +
      '<path d="M3.5 4.5h17M3.5 11h17M3.5 17.5h17"/>',
    // Pan de muerto, seen from above.
    close:
      '<circle class="a" cx="12" cy="12" r="9"/><path d="M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"/>' +
      dots([[7.4, 7.4, 1.6, 'kf'], [16.6, 16.6, 1.6, 'kf'], [16.6, 7.4, 1.6, 'kf'], [7.4, 16.6, 1.6, 'kf'], [12, 12, 2.2, 'kf']]),
    // A tick with a cempasúchil.
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>' + marigold(6.6, 6.6, 1),
    // A marigold where the lines cross.
    plus: '<path d="M12 4.5v15M4.5 12h15"/>' + marigold(12, 12, 1.3),
    // The path of petals that leads home.
    arrow: dots([[4, 12, 1.4, 'af'], [7.4, 12, 1.4, 'bf'], [10.8, 12, 1.4, 'af'], [14.2, 12, 1.4, 'bf']]) + '<path d="M17.5 12H20M14.5 6.5 20 12l-5.5 5.5"/>',
    // An offering for the ofrenda.
    download: '<path d="M12 2.5v9M8 7.5l4 4 4-4"/><path d="M8 16h8M4 20.5h16"/>' + marigold(5, 16.4, 0.75) + marigold(19, 16.4, 0.75),
    // Three calaveras.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + shape(SKULL, 'bf', 18, 5.5, 8) + shape(SKULL, 'cf', 6, 12, 8) + shape(SKULL, 'df', 18, 18.5, 8),
    // A marigold where the key goes.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + marigold(12, 16, 1.05),
    // A clock with a calavera's grin.
    clock:
      '<circle cx="12" cy="12" r="9"/>' + dot('bf', 8.4, 9.4, 1.8) + dot('cf', 15.6, 9.4, 1.8) +
      '<path d="M12 8v4.5l2.6 1.4"/><path stroke-width="1.3" d="M8.2 17.2h7.6M9.8 16.2v2M12 16.2v2M14.2 16.2v2"/>',
    // Where the calaveras gather.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + shape(SKULL, 'bf', 12, 10.1, 8.8),
    // ── end ──
  },
};
