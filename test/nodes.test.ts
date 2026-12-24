// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { BASE_ICONS, BASE_ICON_NAMES } from '../src/icons/base.js';
import { SVG_NS, drawIcon, readArt, svgNode } from '../src/nodes.js';
import { festiveArt, renderIcon } from '../src/render.js';
import { THEMES, type ThemeId } from '../src/themes/index.js';

/** As the browser's own parser reads it. */
function parsed(art: string): string {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.innerHTML = art;
  return svg.innerHTML;
}
const built = (art: string) => svgNode(document)('svg', {}, readArt(art, svgNode(document))).innerHTML;

describe('drawings as nodes', () => {
  it('are the same as in the markup, for every drawing there is', () => {
    for (const name of BASE_ICON_NAMES) {
      expect(built(BASE_ICONS[name]), name).toBe(parsed(BASE_ICONS[name]));
      for (const theme of Object.keys(THEMES) as ThemeId[]) {
        const art = festiveArt(name, theme);
        expect(built(art), `${theme}/${name}`).toBe(parsed(art));
      }
    }
  });

  it('carry the same attributes and label as the string', () => {
    const opts = { title: 'Say "hi" & <bye>', size: '1em', className: 'x', strokeWidth: 1.5 };
    const host = document.createElement('div');
    host.innerHTML = renderIcon('mail', 'eid', opts);
    const read = (el: Element) => Object.fromEntries(el.getAttributeNames().filter((n) => n !== 'xmlns').map((n) => [n, el.getAttribute(n)]));
    const node = drawIcon(document, 'mail', 'eid', opts);
    expect(read(node)).toEqual(read(host.firstElementChild!));
    expect(node.querySelector('title')!.textContent).toBe(opts.title);
  });
});
