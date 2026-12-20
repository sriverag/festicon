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
    const wrapped = renderToString(<Festive theme="eid"><svg /></Festive>);
    expect(wrapped).toContain('data-festive="eid"');
    expect(wrapped).toContain('mask');
  });
});
