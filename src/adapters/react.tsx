import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { renderDecoration, renderIcon, type RenderOptions } from '../render.js';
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

/** A built-in icon that follows the festive calendar. */
export function FestiveIcon({ name, theme, label, style, className, ...opts }: FestiveIconProps) {
  const auto = useFestiveTheme().theme;
  const t = theme === undefined ? auto : theme;
  const html = useMemo(
    () => renderIcon(name, t, { ...opts, title: label, size: opts.size ?? '1em' }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [name, t, label, opts.size, opts.mono, opts.tint, opts.dir, opts.strokeWidth, opts.scale],
  );
  return <span className={className} style={{ display: 'inline-flex', ...style }} dangerouslySetInnerHTML={{ __html: html }} />;
}

export interface FestiveProps {
  children: ReactNode;
  theme?: ThemeId | null;
  mono?: boolean;
  dir?: 'ltr' | 'rtl';
  className?: string;
}

/**
 * Decorate *any* icon component: <Festive><LucideHome /></Festive>.
 * Uses a CSS mask for the knockout, so it works with SVG components, icon
 * fonts and <img> alike.
 */
export function Festive({ children, theme, mono, dir = 'ltr', className }: FestiveProps) {
  const auto = useFestiveTheme().theme;
  const t = theme === undefined ? auto : theme;
  const fx = dir === 'rtl' ? '23%' : '77%';
  const mask = `radial-gradient(circle at ${fx} 23%, transparent 34%, #000 35%)`;
  return (
    <span className={className} style={{ position: 'relative', display: 'inline-flex', lineHeight: 0 }}>
      <span style={t ? { display: 'inline-flex', WebkitMask: mask, mask } : { display: 'inline-flex' }}>{children}</span>
      {t && (
        <span
          aria-hidden
          style={{ position: 'absolute', top: '-2%', [dir === 'rtl' ? 'left' : 'right']: '-2%', width: '50%', height: '50%', pointerEvents: 'none' }}
          dangerouslySetInnerHTML={{ __html: renderDecoration(t, { mono }) }}
        />
      )}
    </span>
  );
}
