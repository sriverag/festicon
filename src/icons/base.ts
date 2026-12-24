/**
 * A small built-in icon set: 24×24, 2px round strokes, `currentColor`.
 * Same grid and stroke conventions as Lucide/Feather/Tabler, so the festive
 * versions can stand in for those libraries' icons during a festival.
 *
 * Each entry is the inner markup of the <svg>.
 */
export const BASE_ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h5v-6h4v6h5V9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z"/><path d="M10 21h4"/>',
  heart: '<path d="M12 20 4.5 12.5a4.6 4.6 0 0 1 6.5-6.5l1 1 1-1a4.6 4.6 0 0 1 6.5 6.5Z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/>',
  cart: '<path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4Z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m4.5 12.5 5 5L19.5 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M4 20h16"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.4 2.5 6.9 7 11.2Z"/><circle cx="12" cy="10.2" r="2.5"/>',
} as const;

export type BaseIconName = keyof typeof BASE_ICONS;
/** A built-in icon, or the name another library has for it. */
export type IconName = BaseIconName | (string & {});
export const BASE_ICON_NAMES = Object.keys(BASE_ICONS) as BaseIconName[];

/**
 * Names other icon libraries use for the same icons (Lucide, Feather, Tabler,
 * Heroicons, Font Awesome, Bootstrap Icons, Phosphor, Remix, Material), so an
 * app can keep its library and swap in the festive version by the name it
 * already uses. Numbered variations (`home-2`, `cart4`, `user-3`) need no entry.
 *
 * Only the same picture counts: an open lock or a bell with a slash through it
 * says something else, so it has no festive version.
 */
const OTHER_NAMES: Partial<Record<BaseIconName, string>> = {
  home: 'house house-door house-chimney home-modern home-lg',
  search: 'magnifying-glass magnify search-normal zoom',
  user: 'person person-circle profile account account-circle user-round user-circle user-large circle-user circle-user-round',
  settings:
    'cog cogs cog-6-tooth cog-8-tooth gear gears gear-six gear-fine gear-wide gear-wide-connected sliders sliders-h ' +
    'sliders-horizontal sliders-vertical adjustments adjustments-horizontal adjustments-vertical tune',
  bell: 'notifications notifications-active notification bell-ring bell-ringing bell-alert',
  heart: 'favorite like heart-straight cards-heart',
  star: 'grade star-rate star-s',
  cart: 'shopping-cart cart-shopping basket shopping-basket basket-shopping',
  mail: 'envelope email inbox',
  calendar:
    'event today date-range calendar-day calendar-days calendar-date calendar-week calendar-month calendar-today ' +
    'calendar-event calendar-dots calendar-blank',
  chat:
    'message message-square message-circle comment chat-left chat-right chat-square chat-circle chat-centered ' +
    'chat-teardrop chat-bubble chat-bubble-left chat-bubble-oval-left chat-bubble-bottom-center',
  trash: 'delete delete-bin trash-can bin',
  folder: 'folder-open folder2-open folder-closed',
  image: 'photo picture insert-photo image-square',
  menu: 'bars navicon hamburger-menu',
  close: 'x xmark x-mark x-lg times clear',
  check: 'checkmark check-lg done tick',
  plus: 'add plus-lg',
  arrow:
    'arrow-right arrow-forward arrow-narrow-right arrow-small-right arrow-right-long arrow-long-right ' +
    'long-arrow-right long-arrow-alt-right east',
  download: 'arrow-down-tray file-download download-simple',
  share: 'share-nodes share-network share-square share-from-square',
  lock: 'lock-closed lock-keyhole lock-key lock-simple padlock',
  clock: 'time schedule access-time clock-four clock-hour',
  location: 'map-pin map-marker location-dot location-on location-pin location-marker geo geo-alt place room',
};

/** `{ house: 'home', 'magnifying-glass': 'search', … }` */
export const ICON_ALIASES: Record<string, BaseIconName> = Object.fromEntries(
  Object.entries(OTHER_NAMES).flatMap(([icon, names]) => names.split(' ').map((name) => [name, icon as BaseIconName])),
);
