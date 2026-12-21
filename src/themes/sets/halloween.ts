import { BAT, BELL_CLAPPER, CRESCENT, DOTS, FOLDER, FRAME, G, LENS, WHEELS, dateNumber, heartPath, mirror, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const STEM = 'M5.4 3.2C5.4 2 5.9 1 7 .4l.8 1C7 1.8 6.700 2.400 6.700 3.200Z';
// Jack-o'-lantern.
const a =
    `<path class="cf" d="${STEM}"/>` +
    '<path fill-rule="evenodd" d="M6 2.9c3 0 5.5 1.9 5.5 4.3S9 11.600 6 11.600.5 9.600.5 7.200 3 2.900 6 2.900ZM3.400 6.700 4.600 5.300l.9 1.600ZM8.600 6.700 7.400 5.300l-.9 1.600ZM3.400 8.200c1.500 1.500 3.700 1.500 5.200 0L7.600 9.500 6 8.900l-1.600.6Z"/>';
// Bat.
const b = '<path class="bf" d="M6 5 5.200 3.400 4.800 5.200C3.400 4 1.800 4.200.4 5.400c1.400.2 2.200 1 2.400 2.600 1-.6 2-.4 3.200 1.200C7.200 7.600 8.200 7.400 9.200 8c.2-1.600 1-2.400 2.400-2.600C10.200 4.200 8.600 4 7.200 5.200L6.800 3.400Z"/>';

export const halloween: Theme = {
  id: 'halloween',
  name: 'Halloween',
  colors: ['#f77f00', '#8e44ec', '#4f9d2d'],
  icons: {
    // Haunted house: a crooked roof, lit windows and a bat overhead.
    home: '<path d="M2.500 11 10.500 3l11 8"/><path d="M5 9.500V20h14V9.500"/>' +
      '<path class="af" d="M8 12.400h2.400v2.400H8ZM13.600 12.400H16v2.400h-2.400Z"/><path class="a" d="M10.500 20v-1.500a1.500 1.500 0 0 1 3 0V20"/>' +
      G(b, 18.6, 3.6, 6),
    // A watching eye for a lens, and a broomstick for a handle.
    search:
      LENS + '<circle class="af" cx="11" cy="11" r="3.500"/><circle class="kf" cx="11" cy="11" r="1.500"/>' +
      '<path d="m16 16 2.800 2.800"/><path class="af" d="M17.500 20.100 20.100 17.500 23 21.200 21.200 23Z"/><path class="b" stroke-width="1.400" d="M17.300 19.900 19.900 17.300"/>',
    // Ghost.
    user: '<path d="M6 21V10a6 6 0 0 1 12 0v11l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500Z"/><path class="a" stroke-width="2.400" d="M10 10h.010M14 10h.010"/>',
    // Two bones for sliders, with a pumpkin and a bat for knobs.
    settings: '<path d="M5.500 7.500h13M5.500 16.500h13"/>' +
      [7.5, 16.5].map((y) => [4.6, 19.4].map((x) => `<circle class="kf" cx="${x}" cy="${y - 1}" r="1.300"/><circle class="kf" cx="${x}" cy="${y + 1}" r="1.300"/>`).join('')).join('') +
      G(a, 14.5, 7.2, 7.6) + G(b, 9.5, 16.5, 8.6),
    // The bell wears a witch's hat.
    bell:
      '<path d="M6.500 17v-3.500a5.500 5.500 0 0 1 11 0V17l2 2h-15Z"/>' + BELL_CLAPPER.replace('M10 21', 'M10 22') +
      '<path class="bf" d="M8.800 7.400 12.600.8l2.600 6.600Z"/><path class="b" d="M6.600 7.800h10.800"/>',
    // A heart carved like a jack-o'-lantern.
    heart:
      `<path d="${heartPath(12, 20)}"/><path class="c" d="M12 6.800V5.400c0-1.100.6-1.900 1.700-2.300"/>` +
      '<path class="af" d="M8 11.400l1.700-2.100 1.100 2.400ZM16 11.400l-1.700-2.100-1.100 2.400ZM8.400 13.400c2 2.500 5.200 2.500 7.200 0-2.300 1-4.900 1-7.200 0Z"/>',
    // A star with bat wings.
    star: (() => {
      const wing = '<path class="bf" d="M6.400 11.600C5.200 9.200 3 8.600 1 9.800c1.200.5 1.800 1.400 1.800 2.600.8-.5 1.600-.4 2.200.3.2-.5.7-.9 1.400-1.100Z"/>';
      return `<path d="${starPath(12, 12.5, 7)}"/>` + wing + mirror(wing);
    })(),
    // A trick-or-treat bucket on wheels, with sweets in it.
    cart:
      '<path d="M3 4h2l.9 3.500"/><path d="M5.400 7.500h15c.3 4-1.500 7.500-4 7.500H9.200c-2.400 0-4.100-3.500-3.800-7.500Z"/>' +
      '<path class="af" d="M9.200 10.700l1.300-1.600.9 1.800ZM16.400 10.700l-1.300-1.600-.9 1.800ZM10.300 12.200c1.500 1.400 3.500 1.400 5 0-1.600.5-3.400.5-5 0Z"/>' +
      '<path class="b" stroke-width="1.400" d="M15.500 7.200 16.600 4.600"/><circle class="bf" cx="17.100" cy="3.300" r="1.700"/><path class="c" stroke-width="1.600" d="M11 7.200 10.200 3.800"/>' +
      WHEELS,
    // A letter that flies in on bat wings.
    mail: (() => {
      const wing = '<path class="bf" d="M6.300 12.800C5.400 9.800 3.200 8 .8 8.200c1 .9 1.300 1.900 1.100 3.100 1-.3 1.800 0 2.200.9.6-.3 1.400 0 2.200.6Z"/>';
      return '<rect x="6.500" y="8" width="11" height="9" rx="1.500"/><path d="m7.200 9.200 4.800 3.800 4.800-3.800"/>' + wing + mirror(wing);
    })(),
    // The date is carved on a tombstone.
    calendar: '<path d="M5.500 21V10.500a6.500 6.500 0 0 1 13 0V21"/><path d="M3 21h18"/>' + dateNumber('31', 13.2, 1),
    // A speech bubble dripping with slime.
    chat: '<path d="M4 4h16v11.500a1.500 1.500 0 0 1-3 0V14h-2.500v3.500a1.500 1.500 0 0 1-3 0V14H9l-5 4Z"/>' + DOTS('a', 9),
    // Something is looking out of the bin.
    trash:
      '<path d="M5 9.500h14M6.500 9.500l.9 10.500h9.200l.9-10.500"/><path d="M4.500 6 19 2.800M10 4.600 9.700 3.100l3.800-.8.3 1.500"/>' +
      '<path class="a" stroke-width="2.200" d="M10 7.400h.010M13.600 7.100h.010"/>',
    // A cobwebbed folder with a spider on a thread.
    folder:
      FOLDER +
      '<path class="b" stroke-width="1.100" d="M20 8.500 14.500 13.500M20 8.500l-7 1M20 8.500l-1 7M15.050 9.200Q16.300 10.300 16.300 11.860 18 12.300 19.300 13.450M13 9.500q1.600 1.700 1.500 4 2.500.5 4.500 2"/>' +
      '<path stroke-width="1.100" d="M7.500 7v5.200M6 12.800 4.800 12M6 14.300l-1.300.5M9 12.800l1.200-.8M9 14.300l1.300.5"/><circle class="kf" cx="7.500" cy="13.700" r="1.600"/>',
    // A graveyard at night.
    image: FRAME + '<path d="M4 17.500h16M13.200 17.500v-3a1.800 1.800 0 0 1 3.600 0v3"/>' +
      G(`<path d="${CRESCENT}"/>`, 15.6, 8.4, 5.4) + G(b, 8.4, 9.2, 6),
    // ── the second ten ──
    // Three bones.
    menu:
      '<path d="M6 5.500h12M6 12h12M6 18.500h12"/>' +
      [5.5, 12, 18.5].map((y) => [5.2, 18.8].map((x) => `<circle class="af" cx="${x}" cy="${y - 1}" r="1.250"/><circle class="af" cx="${x}" cy="${y + 1}" r="1.250"/>`).join('')).join(''),
    // Crossed bones.
    close:
      '<path d="M7 7l10 10M17 7 7 17"/>' +
      ([[5.9, 7.3], [7.3, 5.9], [18.1, 16.7], [16.7, 18.1], [16.7, 5.9], [18.1, 7.3], [5.9, 16.7], [7.3, 18.1]] as const).map(([x, y]) => `<circle class="af" cx="${x}" cy="${y}" r="1.350"/>`).join(''),
    // A tick dripping slime.
    check: '<path class="c" d="M9.500 16v2.800M13 12.500v6M16.500 9v3.200"/><path d="m4.500 11 5 5L19.500 5.500"/>',
    // A spider has moved in on the plus.
    plus:
      '<path d="M12 5v14M5 12h14"/><path class="b" stroke-width="1.100" d="M12 12 6.500 6.500M12 8.500Q9.500 9.500 8.500 12M12 5.500Q7.500 7.500 5.500 12"/>' +
      '<path stroke-width="1.100" d="M16.500 12v3.500M15.300 16.300l-1.500-.8M15.200 17.600l-1.600.7M17.700 16.300l1.500-.8M17.800 17.600l1.600.7"/><circle class="kf" cx="16.500" cy="17" r="1.700"/>',
    // A broomstick, pointed the way it flies.
    arrow: '<path d="M8 12h12M14.500 6.500 20 12l-5.500 5.500"/><path class="af" d="M8.500 10.200 2.500 8v8l6-2.200Z"/><path class="b" stroke-width="1.600" d="M8.500 9.600v4.800"/>',
    // Something for the cauldron.
    download:
      '<path d="M12 2.500V11M8.500 7.800l3.500 3.500 3.500-3.500"/><path d="M4.500 15h15M6.300 15c-.9 3.600 1.500 6.500 5.700 6.500s6.600-2.900 5.700-6.500"/>' +
      '<circle class="cf" cx="7" cy="12" r="1.200"/><circle class="cf" cx="16.800" cy="11.600" r="1.500"/><circle class="cf" cx="19.200" cy="8.600" r=".9"/>',
    // Three eyes keeping watch.
    share:
      '<path d="m8.200 10.800 7.600-4.100M8.200 13.200l7.600 4.100"/><circle class="af" cx="18" cy="5.500" r="3"/><circle class="af" cx="6" cy="12" r="3"/><circle class="af" cx="18" cy="18.500" r="3"/>' +
      '<circle class="kf" cx="17.300" cy="6" r="1.300"/><circle class="kf" cx="6.900" cy="12" r="1.300"/><circle class="kf" cx="17.300" cy="18" r="1.300"/>',
    // A padlock carved like a lantern.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>' +
      '<path class="af" d="M7.800 15l1.700-2 1.200 2.300ZM16.200 15l-1.700-2-1.200 2.300ZM8 16.700c2.300 2.400 5.700 2.400 8 0l-1.600 1-1.200-.9-1.200.9-1.200-.9-1.200.9Z"/>',
    // Two minutes to midnight, and a bat.
    clock: '<circle cx="12" cy="12.500" r="8"/><path d="M12 12.500V8M12 12.500 9.800 9.300"/>' + G(b, 18, 4.800, 8.400),
    // The pumpkin patch.
    location: '<path d="M12 21.500c4.500-4.300 7-7.800 7-11.200a7 7 0 0 0-14 0c0 3.400 2.500 6.900 7 11.200Z"/>' + G(a, 12, 9.800, 8.200),
    // ── end ──
  },
};
