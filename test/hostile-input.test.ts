// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { festiveArt, renderIcon, resolveIconName } from '../src/render.js';
import { isThemeId } from '../src/themes/index.js';
import { computeState } from '../src/runtime/store.js';
import type { BaseIconName } from '../src/icons/base.js';
import type { ThemeId } from '../src/themes/index.js';

// Values an attacker can put in a link, a class name or an attribute.
const PROTO_KEYS = ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'valueOf'];
const BREAKOUT = '24" onload="alert(1)';

/** Parse the markup the way a browser would and return the root element's attribute names. */
function attrs(svg: string): string[] {
  const host = document.createElement('div');
  host.innerHTML = svg;
  return host.firstElementChild!.getAttributeNames();
}

describe('names and themes that are not really there', () => {
  it('does not treat inherited object keys as theme ids', () => {
    for (const key of PROTO_KEYS) expect(isThemeId(key), key).toBe(false);
    expect(isThemeId('halloween')).toBe(true);
    expect(isThemeId(null)).toBe(false);
  });

  it('draws the plain icon for an unknown theme instead of throwing', () => {
    for (const key of PROTO_KEYS) {
      const svg = renderIcon('home', key as ThemeId);
      expect(svg, key).toBe(renderIcon('home', null));
    }
  });

  it('does not resolve inherited object keys to an icon', () => {
    for (const key of PROTO_KEYS) expect(resolveIconName(key), key).toBeUndefined();
    for (const key of PROTO_KEYS) expect(() => renderIcon(key as BaseIconName), key).toThrow(/Unknown icon/);
  });

  it('refuses to draw art for an unknown theme or icon', () => {
    expect(() => festiveArt('home', 'constructor' as ThemeId)).toThrow(/Unknown theme/);
    expect(() => festiveArt('constructor' as BaseIconName, 'halloween')).toThrow(/Unknown icon/);
  });
});

describe('values that end up in attributes', () => {
  it('cannot add attributes through size, stroke width, theme, label or class', () => {
    const expected = attrs(renderIcon('home', null, { title: 'x', className: 'y' }));
    const hostile = renderIcon('home', BREAKOUT as ThemeId, {
      size: BREAKOUT,
      strokeWidth: BREAKOUT as unknown as number,
      title: BREAKOUT,
      className: BREAKOUT,
    });
    expect(attrs(hostile)).toEqual(expected);
    expect(hostile).not.toContain('onload="');
  });

  it('falls back to the default stroke width for anything that is not a number', () => {
    expect(renderIcon('home', null, { strokeWidth: Number.NaN })).toContain('stroke-width="2"');
    expect(renderIcon('home', null, { strokeWidth: -1 })).toContain('stroke-width="2"');
    expect(renderIcon('home', null, { strokeWidth: 1.5 })).toContain('stroke-width="1.5"');
  });

  it('keeps ordinary sizes as they were', () => {
    expect(renderIcon('home', null, { size: '1em' })).toContain('width="1em"');
    expect(renderIcon('home', null, { size: 32 })).toContain('width="32"');
  });
});

describe('the ?festive= override', () => {
  const visit = (search: string) => (window as unknown as { happyDOM: { setURL(url: string): void } }).happyDOM.setURL(`https://app.test/${search}`);
  afterEach(() => {
    localStorage.clear();
    visit('');
  });

  it('follows a real theme and remembers it', () => {
    visit('?festive=halloween');
    expect(computeState({ region: 'US' }).theme).toBe('halloween');
    visit('');
    expect(computeState({ region: 'US' }).theme).toBe('halloween');
  });

  it('ignores a crafted value and never stores it', () => {
    const calendar = computeState({ region: 'US', allowUrlOverride: false }).theme;
    for (const key of [...PROTO_KEYS, BREAKOUT, 'not-a-theme']) {
      visit(`?festive=${encodeURIComponent(key)}`);
      expect(computeState({ region: 'US' }).theme, key).toBe(calendar);
      expect(localStorage.length, key).toBe(0);
    }
  });

  it('ignores a crafted value that is already in storage', () => {
    const calendar = computeState({ region: 'US', allowUrlOverride: false }).theme;
    localStorage.setItem('festive-icons:override', 'constructor');
    expect(computeState({ region: 'US' }).theme).toBe(calendar);
    expect(() => renderIcon('home', computeState({ region: 'US' }).theme)).not.toThrow();
  });
});
