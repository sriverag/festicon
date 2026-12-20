import { describe, expect, it } from 'vitest';
import { festiveArt, renderIcon, resolveIconName } from '../src/render.js';
import { BASE_ICONS, BASE_ICON_NAMES, ICON_ALIASES } from '../src/icons/base.js';
import { THEMES, type ThemeId } from '../src/themes/index.js';
import { computeState } from '../src/runtime/store.js';

const themeIds = Object.keys(THEMES) as ThemeId[];

describe('rendering', () => {
  it('renders plain icons with no theme', () => {
    const svg = renderIcon('home', null);
    expect(svg).toContain(BASE_ICONS.home);
    expect(svg).toContain('data-festive="none"');
  });

  it('has a festive drawing of every icon in every theme', () => {
    for (const t of themeIds)
      for (const n of BASE_ICON_NAMES) {
        const svg = renderIcon(n, t);
        expect(svg, `${t}/${n}`).toMatch(/^<svg[\s\S]*<\/svg>$/);
        expect(festiveArt(n, t), `${t}/${n}`).not.toBe(BASE_ICONS[n]);
      }
  });

  it('resolves every colour class in the artwork', () => {
    for (const t of themeIds) for (const n of BASE_ICON_NAMES) expect(renderIcon(n, t), `${t}/${n}`).not.toContain('class=');
  });

  it('gives each theme its own drawings', () => {
    // Eid deliberately continues Ramadan's set (same crescent and lantern), so it is left out here.
    const distinct = themeIds.filter((t) => t !== 'eid');
    for (const n of BASE_ICON_NAMES) {
      const drawings = new Set(distinct.map((t) => festiveArt(n, t)));
      // The plain trash differs only by lid colour, which two themes share.
      expect(drawings.size, n).toBeGreaterThanOrEqual(n === 'trash' ? distinct.length - 1 : distinct.length);
    }
  });

  it('mono mode uses only currentColor', () => {
    for (const t of themeIds) for (const n of BASE_ICON_NAMES) expect(renderIcon(n, t, { mono: true }), `${t}/${n}`).not.toMatch(/#[0-9a-f]{3,6}/i);
  });

  it('never puts a sacred symbol on the trash icon', () => {
    const religious: ThemeId[] = ['ramadan', 'eid', 'easter', 'orthodox-easter', 'diwali', 'hanukkah', 'christmas', 'holi', 'nowruz'];
    for (const t of religious) expect(festiveArt('trash', t), t).not.toContain('<g ');
  });

  it('never pairs a star with a crescent', () => {
    for (const t of ['ramadan', 'eid'] as ThemeId[]) expect(festiveArt('star', t), t).not.toContain('<g ');
  });

  it('escapes labels', () => {
    expect(renderIcon('home', null, { title: '"><script>' })).not.toContain('<script>');
  });

  it('understands the names other icon libraries use', () => {
    expect(resolveIconName('house')).toBe('home'); // Lucide
    expect(resolveIconName('shopping_cart')).toBe('cart'); // Material Symbols
    expect(resolveIconName('MagnifyingGlass'.replace(/([a-z])([A-Z])/g, '$1-$2'))).toBe('search'); // Heroicons
    expect(resolveIconName('envelope')).toBe('mail'); // Font Awesome
    expect(resolveIconName('rocket')).toBeUndefined();
    for (const target of Object.values(ICON_ALIASES)) expect(BASE_ICONS[target]).toBeDefined();
  });
});

describe('runtime state', () => {
  const now = () => new Date(2026, 9, 31, 12);
  it('follows the calendar', () => {
    expect(computeState({ region: 'US', now }).theme).toBe('halloween');
  });
  it('respects the master switch and forced themes', () => {
    expect(computeState({ region: 'US', now, enabled: false }).theme).toBeNull();
    expect(computeState({ region: 'US', now, force: 'diwali' }).theme).toBe('diwali');
    expect(computeState({ region: 'US', now, force: null }).theme).toBeNull();
  });
});
