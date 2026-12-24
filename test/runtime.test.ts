// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { computeState, configure, getState, stop, subscribe } from '../src/runtime/store.js';

describe('following the clock', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 9, 23, 23, 59, 30));
    configure({ region: 'US', allowUrlOverride: false });
  });
  afterEach(() => {
    configure({ region: undefined, allowUrlOverride: undefined });
    stop();
    vi.useRealTimers();
  });

  it('changes at local midnight, and tells whoever is listening', () => {
    const seen: (string | null)[] = [];
    const off = subscribe(() => seen.push(getState().theme));
    expect(getState().theme).toBeNull();
    vi.advanceTimersByTime(60_000);
    expect(getState().theme).toBe('halloween');
    expect(seen).toEqual(['halloween']);
    off();
  });

  it('catches up when a tab comes back into view', () => {
    getState();
    vi.setSystemTime(new Date(2026, 11, 20));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(getState().theme).toBe('christmas');
  });

  it('lets go of everything when stopped', () => {
    getState();
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    stop();
    expect(vi.getTimerCount()).toBe(0);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(vi.getTimerCount()).toBe(0);
  });

  it('never keeps a Node process running', () => {
    stop();
    const unref = vi.fn();
    vi.spyOn(globalThis, 'setTimeout').mockReturnValue({ unref } as unknown as ReturnType<typeof setTimeout>);
    getState();
    expect(unref).toHaveBeenCalledOnce();
    vi.restoreAllMocks();
  });

  it('tells listeners about each new day of a countdown', () => {
    configure({ now: undefined });
    vi.setSystemTime(new Date(2026, 9, 26, 23, 59, 30));
    getState();
    const seen: unknown[] = [];
    const off = subscribe(({ active }) => seen.push([active?.phase, active?.daysUntil]));
    vi.advanceTimersByTime(60_000);
    vi.advanceTimersByTime(4 * 86_400_000);
    expect(seen).toEqual([['before', 4], ['before', 3], ['before', 2], ['before', 1], ['during', 0]]);
    off();
  });

  it('changes at midnight in another time zone, also after a day of 23 hours', () => {
    // Clocks in Los Angeles go forward an hour on March 14, 2027. St. Patrick's icons start on the 15th.
    vi.setSystemTime(new Date('2027-03-14T08:30:00Z'));
    configure({ region: 'US', timeZone: 'America/Los_Angeles' });
    getState();
    vi.advanceTimersByTime(Date.parse('2027-03-15T06:59:00Z') - Date.now());
    expect(getState().theme).toBeNull();
    vi.advanceTimersByTime(2 * 60_000);
    expect(getState().theme).toBe('st-patricks');
    configure({ timeZone: undefined });
  });
});

describe('values that come from outside', () => {
  const plain = { region: 'US', allowUrlOverride: false, now: () => new Date(2026, 6, 20) };
  it('ignores a theme that doesn’t exist, instead of handing it to whoever draws', () => {
    for (const force of ['winter', 'constructor', 'auto', '', 7]) expect(computeState({ ...plain, force: force as never }).theme, String(force)).toBeNull();
    expect(computeState({ ...plain, now: () => new Date(2026, 9, 31), force: 'winter' as never }).theme).toBe('halloween');
    expect(computeState({ ...plain, now: () => new Date(2026, 9, 31), force: 'off' as never }).theme).toBeNull();
  });
  it('goes by the device’s clock when the time zone is not one', () => {
    expect(computeState({ ...plain, now: () => new Date(2026, 9, 31, 12), timeZone: 'Pacific Standard Time' }).theme).toBe('halloween');
  });
  it('follows ?festive= in the address when storage is blocked', () => {
    const { happyDOM } = window as unknown as { happyDOM: { setURL(url: string): void } };
    happyDOM.setURL('https://app.test/?festive=diwali');
    const storage = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(computeState({ region: 'US' }).theme).toBe('diwali');
    storage.mockRestore();
    happyDOM.setURL('https://app.test/');
  });
});

describe('the region in use', () => {
  it('is reported as the code it was looked up by', () => {
    expect(computeState({ region: 'uk', allowUrlOverride: false }).region).toBe('GB');
    expect(computeState({ region: 'pr', allowUrlOverride: false }).region).toBe('PR');
  });
  it('falls back to detection for an empty value, such as a missing geo-IP header', () => {
    const detected = computeState({ allowUrlOverride: false }).region;
    expect(computeState({ region: '', allowUrlOverride: false }).region).toBe(detected);
  });
});
