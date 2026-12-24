'use client';

import { createElement, useEffect, useMemo, useState, useSyncExternalStore, type ReactElement, type ReactNode, type SVGAttributes } from 'react';
import { startAutoSwap } from '../auto-swap.js';
import { readArt, type Make } from '../nodes.js';
import { drawing, resolveIconName } from '../render.js';
import { getState, setLayer, subscribe, type FestiveConfig, type FestiveState } from '../runtime/store.js';
import type { IconName } from '../icons/base.js';
import { readTheme, type ThemeId } from '../themes/index.js';

const serverState: FestiveState = { theme: null };

/**
 * Current festive state; re-renders at midnight / on tab focus when it changes.
 * The server and hydration use plain icons, then the client upgrades, which
 * avoids a hydration mismatch when server and client time zones differ.
 * A component that mounts later is festive from its first frame.
 */
export function useFestiveTheme(): FestiveState {
  return useSyncExternalStore(subscribe, getState, () => serverState);
}

/** The theme to draw: the one that is pinned, or else today's. */
function useTheme(pinned: ThemeId | null | undefined): ThemeId | null {
  const today = useFestiveTheme().theme;
  const asked = readTheme(pinned);
  return asked === undefined ? today : asked;
}

/** `stroke-width` → `strokeWidth`; `aria-label` and `data-festive` stay as they are. */
const toProps = (attributes: Record<string, string>) =>
  Object.fromEntries(Object.entries(attributes).map(([k, v]) => [/^(?:aria|data)-/.test(k) ? k : k.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()), v]));
const make: Make<ReactElement> = (tag, attributes, children) => createElement(tag, toProps(attributes), ...children);

interface DrawProps {
  /** Pin a theme; `null` for plain. Omit to follow the calendar. */
  theme?: ThemeId | null;
  /** Draw the festive icon in `currentColor` only. */
  mono?: boolean;
  /** Fill a star or a heart, as in a rating or a like button. Other icons ignore it. */
  filled?: boolean;
  /** Accessible name, also shown as a tooltip. Without a name the icon is hidden from screen readers. */
  label?: string;
}

export interface FestiveIconProps extends DrawProps, Omit<SVGAttributes<SVGSVGElement>, 'name' | 'strokeWidth' | 'children' | 'dangerouslySetInnerHTML'> {
  /** A built-in icon, or your library's name for it ("house", "shopping-cart"). An unknown name draws nothing. */
  name: IconName;
  size?: number | string;
  strokeWidth?: number;
}

/** A built-in icon that is redrawn for the current festival. Anything else you pass (`className`, `style`, `onClick`…) goes on the <svg>. */
export function FestiveIcon({ name, theme, mono, filled, label, size = '1em', strokeWidth, ...rest }: FestiveIconProps): ReactElement | null {
  const t = useTheme(theme);
  const icon = resolveIconName(name);
  const svg = useMemo(() => {
    if (!icon) return null;
    const { attributes, title, art } = drawing(icon, t, { size, mono, filled, strokeWidth, title: label });
    return { props: toProps(attributes), children: [title && createElement('title', { key: 'title' }, title), ...readArt(art, make)] };
  }, [icon, t, size, mono, filled, strokeWidth, label]);
  // A name can also come as `aria-label`, as with the icons of other libraries.
  const named = rest['aria-label'] || rest['aria-labelledby'] ? { role: 'img', 'aria-hidden': undefined } : {};
  return svg && createElement('svg', { ...svg.props, ...named, ...rest }, ...svg.children);
}

export interface FestiveProps extends DrawProps {
  /** Which icon this is: a built-in name, or your library's name for it ("house", "shopping-cart"). */
  name: IconName;
  /** Your library's icon, shown whenever no festival is active. */
  children: ReactNode;
  className?: string;
}

/**
 * A strict Content-Security-Policy drops every `style` in the server's HTML, and
 * React takes it that they are there. A script is allowed to set them.
 */
function restyle(el: HTMLElement | null) {
  const box = el?.firstElementChild;
  if (!box) return;
  for (const part of [el, box, ...box.children] as HTMLElement[]) {
    const dropped = !part.style.length && part.getAttribute('style');
    if (dropped) part.style.cssText = dropped;
  }
}

/**
 * Keep your icon library: <Festive name="house"><House /></Festive>.
 * Outside festivals it renders your icon untouched. During one, it shows the
 * festive drawing of the same icon at the same size. An unknown name stays plain.
 */
export function Festive({ name, children, theme, mono, filled, label, className }: FestiveProps): ReactElement {
  const t = useTheme(theme);
  const on = !!t && !!resolveIconName(name);
  // The name is on the wrapper, so it is the same with and without a festival.
  const named = label ? ({ role: 'img', 'aria-label': label } as const) : {};
  return (
    // Auto-swap leaves what is in here alone: this component already draws it, or was told to keep it plain.
    // No `display` on the outer element, so that a class can hide it.
    <span {...named} ref={restyle} data-festive-skip="" className={className} style={{ lineHeight: 0 }}>
      <span style={{ position: 'relative', display: 'inline-flex' }}>
        {/* Kept in the layout so the size never shifts, and see-through rather than hidden so it keeps a name of its own. */}
        <span style={{ display: 'inline-flex', opacity: on ? 0 : undefined }}>{children}</span>
        {on && <FestiveIcon name={name} theme={t} mono={mono} filled={filled} size="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />}
      </span>
    </span>
  );
}

/** Everything `configure` takes that can be passed from a server component. */
export interface AutoSwapProps extends Omit<FestiveConfig, 'now'> {
  /** Draw the festive icons in `currentColor` only. */
  mono?: boolean;
}

/** Every <AutoSwap> on the page. There can be two for a moment, when one screen makes way for the next. */
const swaps = new Map<object, { mono?: boolean }>();
let running: { mono?: boolean } | undefined;
let stopSwap = () => {};

/** One auto-swap runs at a time: that of the <AutoSwap> that came last. */
function followLast() {
  const last = [...swaps.values()].pop();
  if (last && running && last.mono === running.mono) return;
  stopSwap();
  running = last;
  stopSwap = last ? startAutoSwap(last) : () => {};
}

/**
 * Auto-swap for a React app, server-rendered ones (Next.js, Remix) included.
 * Render it once, near the root: `<AutoSwap region={user.country} />`.
 *
 * It draws nothing itself. It starts after hydration, when React has finished
 * comparing the page with the server's HTML. Parts of the page that React gets to
 * later (<Suspense>, or `loading.js` in Next.js) follow when it has. Its options
 * go on top of those from `configure`. When it unmounts, every icon and every
 * option goes back to what it was.
 */
export function AutoSwap({ mono, ...options }: AutoSwapProps): null {
  const key = JSON.stringify(options); // Compared by content: `celebrate={['diwali']}` is a new array on every render.
  const [me] = useState(() => ({}));
  useEffect(() => setLayer(me, JSON.parse(key) as FestiveConfig), [me, key]);
  useEffect(() => {
    swaps.set(me, { mono });
    followLast();
  }, [me, mono]);
  useEffect(
    () => () => {
      swaps.delete(me);
      followLast();
      setLayer(me);
    },
    [me],
  );
  return null;
}
