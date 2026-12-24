import { getActiveFestival, type ActiveFestival, type ResolveOptions } from '../calendar/resolve.js';
import { detectRegion, regionCode } from '../calendar/regions.js';
import { readTheme, type ThemeId } from '../themes/index.js';

/**
 * Global runtime: holds configuration, works out the current theme, and
 * notifies subscribers when it changes: at local midnight, and when the tab
 * becomes visible again (sleeping laptops, travellers).
 */

export interface FestiveConfig extends ResolveOptions {
  /** Master switch (e.g. bound to a user "Seasonal decorations" setting). Default true. */
  enabled?: boolean;
  /**
   * Force a theme regardless of date (QA, marketing previews, remote config).
   * `null` forces plain icons. A value that is not a theme is ignored.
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

const STORAGE_KEY = 'festicon:override';

let config: FestiveConfig = {};
/** What components ask for while they are on the page. It goes on top of `config`, the last one on top. */
const layers = new Map<object, FestiveConfig>();
const options = (): FestiveConfig => Object.assign({}, config, ...layers.values());
let state: FestiveState = { theme: null };
const listeners = new Set<(s: FestiveState) => void>();
let timer: ReturnType<typeof setTimeout> | undefined;
let started = false;

function readOverride(allowed = true): ThemeId | null | undefined {
  if (!allowed || typeof window === 'undefined') return undefined;
  let asked: string | null = null;
  try {
    asked = new URLSearchParams(window.location.search).get('festive');
    // Only a value that means something is remembered; anything else is ignored.
    if (asked === 'auto' || asked === '') window.localStorage.removeItem(STORAGE_KEY);
    else if (asked && readTheme(asked) !== undefined) window.localStorage.setItem(STORAGE_KEY, asked);
    asked ??= window.localStorage.getItem(STORAGE_KEY);
  } catch {
    /* storage blocked (privacy mode, sandboxed iframe): what the address says still counts */
  }
  return asked === null ? undefined : readTheme(asked);
}

export function computeState(cfg: FestiveConfig = options()): FestiveState {
  const region = regionCode(cfg.region) ?? detectRegion();
  if (cfg.enabled === false) return { theme: null, region };
  const forced = readTheme(cfg.force);
  if (forced !== undefined) return { theme: forced, region };
  const override = readOverride(cfg.allowUrlOverride ?? options().allowUrlOverride);
  if (override !== undefined) return { theme: override, region };
  const active = getActiveFestival((cfg.now ?? (() => new Date()))(), { ...cfg, region });
  return { theme: active?.theme ?? null, active, region };
}

/** What is shown, and what a countdown says. */
const summary = ({ theme, region, active }: FestiveState) => [theme, region, active?.festival.id, active?.phase, active?.daysUntil].join();

function refresh() {
  const next = computeState();
  if (summary(next) === summary(state)) return;
  state = next;
  listeners.forEach((l) => l(state));
}

/** In Node a pending timer keeps the process running, and a script that reads the theme once should end. */
const background = <T>(timer: T): T => {
  (timer as { unref?: () => void }).unref?.();
  return timer;
};

const QUARTER_HOUR = 900_000;

/**
 * Look again a second into every quarter of an hour. Midnight falls on one in
 * every time zone, so the icons change on time, also on days that are an hour
 * longer or shorter and after the device has moved to another zone.
 */
function schedule() {
  if (typeof setTimeout === 'undefined') return;
  clearTimeout(timer);
  timer = background(
    setTimeout(() => {
      schedule();
      refresh();
    }, QUARTER_HOUR - (Date.now() % QUARTER_HOUR) + 1000),
  );
}

function onVisible() {
  if (document.visibilityState !== 'visible') return;
  refresh();
  schedule();
}

function start() {
  if (started) return;
  started = true;
  state = computeState();
  schedule();
  // Adding the same listener twice does nothing, so stopping and starting again never stacks them up.
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisible);
}

function evaluate() {
  if (started) refresh();
  else state = computeState();
}

/** Set options (merged with previous ones) and re-evaluate immediately. */
export function configure(next: FestiveConfig): void {
  config = { ...config, ...next };
  evaluate();
}

/** Put a component's options on top of those from `configure`, or take them away again. */
export function setLayer(owner: object, options?: FestiveConfig): void {
  if (options) layers.set(owner, options);
  else layers.delete(owner);
  evaluate();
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

/** Stop following the clock (tests, teardown). Reading the theme or subscribing starts it again. */
export function stop(): void {
  clearTimeout(timer);
  if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisible);
  started = false;
}
