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
};
