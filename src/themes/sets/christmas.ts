import { BELL_CLAPPER, DOTS, FOLDER, FRAME, G, HOME_SHELL, LENS, USER_LOW, heartPath, spark, starPath } from '../kit.js';
import type { Theme } from '../types.js';

// Tree, gift and bauble.
const a = '<path class="bf" d="M6 .6 8.600 4H7.400l2.400 3.200H8.200l2.600 3.200H6.800v1.200H5.200v-1.200H1.200l2.600-3.200H2.200L4.600 4H3.400Z"/>';
const b =
    '<path d="M1.600 5.800h8.800v5.400H1.600ZM.8 3h10.400v2.200H.8Z"/><path class="cf" d="M5.200 3h1.600v8.200H5.200Z"/>' +
    '<path class="cf" d="M6 3C5 1 3.400.6 3 1.600 2.600 2.600 4 3 6 3ZM6 3c1-2 2.600-2.400 3-1.400C9.400 2.600 8 3 6 3Z"/>';

export const christmas: Theme = {
  id: 'christmas',
  name: 'Christmas',
  colors: ['#d62828', '#2d8a4e', '#e9a800'],
  icons: {
    // Chimney, a wreath on the wall and lights strung under the roof.
    home:
      HOME_SHELL +
      '<path d="M16 6.300V4h2.500v4.400"/><circle class="b" cx="12" cy="14.800" r="2.600"/><path class="af" d="M12 16.500c-1.300.2-2.200 1-2.200 2 1 .3 1.900-.3 2.200-1.200.3.900 1.200 1.500 2.200 1.200 0-1-.9-1.800-2.200-2Z"/>' +
      '<circle class="af" cx="7.300" cy="10" r=".95"/><circle class="cf" cx="9.800" cy="7.900" r=".95"/><circle class="af" cx="12" cy="6.300" r=".95"/><circle class="cf" cx="14.200" cy="7.900" r=".95"/><circle class="af" cx="16.700" cy="10" r=".95"/>',
    // The lens is a bauble and the handle a candy cane.
    search: LENS + '<rect class="cf" x="9.500" y=".9" width="3" height="2.300" rx=".5"/>' + G(a, 11, 11, 8) +
      '<path class="a" d="m16 16 4.200 4.200a1.700 1.700 0 0 0 2.400-2.400"/>',
    // Santa hat.
    user:
      USER_LOW +
      '<path class="af" d="M8.500 6.500C9 3.500 10.900 1.500 13.300 1.500c2.100 0 3.600 1.600 3.800 3.900l-1.300.3c-.3-.9-.8-1.500-1.500-1.800.6.900 1 1.700 1.200 2.600Z"/>' +
      '<path stroke-width="2.200" d="M8.200 7.300h7.600"/><circle class="kf" cx="17" cy="6.300" r="1.300"/>',
    // The cog is a wreath, tied with a bow.
    settings:
      '<circle class="b" cx="12" cy="11.500" r="7" stroke-width="3.400" stroke-dasharray="2.900 1.500" stroke-linecap="butt"/><circle cx="12" cy="11.500" r="2.600"/>' +
      '<path class="af" d="M12 18.500c-1.800-2.200-4.200-2.600-4.700-1.300-.5 1.400 1.700 2.200 4.700 1.300ZM12 18.500c1.800-2.200 4.200-2.600 4.700-1.300.5 1.400-1.700 2.200-4.700 1.300ZM12 18.500l-1.800 3.700 1.800-1 1.800 1Z"/>',
    // Bell with a bow.
    bell:
      '<path d="M6.500 17v-4a5.500 5.500 0 0 1 11 0v4l2 2h-15Z"/>' + BELL_CLAPPER.replace('M10 21', 'M10 22') +
      '<path class="af" d="M12 6.200C10.400 3.800 8 3 7.400 4.400 6.800 5.800 9 6.800 12 6.200ZM12 6.200c1.600-2.400 4-3.200 4.600-1.800.6 1.400-1.600 2.400-4.600 1.800Z"/><circle class="cf" cx="12" cy="6" r="1.100"/>',
    // A heart-shaped tree ornament.
    heart: `<path d="${heartPath(12, 20.8, 0.92)}"/><rect class="cf" x="10.500" y="5.600" width="3" height="2.600" rx=".5"/>` +
      '<path class="c" stroke-width="1.400" d="M12 5.600V4.200a1.300 1.300 0 0 1 2.600 0"/>' + G(a, 12, 13.8, 6),
    // Tree-topper star with rays.
    star:
      `<path d="${starPath(12, 12.5, 7.2)}"/>` +
      '<path class="c" stroke-width="1.600" d="' +
      [-54, 18, 90, 162, 234]
        .map((deg) => {
          const a = (deg * Math.PI) / 180;
          const p = (r: number) => `${(12 + r * Math.cos(a)).toFixed(1)} ${(12.5 + r * Math.sin(a)).toFixed(1)}`;
          return `M${p(7.4)}L${p(9.8)}`;
        })
        .join('') +
      '"/>',
    // A sleigh loaded with a gift and a tree.
    cart: '<path d="M3.500 5c0 5.500 1.800 9 5.500 9H18c1.700 0 3-1.300 3-3 0-1.400-1-2.300-2.300-2.300M8.500 14v5.500M15.500 14v5.500"/>' +
      '<path class="c" d="M5 19.500h12.500c2 0 3.300-1 3.500-2.800"/>' + G(b, 10.4, 9.900, 6.200) + G(a, 15.6, 9.300, 6.600),
    // An envelope sealed with holly.
    mail:
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 6.500 8.500 6.500 8.500-6.500"/>' +
      '<path class="bf" d="M12 13c-2.600.6-4.600 2.200-5.200 4.400 2.400.4 4.400-.9 5.200-4.400ZM12 13c2.600.6 4.600 2.200 5.200 4.400-2.400.4-4.400-.9-5.200-4.400Z"/>' +
      '<circle class="af" cx="11.100" cy="12.500" r="1.200"/><circle class="af" cx="13" cy="12.400" r="1.200"/><circle class="af" cx="12.100" cy="14" r="1.200"/>',
    // An advent calendar, one door open.
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>' +
      '<path stroke-width="1.300" d="M6.200 12.300H9v2.600H6.200ZM10.600 12.300h2.800v2.600h-2.800ZM6.200 16.400H9V19H6.200ZM15 16.400h2.800V19H15Z"/>' +
      `<path class="af" d="M10.300 16.100h3.400v3.200h-3.400Z"/><path class="cf" d="${spark(16.4, 13.6, 2)}"/>`,
    // A speech bubble in a Santa hat.
    chat:
      '<path d="M4 8h16v9H9l-5 4Z"/>' + DOTS('b', 12.5) +
      '<path class="af" d="M2.600 8.400C3 5 5.200 2.600 8 2.400c1.800-.1 3.200 1 3.600 2.800l-1.500-.2C9.600 6 9.800 7.200 10.400 8.400Z"/><circle class="kf" cx="11.700" cy="5.500" r="1.300"/>',
    // Someone is stuck in the chimney.
    trash:
      '<path d="M4.500 9.500h15M6.500 9.500l.9 10.500h9.200l.9-10.500"/><path stroke-width="1.200" d="M7.300 13h9.400M7.600 16.500h8.800M12 9.500V13M9.800 13v3.500M14.200 13v3.500M12 16.500V20"/>' +
      '<path class="a" stroke-width="2.600" stroke-linecap="butt" d="M10.800 8.400 9.200 4.800M13.200 8.400l1.600-3.600"/>' +
      '<ellipse class="kf" cx="7.900" cy="3.500" rx="2.600" ry="1.500" transform="rotate(-20 7.900 3.500)"/><ellipse class="kf" cx="16.100" cy="3.500" rx="2.600" ry="1.500" transform="rotate(20 16.100 3.500)"/>',
    // A folder wrapped as a present.
    folder:
      FOLDER + '<path class="a" d="M14 7v12M3 13h18"/>' +
      '<path class="cf" d="M14 13c-1.300-2-3.300-2.600-3.800-1.400-.5 1.200 1.300 2 3.800 1.400ZM14 13c1.300-2 3.300-2.600 3.800-1.400.5 1.200-1.300 2-3.800 1.400Z"/>',
    // The tree, lit, with a present under it.
    image:
      FRAME + '<path class="b" d="M11 9.300 8.200 12.700h1.400L7 16.400h8l-2.600-3.700h1.400Z"/><path d="M11 16.400v2"/>' +
      `<path class="cf" d="${spark(11, 7.100, 1.800)}"/><path class="af" d="M15.800 14.800h3v3.400h-3Z"/><path class="c" stroke-width="1.100" d="M17.300 14.800v3.400"/>`,
    // ── the second ten ──
    // Three sticks of candy cane.
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.600 3" d="M5.500 6h14M5.500 12h14M5.500 18h14"/>',
    // Two candy canes, crossed.
    close:
      '<path d="M6 18.500 15.500 9a2.300 2.300 0 0 1 3.300 3.300M18 18.500 8.500 9a2.300 2.300 0 0 0-3.300 3.300"/>' +
      '<path class="a" stroke-linecap="butt" stroke-dasharray="1.600 2.600" d="M7.200 17.300 15.500 9M16.800 17.300 8.500 9"/>',
    // A sprig of fir, ticked with two berries.
    check:
      '<path d="m4.500 12.500 5 5L19.500 7"/><path class="b" stroke-width="1.400" d="M12.500 14.500l-1.900-1.900M15 12l-1.900-1.900M17.500 9.500l-1.900-1.900M12.500 14.500l1.900 1.900M15 12l1.900 1.900M17.500 9.500l1.900 1.900"/>' +
      '<circle class="af" cx="7.600" cy="19" r="1.400"/><circle class="af" cx="10.300" cy="20" r="1.400"/>',
    // A present seen from above: the ribbon makes the plus.
    plus:
      '<rect x="4" y="4" width="16" height="16" rx="1.500" stroke-width="1.300"/><path class="a" stroke-width="2.600" stroke-linecap="butt" d="M12 4v16M4 12h16"/>' +
      '<path class="cf" d="M12 12C10.200 9 7.600 8.200 7 9.700c-.6 1.500 1.800 2.700 5 2.300ZM12 12c1.800-3 4.400-3.800 5-2.300.6 1.500-1.800 2.700-5 2.300Z"/><circle class="kf" cx="12" cy="12" r="1.300"/>',
    // The arrow has antlers and a red nose.
    arrow:
      '<path d="M3.500 13.500h15M13.500 8l5.500 5.500-5.500 5.500"/><path stroke-width="1.500" d="M8 13.500V6.500M8 10 5.500 8.200M8 8.500l2.300-1.700M11.500 13.500v-5M11.500 11l2-1.400"/>' +
      '<circle class="af" cx="20.300" cy="13.500" r="2"/>',
    // A present on its way down the chimney.
    download: G(b, 12, 4.200, 6.600) + '<path d="M12 9.300v5M8.500 11l3.500 3.500 3.500-3.500"/><path class="a" d="M4.500 17.800h15"/><path d="M6.500 19V22M17.500 19V22"/><path stroke-width="1.200" d="M9.500 20.600h5"/>',
    // Three baubles on one string.
    share:
      '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/><circle class="af" cx="18" cy="5.700" r="2.900"/><circle class="cf" cx="6" cy="12.200" r="2.900"/><circle class="bf" cx="18" cy="18.700" r="2.900"/>' +
      '<path class="kf" d="M17.100 1.600h1.800v1.600h-1.800ZM5.100 8.100h1.800v1.600H5.100ZM17.100 14.600h1.800v1.600h-1.800Z"/>',
    // A padlock wrapped as a present, with a candy-cane shackle.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/><path class="a" stroke-linecap="butt" stroke-dasharray="1.500 2.400" d="M8 10V7.500a4 4 0 0 1 8 0V10"/>' +
      '<path class="b" d="M12 11v10M5 16h14"/><circle class="cf" cx="12" cy="16" r="1.700"/>',
    // A clock dressed with holly.
    clock:
      '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 1.800"/>' +
      '<path class="bf" d="M12 4.600C9.800 2.500 7 2.300 5.200 3.900c1.900 2 4.600 2.300 6.800.7ZM12 4.600c2.200-2.100 5-2.300 6.800-.7-1.900 2-4.600 2.300-6.800.7Z"/>' +
      '<circle class="af" cx="11.100" cy="5" r="1.250"/><circle class="af" cx="12.900" cy="5" r="1.250"/><circle class="af" cx="12" cy="3.600" r="1.250"/>',
    // Where the tree is.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + G(a, 12, 10, 7.600),
    // ── end ──
  },
};
