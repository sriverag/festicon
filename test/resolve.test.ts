import { describe, expect, it } from 'vitest';
import { day } from '../src/calendar/dates.js';
import { getActiveFestival, getActiveFestivals, enabledFestivals } from '../src/calendar/resolve.js';
import { detectRegion } from '../src/calendar/regions.js';

const at = (y: number, m: number, d: number, region?: string, extra = {}) =>
  getActiveFestival(day(y, m, d), { region, ...extra })?.festival.id;

describe('resolving the active festival', () => {
  it('Halloween in the days around Oct 31 (US)', () => {
    expect(at(2026, 10, 23, 'US')).toBeUndefined();
    expect(at(2026, 10, 24, 'US')).toBe('halloween');
    expect(at(2026, 10, 31, 'US')).toBe('halloween');
    expect(at(2026, 11, 1, 'US')).toBe('halloween');
    expect(at(2026, 11, 2, 'US')).toBeUndefined();
  });

  it('is region aware', () => {
    expect(at(2026, 10, 31, 'MX')).toBe('dia-de-muertos');
    expect(at(2026, 10, 31, 'DE')).toBeUndefined();
    expect(at(2026, 12, 20, 'SA')).toBeUndefined();
    expect(at(2026, 12, 20, 'GB')).toBe('christmas');
    expect(at(2027, 1, 7, 'RU')).toBe('orthodox-christmas');
    expect(at(2027, 2, 6, 'VN')).toBe('lunar-new-year');
    expect(at(2026, 4, 13, 'TH')).toBe('songkran');
  });

  it('applies regional window overrides (Philippine Christmas starts in September)', () => {
    expect(at(2026, 9, 20, 'PH')).toBe('christmas');
    expect(at(2026, 9, 20, 'US')).toBeUndefined();
  });

  it('unknown region falls back to shared festivals only', () => {
    expect(at(2026, 12, 31)).toBe('new-year');
    expect(at(2026, 12, 20)).toBeUndefined();
    expect(at(2026, 12, 20, 'XX')).toBeUndefined();
  });

  it('lets users add and remove their own celebrations', () => {
    expect(at(2026, 11, 8, 'US', { celebrate: ['diwali'] })).toBe('diwali');
    expect(at(2026, 10, 31, 'US', { exclude: ['halloween'] })).toBeUndefined();
    expect(enabledFestivals({ festivals: ['eid-al-fitr'], celebrate: ['bogus'] })).toEqual(['eid-al-fitr']);
  });

  it('prefers a festival that is underway over one that is approaching', () => {
    // Dec 31: New Year's (during) beats Christmas (after, trail ended anyway)
    expect(at(2026, 12, 31, 'US')).toBe('new-year');
    // Dec 26, 2027: Hanukkah is underway, Christmas is in its trailing day
    expect(at(2027, 12, 26, 'US')).toBe('hanukkah');
  });

  it('rotates daily between festivals that tie', () => {
    const a = getActiveFestivals(day(2027, 12, 25), { region: 'US' }).map((x) => x.festival.id);
    expect(a.slice(0, 2).sort()).toEqual(['christmas', 'hanukkah']);
  });

  it('counts down to the day the festival is named for', () => {
    const until = (y: number, m: number, d: number, id: string, region = 'US') =>
      getActiveFestivals(day(y, m, d), { region, celebrate: [id] }).find((a) => a.festival.id === id)?.daysUntil;
    expect(until(2026, 12, 21, 'christmas')).toBe(4);
    expect(until(2026, 12, 25, 'christmas')).toBe(0);
    expect(until(2027, 1, 6, 'orthodox-christmas', 'RU')).toBe(1);
    expect(until(2026, 12, 31, 'new-year')).toBe(1);
    expect(until(2026, 4, 3, 'easter')).toBe(2); // Good Friday, Easter Sunday is Apr 5
    expect(until(2026, 2, 16, 'lunar-new-year', 'CN')).toBe(1);
    expect(until(2026, 11, 6, 'diwali', 'IN')).toBe(2);
    expect(until(2026, 3, 3, 'holi', 'IN')).toBe(1);
    // Festivals without a later named day still count to their first day.
    expect(until(2026, 10, 28, 'halloween')).toBe(3);
  });

  it('still treats Christmas Eve as part of Christmas', () => {
    const eve = getActiveFestival(day(2026, 12, 24), { region: 'DE' })!;
    expect([eve.festival.id, eve.phase, eve.daysUntil]).toEqual(['christmas', 'during', 1]);
  });

  it('works across the year boundary', () => {
    expect(at(2027, 1, 1, 'US')).toBe('new-year');
    expect(at(2027, 1, 2, 'US')).toBe('new-year'); // trailing day
  });
});

describe('region detection', () => {
  it('prefers time zone over language', () => {
    expect(detectRegion({ timeZone: 'Asia/Kolkata', languages: ['en-US'] })).toBe('IN');
  });
  it('falls back to an explicit language region subtag', () => {
    expect(detectRegion({ timeZone: 'UTC', languages: ['es-MX'] })).toBe('MX');
    expect(detectRegion({ timeZone: 'UTC', languages: ['en'] })).toBeUndefined();
  });
});
