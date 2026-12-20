import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { Festive, FestiveIcon } from '../src/adapters/react.js';

describe('React adapter', () => {
  it('server-renders plain icons (client upgrades after hydration, avoiding mismatches)', () => {
    const html = renderToString(<FestiveIcon name="home" label="Home" />);
    expect(html).toContain('data-festive="none"');
    expect(html).toContain('aria-label="Home"');
  });
  it('honours a pinned theme', () => {
    expect(renderToString(<FestiveIcon name="home" theme="diwali" />)).toContain('data-festive="diwali"');
  });
  it('swaps a third-party icon for the festive drawing, by that library’s name', () => {
    const own = <svg data-own="1" />;
    const plain = renderToString(<Festive name="house" theme={null}>{own}</Festive>);
    expect(plain).toContain('data-own');
    expect(plain).not.toContain('data-festive');
    const festive = renderToString(<Festive name="house" theme="eid">{own}</Festive>);
    expect(festive).toContain('data-festive="eid"');
    expect(festive).toContain('visibility:hidden'); // own icon keeps the layout
    // Icons with no festive drawing stay exactly as they are.
    expect(renderToString(<Festive name="rocket" theme="eid">{own}</Festive>)).not.toContain('data-festive');
  });
});
