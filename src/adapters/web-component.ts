import { drawIcon } from '../nodes.js';
import { resolveIconName, type RenderOptions } from '../render.js';
import { getCurrentTheme, subscribe } from '../runtime/store.js';
import { addStyle } from '../runtime/styles.js';
import { readTheme, type ThemeId } from '../themes/index.js';

/**
 * <festive-icon name="home" size="24" label="Home"></festive-icon>
 *   A built-in icon that redraws itself for the current festival.
 *
 * <festive-swap name="house"><svg>…your library's icon…</svg></festive-swap>
 *   Keeps your own icon library. Outside festivals it shows the icon you
 *   passed in; during a festival it shows the festive drawing of the same
 *   icon at the same size.
 *
 * Names from other libraries are understood ("house", "shopping-cart",
 * "envelope"…). An unknown name draws nothing, and leaves your own icon plain.
 *
 * Both accept `theme="halloween"` / `theme="none"` to pin a theme, `mono`, and
 * `filled` for a star or a heart that is on. `"false"` is off: React 18, Vue and
 * others write `filled={false}` that way.
 *
 * What they draw is in a shadow root: a framework that renders the element on a
 * server finds it as it left it, and a class that hides it does.
 */

const BaseElement: typeof HTMLElement =
  typeof HTMLElement !== 'undefined' ? HTMLElement : (class {} as unknown as typeof HTMLElement);

const HOST = ':host{display:inline-flex}:host([hidden]){display:none}';
const SWAP =
  HOST +
  '.box{position:relative;display:inline-flex;line-height:0}.own{display:inline-flex}' +
  // The app's own icon stays in the layout so the size never shifts, and see-through rather than hidden so it keeps its accessible name.
  '.on .own{opacity:0}.festive{position:absolute;inset:0;pointer-events:none}';

/*
 * React 19, Vue and Preact set a property when an element has one by that name, and an attribute
 * otherwise. So nothing here may be called `theme`, `name`, `size`, `label`, `mono` or `filled`.
 */
abstract class FestiveBase extends BaseElement {
  private unsub?: () => void;
  connectedCallback() {
    this.unsub ??= subscribe(() => this.render());
    this.render();
  }
  disconnectedCallback() {
    this.unsub?.();
    this.unsub = undefined;
  }
  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }
  protected currentTheme(): ThemeId | null {
    const pinned = this.hasAttribute('theme') ? readTheme(this.getAttribute('theme')) : undefined;
    return pinned === undefined ? getCurrentTheme() : pinned;
  }
  protected drawOptions(): RenderOptions {
    const width = this.getAttribute('stroke-width');
    const on = (name: string) => (this.getAttribute(name) ?? 'false') !== 'false';
    return { mono: on('mono'), filled: on('filled'), strokeWidth: width === null ? undefined : Number(width) };
  }
  abstract render(): void;
}

export class FestiveIconElement extends FestiveBase {
  static observedAttributes = ['name', 'size', 'label', 'theme', 'mono', 'filled', 'stroke-width'];
  private drawn?: Element;
  render() {
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' });
    addStyle(root, HOST);
    this.drawn?.remove();
    this.drawn = undefined;
    const name = resolveIconName(this.getAttribute('name') ?? '');
    if (!name) return;
    this.drawn = drawIcon(this.ownerDocument, name, this.currentTheme(), {
      ...this.drawOptions(),
      size: this.getAttribute('size') ?? '1em',
      title: this.getAttribute('label') ?? undefined,
    });
    this.drawn.setAttribute('part', 'icon');
    root.append(this.drawn);
  }
}

export class FestiveSwapElement extends FestiveBase {
  static observedAttributes = ['name', 'theme', 'mono', 'filled', 'label', 'stroke-width'];
  private box?: HTMLElement;
  private drawn?: Element;
  render() {
    if (!this.box) {
      const part = (name: string, ...children: Node[]) => {
        const el = this.ownerDocument.createElement('span');
        el.className = name;
        el.setAttribute('part', name);
        el.append(...children);
        return el;
      };
      this.box = part('box', part('own', this.ownerDocument.createElement('slot')));
      this.attachShadow({ mode: 'open' }).append(this.box);
    }
    addStyle(this.shadowRoot!, SWAP);
    // The name is on the box, so it is the same with and without a festival.
    const label = this.getAttribute('label');
    for (const [k, v] of [['role', 'img'], ['aria-label', label ?? '']] as const) {
      if (label) this.box.setAttribute(k, v);
      else this.box.removeAttribute(k);
    }
    const theme = this.currentTheme();
    const name = resolveIconName(this.getAttribute('name') ?? '');
    this.drawn?.remove();
    this.drawn = undefined;
    this.box.classList.toggle('on', !!theme && !!name);
    if (!theme || !name) return;
    this.drawn = drawIcon(this.ownerDocument, name, theme, { ...this.drawOptions(), size: '100%', className: 'festive' });
    this.drawn.setAttribute('part', 'festive');
    this.box.append(this.drawn);
  }
}

/** Register the elements (idempotent). Called automatically on import in browsers. */
export function defineFestiveElements(): void {
  if (typeof customElements === 'undefined') return;
  if (!customElements.get('festive-icon')) customElements.define('festive-icon', FestiveIconElement);
  if (!customElements.get('festive-swap')) customElements.define('festive-swap', FestiveSwapElement);
}

defineFestiveElements();
