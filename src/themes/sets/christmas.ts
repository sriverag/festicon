import { BELL_CLAPPER, DOTS, FOLDER, FRAME, G, HOME_SHELL, LENS, USER_LOW, heartPath, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

// Tree, gift and bauble.
const a = '<path class="bf" d="M6 .6 8.6 4H7.4l2.4 3.2H8.2l2.6 3.2H6.8v1.2H5.2v-1.2H1.2l2.6-3.2H2.2L4.6 4H3.4Z"/>';
const b =
    '<path d="M1.6 5.8h8.8v5.4H1.6ZM.8 3h10.4v2.2H.8Z"/><path class="cf" d="M5.2 3h1.6v8.2H5.2Z"/>' +
    '<path class="cf" d="M6 3C5 1 3.4.6 3 1.6 2.6 2.6 4 3 6 3ZM6 3c1-2 2.6-2.4 3-1.4C9.4 2.6 8 3 6 3Z"/>';

export const christmas: Theme = {
  id: 'christmas',
  name: 'Christmas',
  colors: ['#d62828', '#2d8a4e', '#e9a800'],
  icons: {
    // Chimney, a wreath on the wall and lights strung under the roof.
    home:
      HOME_SHELL +
      '<path d="M16 6.3V4h2.5v4.4"/><circle class="b" cx="12" cy="14.8" r="2.6"/><path class="af" d="M12 16.5c-1.3.2-2.2 1-2.2 2 1 .3 1.9-.3 2.2-1.2.3.9 1.2 1.5 2.2 1.2 0-1-.9-1.8-2.2-2Z"/>' +
      '<circle class="af" cx="7.3" cy="10" r=".95"/><circle class="cf" cx="9.8" cy="7.9" r=".95"/><circle class="af" cx="12" cy="6.3" r=".95"/><circle class="cf" cx="14.2" cy="7.9" r=".95"/><circle class="af" cx="16.7" cy="10" r=".95"/>',
    // The lens is a bauble and the handle a candy cane.
    search: LENS + '<rect class="cf" x="9.5" y=".9" width="3" height="2.3" rx=".5"/>' + G(a, 11, 11, 8) +
      '<path class="a" d="m16 16 4.2 4.2a1.7 1.7 0 0 0 2.4-2.4"/>',
    // Santa hat.
    user:
      USER_LOW +
      '<path class="af" d="M8.5 6.5C9 3.5 10.9 1.5 13.3 1.5c2.1 0 3.6 1.6 3.8 3.9l-1.3.3c-.3-.9-.8-1.5-1.5-1.8.6.9 1 1.7 1.2 2.6Z"/>' +
      '<path stroke-width="2.2" d="M8.2 7.3h7.6"/><circle class="kf" cx="17" cy="6.3" r="1.3"/>',
    // The cog is a wreath, tied with a bow.
    settings:
      '<circle class="b" cx="12" cy="11.5" r="7" stroke-width="3.4" stroke-dasharray="2.9 1.5" stroke-linecap="butt"/><circle cx="12" cy="11.5" r="2.6"/>' +
      '<path class="af" d="M12 18.5c-1.8-2.2-4.2-2.6-4.7-1.3-.5 1.4 1.7 2.2 4.7 1.3ZM12 18.5c1.8-2.2 4.2-2.6 4.7-1.3.5 1.4-1.7 2.2-4.7 1.3ZM12 18.5l-1.8 3.7 1.8-1 1.8 1Z"/>',
    // Bell with a bow.
    bell:
      '<path d="M6.5 17v-4a5.5 5.5 0 0 1 11 0v4l2 2h-15Z"/>' + BELL_CLAPPER.replace('M10 21', 'M10 22') +
      '<path class="af" d="M12 6.2C10.4 3.8 8 3 7.4 4.4 6.8 5.8 9 6.8 12 6.2ZM12 6.2c1.6-2.4 4-3.2 4.6-1.8.6 1.4-1.6 2.4-4.6 1.8Z"/><circle class="cf" cx="12" cy="6" r="1.1"/>',
    // A heart-shaped tree ornament.
    heart: `<path d="${heartPath(12, 20.8, 0.92)}"/><rect class="cf" x="10.5" y="5.6" width="3" height="2.6" rx=".5"/>` +
      '<path class="c" stroke-width="1.4" d="M12 5.6V4.2a1.3 1.3 0 0 1 2.6 0"/>' + G(a, 12, 13.8, 6),
    // Tree-topper star with rays.
    star:
      `<path d="${starPath(12, 12.5, 7.2)}"/>` +
      '<path class="c" stroke-width="1.6" d="' +
      [-54, 18, 90, 162, 234]
        .map((deg) => {
          const a = (deg * Math.PI) / 180;
          const p = (r: number) => `${(12 + r * Math.cos(a)).toFixed(1)} ${(12.5 + r * Math.sin(a)).toFixed(1)}`;
          return `M${p(7.4)}L${p(9.8)}`;
        })
        .join('') +
      '"/>',
    // A sleigh loaded with a gift and a tree.
    cart: '<path d="M3.5 5c0 5.5 1.8 9 5.5 9H18c1.7 0 3-1.3 3-3 0-1.4-1-2.3-2.3-2.3M8.5 14v5.5M15.5 14v5.5"/>' +
      '<path class="c" d="M5 19.5h12.5c2 0 3.3-1 3.5-2.8"/>' + G(b, 10.4, 9.9, 6.2) + G(a, 15.6, 9.3, 6.6),
    // An envelope sealed with holly.
    mail:
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>' +
      '<path class="bf" d="M12 13c-2.6.6-4.6 2.2-5.2 4.4 2.4.4 4.4-.9 5.2-4.4ZM12 13c2.6.6 4.6 2.2 5.2 4.4-2.4.4-4.4-.9-5.2-4.4Z"/>' +
      '<circle class="af" cx="11.1" cy="12.5" r="1.2"/><circle class="af" cx="13" cy="12.4" r="1.2"/><circle class="af" cx="12.1" cy="14" r="1.2"/>',
    // An advent calendar, one door open.
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' +
      '<path stroke-width="1.3" d="M6.2 12.3H9v2.6H6.2ZM10.6 12.3h2.8v2.6h-2.8ZM6.2 16.4H9V19H6.2ZM15 16.4h2.8V19H15Z"/>' +
      `<path class="af" d="M10.3 16.1h3.4v3.2h-3.4Z"/><path class="cf" d="${spark(16.4, 13.6, 2)}"/>`,
    // A speech bubble in a Santa hat.
    chat:
      '<path d="M4 8h16v9H9l-5 4Z"/>' + DOTS('b', 12.5) +
      '<path class="af" d="M2.6 8.4C3 5 5.2 2.6 8 2.4c1.8-.1 3.2 1 3.6 2.8l-1.5-.2C9.6 6 9.8 7.2 10.4 8.4Z"/><circle class="kf" cx="11.7" cy="5.5" r="1.3"/>',
    // Someone is stuck in the chimney.
    trash:
      '<path d="M4.5 9.5h15M6.5 9.5l.9 10.5h9.2l.9-10.5"/><path stroke-width="1.2" d="M7.3 13h9.4M7.6 16.5h8.8M12 9.5V13M9.8 13v3.5M14.2 13v3.5M12 16.5V20"/>' +
      '<path class="a" stroke-width="2.6" stroke-linecap="butt" d="M10.8 8.4 9.2 4.8M13.2 8.4l1.6-3.6"/>' +
      '<ellipse class="kf" cx="7.9" cy="3.5" rx="2.6" ry="1.5" transform="rotate(-20 7.9 3.5)"/><ellipse class="kf" cx="16.1" cy="3.5" rx="2.6" ry="1.5" transform="rotate(20 16.1 3.5)"/>',
    // A folder wrapped as a present.
    folder:
      FOLDER + '<path class="a" d="M14 7v12M3 13h18"/>' +
      '<path class="cf" d="M14 13c-1.3-2-3.3-2.6-3.8-1.4-.5 1.2 1.3 2 3.8 1.4ZM14 13c1.3-2 3.3-2.6 3.8-1.4.5 1.2-1.3 2-3.8 1.4Z"/>',
    // The tree, lit, with a present under it.
    image:
      FRAME + '<path class="b" d="M11 9.3 8.2 12.7h1.4L7 16.4h8l-2.6-3.7h1.4Z"/><path d="M11 16.4v2"/>' +
      `<path class="cf" d="${spark(11, 7.1, 1.8)}"/><path class="af" d="M15.8 14.8h3v3.4h-3Z"/><path class="c" stroke-width="1.1" d="M17.3 14.8v3.4"/>`,
    // ── the second ten ──
    // Three sticks of candy cane.
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.6 3" d="M5.5 6h14M5.5 12h14M5.5 18h14"/>',
    // Two candy canes, crossed.
    close:
      '<path d="M6 18.5 15.5 9a2.3 2.3 0 0 1 3.3 3.3M18 18.5 8.5 9a2.3 2.3 0 0 0-3.3 3.3"/>' +
      '<path class="a" stroke-linecap="butt" stroke-dasharray="1.6 2.6" d="M7.2 17.3 15.5 9M16.8 17.3 8.5 9"/>',
    // A sprig of fir, ticked with two berries.
    check:
      '<path d="m4.5 12.5 5 5L19.5 7"/><path class="b" stroke-width="1.4" d="M12.5 14.5l-1.9-1.9M15 12l-1.9-1.9M17.5 9.5l-1.9-1.9M12.5 14.5l1.9 1.9M15 12l1.9 1.9M17.5 9.5l1.9 1.9"/>' +
      '<circle class="af" cx="7.6" cy="19" r="1.4"/><circle class="af" cx="10.3" cy="20" r="1.4"/>',
    // A present seen from above: the ribbon makes the plus.
    plus:
      '<rect x="4" y="4" width="16" height="16" rx="1.5" stroke-width="1.3"/><path class="a" stroke-width="2.6" stroke-linecap="butt" d="M12 4v16M4 12h16"/>' +
      '<path class="cf" d="M12 12C10.2 9 7.6 8.2 7 9.7c-.6 1.5 1.8 2.7 5 2.3ZM12 12c1.8-3 4.4-3.8 5-2.3.6 1.5-1.8 2.7-5 2.3Z"/><circle class="kf" cx="12" cy="12" r="1.3"/>',
    // The arrow has antlers and a red nose.
    arrow:
      '<path d="M3.5 13.5h15M13.5 8l5.5 5.5-5.5 5.5"/><path stroke-width="1.5" d="M8 13.5V6.5M8 10 5.5 8.2M8 8.5l2.3-1.7M11.5 13.5v-5M11.5 11l2-1.4"/>' +
      '<circle class="af" cx="20.3" cy="13.5" r="2"/>',
    // A present on its way down the chimney.
    download: G(b, 12, 4.2, 6.6) + '<path d="M12 9.3v5M8.5 11l3.5 3.5 3.5-3.5"/><path class="a" d="M4.5 17.8h15"/><path d="M6.5 19V22M17.5 19V22"/><path stroke-width="1.2" d="M9.5 20.6h5"/>',
    // Three baubles on one string.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/><circle class="af" cx="18" cy="5.7" r="2.9"/><circle class="cf" cx="6" cy="12.2" r="2.9"/><circle class="bf" cx="18" cy="18.7" r="2.9"/>' +
      '<path class="kf" d="M17.1 1.6h1.8v1.6h-1.8ZM5.1 8.1h1.8v1.6H5.1ZM17.1 14.6h1.8v1.6h-1.8Z"/>',
    // A padlock wrapped as a present, with a candy-cane shackle.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.5 2.4" d="M8 10V7.5a4 4 0 0 1 8 0V10"/>' +
      '<path class="b" d="M12 11v10M5 16h14"/><circle class="cf" cx="12" cy="16" r="1.7"/>',
    // A clock dressed with holly.
    clock:
      '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 1.8"/>' +
      '<path class="bf" d="M12 4.6C9.8 2.5 7 2.3 5.2 3.9c1.9 2 4.6 2.3 6.8.7ZM12 4.6c2.2-2.1 5-2.3 6.8-.7-1.9 2-4.6 2.3-6.8.7Z"/>' +
      '<circle class="af" cx="11.1" cy="5" r="1.25"/><circle class="af" cx="12.9" cy="5" r="1.25"/><circle class="af" cx="12" cy="3.6" r="1.25"/>',
    // Where the tree is.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + G(a, 12, 10, 7.6),
    // ── end ──
  },
};
