import { describe, expect, it } from 'vitest';
import { formatDay } from '../src/calendar/dates.js';
import { DIWALI, FESTIVALS, FESTIVALS_BY_ID, HOLI, LUNAR_NEW_YEAR } from '../src/calendar/festivals.js';
import { REGIONS, TIME_ZONE_REGIONS } from '../src/calendar/regions.js';
import { THEMES } from '../src/themes/index.js';

const starts = (id: string, y: number) => FESTIVALS_BY_ID[id]!.occurrences(y).map((o) => formatDay(o.start));

describe('festival dates (checked against published calendars)', () => {
  it('Hanukkah: first candle the evening before 25 Kislev', () => {
    expect(starts('hanukkah', 2025)).toEqual(['2025-12-14']);
    expect(starts('hanukkah', 2026)).toEqual(['2026-12-04']);
    expect(starts('hanukkah', 2027)).toEqual(['2027-12-24']);
  });

  it('Lunar New Year uses the official table, including years ICU gets wrong', () => {
    // occurrence starts on New Year's Eve
    expect(starts('lunar-new-year', 2027)).toEqual(['2027-02-05']); // LNY Feb 6 (ICU says Feb 7)
    expect(starts('lunar-new-year', 2030)).toEqual(['2030-02-02']); // LNY Feb 3 (ICU says Feb 2)
  });

  it('Eid al-Fitr / al-Adha follow Umm al-Qura', () => {
    expect(starts('eid-al-fitr', 2025)).toEqual(['2025-03-30']);
    expect(starts('eid-al-adha', 2025)).toEqual(['2025-06-06']);
    expect(starts('eid-al-fitr', 2026)).toEqual(['2026-03-20']);
  });

  it('handles lunar festivals that occur twice in one Gregorian year', () => {
    expect(starts('eid-al-fitr', 2033)).toHaveLength(2);
    expect(starts('ramadan', 2030)).toHaveLength(2);
  });

  it('Nowruz falls on the day of/after the March equinox', () => {
    expect(starts('nowruz', 2025)).toEqual(['2025-03-21']);
    expect(starts('nowruz', 2028)).toEqual(['2028-03-20']);
  });

  it('Diwali spans the five days around Lakshmi Puja', () => {
    const [o] = FESTIVALS_BY_ID.diwali!.occurrences(2026);
    expect(formatDay(o!.start)).toBe('2026-11-06');
    expect(formatDay(o!.end)).toBe('2026-11-10');
  });

  it('Diwali is the evening before the October or November new moon', () => {
    expect(FESTIVALS_BY_ID.diwali!.occurrences(2030).map((o) => formatDay(o.main!))).toEqual(['2030-10-26']);
  });

  it('table-based festivals decorate nothing outside their table rather than guessing', () => {
    expect(FESTIVALS_BY_ID.diwali!.occurrences(2040)).toEqual([]);
    expect(FESTIVALS_BY_ID['lunar-new-year']!.occurrences(2040)).toEqual([]);
  });

  it('Carnival ends on Shrove Tuesday', () => {
    const [o] = FESTIVALS_BY_ID.carnival!.occurrences(2026);
    expect(formatDay(o!.end)).toBe('2026-02-17');
  });

  it('Greek Carnival ends on Clean Monday, counted from Orthodox Easter', () => {
    const end = (y: number) => formatDay(FESTIVALS_BY_ID['orthodox-carnival']!.occurrences(y)[0]!.end);
    expect([2025, 2026, 2027].map(end)).toEqual(['2025-03-03', '2026-02-23', '2027-03-15']);
  });

  it('Valentine’s Day falls in June in Brazil and in September in Colombia', () => {
    expect(starts('dia-dos-namorados', 2026)).toEqual(['2026-06-12']);
    expect(starts('amor-y-amistad', 2025)).toEqual(['2025-09-20']);
    expect(starts('amor-y-amistad', 2026)).toEqual(['2026-09-19']);
  });
});

describe('data integrity', () => {
  it('every festival has a theme', () => {
    for (const f of FESTIVALS) expect(THEMES[f.theme], f.id).toBeDefined();
  });
  it('every region references real festivals', () => {
    for (const [code, r] of Object.entries(REGIONS)) {
      for (const id of r.festivals) expect(FESTIVALS_BY_ID[id], `${code}: ${id}`).toBeDefined();
      for (const id of Object.keys(r.windows ?? {})) expect(r.festivals, `${code} window ${id}`).toContain(id);
    }
  });
  it('every time zone maps to a configured region', () => {
    for (const [tz, code] of Object.entries(TIME_ZONE_REGIONS)) expect(REGIONS[code], tz).toBeDefined();
  });
  it('every festival resolves for the next 10 years without throwing', () => {
    for (const f of FESTIVALS) for (let y = 2025; y < 2036; y++) expect(() => f.occurrences(y)).not.toThrow();
  });
});

describe('date table freshness', () => {
  // CI runs weekly, so this fails well before a table runs out and festivals silently stop.
  const horizon = new Date().getFullYear() + 2;
  it.each([
    ['LUNAR_NEW_YEAR', LUNAR_NEW_YEAR],
    ['DIWALI', DIWALI],
    ['HOLI', HOLI],
  ])('%s covers through %s', (name, t) => {
    expect(Math.max(...Object.keys(t).map(Number)), `${name} needs entries through ${horizon}`).toBeGreaterThanOrEqual(horizon);
  });
});
