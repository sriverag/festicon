import {
  type CalendarDay,
  addDays,
  day,
  findAllIntlCalendarDates,
  findIntlCalendarDate,
  nthWeekday,
  orthodoxEaster,
  parseDay,
  westernEaster,
} from './dates.js';
import type { ThemeId } from '../themes/types.js';

/** The days a festival is actually observed (inclusive). */
export interface Occurrence {
  start: CalendarDay;
  end: CalendarDay;
  /**
   * The day the festival is named for, when that is not the first observed
   * day: Christmas Day after Christmas Eve, Easter Sunday after Good Friday.
   * Countdowns run to this day. Defaults to `start`.
   */
  main?: CalendarDay;
}

export interface Festival {
  id: string;
  name: string;
  /** Which visual theme to use. Several festivals can share one (e.g. both Eids). */
  theme: ThemeId;
  /**
   * Observed periods that *start* in the given Gregorian year. Usually one;
   * empty if unknown (outside a date table); two for lunar festivals that
   * recur within a single Gregorian year (e.g. Eid al-Fitr in 2033).
   */
  occurrences(year: number): Occurrence[];
  /** Days of decoration before the first observed day ("the days around"). */
  lead: number;
  /** Days of decoration after the last observed day. */
  trail: number;
  /** Tie-breaker when two festivals are in the same phase. Higher wins. */
  priority: number;
  /**
   * How the date is known — surfaced in docs/tests so nobody mistakes a
   * best-effort table for an exact rule.
   */
  source: string;
}

const fixed = (m: number, d: number, days = 1) => (y: number): Occurrence[] => [
  { start: day(y, m, d), end: addDays(day(y, m, d), days - 1) },
];

/** Marks the day the festival is named for, counted in days from the first observed day. */
const named = (offset: number, occurrences: (y: number) => Occurrence[]) => (y: number): Occurrence[] =>
  occurrences(y).map((o) => ({ ...o, main: addDays(o.start, offset) }));

const span = (startOffset: number, endOffset: number, f: (y: number) => CalendarDay) => (y: number): Occurrence[] => {
  const d = f(y);
  return [{ start: addDays(d, startOffset), end: addDays(d, endOffset) }];
};

/**
 * Look up a date table. Values are either "YYYY-MM-DD" or
 * "YYYY-MM-DD/YYYY-MM-DD" when published sources disagree on the day — in that
 * case we decorate across both candidates rather than guess.
 */
const table = (
  rows: Record<number, string>,
  shape: (start: CalendarDay, end: CalendarDay) => Occurrence = (s, e) => ({ start: s, end: e }),
) => (y: number): Occurrence[] => {
  const row = rows[y];
  if (!row) return [];
  const [a, b] = row.split('/');
  return [shape(parseDay(a!), parseDay(b ?? a!))];
};

/** Reading other calendars is slow and a year's dates never change, so each year is worked out once. */
const remembered = (occurrences: (y: number) => Occurrence[]) => {
  const years = new Map<number, Occurrence[]>();
  return (y: number): Occurrence[] => {
    let hit = years.get(y);
    if (!hit) years.set(y, (hit = occurrences(y)));
    return hit;
  };
};

/**
 * A date in another calendar system, via the runtime's ICU data. Finds every
 * match in [searchFrom, searchTo] (months > 12 spill into the next year).
 */
const intl = (
  calendar: string,
  month: number | string,
  dayOfMonth: number,
  searchFrom: [number, number],
  searchTo: [number, number],
  length: number,
  startOffset = 0,
) => remembered((y) => {
  const from = day(y, searchFrom[0], searchFrom[1]);
  const to = searchTo[0] > 12 ? day(y + 1, searchTo[0] - 12, searchTo[1]) : day(y, searchTo[0], searchTo[1]);
  return findAllIntlCalendarDates(calendar, month, dayOfMonth, from, to).map((found) => {
    const start = addDays(found, startOffset);
    return { start, end: addDays(start, length - 1) };
  });
});

// ---------------------------------------------------------------------------
// Date tables (verified against multiple published sources, Dec 2026).
// Extend these as years approach; outside the table the festival simply
// doesn't decorate rather than showing on a wrong day.
// ---------------------------------------------------------------------------

/**
 * First day of the Chinese lunar year. ICU's Chinese calendar gets 2027
 * (Feb 7 vs official Feb 6) and 2030 (Feb 2 vs Feb 3) wrong, so we don't use it.
 */
export const LUNAR_NEW_YEAR: Record<number, string> = {
  2025: '2025-01-29',
  2026: '2026-02-17',
  2027: '2027-02-06',
  2028: '2028-01-26',
  2029: '2029-02-13',
  2030: '2030-02-03',
  2031: '2031-01-23',
  2032: '2032-02-11',
  2033: '2033-01-31',
  2034: '2034-02-19',
  2035: '2035-02-08',
};

/** Lakshmi Puja (main Diwali day, Indian reckoning). 2030+ sources disagree. */
export const DIWALI: Record<number, string> = {
  2025: '2025-10-20',
  2026: '2026-11-08',
  2027: '2027-10-29',
  2028: '2028-10-17',
  2029: '2029-11-05',
  2030: '2030-10-26',
};

/** Rangwali Holi (day of colours). Ranges where panchang and gazette differ. */
export const HOLI: Record<number, string> = {
  2025: '2025-03-14',
  2026: '2026-03-04',
  2027: '2027-03-22/2027-03-23',
  2028: '2028-03-10/2028-03-11',
  2029: '2029-02-28/2029-03-01',
  2030: '2030-03-19/2030-03-20',
};

export const FESTIVALS: Festival[] = [
  {
    id: 'new-year',
    name: "New Year's",
    theme: 'new-year',
    occurrences: (y) => [{ start: day(y, 12, 31), end: day(y + 1, 1, 1), main: day(y + 1, 1, 1) }],
    lead: 1,
    trail: 1,
    priority: 60,
    source: 'Fixed: Dec 31 – Jan 1',
  },
  {
    id: 'lunar-new-year',
    name: 'Lunar New Year',
    theme: 'lunar-new-year',
    // Spring Festival: New Year's Eve through the Lantern Festival (day 15).
    occurrences: table(LUNAR_NEW_YEAR, (s) => ({ start: addDays(s, -1), end: addDays(s, 14), main: s })),
    lead: 5,
    trail: 0,
    priority: 70,
    source: 'Table (official Chinese calendar), 2025–2035',
  },
  {
    id: 'valentines',
    name: "Valentine's Day",
    theme: 'valentines',
    occurrences: fixed(2, 14),
    lead: 3,
    trail: 0,
    priority: 30,
    source: 'Fixed: Feb 14',
  },
  {
    id: 'dia-dos-namorados',
    name: 'Dia dos Namorados',
    theme: 'valentines',
    occurrences: fixed(6, 12),
    lead: 3,
    trail: 0,
    priority: 30,
    source: 'Fixed: Jun 12 (Brazil)',
  },
  {
    id: 'amor-y-amistad',
    name: 'Amor y Amistad',
    theme: 'valentines',
    occurrences: span(0, 0, (y) => nthWeekday(y, 9, 6, 3)),
    lead: 3,
    trail: 0,
    priority: 30,
    source: 'Computed: 3rd Saturday of September (Colombia)',
  },
  {
    id: 'carnival',
    name: 'Carnival',
    theme: 'carnival',
    // Saturday before Ash Wednesday through Shrove Tuesday (Easter − 47).
    occurrences: span(-50, -47, westernEaster),
    lead: 3,
    trail: 0,
    priority: 50,
    source: 'Computed: Western Easter − 50 … − 47 days',
  },
  {
    id: 'orthodox-carnival',
    name: 'Apokries (Greek Carnival)',
    theme: 'carnival',
    // Carnival weekend and Clean Monday, counted from Orthodox Easter: up to five weeks after the Western one.
    occurrences: span(-50, -48, orthodoxEaster),
    lead: 3,
    trail: 0,
    priority: 50,
    source: 'Computed: Orthodox Easter − 50 … − 48 days',
  },
  {
    id: 'st-patricks',
    name: "St. Patrick's Day",
    theme: 'st-patricks',
    occurrences: fixed(3, 17),
    lead: 2,
    trail: 0,
    priority: 40,
    source: 'Fixed: Mar 17',
  },
  {
    id: 'holi',
    name: 'Holi',
    theme: 'holi',
    // Holika Dahan (the eve) is part of the festival.
    occurrences: table(HOLI, (s, e) => ({ start: addDays(s, -1), end: e, main: s })),
    lead: 2,
    trail: 0,
    priority: 60,
    source: 'Table (Drik Panchang / Govt. of India gazette), 2025–2030',
  },
  {
    id: 'nowruz',
    name: 'Nowruz',
    theme: 'nowruz',
    // 1 Farvardin, celebrated for ~13 days (to Sizdah Bedar).
    occurrences: intl('persian', 1, 1, [3, 15], [3, 25], 13),
    lead: 3,
    trail: 0,
    priority: 70,
    source: 'Computed: Solar Hijri 1 Farvardin (Intl persian calendar)',
  },
  {
    id: 'ramadan',
    name: 'Ramadan',
    theme: 'ramadan',
    // 1 Ramadan … the day before 1 Shawwal.
    occurrences: remembered((y) =>
      findAllIntlCalendarDates('islamic-umalqura', 9, 1, day(y, 1, 1), day(y, 12, 31)).map((start) => {
        const eid = findIntlCalendarDate('islamic-umalqura', 10, 1, addDays(start, 28), addDays(start, 31));
        return { start, end: addDays(eid ?? addDays(start, 30), -1) };
      }),
    ),
    lead: 1,
    trail: 0,
    priority: 40,
    source: 'Computed: Umm al-Qura calendar; local moon sighting can differ by ±1 day',
  },
  {
    id: 'eid-al-fitr',
    name: 'Eid al-Fitr',
    theme: 'eid',
    // Three days, plus one more to absorb moon-sighting differences between countries.
    occurrences: intl('islamic-umalqura', 10, 1, [1, 1], [12, 31], 4),
    lead: 1,
    trail: 0,
    priority: 80,
    source: 'Computed: Umm al-Qura 1 Shawwal; local moon sighting can differ by ±1 day',
  },
  {
    id: 'eid-al-adha',
    name: 'Eid al-Adha',
    theme: 'eid',
    occurrences: intl('islamic-umalqura', 12, 10, [1, 1], [12, 31], 4),
    lead: 1,
    trail: 0,
    priority: 80,
    source: 'Computed: Umm al-Qura 10 Dhu al-Hijjah; local moon sighting can differ by ±1 day',
  },
  {
    id: 'easter',
    name: 'Easter',
    theme: 'easter',
    // Good Friday through Easter Monday.
    occurrences: named(2, span(-2, 1, westernEaster)),
    lead: 3,
    trail: 0,
    priority: 60,
    source: 'Computed: Gregorian computus',
  },
  {
    id: 'orthodox-easter',
    name: 'Orthodox Easter (Pascha)',
    theme: 'orthodox-easter',
    occurrences: named(2, span(-2, 1, orthodoxEaster)),
    lead: 3,
    trail: 0,
    priority: 60,
    source: 'Computed: Julian computus (+13 days)',
  },
  {
    id: 'songkran',
    name: 'Songkran / Southeast Asian New Year',
    theme: 'songkran',
    occurrences: fixed(4, 13, 3),
    lead: 2,
    trail: 0,
    priority: 70,
    source: 'Fixed: Apr 13–15 (Thailand, Laos; Cambodia and Myanmar within a day)',
  },
  {
    id: 'halloween',
    name: 'Halloween',
    theme: 'halloween',
    occurrences: fixed(10, 31),
    lead: 7,
    trail: 1,
    priority: 50,
    source: 'Fixed: Oct 31',
  },
  {
    id: 'dia-de-muertos',
    name: 'Día de Muertos',
    theme: 'dia-de-muertos',
    occurrences: (y) => [{ start: day(y, 10, 31), end: day(y, 11, 2) }],
    lead: 4,
    trail: 0,
    priority: 70,
    source: 'Fixed: Oct 31 – Nov 2',
  },
  {
    id: 'diwali',
    name: 'Diwali',
    theme: 'diwali',
    // Five days: Dhanteras … Bhai Dooj, centred on Lakshmi Puja.
    occurrences: table(DIWALI, (s, e) => ({ start: addDays(s, -2), end: addDays(e, 2), main: s })),
    lead: 3,
    trail: 0,
    priority: 70,
    source: 'Table (Drik Panchang; 2030 from national calendars and the new moon), 2025–2030',
  },
  {
    id: 'thanksgiving-us',
    name: 'Thanksgiving (US)',
    theme: 'thanksgiving',
    occurrences: span(0, 0, (y) => nthWeekday(y, 11, 4, 4)),
    lead: 3,
    trail: 1,
    priority: 50,
    source: 'Computed: 4th Thursday of November',
  },
  {
    id: 'thanksgiving-ca',
    name: 'Thanksgiving (Canada)',
    theme: 'thanksgiving',
    occurrences: span(0, 0, (y) => nthWeekday(y, 10, 1, 2)),
    lead: 3,
    trail: 0,
    priority: 50,
    source: 'Computed: 2nd Monday of October',
  },
  {
    id: 'hanukkah',
    name: 'Hanukkah',
    theme: 'hanukkah',
    // 25 Kislev for 8 days; first candle is lit the evening before.
    occurrences: intl('hebrew', 'Kislev', 25, [11, 15], [13, 5], 9, -1),
    lead: 1,
    trail: 0,
    priority: 50,
    source: 'Computed: Hebrew calendar 25 Kislev (Intl hebrew calendar)',
  },
  {
    id: 'christmas',
    name: 'Christmas',
    theme: 'christmas',
    occurrences: named(1, fixed(12, 24, 2)),
    lead: 23,
    // The lights stay up between Christmas and New Year's, so the icons do too.
    trail: 4,
    priority: 50,
    source: 'Fixed: Dec 24–25',
  },
  {
    id: 'orthodox-christmas',
    name: 'Orthodox Christmas',
    theme: 'christmas',
    occurrences: named(1, fixed(1, 6, 2)),
    lead: 4,
    trail: 1,
    priority: 55,
    source: 'Fixed: Jan 6–7 (Dec 24–25 Julian)',
  },
  {
    id: 'armenian-christmas',
    name: 'Armenian Christmas',
    theme: 'christmas',
    occurrences: named(1, fixed(1, 5, 2)),
    lead: 2,
    trail: 1,
    priority: 55,
    source: 'Fixed: Jan 5–6',
  },
];

export const FESTIVALS_BY_ID: Record<string, Festival> = Object.fromEntries(FESTIVALS.map((f) => [f.id, f]));
