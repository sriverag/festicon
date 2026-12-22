import { describe, expect, it } from 'vitest';
import { festiveArt, renderIcon, resolveIconName } from '../src/render.js';
import { BASE_ICONS, BASE_ICON_NAMES, ICON_ALIASES } from '../src/icons/base.js';
import { THEMES, type ThemeId } from '../src/themes/index.js';
import { CRESCENT, EGG, FLAME } from '../src/themes/kit.js';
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

  it('gives each theme its own drawing of every icon', () => {
    for (const n of BASE_ICON_NAMES) {
      const drawings = new Set(themeIds.map((t) => festiveArt(n, t)));
      expect(drawings.size, n).toBe(themeIds.length);
    }
  });

  it('has a drawing of every icon in every set', () => {
    for (const t of themeIds) expect(Object.keys(THEMES[t].icons).sort(), t).toEqual([...BASE_ICON_NAMES].sort());
  });

  it('mono mode uses only currentColor', () => {
    for (const t of themeIds) for (const n of BASE_ICON_NAMES) expect(renderIcon(n, t, { mono: true }), `${t}/${n}`).not.toMatch(/#[0-9a-f]{3,6}/i);
  });

  it('never puts a sacred symbol on the trash icon', () => {
    // The crescent, the lantern, the red Pascha egg and the festival lights stay out of the bin.
    const sacred: Partial<Record<ThemeId, string[]>> = {
      ramadan: [CRESCENT, 'M5.400.4h1.2'],
      eid: [CRESCENT],
      'orthodox-easter': [EGG, FLAME],
      diwali: [FLAME],
      hanukkah: [FLAME],
    };
    for (const [t, shapes] of Object.entries(sacred)) for (const d of shapes!) expect(festiveArt('trash', t as ThemeId), t).not.toContain(d);
  });

  it('never pairs a star with a crescent', () => {
    for (const t of ['ramadan', 'eid'] as ThemeId[]) expect(festiveArt('star', t), t).not.toContain(CRESCENT);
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
  });

  it('maps the names libraries use for the second ten icons', () => {
    const cases: Record<string, string> = {
      x: 'close', xmark: 'close', 'x-mark': 'close', bars: 'menu', 'bars-3': 'menu', checkmark: 'check', done: 'check', add: 'plus',
      'arrow-right': 'arrow', arrow_forward: 'arrow', 'arrow-down-tray': 'download', 'share-2': 'share', 'share-nodes': 'share',
      'lock-closed': 'lock', schedule: 'clock', access_time: 'clock', 'map-pin': 'location', location_on: 'location', 'geo-alt': 'location', place: 'location',
    };
    for (const [name, icon] of Object.entries(cases)) expect(resolveIconName(name), name).toBe(icon);
    // Lookalikes that mean something else stay unmapped.
    for (const name of ['list', 'arrow-left', 'chevron-right', 'pin', 'unlock', 'upload', 'minus']) expect(resolveIconName(name), name).toBeUndefined();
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
