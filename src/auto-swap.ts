import type { BaseIconName } from './icons/base.js';
import { festiveArt, resolveIconName } from './render.js';
import { getCurrentTheme, subscribe } from './runtime/store.js';

/**
 * Auto-swap: find the icons an app already renders with its own icon library
 * and draw the festive version in their place during a festival, with no
 * changes to the app's markup.
 *
 * It works for libraries that leave the icon's name in the DOM:
 *
 *   Lucide          <svg class="lucide lucide-house">
 *   Tabler          <svg class="icon icon-tabler icon-tabler-home">, <i class="ti ti-home">
 *   Feather         <svg class="feather feather-home">
 *   Font Awesome    <i class="fa-solid fa-house">, <svg class="svg-inline--fa fa-house">
 *   Bootstrap Icons <i class="bi bi-house">
 *   Phosphor (web)  <i class="ph ph-house">
 *   Remix, MDI      <i class="ri-home-line">, <i class="mdi mdi-home">
 *   Material        <span class="material-icons">home</span>, material-symbols-*
 *   MUI             <svg class="MuiSvgIcon-root" data-testid="HomeIcon">
 *   anything else   <svg data-festive-icon="home">
 *
 * Nothing is removed from the page: the festive drawing is added as one extra
 * child and the original is hidden with CSS, so frameworks that own the node
 * (React, Vue, Svelte) keep working, and the icon comes back untouched when
 * the festival ends.
 */

export interface AutoSwapOptions {
  /** Where to look. Default: the whole document. */
  root?: Document | Element;
  /** Draw the festive icons in `currentColor` only. */
  mono?: boolean;
}

/** The minimum of an element that name detection needs (so it can be tested without a DOM). */
export interface IconElementLike {
  getAttribute(name: string): string | null;
  textContent?: string | null;
  childNodes?: ArrayLike<{ nodeType: number; nodeValue: string | null }>;
}

const CLASS_NAME = /^(?:lucide|icon-tabler|tabler-icon|feather|fa|bi|ph|ti|ri|mdi)-(.+)$/;
const MATERIAL = /^material-(?:icons|symbols)(?:-[a-z-]+)?$/;
// Style suffixes that libraries append to a name: `home-outline`, `trash-alt`, `bell-o`, `home-line`…
const STYLE_SUFFIX = /-(?:line|fill|filled|outline|outlined|o|regular|solid|bold|light|thin|duotone|border|none|alt|rounded|sharp|simple)$/;

function resolveLoose(raw: string): BaseIconName | undefined {
  let name = raw.trim().toLowerCase().replace(/[_\s]+/g, '-');
  for (let i = 0; i < 4 && name; i++) {
    const hit = resolveIconName(name);
    if (hit) return hit;
    const next = name.replace(STYLE_SUFFIX, '');
    if (next === name) break;
    name = next;
  }
  return undefined;
}

function ownText(el: IconElementLike): string {
  if (!el.childNodes) return el.textContent ?? '';
  let text = '';
  for (let i = 0; i < el.childNodes.length; i++) {
    const n = el.childNodes[i]!;
    if (n.nodeType === 3) text += n.nodeValue ?? '';
  }
  return text;
}

/** Which built-in icon (if any) an element from a third-party icon library stands for. */
export function detectIconName(el: IconElementLike): BaseIconName | undefined {
  const explicit = el.getAttribute('data-festive-icon');
  if (explicit) return resolveLoose(explicit);

  const classes = (el.getAttribute('class') ?? '').split(/\s+/).filter(Boolean);
  for (const c of classes) {
    const m = CLASS_NAME.exec(c);
    const hit = m && resolveLoose(m[1]!);
    if (hit) return hit;
  }
  if (classes.some((c) => MATERIAL.test(c))) return resolveLoose(ownText(el));
  if (classes.includes('MuiSvgIcon-root')) {
    const id = el.getAttribute('data-testid') ?? '';
    if (id.endsWith('Icon')) return resolveLoose(id.slice(0, -4).replace(/([a-z0-9])([A-Z])/g, '$1-$2'));
  }
  return undefined;
}

const SELECTOR = [
  '[data-festive-icon]',
  'svg[class*="lucide-"]', 'svg[class*="tabler"]', 'svg[class*="feather-"]', 'svg[class*="MuiSvgIcon-root"]',
  '[class*="fa-"]', '[class*="bi-"]', '[class*="ph-"]', '[class*="ti-"]', '[class*="ri-"]', '[class*="mdi-"]',
  '[class*="material-icons"]', '[class*="material-symbols"]',
].join(',');
const SKIP = 'festive-icon,festive-swap,[data-festive-skip],[data-festive-layer]';
const ON = 'data-festive-on';
const LAYER = 'data-festive-layer';
const REL = 'data-festive-rel';
const SVG_NS = 'http://www.w3.org/2000/svg';
const STYLE_ID = 'festive-icons-auto';
const CSS =
  // An icon that is an <svg>: hide what the library drew, show our <g>.
  `svg[${ON}]>:not([${LAYER}]):not(title):not(desc){display:none!important}` +
  // An icon font (<i>, <span>): hide the glyph but keep its box, and lay our <svg> over it.
  `[${ON}]:not(svg){visibility:hidden!important}` +
  `[${ON}][${REL}]{position:relative}` +
  `[${ON}]:not(svg)>[${LAYER}]{visibility:visible;position:absolute;inset:0;width:100%;height:100%;margin:auto;pointer-events:none}`;

function ensureStyle(scope: Element) {
  // Styles in <head> don't reach into a shadow root, so the rules go wherever the icons are.
  const rootNode = scope.getRootNode() as Document | ShadowRoot;
  const home = rootNode.nodeType === 11 ? (rootNode as ShadowRoot) : scope.ownerDocument.head ?? scope.ownerDocument.documentElement;
  if (home.querySelector(`#${STYLE_ID}`)) return;
  const style = scope.ownerDocument.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  home.appendChild(style);
}

function layerOf(el: Element): Element | undefined {
  for (let i = 0; i < el.children.length; i++) if (el.children[i]!.hasAttribute(LAYER)) return el.children[i]!;
  return undefined;
}

function restore(el: Element) {
  layerOf(el)?.remove();
  el.removeAttribute(ON);
  el.removeAttribute(REL);
}

const STROKE = { fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };

function mount(el: Element, art: string, key: string) {
  const doc = el.ownerDocument;
  const isSvg = el.localName === 'svg';
  const layer = doc.createElementNS(SVG_NS, isSvg ? 'g' : 'svg');
  layer.setAttribute(LAYER, '');
  for (const [k, v] of Object.entries(STROKE)) layer.setAttribute(k, v);
  if (isSvg) {
    // Keep a stroke width the app chose (Lucide's `strokeWidth`), and fit our 24-unit grid into
    // whatever viewBox the library uses (Font Awesome's is 512 units wide).
    layer.setAttribute('stroke-width', el.getAttribute('stroke-width') ?? '2');
    const box = (el.getAttribute('viewBox') ?? '').trim().split(/[\s,]+/).map(Number);
    const [x = 0, y = 0, w = 24, h = 24] = box.length === 4 && box.every(Number.isFinite) ? box : [];
    const s = Math.min(w, h) / 24;
    if (x || y || s !== 1 || w !== h) {
      layer.setAttribute('transform', `translate(${x + (w - 24 * s) / 2} ${y + (h - 24 * s) / 2}) scale(${s})`);
    }
  } else {
    layer.setAttribute('viewBox', '0 0 24 24');
    layer.setAttribute('stroke-width', '2');
    const label = el.getAttribute('aria-label');
    if (label) {
      layer.setAttribute('role', 'img');
      layer.setAttribute('aria-label', label);
    } else layer.setAttribute('aria-hidden', 'true');
    const view = doc.defaultView;
    if (view && view.getComputedStyle(el).position === 'static') el.setAttribute(REL, '');
  }
  layer.innerHTML = art;
  el.appendChild(layer);
  el.setAttribute(ON, key);
}

/**
 * Start swapping the app's own icons for festive ones. Returns a function that
 * stops and puts every icon back.
 *
 * Call it after your framework has hydrated (server-rendered React compares the
 * DOM with what it rendered). In a client-only app, `import 'festive-icons/auto'`
 * does this for you.
 */
export function startAutoSwap(opts: AutoSwapOptions = {}): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return () => {};
  const root = opts.root ?? document;
  const scope: Element = root.nodeType === 9 ? (root as Document).documentElement : (root as Element);
  ensureStyle(scope);

  const update = (el: Element) => {
    if (el.hasAttribute(LAYER)) return;
    const theme = getCurrentTheme();
    const name = theme && !el.closest(SKIP) ? detectIconName(el) : undefined;
    if (!theme || !name) {
      if (el.hasAttribute(ON)) restore(el);
      return;
    }
    const key = `${theme}:${name}${opts.mono ? ':mono' : ''}`;
    if (el.getAttribute(ON) === key && layerOf(el)) return;
    restore(el);
    mount(el, festiveArt(name, theme, !!opts.mono), key);
  };
  const scan = (node: Element) => {
    if (node.matches(SELECTOR) || node.hasAttribute(ON)) update(node);
    node.querySelectorAll(`${SELECTOR},[${ON}]`).forEach(update);
  };

  const observer = new MutationObserver((records) => {
    const seen = new Set<Element>();
    for (const r of records) {
      const target = r.target.nodeType === 1 ? (r.target as Element) : r.target.parentElement;
      if (r.type === 'childList') r.addedNodes.forEach((n) => n.nodeType === 1 && seen.add(n as Element));
      // A changed class, a rewritten ligature ("home" → "search") or a framework wiping our layer.
      if (target && (target.matches(SELECTOR) || target.hasAttribute(ON))) update(target);
    }
    seen.forEach((el) => el.isConnected && scan(el));
  });
  observer.observe(scope, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class', 'data-festive-icon', 'data-testid'],
  });

  const unsubscribe = subscribe(() => scan(scope));
  scan(scope);

  return () => {
    observer.disconnect();
    unsubscribe();
    scope.querySelectorAll(`[${ON}]`).forEach(restore);
    if (scope.hasAttribute(ON)) restore(scope);
  };
}
