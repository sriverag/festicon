import { getActiveFestival, type ActiveFestival, type ResolveOptions } from '../calendar/resolve.js';
import { detectRegion } from '../calendar/regions.js';
import { isThemeId, type ThemeId } from '../themes/index.js';

/**
 * Global runtime: holds configuration, works out the current theme, and
 * notifies subscribers when it changes, at local midnight, when the tab
 * becomes visible again, and on an hourly safety check (sleeping laptops and
 * time-zone changes while travelling).
 */

export interface FestiveConfig extends ResolveOptions {
  /** Master switch (e.g. bound to a user "Seasonal decorations" setting). Default true. */
  enabled?: boolean;
  /**
   * Force a theme regardless of date (QA, marketing previews, remote config).
   * `null` forces plain icons.
   */
  force?: ThemeId | null;
  /** Read `?festive=<theme|off>` from the URL and remember it in localStorage. Default true. */
  allowUrlOverride?: boolean;
  /** Clock source, for tests and previews. */
  now?: () => Date;
}

export interface FestiveState {
  theme: ThemeId | null;
  active?: ActiveFestival;
  region?: string;
}

const STORAGE_KEY = 'festive-icons:override';

let config: FestiveConfig = {};
let state: FestiveState = { theme: null };
const listeners = new Set<(s: FestiveState) => void>();
let timers: { midnight?: ReturnType<typeof setTimeout>; hourly?: ReturnType<typeof setInterval> } = {};
let started = false;

function readOverride(): ThemeId | null | undefined {
  if (config.allowUrlOverride === false || typeof window === 'undefined') return undefined;
  try {
    const q = new URLSearchParams(window.location.search).get('festive');
    if (q !== null) {
      // Only a value that means something is remembered; anything else is ignored.
      if (q === 'auto' || q === '') window.localStorage?.removeItem(STORAGE_KEY);
      else if (q === 'off' || q === 'none' || isThemeId(q)) window.localStorage?.setItem(STORAGE_KEY, q);
    }
    const v = q ?? window.localStorage?.getItem(STORAGE_KEY);
    if (!v || v === 'auto') return undefined;
    if (v === 'off' || v === 'none') return null;
    return isThemeId(v) ? v : undefined;
  } catch {
    return undefined; // storage blocked (privacy mode, sandboxed iframe)
  }
}

export function computeState(cfg: FestiveConfig = config): FestiveState {
  const region = (cfg.region ?? detectRegion())?.toUpperCase();
  if (cfg.enabled === false) return { theme: null, region };
  if (cfg.force !== undefined) return { theme: cfg.force, region };
  const override = readOverride();
  if (override !== undefined) return { theme: override, region };
  const active = getActiveFestival((cfg.now ?? (() => new Date()))(), { ...cfg, region });
  return { theme: active?.theme ?? null, active, region };
}

function refresh() {
  const next = computeState();
  const changed = next.theme !== state.theme || next.region !== state.region || next.active?.festival.id !== state.active?.festival.id;
  state = next;
  if (changed) listeners.forEach((l) => l(state));
}

function msUntilNextMidnight(): number {
  const now = (config.now ?? (() => new Date()))();
  if (config.timeZone) {
    // Seconds since local midnight in the configured zone.
    const p = new Intl.DateTimeFormat('en-US', {
      timeZone: config.timeZone, hour12: false, hour: 'numeric', minute: 'numeric', second: 'numeric',
    }).formatToParts(now);
    const g = (t: string) => Number(p.find((x) => x.type === t)?.value) % 24;
    const elapsed = (g('hour') * 3600 + g('minute') * 60 + g('second')) * 1000;
    return 86_400_000 - elapsed + 1000;
  }
  const next = new Date(now);
  next.setHours(24, 0, 1, 0);
  return next.getTime() - now.getTime();
}

function schedule() {
  if (typeof setTimeout === 'undefined') return;
  clearTimeout(timers.midnight);
  timers.midnight = setTimeout(() => {
    refresh();
    schedule();
  }, Math.min(msUntilNextMidnight(), 2 ** 31 - 1));
}

function start() {
  if (started) return;
  started = true;
  state = computeState();
  schedule();
  timers.hourly = setInterval(refresh, 3_600_000);
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        refresh();
        schedule();
      }
    });
  }
}

/** Set options (merged with previous ones) and re-evaluate immediately. */
export function configure(next: FestiveConfig): void {
  config = { ...config, ...next };
  if (started) {
    refresh();
    schedule();
  } else {
    state = computeState();
  }
}

export function getState(): FestiveState {
  if (!started) start();
  return state;
}

export function getCurrentTheme(): ThemeId | null {
  return getState().theme;
}

/** Subscribe to theme changes. Returns an unsubscribe function. */
export function subscribe(fn: (s: FestiveState) => void): () => void {
  if (!started) start();
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Stop timers (tests, SSR teardown). */
export function stop(): void {
  clearTimeout(timers.midnight);
  clearInterval(timers.hourly);
  timers = {};
  started = false;
}
