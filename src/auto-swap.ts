import type { BaseIconName } from './icons/base.js';
import { SHAPES, iconFromMuiDrawing, type Shape } from './icons/mui.js';
import { readArt, svgNode } from './nodes.js';
import { canBeFilled, festiveArt, own, resolveIconName } from './render.js';
import { WAITING_ISLAND, lookForHydration } from './runtime/hydration.js';
import { getCurrentTheme, subscribe } from './runtime/store.js';
import { addStyle } from './runtime/styles.js';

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
 *   MUI             <svg class="MuiSvgIcon-root" data-testid="HomeIcon">, or by its drawing
 *   anything else   <svg data-festive-icon="home">
 *
 * Nothing is removed from the page: the festive drawing is added as one extra
 * child and the original is hidden with CSS, so frameworks that own the node
 * (React, Vue, Svelte) keep working, and the icon comes back untouched when
 * the festival ends. An icon that leaves the page gets the same treatment.
 *
 * Only the drawing is hidden, never the element, because the element can be a
 * control (`<button class="bi bi-search" aria-label="Search">`). An icon-font
 * element that also shows a label (`<a class="fa fa-home">Home</a>`) is left
 * alone: there is no telling where in it the glyph sits.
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
  querySelectorAll?(selectors: string): ArrayLike<Shape & { closest(selector: string): unknown }>;
}

const CLASS_NAME = /^(lucide|icon-tabler|tabler-icon|feather|fa|bi|ph|ti|ri|mdi)-(.+)$/;
const MATERIAL = /^material-(?:icons|symbols)(?:-[a-z-]+)?$/;
// Style suffixes that libraries append to a name: `home-outline`, `trash-alt`, `bell-o`, `home-line`…
const STYLE_SUFFIX = /-(?:line|fill|filled|outline|outlined|o|regular|solid|bold|thick|fat|light|thin|duotone|two-tone|border|none|alt|rounded|sharp|simple|variant)$/;

/** Names that are a different picture in one library. `null` leaves the icon alone. */
const IN_LIBRARY: Record<string, Record<string, BaseIconName | null>> = {
  lucide: { delete: null }, // the backspace key
  feather: { delete: null },
  ti: { location: null, 'arrow-forward': null, 'clock-12': null, 'clock-24': null }, // a compass needle, an arrow that turns, 12- and 24-hour time
  fa: { location: null }, // crosshairs
  bi: { list: 'menu' }, // the menu button's three lines; a bulleted list in other libraries
  ph: { list: 'menu' },
  material: { 'arrow-right': null, 'arrow-right-alt': 'arrow' }, // the first is a small triangle, for opening a branch of a tree
};

function resolveLoose(raw: string, library = ''): BaseIconName | undefined {
  let name = raw.trim().toLowerCase().replace(/[_\s]+/g, '-');
  const local = IN_LIBRARY[library];
  for (let i = 0; i < 4 && name; i++) {
    if (local && own(local, name)) return local[name] ?? undefined;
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

const classesOf = (el: IconElementLike) => (el.getAttribute('class') ?? '').split(/\s+/).filter(Boolean);
/** Material Icons and Symbols name the icon in the element's text, as a ligature. */
const isMaterial = (el: IconElementLike) => classesOf(el).some((c) => MATERIAL.test(c));

/** What the library drew, without our own drawing, which may be in there too. */
const shapesIn = (el: IconElementLike) => Array.from(el.querySelectorAll?.(SHAPES) ?? []).filter((s) => !s.closest(`[${LAYER}]`));

/** Which built-in icon (if any) an element from a third-party icon library stands for. */
export function detectIconName(el: IconElementLike): BaseIconName | undefined {
  const explicit = el.getAttribute('data-festive-icon');
  if (explicit) return resolveLoose(explicit);

  const classes = classesOf(el);
  for (const c of classes) {
    const m = CLASS_NAME.exec(c);
    const hit = m && resolveLoose(m[2]!, m[1]!.includes('tabler') ? 'ti' : m[1]);
    if (hit) return hit;
  }
  if (isMaterial(el)) return resolveLoose(ownText(el), 'material');
  if (classes.includes('MuiSvgIcon-root')) {
    const id = el.getAttribute('data-testid') ?? '';
    if (id.endsWith('Icon')) return resolveLoose(id.slice(0, -4).replace(/([a-z0-9])([A-Z])/g, '$1-$2'), 'material');
    // Production builds of MUI 7 and later have no name to read.
    return iconFromMuiDrawing(shapesIn(el));
  }
  return undefined;
}

const SELECTOR = [
  '[data-festive-icon]',
  'svg[class*="lucide-"]', 'svg[class*="tabler"]', 'svg[class*="feather-"]', 'svg[class*="MuiSvgIcon-root"]',
  '[class*="fa-"]', '[class*="bi-"]', '[class*="ph-"]', '[class*="ti-"]', '[class*="ri-"]', '[class*="mdi-"]',
  '[class*="material-icons"]', '[class*="material-symbols"]',
].join(',');
const SKIP = 'festive-icon,festive-swap,[data-festive-skip]:not([data-festive-skip="false"]),[data-festive-layer]';
const ON = 'data-festive-on';
const LAYER = 'data-festive-layer';
const REL = 'data-festive-rel';
const CSS =
  // An icon that is an <svg>: hide what the library drew, show our <g>.
  `svg[${ON}]{overflow:visible}` +
  `svg[${ON}]>:not([${LAYER}]):not(title):not(desc){display:none!important}` +
  // An icon font draws its glyph in ::before (two-tone ones in ::after as well). It keeps its box; our <svg> goes over it.
  `[${ON}]:not(svg)::before,[${ON}][class*="duotone"]::after{visibility:hidden!important}` +
  // Material's glyph is the element's own text. This colours the text only: `currentColor` still works for the drawing.
  `[${ON}][class*="material-"],[${ON}][data-festive-icon]{-webkit-text-fill-color:transparent!important;text-shadow:none!important}` +
  // High-contrast mode would colour that text again. This keeps it clear, and the drawing in the colour of the text around it.
  `@media(forced-colors:active){[${ON}][class*="material-"]{forced-color-adjust:preserve-parent-color;color:inherit!important}}` +
  // Marked by hand: whatever is inside is the icon. See-through rather than hidden, so an image keeps its alt text.
  `[${ON}][data-festive-icon]:not(svg)>:not([${LAYER}]){opacity:0!important}` +
  `[${ON}][${REL}]{position:relative}` +
  // An inline element is only as tall as a line of text, whatever image it holds. Any `display` of the app's own wins.
  `:where([${ON}][${REL}="box"]){display:inline-flex}` +
  // As big as the font size, like the glyph it covers, and centred on it: a glyph can be narrower than that, or its box much larger.
  `[${ON}]:not(svg)>[${LAYER}]{position:absolute;top:50%;left:50%;width:1em;height:1em;max-width:none;margin:-.5em 0 0 -.5em;pointer-events:none}` +
  // Marked by hand, the icon can be any size, so the drawing fills it.
  `[${ON}][data-festive-icon]:not(svg)>[${LAYER}]{inset:0;width:100%;height:100%;margin:0}`;

/** An icon-font element that shows more than its glyph: `<a class="fa fa-home">Home</a>`. */
function showsLabel(el: Element): boolean {
  if (el.localName === 'svg' || el.hasAttribute('data-festive-icon')) return false;
  if (!isMaterial(el) && ownText(el).trim()) return true;
  const children = Array.from(el.children).filter((child) => !child.hasAttribute(LAYER));
  if (!children.length) return false;
  // In a closed menu nothing has a size yet, so there it goes by what would show.
  const drawn = el.getClientRects().length > 0;
  return children.some((child) => {
    // Labels meant only for screen readers are squeezed into a pixel. They don't get in the way.
    if (drawn) {
      const box = child.getBoundingClientRect();
      return box.width > 1 && box.height > 1;
    }
    const css = el.ownerDocument.defaultView?.getComputedStyle(child);
    return !!child.textContent?.trim() && css?.display !== 'none' && !(parseFloat(css?.width ?? '') <= 1);
  });
}

/** The CSS property that fills Material Symbols. */
const FILL = 'font-variation-settings';
const SAYS_FILLED = /[-_](?:fill|filled|solid)(?=\s|$)/;

/** Whether a star or a heart from a filled set is the filled one: a star that counts in a rating, a like that is on. */
function isFilled(el: Element, css: CSSStyleDeclaration | undefined): boolean {
  // The library's own classes: `btn-outline` on a button that is an icon says nothing about the icon.
  const cls = classesOf(el).filter((c) => CLASS_NAME.test(c) || MATERIAL.test(c) || /^(?:fa[a-z]?|mdi)$/.test(c)).join(' ');
  const name = el.getAttribute('data-festive-icon') ?? (isMaterial(el) ? ownText(el).trim() : cls);
  if (SAYS_FILLED.test(name)) return true;
  if (/[-_](?:o|line|outline|border|regular|light|thin)(?=\s|$)|\bfa[lrt]\b/.test(name)) return false;
  // An outline drawn as a shape has a hole in it, which is a second `M` in its path. Some icons start with an invisible box.
  const path = shapesIn(el).filter((s) => s.getAttribute('fill') !== 'none').map((s) => s.getAttribute('d')).find(Boolean);
  if (path) return path.match(/m/gi)!.length === 1;
  if (cls.includes('material-symbols')) return /FILL["'] 1/.test(css?.fontVariationSettings ?? '');
  // These fonts are filled unless the name says otherwise.
  return /(?:^|\s)(?:fa[bds]?|mdi|material-icons\S*)(?=\s|$)/.test(cls);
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

/** How the festive drawing has to sit in an icon. */
interface Fit {
  tag: 'g' | 'svg';
  attributes: Record<string, string>;
  style?: Partial<CSSStyleDeclaration>;
  /** Set on the icon itself, for the drawing to be placed in it. */
  rel?: string;
}

const VIEW_BOX = '0 0 24 24';

function fitInSvg(el: Element, name: BaseIconName, css: CSSStyleDeclaration | undefined): Fit {
  const read = (property: string) => css?.getPropertyValue(property) || el.getAttribute(property) || '';
  const attributes: Record<string, string> = { fill: 'none', stroke: 'currentColor', 'stroke-width': '2' };
  let style: Fit['style'];
  let tag: Fit['tag'] = 'g';
  let scale = 1;

  const box = (el.getAttribute('viewBox') ?? '').trim().split(/[\s,]+/).map(Number);
  const [x, y, w, h] = box as [number, number, number, number];
  if (box.length === 4 && box.every(Number.isFinite) && w > 0 && h > 0) {
    // Fit our 24-unit grid into whatever the library uses (Font Awesome's is 512 units wide). As tall as the
    // original: narrow ones (Font Awesome's lock) end where the drawing does, without the space around it.
    scale = Math.min(h, w * 1.5) / 24;
    if (x || y || scale !== 1 || w !== h) attributes.transform = `translate(${x + (w - 24 * scale) / 2} ${y + (h - 24 * scale) / 2}) scale(${scale})`;
  } else {
    // Without one (`<svg><use href="#home"/></svg>`) the size is known to CSS alone, so ours is an <svg> that fills it.
    tag = 'svg';
    attributes.viewBox = VIEW_BOX;
    style = { width: '100%', height: '100%', overflow: 'visible' };
  }

  // A library that draws in strokes (Lucide) has a stroke width and colour of its own, and so has the festive drawing.
  // What isn't set here comes from the app's <svg>, and follows it when it changes.
  const line = /^(?:none)?$/.test(read('stroke')) ? 0 : parseFloat(read('stroke-width')) || 0;
  if (line) {
    delete attributes.stroke;
    if (scale === 1) delete attributes['stroke-width'];
    else attributes['stroke-width'] = String(+(line / scale).toFixed(3));
  }
  if (canBeFilled(name)) {
    if (line && !SAYS_FILLED.test(el.getAttribute('data-festive-icon') ?? '')) delete attributes.fill;
    else if (isFilled(el, css)) attributes.fill = 'currentColor';
  }
  // `<House color="red">` ends up in the attribute, and small parts of the drawing are filled with the text colour.
  const color = el.getAttribute(line ? 'stroke' : 'fill');
  if (color && !/^(?:none|currentcolor|inherit|transparent|url\(.*)$/i.test(color)) attributes.color = color;
  return { tag, attributes, style };
}

function fitOnFont(el: Element, name: BaseIconName, css: CSSStyleDeclaration | undefined): Fit {
  const attributes = { viewBox: VIEW_BOX, fill: canBeFilled(name) && isFilled(el, css) ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': '2' };
  const style: Fit['style'] = {};
  let rel = el.getAttribute(REL) ?? undefined;
  if (!rel && css?.display === 'inline' && Array.from(el.children).some((child) => !child.hasAttribute(LAYER)) && el.hasAttribute('data-festive-icon')) rel = 'box';
  else if (rel === undefined && css?.position === 'static') rel = '';
  // An icon that is itself a button has padding, and the picture sits inside it.
  const [t, r, b, l] = [css?.paddingTop, css?.paddingRight, css?.paddingBottom, css?.paddingLeft].map((p) => parseFloat(p ?? '') || 0) as [number, number, number, number];
  if (el.hasAttribute('data-festive-icon')) {
    if (t || r || b || l) Object.assign(style, { inset: `${t}px auto auto ${l}px`, width: `calc(100% - ${l + r}px)`, height: `calc(100% - ${t + b}px)` });
  } else if (t !== b || l !== r) style.margin = `calc(${(t - b) / 2}px - .5em) 0 0 calc(${(l - r) / 2}px - .5em)`;
  // Material Symbols are filled by a setting of the font, and that can come from anywhere: a class on the button, a
  // checkbox before it. The drawing inherits it, so a transition of its own tells when it changes (see `onTransition`).
  if (canBeFilled(name) && /material-symbols/.test(el.getAttribute('class') ?? '')) {
    Object.assign(style, { transition: `${FILL} 1ms`, transitionBehavior: 'allow-discrete' });
  }
  return { tag: 'svg', attributes, style, rel };
}

function mount(el: Element, art: string, key: string, { tag, attributes, style, rel }: Fit) {
  const doc = el.ownerDocument;
  const make = svgNode(doc);
  // The app's element keeps its own name and role.
  const layer = make(tag, { [LAYER]: '', 'aria-hidden': 'true', ...attributes, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, readArt(art, make));
  if (style) Object.assign((layer as SVGElement).style, style);
  if (rel !== undefined) el.setAttribute(REL, rel);
  el.appendChild(layer);
  el.setAttribute(ON, key);
}

/** The auto-swap at work on an element and what is in it. The key is the same in every copy of this package. */
const RUNNING = Symbol.for('festicon:auto');
type Held = Element & { [RUNNING]?: () => void };

const TRANSITION = ['transitionrun', 'transitionstart', 'transitionend', 'transitioncancel'];

const isLayer = (node: Node) => node.nodeType === 1 && (node as Element).hasAttribute(LAYER);

/** The icons in a part of the page, itself included. */
const within = (node: Element, selector: string) => [...(node.matches(selector) ? [node] : []), ...node.querySelectorAll(selector)];

/** The root whose auto-swap an icon belongs to. */
function ownerOf(el: Element): Element | null {
  let at: Held | null = el;
  while (at && !at[RUNNING]) at = at.parentElement;
  return at;
}

/**
 * Start swapping the app's own icons for festive ones. Returns a function that
 * stops and puts every icon back.
 *
 * One auto-swap runs per root: starting another there replaces the first, so an
 * app can set options after a script tag has started one. A root inside another
 * has its icons to itself.
 *
 * In a server-rendered app, call it after your framework has hydrated: most
 * compare the DOM with what they rendered. What React has been given but gets to
 * later (<Suspense>, another root) and Astro's islands are left alone until that
 * has happened. Any other part that hydrates later needs `data-festive-skip` until
 * it has. In a client-only app, `import 'festicon/auto'` does all of this for you.
 */
export function startAutoSwap(opts: AutoSwapOptions = {}): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return () => {};
  const root = opts.root ?? document;
  const scope: Held = root.nodeType === 9 ? (root as Document).documentElement : (root as Element);
  scope[RUNNING]?.();
  // Styles in the document don't reach into a shadow root, so the rules go wherever the icons are.
  const top = scope.getRootNode();
  addStyle(top.nodeType === 11 ? (top as ShadowRoot) : scope.ownerDocument, CSS);

  /** How each icon was drawn, to tell whether it has to be done again. */
  const drawn = new WeakMap<Element, string>();
  /** Icons just drawn whose drawing tells by a transition when they are filled. */
  const fresh: Element[] = [];
  const waiting = new Set<Element>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pause = 50;

  /** What has to be done to an icon, if anything. */
  const plan = (el: Element, hydrating: (el: Element) => boolean): (() => void) | undefined => {
    if (el.hasAttribute(LAYER)) return undefined;
    const owner = ownerOf(el);
    // One that has left goes back to what it was. Nobody looks after it there, and another window lacks the styles.
    if (owner !== scope) return !owner && el.hasAttribute(ON) ? () => restore(el) : undefined;
    if (!el.isConnected) return undefined;
    const theme = getCurrentTheme();
    // An <img> can't hold a drawing.
    const name = theme && el.localName !== 'img' && !el.closest(SKIP) ? detectIconName(el) : undefined;
    if (!theme || !name || showsLabel(el)) return el.hasAttribute(ON) ? () => restore(el) : undefined;
    if (!el.hasAttribute(ON)) {
      if (el.closest(WAITING_ISLAND)) return undefined; // The observer sees it start.
      if (hydrating(el)) {
        waiting.add(el);
        return undefined;
      }
    }
    const css = el.ownerDocument.defaultView?.getComputedStyle(el);
    const fit = (el.localName === 'svg' ? fitInSvg : fitOnFont)(el, name, css);
    const filled = fit.attributes.fill === 'currentColor';
    const key = `${theme}:${name}${filled ? ':filled' : ''}${opts.mono ? ':mono' : ''}`;
    const how = JSON.stringify(fit);
    if (el.getAttribute(ON) === key && layerOf(el) && drawn.get(el) === how) {
      return el.getAttribute(REL) === (fit.rel ?? null) ? undefined : () => el.setAttribute(REL, fit.rel!);
    }
    return () => {
      restore(el);
      mount(el, festiveArt(name, theme, !!opts.mono), key, fit);
      drawn.set(el, how);
      if (fit.style?.transition) fresh.push(el);
      looks.observe(el, { subtree: true, attributes: true, attributeFilter: ['stroke', 'stroke-width', 'fill', 'd'] });
    };
  };
  /** Looks at every icon before it changes the first: reading styles in between would be slow. */
  const update = (els: Iterable<Element>) => {
    const hydrating = lookForHydration();
    const jobs: (() => void)[] = [];
    for (const el of els) {
      const job = plan(el, hydrating);
      if (job) jobs.push(job);
    }
    jobs.forEach((job) => job());
    // A transition needs something to start from, also when the next change comes before the next frame.
    for (const el of fresh.splice(0)) el.ownerDocument.defaultView?.getComputedStyle(layerOf(el)!).getPropertyValue(FILL);
    if (!waiting.size) pause = 50;
    else if (!timer) {
      // React doesn't tell when it gets to them, so they are asked again, less and less often.
      timer = setTimeout(() => {
        timer = undefined;
        const again = [...waiting].filter((el) => el.isConnected);
        waiting.clear();
        update(again);
      }, pause);
      pause = Math.min(pause * 1.5, 1000);
    }
  };
  const iconsIn = (node: Element) => within(node, `${SELECTOR},[${ON}]`);

  /** The colours and shapes of icons that are swapped. Those of the rest of the page don't matter, and charts can animate thousands. */
  const looks = new MutationObserver((records) => {
    const icons = records.map((r) => (r.target as Element).closest(`[${ON}]`));
    update(new Set(icons.filter((el) => el !== null)));
  });
  /** A Material Symbol was filled or emptied: at once, or at the end of an animation of the app's. */
  const onTransition = (e: Event) => {
    const at = e.target as Element;
    if ((e as TransitionEvent).propertyName !== FILL || ownerOf(at) !== scope) return;
    if (isLayer(at)) e.stopPropagation(); // Ours alone: the app may be waiting for a transition of its own.
    if (e.type === 'transitionend') update(within(isLayer(at) ? at.parentElement! : at, `[${ON}]`));
  };
  TRANSITION.forEach((type) => scope.addEventListener(type, onTransition, true));

  const follow = (records: MutationRecord[]) => {
    const seen = new Set<Element>();
    for (const r of records) {
      const target = r.target.nodeType === 1 ? (r.target as Element) : r.target.parentElement;
      if (r.type === 'childList') {
        // Our own work, or that of another copy of this script. Two that answered each other would never stop.
        if (target && [...r.addedNodes, ...r.removedNodes].every(isLayer) && layerOf(target)) continue;
        r.addedNodes.forEach((n) => n.nodeType === 1 && iconsIn(n as Element).forEach((el) => seen.add(el)));
        r.removedNodes.forEach((n) => n.nodeType === 1 && within(n as Element, `[${ON}]`).forEach((el) => seen.add(el)));
      }
      // An island that has started, or a part of the page that was opted out or in.
      if (/^(?:ssr|data-festive-skip)$/.test(r.attributeName ?? '') && target) iconsIn(target).forEach((el) => seen.add(el));
      // A changed class, a rewritten ligature ("home" → "search") or a framework wiping our layer.
      if (target?.matches(`${SELECTOR},[${ON}]`)) seen.add(target);
      // A class can place the icon (`position: absolute`), and our own `relative` would hide that.
      if (r.attributeName === 'class' && target?.hasAttribute(REL) && ownerOf(target) === scope) target.removeAttribute(REL);
    }
    update(seen);
  };
  const observer = new MutationObserver(follow);
  observer.observe(scope, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class', 'data-festive-icon', 'data-testid', 'ssr', 'data-festive-skip'],
  });

  const unsubscribe = subscribe(() => update(iconsIn(scope)));
  const stop = () => {
    if (scope[RUNNING] !== stop) return; // Stopped or replaced before.
    follow(observer.takeRecords()); // An icon can have left a moment ago.
    observer.disconnect();
    looks.disconnect();
    TRANSITION.forEach((type) => scope.removeEventListener(type, onTransition, true));
    unsubscribe();
    clearTimeout(timer);
    const mine = within(scope, `[${ON}]`).filter((el) => ownerOf(el) === scope);
    delete scope[RUNNING];
    mine.forEach(restore);
  };
  scope[RUNNING] = stop;
  update(iconsIn(scope));
  return stop;
}
