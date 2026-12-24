/**
 * Turns drawings into nodes without `innerHTML`, which a page with Trusted Types
 * (`require-trusted-types-for 'script'`) does not allow.
 */
import type { IconName } from './icons/base.js';
import { drawing, type RenderOptions } from './render.js';
import type { ThemeId } from './themes/index.js';

export const SVG_NS = 'http://www.w3.org/2000/svg';

export type Make<T> = (tag: string, attributes: Record<string, string>, children: T[]) => T;

/** Reads the artwork, which holds nothing but shapes and groups of them. */
export function readArt<T>(art: string, make: Make<T>): T[] {
  const top: T[] = [];
  const open: { tag: string; attributes: Record<string, string>; children: T[] }[] = [];
  const add = (node: T) => (open.length ? open[open.length - 1]!.children : top).push(node);
  for (const [, closing, tag, rest, single] of art.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>/g)) {
    if (closing) {
      const group = open.pop()!;
      add(make(group.tag, group.attributes, group.children));
      continue;
    }
    const attributes = Object.fromEntries([...rest!.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
    if (single) add(make(tag!, attributes, []));
    else open.push({ tag: tag!, attributes, children: [] });
  }
  return top;
}

export const svgNode =
  (doc: Document): Make<Element> =>
  (tag, attributes, children) => {
    const el = doc.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attributes)) el.setAttribute(k, v);
    el.append(...children);
    return el;
  };

/** The same icon as `renderIcon`, as an element. */
export function drawIcon(doc: Document, name: IconName, theme?: ThemeId | null, opts?: RenderOptions): Element {
  const { attributes, title, art } = drawing(name, theme, opts);
  const make = svgNode(doc);
  const svg = make('svg', attributes, readArt(art, make));
  if (title) {
    const el = make('title', {}, []);
    el.textContent = title;
    svg.prepend(el);
  }
  return svg;
}
