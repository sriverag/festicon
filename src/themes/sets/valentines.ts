import { BELL_SHELL, CART_OPEN, DOTS, ENVELOPE, FOLDER, FRAME, HEART, HOME_SHELL, USER_LOW, WHEELS, bin, bow, digit, heartPath, mirror, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const wing =
  '<path class="bf" d="M6.200 17.600C4.800 15 3.200 12.400 1.200 10.400c-.3 1.600 0 2.800.7 3.800-.5.2-.9.6-1 1.200.9.2 1.500.7 1.900 1.300-.3.4-.4.9-.3 1.400 1.300.3 2.600.2 3.700-.5Z"/>';

export const valentines: Theme = {
  id: 'valentines',
  name: "Valentine's Day",
  colors: ['#e63946', '#ff8fa3'],
  icons: {
    // Love lives here: a heart on the front, more drifting off the roof.
    home: HOME_SHELL + shape(HEART, 'af', 12, 14.6, 7.6) + shape(HEART, 'bf', 19.4, 4.4, 3.8) + shape(HEART, 'af', 21.6, 1.7, 2.4),
    // A heart-shaped lens on Cupid's arrow.
    search:
      `<path d="${heartPath(11, 17.6, 0.9)}"/><path class="b" stroke-width="1.500" d="M7.300 9.500a2.500 2.500 0 0 1 2.500-2.500"/>` +
      '<path d="m15.200 14.800 5 5"/><path class="bf" d="M18 17.200h3.200l1.400 1.400h-3.200ZM17.200 18v3.200l1.400 1.400v-3.200Z"/>',
    // Cupid.
    user: USER_LOW + wing + mirror(wing) + shape(HEART, 'af', 12, 4.300, 4.600),
    // Each slider is an arrow through a heart.
    settings:
      '<path d="M3 7h18M18.800 5.200 21 7l-2.200 1.800M3 17h18M5.200 15.200 3 17l2.200 1.800"/>' +
      '<path class="b" stroke-width="1.400" d="M3 7 1.800 5.600M3 7 1.800 8.400M5 7 3.800 5.600M5 7 3.800 8.400M21 17l1.200-1.400M21 17l1.200 1.400M19 17l1.200-1.400M19 17l1.200 1.400"/>' +
      shape(HEART, 'af', 14, 7.200, 6.600) + shape(HEART, 'bf', 10, 17.200, 6.600),
    // A bow on top and a heart for a clapper.
    bell: BELL_SHELL + shape(HEART, 'af', 12, 21.2, 4.8) + bow('bf', 12, 4.6, 3.4, 'af'),
    // Struck by Cupid's arrow.
    heart:
      `<path d="${heartPath(12, 19.5, 0.85)}"/>` +
      '<path class="a" stroke-width="1.800" d="M2 19 6.600 15.550M18.600 6.550 20.500 5.150"/><path class="af" d="M22.300 3.800 21 6.400 19.400 4.300Z"/>' +
      '<path class="b" stroke-width="1.500" d="M3.600 17.800H1.700M3.600 17.800l-.3 1.900M5.200 16.600H3.300M5.200 16.600l-.3 1.900"/>',
    // A lovestruck star.
    star:
      `<path d="${starPath(12, 12.5, 9.6)}"/>` + shape(HEART, 'af', 9.9, 11.6, 3.600) + shape(HEART, 'af', 14.1, 11.6, 3.600) +
      '<path class="b" stroke-width="1.400" d="M10.500 14.900c.9.8 2.100.8 3 0"/>',
    // A present in the trolley and a heart balloon tied to it.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M8.800 9.800h5.200v4.300H8.800Z"/><path class="a" stroke-width="1.300" d="M11.400 9.800v4.300"/>' +
      shape(HEART, 'af', 16.2, 4.400, 6.800) + '<path class="a" stroke-width="1.100" d="M16.200 7.600c-.6 1.500.6 2.500 0 4v2.400"/>',
    // A love letter.
    mail:
      `<g transform="translate(0 1.500)">${ENVELOPE}</g>` + shape(HEART, 'af', 12, 15, 7.200) + shape(HEART, 'bf', 18.6, 2.600, 3.400) + shape(HEART, 'bf', 14.800, 3.200, 2.200),
    // The fourteenth.
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' +
      digit('1', 6.6, 12.5, 1) + digit('4', 10.2, 12.5, 1) + shape(HEART, 'bf', 17, 15.6, 4.6),
    // A heart-shaped speech bubble.
    chat: `<path d="${heartPath(12, 19.5, 0.96)}"/>` + DOTS('a', 11),
    // Heartbreak goes in the bin.
    trash: bin('a') + shape(HEART, 'bf', 12, 13.6, 6.400) + '<path stroke-width="1.100" d="m12.300 11.600-1.200 1.500 1.700.8-1 1.700"/>',
    // A diary with a heart-shaped lock.
    folder:
      FOLDER + '<path class="a" stroke-width="1.500" d="M10.200 12v-1.200a1.800 1.800 0 0 1 3.600 0V12"/>' + shape(HEART, 'af', 12, 14.6, 6.400) +
      '<circle class="kf" cx="12" cy="13.900" r=".75"/><path stroke-width="1" d="M12 14v1.300"/>',
    // A photo of the two of you.
    image:
      FRAME + '<circle cx="9.200" cy="11.800" r="2" stroke-width="1.600"/><circle cx="14.800" cy="11.800" r="2" stroke-width="1.600"/>' +
      '<path stroke-width="1.600" d="M5.600 19c.2-2.300 1.600-3.700 3.600-3.700 1.200 0 2.200.5 2.800 1.400M18.400 19c-.2-2.300-1.600-3.700-3.600-3.700-1.200 0-2.200.5-2.800 1.400"/>' +
      shape(HEART, 'af', 12, 7.600, 3.800),
    // ── the second ten ──
    // Three lines, each one opened with a heart.
    menu: '<path d="M10.500 6H20M10.500 12H20M10.500 18H20"/>' + shape(HEART, 'af', 5.5, 6, 5.4) + shape(HEART, 'bf', 5.5, 12, 5.4) + shape(HEART, 'af', 5.5, 18, 5.4),
    // Two of Cupid's arrows, crossed.
    close:
      '<path d="M6.500 18 16 8.500M17.500 18 8 8.500"/><path class="b" stroke-width="1.500" d="M6.500 18v-3M6.500 18h3M17.500 18v-3M17.500 18h-3"/>' +
      shape(HEART, 'af', 17.2, 7, 6.4, 45) + shape(HEART, 'af', 6.8, 7, 6.4, -45),
    // A tick that ends in a heart.
    check: '<path d="m4.500 12.500 5 5 7.500-8"/>' + shape(HEART, 'af', 18.6, 6.8, 7, 20),
    // Love, added.
    plus: '<path d="M12 5v14M5 12h14"/>' + shape(HEART, 'af', 12, 12.3, 8.6) + shape(HEART, 'bf', 18.2, 5.8, 4.6, 15),
    // Cupid's arrow, through a heart.
    arrow:
      `<path class="a" d="${heartPath(9.8, 17.2, 0.6)}"/><path d="M2.800 12H20M14.500 6.500 20 12l-5.500 5.500"/>` +
      '<path class="b" stroke-width="1.500" d="M2.800 12 1.600 10M2.800 12l-1.200 2M5.200 12 4 10M5.200 12 4 14"/>',
    // An arrow with a heart for a head, coming down.
    download:
      '<path d="M12 3.500v6M4 20.500h16"/><path class="b" stroke-width="1.500" d="M12 3.500 10 2M12 3.500 14 2M12 6 10 4.500M12 6l2-1.500"/>' + shape(HEART, 'af', 12, 12.6, 9.6),
    // Three hearts, linked.
    share: '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/>' + shape(HEART, 'af', 18, 5.6, 7.4) + shape(HEART, 'bf', 6, 12.1, 7.4) + shape(HEART, 'af', 18, 18.600, 7.4),
    // A love lock, like the ones left on bridges.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' + shape(HEART, 'af', 12, 16.2, 6.8),
    // Time for the date.
    clock: `<path d="${heartPath(12, 21.2, 1.05)}"/><path class="a" d="M12 8.800V13l2.800 1.600"/>`,
    // Meet me here.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + shape(HEART, 'af', 12, 10.3, 7.6),
    // ── end ──
  },
};
