import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { renderIcon, resolveIconName, type RenderOptions } from '../render.js';
import { getState, subscribe, type FestiveState } from '../runtime/store.js';
import type { BaseIconName } from '../icons/base.js';
import type { ThemeId } from '../themes/index.js';

const serverState: FestiveState = { theme: null };

/**
 * Current festive state; re-renders at midnight / on tab focus when it changes.
 * SSR renders plain icons, then the client upgrades after hydration, which
 * avoids a hydration mismatch when server and client time zones differ.
 */
export function useFestiveTheme(): FestiveState {
  const live = useSyncExternalStore(subscribe, getState, () => serverState);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated ? live : serverState;
}

export interface FestiveIconProps extends Omit<RenderOptions, 'title'> {
  name: BaseIconName;
  /** Pin a theme; `null` for plain. Omit to follow the calendar. */
  theme?: ThemeId | null;
  label?: string;
  style?: CSSProperties;
}

/** A built-in icon that is redrawn for the current festival. */
export function FestiveIcon({ name, theme, label, style, className, ...opts }: FestiveIconProps) {
  const auto = useFestiveTheme().theme;
  const t = theme === undefined ? auto : theme;
  const html = useMemo(
    () => renderIcon(name, t, { ...opts, title: label, size: opts.size ?? '1em' }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [name, t, label, opts.size, opts.mono, opts.strokeWidth],
  );
  return <span className={className} style={{ display: 'inline-flex', ...style }} dangerouslySetInnerHTML={{ __html: html }} />;
}

export interface FestiveProps {
  /** Which icon this is: a built-in name, or your library's name for it ("house", "shopping-cart"). */
  name: string;
  /** Your library's icon, shown whenever no festival is active. */
  children: ReactNode;
  theme?: ThemeId | null;
  mono?: boolean;
  label?: string;
  className?: string;
}

/**
 * Keep your icon library: <Festive name="house"><House /></Festive>.
 * Outside festivals it renders your icon untouched. During one, it shows the
 * festive drawing of the same icon at the same size. An unknown name stays plain.
 */
export function Festive({ name, children, theme, mono, label, className }: FestiveProps) {
  const auto = useFestiveTheme().theme;
  const t = theme === undefined ? auto : theme;
  const base = resolveIconName(name);
  if (!t || !base) return <span className={className} style={{ display: 'inline-flex', lineHeight: 0 }}>{children}</span>;
  return (
    <span className={className} style={{ position: 'relative', display: 'inline-flex', lineHeight: 0 }}>
      {/* Kept in the layout, hidden, so the size never shifts. */}
      <span aria-hidden style={{ display: 'inline-flex', visibility: 'hidden' }}>{children}</span>
      <span
        style={{ position: 'absolute', inset: 0 }}
        dangerouslySetInnerHTML={{ __html: renderIcon(base, t, { size: '100%', mono, title: label }) }}
      />
    </span>
  );
}
