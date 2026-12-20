import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { decorateSvg, renderIcon } from '../src/render.js';
import { BASE_ICON_NAMES } from '../src/icons/base.js';
import { THEMES, type ThemeId } from '../src/themes/index.js';
import { computeState } from '../src/runtime/store.js';

describe('rendering', () => {
  it('renders plain icons with no theme', () => {
    const svg = renderIcon('home', null);
    expect(svg).not.toContain('mask');
    expect(svg).toContain('data-festive="none"');
  });

  it('renders every icon × theme', () => {
    for (const t of Object.keys(THEMES) as ThemeId[])
      for (const n of BASE_ICON_NAMES) {
        const svg = renderIcon(n, t);
        expect(svg).toMatch(/^<svg[\s\S]*<\/svg>$/);
        expect(svg).toContain('festive-decoration');
      }
  });

  it('mono mode uses only currentColor', () => {
    for (const t of Object.keys(THEMES) as ThemeId[]) {
      const svg = renderIcon('star', t, { mono: true });
      const deco = svg.slice(svg.indexOf('festive-decoration'));
      expect(deco, t).not.toMatch(/#[0-9a-f]{3,6}/i);
    }
  });

  it('gives each instance a unique mask id', () => {
    const ids = [renderIcon('home', 'halloween'), renderIcon('home', 'halloween')].map((s) => /mask id="([^"]+)"/.exec(s)![1]);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('escapes labels', () => {
    expect(renderIcon('home', null, { title: '"><script>' })).not.toContain('<script>');
  });

  it('decorates icons from other libraries (Lucide)', () => {
    const src = readFileSync(new URL('../node_modules/lucide-static/icons/house.svg', import.meta.url), 'utf8');
    const out = decorateSvg(src, 'christmas');
    expect(out).toContain('lucide-house');
    expect(out).toContain('festive-decoration');
    expect(decorateSvg(src, null)).toBe(src);
  });

  it('scales to non-24 viewBoxes (e.g. Material 0 -960 960 960)', () => {
    const out = decorateSvg('<svg viewBox="0 -960 960 960"><path d="M0 0"/></svg>', 'diwali');
    expect(out).toContain('translate(500 -980)');
  });

  it('places decorations top-left for RTL', () => {
    expect(renderIcon('home', 'eid', { dir: 'rtl' })).toContain('translate(-0.5 -0.5)');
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
