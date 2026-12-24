import { BELL_SHELL, CART_OPEN, DOTS, ENVELOPE, FOLDER, FRAME, HEART, HOME_SHELL, USER_LOW, WHEELS, bin, bow, digit, heartPath, mirror, shape, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const wing =
  '<path class="bf" d="M6.2 17.6C4.8 15 3.2 12.4 1.2 10.4c-.3 1.6 0 2.8.7 3.8-.5.2-.9.6-1 1.2.9.2 1.5.7 1.9 1.3-.3.4-.4.9-.3 1.4 1.3.3 2.6.2 3.7-.5Z"/>';

export const valentines: Theme = {
  id: 'valentines',
  name: "Valentine's Day",
  colors: ['#e63946', '#ff8fa3'],
  icons: {
    // Love lives here: a heart on the front, more drifting off the roof.
    home: HOME_SHELL + shape(HEART, 'af', 12, 14.6, 7.6) + shape(HEART, 'bf', 19.4, 4.4, 3.8) + shape(HEART, 'af', 21.6, 1.7, 2.4),
    // A heart-shaped lens on Cupid's arrow.
    search:
      `<path d="${heartPath(11, 17.6, 0.9)}"/><path class="b" stroke-width="1.5" d="M7.3 9.5a2.5 2.5 0 0 1 2.5-2.5"/>` +
      '<path d="m15.2 14.8 5 5"/><path class="bf" d="M18 17.2h3.2l1.4 1.4h-3.2ZM17.2 18v3.2l1.4 1.4v-3.2Z"/>',
    // Cupid.
    user: USER_LOW + wing + mirror(wing) + shape(HEART, 'af', 12, 4.3, 4.6),
    // Each slider is an arrow through a heart.
    settings:
      '<path d="M3 7h18M18.8 5.2 21 7l-2.2 1.8M3 17h18M5.2 15.2 3 17l2.2 1.8"/>' +
      '<path class="b" stroke-width="1.4" d="M3 7 1.8 5.6M3 7 1.8 8.4M5 7 3.8 5.6M5 7 3.8 8.4M21 17l1.2-1.4M21 17l1.2 1.4M19 17l1.2-1.4M19 17l1.2 1.4"/>' +
      shape(HEART, 'af', 14, 7.2, 6.6) + shape(HEART, 'bf', 10, 17.2, 6.6),
    // A bow on top and a heart for a clapper.
    bell: BELL_SHELL + shape(HEART, 'af', 12, 21.2, 4.8) + bow('bf', 12, 4.6, 3.4, 'af'),
    // Struck by Cupid's arrow.
    heart:
      `<path d="${heartPath(12, 19.5, 0.85)}"/>` +
      '<path class="a" stroke-width="1.8" d="M2 19 6.6 15.55M18.6 6.55 20.5 5.15"/><path class="af" d="M22.3 3.8 21 6.4 19.4 4.3Z"/>' +
      '<path class="b" stroke-width="1.5" d="M3.6 17.8H1.7M3.6 17.8l-.3 1.9M5.2 16.6H3.3M5.2 16.6l-.3 1.9"/>',
    // A lovestruck star.
    star:
      `<path d="${starPath(12, 12.5, 9.6)}"/>` + shape(HEART, 'af', 9.9, 11.6, 3.6) + shape(HEART, 'af', 14.1, 11.6, 3.6) +
      '<path class="b" stroke-width="1.4" d="M10.5 14.9c.9.8 2.1.8 3 0"/>',
    // A present in the trolley and a heart balloon tied to it.
    cart:
      CART_OPEN + WHEELS + '<path class="bf" d="M8.8 9.8h5.2v4.3H8.8Z"/><path class="a" stroke-width="1.3" d="M11.4 9.8v4.3"/>' +
      shape(HEART, 'af', 16.2, 4.4, 6.8) + '<path class="a" stroke-width="1.1" d="M16.2 7.6c-.6 1.5.6 2.5 0 4v2.4"/>',
    // A love letter.
    mail:
      `<g transform="translate(0 1.5)">${ENVELOPE}</g>` + shape(HEART, 'af', 12, 15, 7.2) + shape(HEART, 'bf', 18.6, 2.6, 3.4) + shape(HEART, 'bf', 14.8, 3.2, 2.2),
    // The fourteenth.
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' +
      digit('1', 6.6, 12.5, 1) + digit('4', 10.2, 12.5, 1) + shape(HEART, 'bf', 17, 15.6, 4.6),
    // A heart-shaped speech bubble.
    chat: `<path d="${heartPath(12, 19.5, 0.96)}"/>` + DOTS('a', 11),
    // Heartbreak goes in the bin.
    trash: bin('a') + shape(HEART, 'bf', 12, 13.6, 6.4) + '<path stroke-width="1.1" d="m12.3 11.6-1.2 1.5 1.7.8-1 1.7"/>',
    // A diary with a heart-shaped lock.
    folder:
      FOLDER + '<path class="a" stroke-width="1.5" d="M10.2 12v-1.2a1.8 1.8 0 0 1 3.6 0V12"/>' + shape(HEART, 'af', 12, 14.6, 6.4) +
      '<circle class="kf" cx="12" cy="13.9" r=".75"/><path stroke-width="1" d="M12 14v1.3"/>',
    // A photo of the two of you.
    image:
      FRAME + '<circle cx="9.2" cy="11.8" r="2" stroke-width="1.6"/><circle cx="14.8" cy="11.8" r="2" stroke-width="1.6"/>' +
      '<path stroke-width="1.6" d="M5.6 19c.2-2.3 1.6-3.7 3.6-3.7 1.2 0 2.2.5 2.8 1.4M18.4 19c-.2-2.3-1.6-3.7-3.6-3.7-1.2 0-2.2.5-2.8 1.4"/>' +
      shape(HEART, 'af', 12, 7.6, 3.8),
    // ── the second ten ──
    // Three lines, each one opened with a heart.
    menu: '<path d="M10.5 6H20M10.5 12H20M10.5 18H20"/>' + shape(HEART, 'af', 5.5, 6, 5.4) + shape(HEART, 'bf', 5.5, 12, 5.4) + shape(HEART, 'af', 5.5, 18, 5.4),
    // Two of Cupid's arrows, crossed.
    close:
      '<path d="M6.5 18 16 8.5M17.5 18 8 8.5"/><path class="b" stroke-width="1.5" d="M6.5 18v-3M6.5 18h3M17.5 18v-3M17.5 18h-3"/>' +
      shape(HEART, 'af', 17.2, 7, 6.4, 45) + shape(HEART, 'af', 6.8, 7, 6.4, -45),
    // A tick that ends in a heart.
    check: '<path d="m4.5 12.5 5 5 7.5-8"/>' + shape(HEART, 'af', 18.6, 6.8, 7, 20),
    // Love, added.
    plus: '<path d="M12 5v14M5 12h14"/>' + shape(HEART, 'af', 12, 12.3, 8.6) + shape(HEART, 'bf', 18.2, 5.8, 4.6, 15),
    // Cupid's arrow, through a heart.
    arrow:
      `<path class="a" d="${heartPath(9.8, 17.2, 0.6)}"/><path d="M2.8 12H20M14.5 6.5 20 12l-5.5 5.5"/>` +
      '<path class="b" stroke-width="1.5" d="M2.8 12 1.6 10M2.8 12l-1.2 2M5.2 12 4 10M5.2 12 4 14"/>',
    // An arrow with a heart for a head, coming down.
    download:
      '<path d="M12 3.5v6M4 20.5h16"/><path class="b" stroke-width="1.5" d="M12 3.5 10 2M12 3.5 14 2M12 6 10 4.5M12 6l2-1.5"/>' + shape(HEART, 'af', 12, 12.6, 9.6),
    // Three hearts, linked.
    share: '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>' + shape(HEART, 'af', 18, 5.6, 7.4) + shape(HEART, 'bf', 6, 12.1, 7.4) + shape(HEART, 'af', 18, 18.6, 7.4),
    // A love lock, like the ones left on bridges.
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' + shape(HEART, 'af', 12, 16.2, 6.8),
    // Time for the date.
    clock: `<path d="${heartPath(12, 21.2, 1.05)}"/><path class="a" d="M12 8.8V13l2.8 1.6"/>`,
    // Meet me here.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + shape(HEART, 'af', 12, 10.3, 7.6),
    // ── end ──
  },
};
