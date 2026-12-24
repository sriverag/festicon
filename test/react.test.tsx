// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { StrictMode, Suspense, act, lazy, startTransition, useEffect, useLayoutEffect, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { AutoSwap, Festive, FestiveIcon } from '../src/adapters/react.js';
import { configure, getState, stop } from '../src/runtime/store.js';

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
    expect(plain).not.toContain('data-festive="');
    const festive = renderToString(<Festive name="house" theme="eid">{own}</Festive>);
    expect(festive).toContain('data-festive="eid"');
    expect(festive).toContain('data-own'); // the app's icon stays, see-through, and keeps the layout and its own name
    expect(festive).toContain('opacity:0');
    expect(festive).not.toContain('visibility:hidden');
    // Icons with no festive drawing stay exactly as they are.
    expect(renderToString(<Festive name="rocket" theme="eid">{own}</Festive>)).not.toContain('data-festive="');
  });
  it('gives a wrapped icon the same name with and without a festival', () => {
    for (const theme of [null, 'eid'] as const) {
      const html = renderToString(<Festive name="house" theme={theme} label="Home"><svg /></Festive>);
      expect(html).toContain('role="img" aria-label="Home"');
      expect(html.match(/aria-label/g)).toHaveLength(1);
    }
  });
  it('keeps auto-swap away from the icon it wraps, which may be pinned to plain', () => {
    for (const theme of [null, 'eid'] as const) expect(renderToString(<Festive name="house" theme={theme}><svg /></Festive>)).toContain('data-festive-skip');
  });
  it('takes your library’s name for an icon, and draws nothing for one it doesn’t know', () => {
    expect(renderToString(<FestiveIcon name="shopping-cart" theme="eid" />)).toBe(renderToString(<FestiveIcon name="cart" theme="eid" />));
    expect(renderToString(<p><FestiveIcon name="rocket" /></p>)).toBe('<p></p>');
  });
  it('puts what else you pass on the <svg>, where a class can hide it', () => {
    const html = renderToString(<FestiveIcon name="bell" className="hidden" id="b" style={{ color: 'red' }} data-x="1" />);
    expect(html).toMatch(/^<svg [^>]*class="hidden" id="b" style="color:red" data-x="1">/);
    expect(renderToString(<Festive name="bell" className="hidden"><svg /></Festive>)).toMatch(/^<span [^>]*class="hidden" style="line-height:0">/);
  });
  it('has a name when it is given one, in either way', () => {
    const bell = (props: object) => renderToString(<FestiveIcon name="bell" {...props} />);
    expect(bell({})).toContain('aria-hidden="true"');
    expect(bell({ label: 'News' })).toMatch(/role="img" aria-label="News".*<title>News<\/title>/);
    for (const props of [{ 'aria-label': 'News' }, { 'aria-labelledby': 'news' }]) {
      expect(bell(props)).toContain('role="img"');
      expect(bell(props)).not.toContain('aria-hidden');
    }
    expect(bell({ 'aria-label': 'News', 'aria-hidden': true })).toContain('aria-hidden="true"');
  });
  it('fills a star that counts', () => {
    expect(renderToString(<FestiveIcon name="star" theme="holi" filled />)).toContain('fill="currentColor"');
    expect(renderToString(<Festive name="star" theme="holi" filled><svg /></Festive>)).toContain('fill="currentColor"');
    expect(renderToString(<FestiveIcon name="star" theme="holi" />)).toContain('<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none"');
  });
  it('ignores a theme that doesn’t exist', () => {
    const bogus = 'winter' as 'eid';
    expect(renderToString(<FestiveIcon name="home" theme={bogus} />)).toContain('data-festive="none"');
    expect(renderToString(<Festive name="home" theme={bogus}><svg data-own="1" /></Festive>)).not.toContain('data-festive="');
  });
  it('is marked as client code, so a Next.js server component can import it', () => {
    expect(readFileSync('src/adapters/react.tsx', 'utf8').split('\n')[0]).toBe("'use client';");
  });
});

/** For tests that render into the page: React wants to know, and each one starts from a clean page. */
function inThePage() {
  beforeAll(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });
  afterEach(() => {
    configure({ region: undefined, force: undefined, celebrate: undefined, allowUrlOverride: undefined });
    stop();
    document.body.innerHTML = '';
  });
}

describe('in the browser', () => {
  inThePage();

  it('draws a component that appears later festive from its first frame', () => {
    configure({ force: 'halloween' });
    const host = document.body.appendChild(document.createElement('div'));
    const frames: string[] = [];
    const Menu = () => {
      useLayoutEffect(() => void frames.push(host.innerHTML));
      return <FestiveIcon name="home" />;
    };
    act(() => createRoot(host).render(<Menu />));
    expect(frames[0]).toContain('data-festive="halloween"');
  });

  it('takes over the server’s plain icons without a mismatch, then dresses them up', async () => {
    const page = <><FestiveIcon name="home" /><Festive name="house"><svg data-own="1" /></Festive></>;
    configure({ force: 'halloween' });
    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = renderToString(page);
    expect(host.innerHTML).not.toContain('halloween');
    const complaints = vi.spyOn(console, 'error').mockImplementation(() => {});
    const recovered = vi.fn();
    await act(async () => void hydrateRoot(host, page, { onRecoverableError: recovered }));
    expect(complaints).not.toHaveBeenCalled();
    expect(recovered).not.toHaveBeenCalled();
    complaints.mockRestore();
    expect(host.querySelectorAll('[data-festive="halloween"]')).toHaveLength(2);
    expect(host.querySelector('[data-own]')).not.toBeNull();
  });

  it('keeps a drawing over its icon when a strict policy has dropped the server’s styles', async () => {
    const page = <Festive name="house" theme="halloween"><svg data-own="1" /></Festive>;
    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = renderToString(page);
    // What the browser does then: the attribute is there, and nothing comes of it.
    const parts = [...host.querySelectorAll<HTMLElement>('[style]')];
    const styles = parts.map((part) => {
      const style = document.createElement('i').style;
      Object.defineProperty(part, 'style', { value: style });
      return style;
    });
    expect(parts.map((part) => part.localName)).toEqual(['span', 'span', 'span', 'svg']);
    await act(async () => void hydrateRoot(host, page));
    expect([styles[1]!.position, styles[1]!.display, styles[2]!.opacity, styles[3]!.position]).toEqual(['relative', 'inline-flex', '0', 'absolute']);
  });
});

describe('<AutoSwap>', () => {
  inThePage();

  it('renders nothing on the server', () => {
    expect(renderToString(<AutoSwap region="US" />)).toBe('');
  });

  it('swaps icons once it is on the page, and puts them back when it leaves', async () => {
    document.body.innerHTML = '<svg id="a" class="lucide lucide-house" viewBox="0 0 24 24"></svg><div id="root"></div>';
    const root = createRoot(document.getElementById('root')!);
    const icon = document.getElementById('a')!;
    await act(async () => root.render(<AutoSwap force="halloween" allowUrlOverride={false} />));
    expect(icon.getAttribute('data-festive-on')).toBe('halloween:home');
    await act(async () => root.render(<AutoSwap force="diwali" allowUrlOverride={false} mono />));
    expect(icon.getAttribute('data-festive-on')).toBe('diwali:home:mono');
    await act(async () => root.unmount());
    expect(icon.hasAttribute('data-festive-on')).toBe(false);
    expect(icon.children).toHaveLength(0);
  });

  it('follows its props, and an option that is taken away goes back to its default', async () => {
    document.body.innerHTML = '<div id="root"></div>';
    const root = createRoot(document.getElementById('root')!);
    await act(async () => root.render(<AutoSwap region="MX" celebrate={['diwali']} allowUrlOverride={false} />));
    expect(getState().region).toBe('MX');
    await act(async () => root.render(<AutoSwap region="gb" allowUrlOverride={false} />));
    expect(getState().region).toBe('GB');
    await act(async () => root.render(<AutoSwap force="holi" allowUrlOverride={false} />));
    expect(getState().theme).toBe('holi');
    await act(async () => root.render(<AutoSwap force={null} allowUrlOverride={false} />));
    expect(getState().theme).toBeNull();
    await act(async () => root.unmount());
  });

  it('takes its options with it when it leaves', async () => {
    document.body.innerHTML = '<div id="root"></div>';
    configure({ allowUrlOverride: false, region: 'IN' });
    const usual = getState();
    expect(usual.region).toBe('IN');
    const root = createRoot(document.getElementById('root')!);
    await act(async () => root.render(<StrictMode><AutoSwap enabled={false} region="MX" /></StrictMode>));
    expect(getState()).toEqual({ theme: null, region: 'MX' });
    await act(async () => root.unmount());
    expect(getState()).toEqual(usual);
  });

  it('makes way for another, and takes over again when that one leaves', async () => {
    document.body.innerHTML = '<svg id="a" class="lucide lucide-house" viewBox="0 0 24 24"></svg><div id="root"></div>';
    configure({ allowUrlOverride: false });
    const root = createRoot(document.getElementById('root')!);
    const show = async (...screens: ReactNode[]) => {
      await act(async () => root.render(<>{screens}</>));
      return [getState().region, document.getElementById('a')!.getAttribute('data-festive-on')];
    };
    const first = <AutoSwap key="1" force="halloween" region="MX" />;
    const second = <AutoSwap key="2" force="diwali" region="IN" mono />;
    expect(await show(first)).toEqual(['MX', 'halloween:home']);
    expect(await show(first, second)).toEqual(['IN', 'diwali:home:mono']);
    expect(await show(first)).toEqual(['MX', 'halloween:home']);
    expect(await show(first, second)).toEqual(['IN', 'diwali:home:mono']);
    expect(await show(second)).toEqual(['IN', 'diwali:home:mono']);
    configure({ region: 'FR' }); // Its own options stay on top.
    expect(getState().region).toBe('IN');
    await act(async () => root.unmount());
    expect([getState().region, document.getElementById('a')!.getAttribute('data-festive-on')]).toEqual(['FR', null]);
  });

  it('keeps the page up when it is asked for a theme that doesn’t exist', async () => {
    document.body.innerHTML = '<div id="root"></div>';
    const root = createRoot(document.getElementById('root')!);
    await act(async () => root.render(<main><svg className="lucide lucide-house" viewBox="0 0 24 24" /><AutoSwap force={'winter' as 'holi'} /></main>));
    expect(document.querySelector('main')).not.toBeNull();
    await act(async () => root.unmount());
  });

  it('leaves another root alone until React has been through it', async () => {
    const icon = <svg className="lucide lucide-house" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 10 12 3" /></svg>;
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false;
    const [first, second] = [0, 1].map(() => document.body.appendChild(document.createElement('div')));
    const reached = vi.fn();
    const Page = () => (useEffect(reached), <p>{icon}<input /></p>);
    second!.innerHTML = renderToString(<Page />);
    const kept = second!.querySelector('p');
    const swapping = createRoot(first!);
    const recovered = vi.fn();
    let other: ReturnType<typeof hydrateRoot> | undefined;
    // React has been handed the second root when auto-swap starts, and gets to it later.
    startTransition(() => void (other = hydrateRoot(second!, <Page />, { onRecoverableError: recovered })));
    flushSync(() => swapping.render(<AutoSwap force="halloween" allowUrlOverride={false} />));
    expect(reached).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(reached).toHaveBeenCalled());
    await vi.waitFor(() => expect(second!.querySelector('[data-festive-on]')).not.toBeNull(), { timeout: 3000 });
    expect(recovered).not.toHaveBeenCalled();
    expect(second!.querySelector('p')).toBe(kept);
    other!.unmount();
    swapping.unmount();
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  it('waits as long as it takes when React is held up halfway through a section', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false;
    let arrive = () => {};
    const Late = lazy(() => new Promise<{ default: () => string }>((ok) => (arrive = () => ok({ default: () => 'late' }))));
    const page = (part: ReactNode) => (
      <main>
        <Suspense fallback="…">
          <p><svg className="lucide lucide-house" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 10 12 3" /></svg><input />{part}</p>
        </Suspense>
        <AutoSwap force="halloween" allowUrlOverride={false} />
      </main>
    );
    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = renderToString(page('late'));
    const kept = host.querySelector('p');
    const icon = host.querySelector('svg')!;
    const recovered = vi.fn();
    const root = hydrateRoot(host, page(<Late />), { onRecoverableError: recovered });
    // React has been to the icon, and then finds that the code for the next part isn't there yet.
    await vi.waitFor(() => expect(Object.keys(icon).some((k) => k.startsWith('__reactFiber$'))).toBe(true));
    await new Promise((ok) => setTimeout(ok, 200)); // Time for auto-swap to have seen it like that.
    const now = Date.now();
    const clock = vi.spyOn(Date, 'now').mockImplementation(() => now + 60_000);
    await new Promise((ok) => setTimeout(ok, 400));
    expect(icon.hasAttribute('data-festive-on')).toBe(false);
    clock.mockRestore();
    arrive();
    await vi.waitFor(() => expect(icon.getAttribute('data-festive-on')).toBe('halloween:home'), { timeout: 3000 });
    expect(recovered).not.toHaveBeenCalled();
    expect(host.querySelector('p')).toBe(kept);
    root.unmount();
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  it('leaves the server’s HTML in a <Suspense> alone until React has been there', async () => {
    const icon = <svg className="lucide lucide-house" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 10 12 3" /></svg>;
    const page = (
      <main>
        <p id="outside">{icon}</p>
        <Suspense fallback="…"><p id="inside">{icon}<input /></p></Suspense>
        <AutoSwap force="halloween" allowUrlOverride={false} />
      </main>
    );
    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = renderToString(page);
    expect(host.innerHTML).toContain('<!--$-->');
    const inside = host.querySelector('#inside')!;
    host.querySelector('input')!.value = 'half-typed';
    // Whether the drawing ever gets in before React does.
    const early: boolean[] = [];
    const reached = () => Object.keys(inside.querySelector('svg')!).some((k) => k.startsWith('__reactFiber$'));
    new MutationObserver(() => early.push(!reached())).observe(inside, { subtree: true, childList: true });
    const recovered = vi.fn();
    // Outside act(), so that React works through the page in its own time.
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = false;
    const root = hydrateRoot(host, <StrictMode>{page}</StrictMode>, { onRecoverableError: recovered });
    await vi.waitFor(() => expect(host.querySelectorAll('[data-festive-on]')).toHaveLength(2), { timeout: 3000 });
    expect(recovered).not.toHaveBeenCalled();
    expect(early).not.toContain(true);
    expect(host.querySelector('#inside')).toBe(inside);
    expect(host.querySelector('input')!.value).toBe('half-typed');
    root.unmount();
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });
});
