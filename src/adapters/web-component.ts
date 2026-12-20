import { renderDecoration, renderIcon } from '../render.js';
import { getCurrentTheme, subscribe } from '../runtime/store.js';
import { BASE_ICONS, type BaseIconName } from '../icons/base.js';
import { THEMES, type ThemeId } from '../themes/index.js';

/**
 * <festive-icon name="home" size="24" label="Home"></festive-icon>
 *   A built-in icon that re-decorates itself whenever the festival changes.
 *
 * <festive-decor><svg>…any icon…</svg></festive-decor>
 *   Wraps an icon from any library (inline SVG, <img>, icon font) and
 *   overlays the current decoration with a CSS knockout.
 *
 * Both accept `theme="halloween"` / `theme="none"` to pin a theme, and `mono`.
 */

const BaseElement: typeof HTMLElement =
  typeof HTMLElement !== 'undefined' ? HTMLElement : (class {} as unknown as typeof HTMLElement);

function pinnedTheme(el: Element): ThemeId | null | undefined {
  const t = el.getAttribute('theme');
  if (t === null || t === 'auto') return undefined;
  if (t === 'none' || t === 'off') return null;
  return t in THEMES ? (t as ThemeId) : undefined;
}

abstract class FestiveBase extends BaseElement {
  private unsub?: () => void;
  connectedCallback() {
    this.unsub = subscribe(() => this.render());
    this.render();
  }
  disconnectedCallback() {
    this.unsub?.();
  }
  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }
  protected theme(): ThemeId | null {
    const pinned = pinnedTheme(this);
    return pinned === undefined ? getCurrentTheme() : pinned;
  }
  abstract render(): void;
}

export class FestiveIconElement extends FestiveBase {
  static observedAttributes = ['name', 'size', 'label', 'theme', 'mono', 'tint', 'dir', 'stroke-width'];
  render() {
    const name = (this.getAttribute('name') ?? '') as BaseIconName;
    if (!(name in BASE_ICONS)) {
      this.innerHTML = '';
      return;
    }
    const dir = (this.getAttribute('dir') ?? getComputedStyle(this).direction) === 'rtl' ? 'rtl' : 'ltr';
    this.style.display ||= 'inline-flex';
    this.innerHTML = renderIcon(name, this.theme(), {
      size: this.getAttribute('size') ?? '1em',
      title: this.getAttribute('label') ?? undefined,
      mono: this.hasAttribute('mono'),
      tint: this.hasAttribute('tint'),
      strokeWidth: this.hasAttribute('stroke-width') ? Number(this.getAttribute('stroke-width')) : undefined,
      dir,
    });
  }
}

const DECOR_CSS = `
:host { position: relative; display: inline-flex; line-height: 0; }
.base { display: inline-flex; }
:host([data-on]) .base {
  -webkit-mask: radial-gradient(circle at var(--fx) 23%, transparent 34%, #000 35%);
  mask: radial-gradient(circle at var(--fx) 23%, transparent 34%, #000 35%);
}
.deco { position: absolute; top: -2%; right: -2%; width: 50%; height: 50%; pointer-events: none; }
:host([data-rtl]) .deco { right: auto; left: -2%; }
`;

export class FestiveDecorElement extends FestiveBase {
  static observedAttributes = ['theme', 'mono'];
  private deco?: HTMLElement;
  render() {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${DECOR_CSS}</style><span class="base" part="base"><slot></slot></span><span class="deco" part="decoration"></span>`;
      this.deco = root.querySelector('.deco') as HTMLElement;
    }
    const theme = this.theme();
    const rtl = getComputedStyle(this).direction === 'rtl';
    this.style.setProperty('--fx', rtl ? '23%' : '77%');
    this.toggleAttribute('data-rtl', rtl);
    this.toggleAttribute('data-on', !!theme);
    this.deco!.innerHTML = theme ? renderDecoration(theme, { mono: this.hasAttribute('mono') }) : '';
  }
}

/** Register the elements (idempotent). Called automatically on import in browsers. */
export function defineFestiveElements(): void {
  if (typeof customElements === 'undefined') return;
  if (!customElements.get('festive-icon')) customElements.define('festive-icon', FestiveIconElement);
  if (!customElements.get('festive-decor')) customElements.define('festive-decor', FestiveDecorElement);
}

defineFestiveElements();
