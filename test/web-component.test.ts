// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import '../src/adapters/web-component.js';
import { configure, stop } from '../src/runtime/store.js';
import { addStyle } from '../src/runtime/styles.js';

const add = (html: string) => {
  document.body.innerHTML = html;
  return document.body.firstElementChild!;
};
const drawn = (el: Element) => el.shadowRoot!.querySelector('svg');

describe('the elements', () => {
  beforeEach(() => configure({ force: 'halloween', allowUrlOverride: false }));
  afterEach(() => {
    document.body.innerHTML = '';
    configure({ force: undefined, allowUrlOverride: undefined });
    stop();
  });

  it('follow the festival, and changes to their attributes', () => {
    const icon = add('<festive-icon name="shopping-cart" label="Cart" size="32"></festive-icon>');
    expect(drawn(icon)!.outerHTML).toMatch(/^<svg width="32".*aria-label="Cart".*data-festive="halloween"/);
    configure({ force: 'diwali' });
    expect(drawn(icon)!.getAttribute('data-festive')).toBe('diwali');
    icon.setAttribute('theme', 'none');
    expect(drawn(icon)!.getAttribute('data-festive')).toBe('none');
    icon.setAttribute('name', 'rocket');
    expect(drawn(icon)).toBeNull();
    expect(icon.shadowRoot!.querySelectorAll('svg')).toHaveLength(0);
  });

  it('take every setting as an attribute: React 19 and Vue set a property if the element has one by that name', () => {
    for (const el of [add('<festive-icon name="bell"></festive-icon>'), add('<festive-swap name="bell"></festive-swap>')]) {
      for (const name of (el.constructor as unknown as { observedAttributes: string[] }).observedAttributes) expect(name in el, name).toBe(false);
    }
  });

  it('leave the element as a server rendered it, with what they draw out of sight of a framework', () => {
    for (const html of ['<festive-icon name="bell"></festive-icon>', '<festive-swap name="bell"><b>own</b></festive-swap>']) {
      const el = add(html);
      expect(drawn(el)).not.toBeNull();
      expect(el.outerHTML).toBe(html);
    }
  });

  it('show the app’s icon outside festivals, or when the name is unknown', () => {
    const swap = add('<festive-swap name="house" label="Home"><b>own</b></festive-swap>');
    const box = swap.shadowRoot!.querySelector('.box')!;
    expect([box.className, box.getAttribute('aria-label')]).toEqual(['box on', 'Home']);
    configure({ force: null });
    expect([box.className, box.getAttribute('aria-label'), drawn(swap)]).toEqual(['box', 'Home', null]);
    configure({ force: 'halloween' });
    swap.setAttribute('name', 'rocket');
    expect([box.className, drawn(swap)]).toEqual(['box', null]);
  });

  it('take "false" for no, which is how React 18 and Vue write filled={false}', () => {
    for (const html of ['<festive-icon name="star" theme="diwali" filled="false" mono="false"></festive-icon>', '<festive-swap name="star" theme="diwali" filled="false" mono="false"></festive-swap>']) {
      const no = add(html);
      const as = drawn(no)!.outerHTML;
      no.removeAttribute('filled');
      no.removeAttribute('mono');
      expect(as).toBe(drawn(no)!.outerHTML);
      no.setAttribute('filled', 'true');
      no.setAttribute('mono', '');
      expect(drawn(no)!.getAttribute('fill')).toBe('currentColor');
      expect(drawn(no)!.outerHTML).not.toMatch(/#[\da-f]{3}/i);
    }
  });

  it('fill a star that counts', () => {
    expect(drawn(add('<festive-icon name="star" filled></festive-icon>'))!.getAttribute('fill')).toBe('currentColor');
    expect(drawn(add('<festive-swap name="star" filled></festive-swap>'))!.getAttribute('fill')).toBe('currentColor');
    expect(drawn(add('<festive-icon name="star"></festive-icon>'))!.getAttribute('fill')).toBe('none');
  });

  it('get their styles back after a trip to another window', () => {
    for (const html of ['<festive-icon name="bell"></festive-icon>', '<festive-swap name="bell"><b>own</b></festive-swap>']) {
      const el = add(html);
      const sheets = [...el.shadowRoot!.adoptedStyleSheets];
      expect(sheets).toHaveLength(1);
      el.remove();
      el.shadowRoot!.adoptedStyleSheets = []; // What browsers do on the way: a constructed sheet belongs to one document.
      document.body.append(el);
      expect([...el.shadowRoot!.adoptedStyleSheets]).toEqual(sheets);
    }
  });

  it('keep working after they are moved', () => {
    const icon = add('<festive-icon name="bell"></festive-icon>');
    icon.remove();
    document.body.append(icon);
    configure({ force: 'holi' });
    expect(drawn(icon)!.getAttribute('data-festive')).toBe('holi');
    expect(icon.shadowRoot!.querySelectorAll('svg')).toHaveLength(1);
  });
});

describe('addStyle', () => {
  it('gives each window a sheet of its own, and adds it once', () => {
    const popup = document.implementation.createHTMLDocument();
    Object.defineProperty(popup, 'defaultView', { value: { CSSStyleSheet } });
    for (const home of [document, popup, popup]) addStyle(home, '.x{color:red}');
    const here = document.adoptedStyleSheets[document.adoptedStyleSheets.length - 1];
    expect(popup.adoptedStyleSheets).toHaveLength(1);
    expect(popup.adoptedStyleSheets[0]).not.toBe(here);
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== here);
  });

  it('uses a <style> element where sheets can’t be constructed', () => {
    const old = document.implementation.createHTMLDocument(); // It has no window to take the constructor from.
    addStyle(old, '.x{color:red}');
    addStyle(old, '.x{color:red}');
    expect(old.head.innerHTML).toBe('<style>.x{color:red}</style>');
  });
});
