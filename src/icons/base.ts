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
  location: '<path d="M12 21.5c4.5-4.3 7-7.8 7-11.2a7 7 0 0 0-14 0c0 3.400 2.5 6.900 7 11.200Z"/><circle cx="12" cy="10.200" r="2.500"/>',
} as const;

export type BaseIconName = keyof typeof BASE_ICONS;
export const BASE_ICON_NAMES = Object.keys(BASE_ICONS) as BaseIconName[];

/**
 * Names other icon libraries use for the same icons (Lucide, Feather, Tabler,
 * Heroicons, Material Symbols, Font Awesome, Phosphor), so an app can keep its
 * library and swap in the festive version by the name it already uses.
 */
export const ICON_ALIASES: Record<string, BaseIconName> = {
  house: 'home', 'home-2': 'home', 'house-door': 'home',
  'magnifying-glass': 'search', 'search-normal': 'search', zoom: 'search',
  person: 'user', profile: 'user', account: 'user', 'account-circle': 'user', 'user-round': 'user', 'user-circle': 'user', 'person-circle': 'user',
  cog: 'settings', gear: 'settings', 'cog-6-tooth': 'settings', sliders: 'settings', 'sliders-horizontal': 'settings', tune: 'settings', 'adjustments-horizontal': 'settings', 'gear-six': 'settings',
  notifications: 'bell', notification: 'bell', 'bell-ring': 'bell',
  favorite: 'heart', like: 'heart',
  grade: 'star', 'star-rate': 'star',
  'shopping-cart': 'cart', 'cart-shopping': 'cart', cart2: 'cart', cart3: 'cart', basket: 'cart', 'shopping-basket': 'cart',
  envelope: 'mail', email: 'mail', inbox: 'mail',
  event: 'calendar', 'calendar-days': 'calendar', 'calendar-today': 'calendar', 'calendar-month': 'calendar', 'calendar-blank': 'calendar', calendar2: 'calendar', calendar3: 'calendar',
  message: 'chat', 'message-square': 'chat', 'chat-bubble': 'chat', 'chat-bubble-left': 'chat', comment: 'chat', 'chat-left': 'chat', 'chat-square': 'chat', 'chat-circle': 'chat',
  delete: 'trash', 'trash-2': 'trash', 'trash-can': 'trash', trash3: 'trash', bin: 'trash',
  'folder-open': 'folder', folder2: 'folder',
  photo: 'image', picture: 'image',
  bars: 'menu', 'bars-3': 'menu', 'menu-2': 'menu', navicon: 'menu', 'hamburger-menu': 'menu',
  x: 'close', xmark: 'close', 'x-mark': 'close', 'x-lg': 'close', times: 'close', clear: 'close',
  checkmark: 'check', done: 'check', tick: 'check', 'check-lg': 'check', check2: 'check',
  add: 'plus', 'plus-lg': 'plus',
  'arrow-right': 'arrow', 'arrow-forward': 'arrow', 'arrow-narrow-right': 'arrow', 'arrow-right-long': 'arrow', 'arrow-long-right': 'arrow', 'arrow-small-right': 'arrow', east: 'arrow',
  'arrow-down-tray': 'download', 'file-download': 'download', 'download-simple': 'download', 'download-2': 'download',
  'share-2': 'share', 'share-nodes': 'share', 'share-network': 'share',
  'lock-closed': 'lock', 'lock-keyhole': 'lock', padlock: 'lock', 'lock-simple': 'lock',
  time: 'clock', schedule: 'clock', 'access-time': 'clock', 'clock-3': 'clock', 'clock-4': 'clock',
  'map-pin': 'location', 'location-dot': 'location', 'location-on': 'location', 'location-pin': 'location', 'location-marker': 'location', 'geo-alt': 'location', 'map-marker': 'location', place: 'location',
};
