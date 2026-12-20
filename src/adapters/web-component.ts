import { renderIcon, resolveIconName } from '../render.js';
import { getCurrentTheme, subscribe } from '../runtime/store.js';
import { THEMES, type ThemeId } from '../themes/index.js';

/**
 * <festive-icon name="home" size="24" label="Home"></festive-icon>
 *   A built-in icon that redraws itself for the current festival.
 *
 * <festive-swap name="house"><svg>…your library's icon…</svg></festive-swap>
 *   Keeps your own icon library. Outside festivals it shows the icon you
 *   passed in; during a festival it shows the festive drawing of the same
 *   icon at the same size. Names from other libraries are understood
 *   ("house", "shopping-cart", "envelope"…); an unknown name stays plain.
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
  static observedAttributes = ['name', 'size', 'label', 'theme', 'mono', 'stroke-width'];
  render() {
    const name = resolveIconName(this.getAttribute('name') ?? '');
    if (!name) {
      this.innerHTML = '';
      return;
    }
    this.style.display ||= 'inline-flex';
    this.innerHTML = renderIcon(name, this.theme(), {
      size: this.getAttribute('size') ?? '1em',
      title: this.getAttribute('label') ?? undefined,
      mono: this.hasAttribute('mono'),
      strokeWidth: this.hasAttribute('stroke-width') ? Number(this.getAttribute('stroke-width')) : undefined,
    });
  }
}

const SWAP_CSS = `
:host { position: relative; display: inline-flex; line-height: 0; }
.own { display: inline-flex; }
:host([data-on]) .own { visibility: hidden; }
.festive { position: absolute; inset: 0; display: none; }
:host([data-on]) .festive { display: block; }
.festive svg { width: 100%; height: 100%; }
`;

export class FestiveSwapElement extends FestiveBase {
  static observedAttributes = ['name', 'theme', 'mono', 'label', 'stroke-width'];
  private festive?: HTMLElement;
  render() {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: 'open' });
      // The app's own icon stays in the layout (hidden) so the size never shifts.
      root.innerHTML = `<style>${SWAP_CSS}</style><span class="own" part="own"><slot></slot></span><span class="festive" part="festive"></span>`;
      this.festive = root.querySelector('.festive') as HTMLElement;
    }
    const theme = this.theme();
    const name = resolveIconName(this.getAttribute('name') ?? '');
    const on = !!theme && !!name;
    this.toggleAttribute('data-on', on);
    this.festive!.innerHTML = on
      ? renderIcon(name!, theme, {
          size: '100%',
          title: this.getAttribute('label') ?? undefined,
          mono: this.hasAttribute('mono'),
          strokeWidth: this.hasAttribute('stroke-width') ? Number(this.getAttribute('stroke-width')) : undefined,
        })
      : '';
  }
}

/** Register the elements (idempotent). Called automatically on import in browsers. */
export function defineFestiveElements(): void {
  if (typeof customElements === 'undefined') return;
  if (!customElements.get('festive-icon')) customElements.define('festive-icon', FestiveIconElement);
  if (!customElements.get('festive-swap')) customElements.define('festive-swap', FestiveSwapElement);
}

defineFestiveElements();
