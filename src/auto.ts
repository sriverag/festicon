/**
 * import 'festive-icons/auto';
 *
 * One line: finds the icons your app already renders (Lucide, Tabler, Feather,
 * Font Awesome, Bootstrap Icons, Phosphor, Material, MUI…) and draws the festive
 * version in their place during a festival. See `startAutoSwap` for the details
 * and for starting it yourself (after hydration, on part of the page, in mono).
 */
import { startAutoSwap } from './auto-swap.js';

export { startAutoSwap, detectIconName, type AutoSwapOptions } from './auto-swap.js';

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => startAutoSwap(), { once: true });
  else startAutoSwap();
}
