import { BAT, BELL_CLAPPER, CRESCENT, DOTS, FOLDER, FRAME, G, LENS, WHEELS, dateNumber, heartPath, mirror, starPath } from '../kit.js';
import type { Theme } from '../types.js';

const STEM = 'M5.4 3.2C5.4 2 5.9 1 7 .4l.8 1C7 1.8 6.7 2.4 6.7 3.2Z';
// Jack-o'-lantern.
const a =
    `<path class="cf" d="${STEM}"/>` +
    '<path fill-rule="evenodd" d="M6 2.9c3 0 5.5 1.9 5.5 4.3S9 11.6 6 11.6.5 9.6.5 7.2 3 2.9 6 2.9ZM3.4 6.7 4.6 5.3l.9 1.6ZM8.6 6.7 7.4 5.3l-.9 1.6ZM3.4 8.2c1.5 1.5 3.7 1.5 5.2 0L7.6 9.5 6 8.9l-1.6.6Z"/>';
// Bat.
const b = '<path class="bf" d="M6 5 5.2 3.4 4.8 5.2C3.4 4 1.8 4.2.4 5.4c1.4.2 2.2 1 2.4 2.6 1-.6 2-.4 3.2 1.2C7.2 7.6 8.2 7.4 9.2 8c.2-1.6 1-2.4 2.4-2.6C10.2 4.2 8.6 4 7.2 5.2L6.8 3.4Z"/>';

export const halloween: Theme = {
  id: 'halloween',
  name: 'Halloween',
  colors: ['#f77f00', '#8e44ec', '#4f9d2d'],
  icons: {
    // Haunted house: a crooked roof, lit windows and a bat overhead.
    home: '<path d="M2.5 11 10.5 3l11 8"/><path d="M5 9.5V20h14V9.5"/>' +
      '<path class="af" d="M8 12.4h2.4v2.4H8ZM13.6 12.4H16v2.4h-2.4Z"/><path class="a" d="M10.5 20v-1.5a1.5 1.5 0 0 1 3 0V20"/>' +
      G(b, 18.6, 3.6, 6),
    // A watching eye for a lens, and a broomstick for a handle.
    search:
      LENS + '<circle class="af" cx="11" cy="11" r="3.5"/><circle class="kf" cx="11" cy="11" r="1.5"/>' +
      '<path d="m16 16 2.8 2.8"/><path class="af" d="M17.5 20.1 20.1 17.5 23 21.2 21.2 23Z"/><path class="b" stroke-width="1.4" d="M17.3 19.9 19.9 17.3"/>',
    // Ghost.
    user: '<path d="M6 21V10a6 6 0 0 1 12 0v11l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5Z"/><path class="a" stroke-width="2.4" d="M10 10h.01M14 10h.01"/>',
    // Two bones for sliders, with a pumpkin and a bat for knobs.
    settings: '<path d="M5.5 7.5h13M5.5 16.5h13"/>' +
      [7.5, 16.5].map((y) => [4.6, 19.4].map((x) => `<circle class="kf" cx="${x}" cy="${y - 1}" r="1.3"/><circle class="kf" cx="${x}" cy="${y + 1}" r="1.3"/>`).join('')).join('') +
      G(a, 14.5, 7.2, 7.6) + G(b, 9.5, 16.5, 8.6),
    // The bell wears a witch's hat.
    bell:
      '<path d="M6.5 17v-3.5a5.5 5.5 0 0 1 11 0V17l2 2h-15Z"/>' + BELL_CLAPPER.replace('M10 21', 'M10 22') +
      '<path class="bf" d="M8.8 7.4 12.6.8l2.6 6.6Z"/><path class="b" d="M6.6 7.8h10.8"/>',
    // A heart carved like a jack-o'-lantern.
    heart:
      `<path d="${heartPath(12, 20)}"/><path class="c" d="M12 6.8V5.4c0-1.1.6-1.9 1.7-2.3"/>` +
      '<path class="af" d="M8 11.4l1.7-2.1 1.1 2.4ZM16 11.4l-1.7-2.1-1.1 2.4ZM8.4 13.4c2 2.5 5.2 2.5 7.2 0-2.3 1-4.9 1-7.2 0Z"/>',
    // A star with bat wings.
    star: (() => {
      const wing = '<path class="bf" d="M6.4 11.6C5.2 9.2 3 8.6 1 9.8c1.2.5 1.8 1.4 1.8 2.6.8-.5 1.6-.4 2.2.3.2-.5.7-.9 1.4-1.1Z"/>';
      return `<path d="${starPath(12, 12.5, 7)}"/>` + wing + mirror(wing);
    })(),
    // A trick-or-treat bucket on wheels, with sweets in it.
    cart:
      '<path d="M3 4h2l.9 3.5"/><path d="M5.4 7.5h15c.3 4-1.5 7.5-4 7.5H9.2c-2.4 0-4.1-3.5-3.8-7.5Z"/>' +
      '<path class="af" d="M9.2 10.7l1.3-1.6.9 1.8ZM16.4 10.7l-1.3-1.6-.9 1.8ZM10.3 12.2c1.5 1.4 3.5 1.4 5 0-1.6.5-3.4.5-5 0Z"/>' +
      '<path class="b" stroke-width="1.4" d="M15.5 7.2 16.6 4.6"/><circle class="bf" cx="17.1" cy="3.3" r="1.7"/><path class="c" stroke-width="1.6" d="M11 7.2 10.2 3.8"/>' +
      WHEELS,
    // A letter that flies in on bat wings.
    mail: (() => {
      const wing = '<path class="bf" d="M6.3 12.8C5.4 9.8 3.2 8 .8 8.2c1 .9 1.3 1.9 1.1 3.1 1-.3 1.8 0 2.2.9.6-.3 1.4 0 2.2.6Z"/>';
      return '<rect x="6.5" y="8" width="11" height="9" rx="1.5"/><path d="m7.2 9.2 4.8 3.8 4.8-3.8"/>' + wing + mirror(wing);
    })(),
    // The date is carved on a tombstone.
    calendar: '<path d="M5.5 21V10.5a6.5 6.5 0 0 1 13 0V21"/><path d="M3 21h18"/>' + dateNumber('31', 13.2, 1),
    // A speech bubble dripping with slime.
    chat: '<path d="M4 4h16v11.5a1.5 1.5 0 0 1-3 0V14h-2.5v3.5a1.5 1.5 0 0 1-3 0V14H9l-5 4Z"/>' + DOTS('a', 9),
    // Something is looking out of the bin.
    trash:
      '<path d="M5 9.5h14M6.5 9.5l.9 10.5h9.2l.9-10.5"/><path d="M4.5 6 19 2.8M10 4.6 9.7 3.1l3.8-.8.3 1.5"/>' +
      '<path class="a" stroke-width="2.2" d="M10 7.4h.01M13.6 7.1h.01"/>',
    // A cobwebbed folder with a spider on a thread.
    folder:
      FOLDER +
      '<path class="b" stroke-width="1.1" d="M20 8.5 14.5 13.5M20 8.5l-7 1M20 8.5l-1 7M15.05 9.2Q16.3 10.3 16.3 11.86 18 12.3 19.3 13.45M13 9.5q1.6 1.7 1.5 4 2.5.5 4.5 2"/>' +
      '<path stroke-width="1.1" d="M7.5 7v5.2M6 12.8 4.8 12M6 14.3l-1.3.5M9 12.8l1.2-.8M9 14.3l1.3.5"/><circle class="kf" cx="7.5" cy="13.7" r="1.6"/>',
    // A graveyard at night.
    image: FRAME + '<path d="M4 17.5h16M13.2 17.5v-3a1.8 1.8 0 0 1 3.6 0v3"/>' +
      G(`<path d="${CRESCENT}"/>`, 15.6, 8.4, 5.4) + G(b, 8.4, 9.2, 6),
    // ── the second ten ──
    // Three bones.
    menu:
      '<path d="M6 5.5h12M6 12h12M6 18.5h12"/>' +
      [5.5, 12, 18.5].map((y) => [5.2, 18.8].map((x) => `<circle class="af" cx="${x}" cy="${y - 1}" r="1.25"/><circle class="af" cx="${x}" cy="${y + 1}" r="1.25"/>`).join('')).join(''),
    // Crossed bones.
    close:
      '<path d="M7 7l10 10M17 7 7 17"/>' +
      ([[5.9, 7.3], [7.3, 5.9], [18.1, 16.7], [16.7, 18.1], [16.7, 5.9], [18.1, 7.3], [5.9, 16.7], [7.3, 18.1]] as const).map(([x, y]) => `<circle class="af" cx="${x}" cy="${y}" r="1.35"/>`).join(''),
    // A tick dripping slime.
    check: '<path class="c" d="M9.5 16v2.8M13 12.5v6M16.5 9v3.2"/><path d="m4.5 11 5 5L19.5 5.5"/>',
    // A spider has moved in on the plus.
    plus:
      '<path d="M12 5v14M5 12h14"/><path class="b" stroke-width="1.1" d="M12 12 6.5 6.5M12 8.5Q9.5 9.5 8.5 12M12 5.5Q7.5 7.5 5.5 12"/>' +
      '<path stroke-width="1.1" d="M16.5 12v3.5M15.3 16.3l-1.5-.8M15.2 17.6l-1.6.7M17.7 16.3l1.5-.8M17.8 17.6l1.6.7"/><circle class="kf" cx="16.5" cy="17" r="1.7"/>',
    // A broomstick, pointed the way it flies.
    arrow: '<path d="M8 12h12M14.5 6.5 20 12l-5.5 5.5"/><path class="af" d="M8.5 10.2 2.5 8v8l6-2.2Z"/><path class="b" stroke-width="1.6" d="M8.5 9.6v4.8"/>',
    // Something for the cauldron.
    download:
      '<path d="M12 2.5V11M8.5 7.8l3.5 3.5 3.5-3.5"/><path d="M4.5 15h15M6.3 15c-.9 3.6 1.5 6.5 5.7 6.5s6.6-2.9 5.7-6.5"/>' +
      '<circle class="cf" cx="7" cy="12" r="1.2"/><circle class="cf" cx="16.8" cy="11.6" r="1.5"/><circle class="cf" cx="19.2" cy="8.6" r=".9"/>',
    // Three eyes keeping watch.
    share:
      '<path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/><circle class="af" cx="18" cy="5.5" r="3"/><circle class="af" cx="6" cy="12" r="3"/><circle class="af" cx="18" cy="18.5" r="3"/>' +
      '<circle class="kf" cx="17.3" cy="6" r="1.3"/><circle class="kf" cx="6.9" cy="12" r="1.3"/><circle class="kf" cx="17.3" cy="18" r="1.3"/>',
    // A padlock carved like a lantern.
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>' +
      '<path class="af" d="M7.8 15l1.7-2 1.2 2.3ZM16.2 15l-1.7-2-1.2 2.3ZM8 16.7c2.3 2.4 5.7 2.4 8 0l-1.6 1-1.2-.9-1.2.9-1.2-.9-1.2.9Z"/>',
    // Two minutes to midnight, and a bat.
    clock: '<circle cx="12" cy="12.5" r="8"/><path d="M12 12.5V8M12 12.5 9.8 9.3"/>' + G(b, 18, 4.8, 8.4),
    // The pumpkin patch.
    location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/>' + G(a, 12, 9.8, 8.2),
    // ── end ──
  },
};
