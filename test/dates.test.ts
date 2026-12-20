import { describe, expect, it } from 'vitest';
import { day, formatDay, nthWeekday, orthodoxEaster, toCalendarDay, westernEaster, addDays } from '../src/calendar/dates.js';

describe('date rules', () => {
  it('computes Western Easter', () => {
    expect(formatDay(westernEaster(2024))).toBe('2024-03-31');
    expect(formatDay(westernEaster(2025))).toBe('2025-04-20');
    expect(formatDay(westernEaster(2026))).toBe('2026-04-05');
    expect(formatDay(westernEaster(2027))).toBe('2027-03-28');
    expect(formatDay(westernEaster(2038))).toBe('2038-04-25'); // latest possible
  });

  it('computes Orthodox Easter', () => {
    expect(formatDay(orthodoxEaster(2025))).toBe('2025-04-20'); // same day as Western that year
    expect(formatDay(orthodoxEaster(2026))).toBe('2026-04-12');
    expect(formatDay(orthodoxEaster(2027))).toBe('2027-05-02');
  });

  it('finds nth weekdays', () => {
    expect(formatDay(nthWeekday(2026, 11, 4, 4))).toBe('2026-11-26'); // US Thanksgiving
    expect(formatDay(nthWeekday(2026, 10, 1, 2))).toBe('2026-10-12'); // CA Thanksgiving
    expect(formatDay(nthWeekday(2026, 5, 1, -1))).toBe('2026-05-25'); // last Monday of May
  });

  it('crosses month/year boundaries', () => {
    expect(formatDay(addDays(day(2026, 12, 31), 1))).toBe('2027-01-01');
    expect(formatDay(addDays(day(2028, 3, 1), -1))).toBe('2028-02-29');
  });

  it('reads the calendar day in a given time zone', () => {
    const instant = new Date('2026-10-31T02:00:00Z');
    expect(formatDay(toCalendarDay(instant, 'Asia/Tokyo'))).toBe('2026-10-31');
    expect(formatDay(toCalendarDay(instant, 'America/Los_Angeles'))).toBe('2026-10-30');
  });
});
