/**
 * Calendar-day arithmetic.
 *
 * Every festival is defined in terms of *local calendar days*, not instants:
 * Halloween is October 31st wherever the user is. We therefore represent a day
 * as a plain `{ y, m, d }` triple (month 1-12) and do arithmetic through UTC
 * so daylight-saving transitions can never shift a date.
 */

export interface CalendarDay {
  y: number;
  /** 1-12 */
  m: number;
  /** 1-31 */
  d: number;
}

const DAY_MS = 86_400_000;

export function day(y: number, m: number, d: number): CalendarDay {
  return { y, m, d };
}

/** The local calendar day of a Date (in the runtime's time zone, or `timeZone` if given). */
export function toCalendarDay(date: Date, timeZone?: string): CalendarDay {
  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date);
      const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
      return { y: get('year'), m: get('month'), d: get('day') };
    } catch {
      /* not an IANA zone, such as Windows' "Pacific Standard Time": go by the runtime's */
    }
  }
  return { y: date.getFullYear(), m: date.getMonth() + 1, d: date.getDate() };
}

/** Days since 1970-01-01 — a total order over calendar days. */
export function ordinal(c: CalendarDay): number {
  return Math.round(Date.UTC(c.y, c.m - 1, c.d) / DAY_MS);
}

export function fromOrdinal(n: number): CalendarDay {
  const dt = new Date(n * DAY_MS);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

export function addDays(c: CalendarDay, n: number): CalendarDay {
  return fromOrdinal(ordinal(c) + n);
}

export function formatDay(c: CalendarDay): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${c.y}-${p(c.m)}-${p(c.d)}`;
}

export function parseDay(s: string): CalendarDay {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) throw new Error(`Expected YYYY-MM-DD, got "${s}"`);
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
}

/** 0 = Sunday … 6 = Saturday */
export function weekday(c: CalendarDay): number {
  return new Date(Date.UTC(c.y, c.m - 1, c.d)).getUTCDay();
}

/**
 * The nth given weekday of a month. `n = -1` means the last one.
 * e.g. US Thanksgiving = nthWeekday(y, 11, 4, 4) (4th Thursday of November).
 */
export function nthWeekday(y: number, m: number, wd: number, n: number): CalendarDay {
  if (n > 0) {
    const first = day(y, m, 1);
    const offset = (wd - weekday(first) + 7) % 7;
    return addDays(first, offset + (n - 1) * 7);
  }
  const last = addDays(day(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1), -1);
  const offset = (weekday(last) - wd + 7) % 7;
  return addDays(last, -offset - (-n - 1) * 7);
}

/**
 * Western (Gregorian) Easter Sunday, via the anonymous Gregorian algorithm
 * (Meeus/Jones/Butcher). Exact for all Gregorian years.
 */
export function westernEaster(y: number): CalendarDay {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const dd = ((h + l - 7 * m + 114) % 31) + 1;
  return day(y, month, dd);
}

/** Eastern Orthodox Easter Sunday (Julian computus), returned as a Gregorian date. */
export function orthodoxEaster(y: number): CalendarDay {
  const a = y % 4;
  const b = y % 7;
  const c = y % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const dd = ((d + e + 114) % 31) + 1;
  // How far the Julian calendar is behind: 13 days from 1900 to 2099.
  return addDays(day(y, month, dd), Math.floor(y / 100) - Math.floor(y / 400) - 2);
}

/**
 * Find the Gregorian day in a search window on which a non-Gregorian calendar
 * (as implemented by the runtime's ICU data) reads `month`/`day`. `month` is
 * matched against ICU's "numeric" month field, which is a number for most
 * calendars but a name for the Hebrew calendar (e.g. "Kislev"), because of its
 * leap month.
 *
 * Only use this for calendars where ICU is exact:
 *  - `hebrew` (fully arithmetic),
 *  - `persian` (ICU's arithmetic Solar Hijri matches the official calendar for this era),
 *  - `islamic-umalqura` (ICU embeds Saudi Arabia's official Umm al-Qura tables).
 * ICU's `chinese` calendar uses an astronomical approximation that is a day off
 * in some years (2027 and 2030 among them), so Lunar New Year uses a table.
 */
export function findIntlCalendarDate(
  calendar: string,
  month: number | string,
  dayOfMonth: number,
  from: CalendarDay,
  to: CalendarDay,
): CalendarDay | undefined {
  return findAllIntlCalendarDates(calendar, month, dayOfMonth, from, to)[0];
}

/** The Coptic and Ethiopic calendars close the year with a month of five or six days. */
const shortestMonth = (calendar: string) => (/^(?:coptic|ethio)/.test(calendar) ? 5 : 29);

const readers = new Map<string, Intl.DateTimeFormat | undefined>();
/** Reads a day in another calendar, or undefined where the runtime's ICU data lacks that calendar. */
function reader(calendar: string): Intl.DateTimeFormat | undefined {
  if (!readers.has(calendar)) {
    let fmt: Intl.DateTimeFormat | undefined;
    try {
      fmt = new Intl.DateTimeFormat(`en-u-ca-${calendar}`, { timeZone: 'UTC', month: 'numeric', day: 'numeric' });
      if (fmt.resolvedOptions().calendar !== calendar) fmt = undefined;
    } catch {
      /* not supported */
    }
    readers.set(calendar, fmt);
  }
  return readers.get(calendar);
}

/** Like findIntlCalendarDate, but returns every match in the window (lunar dates can recur within one Gregorian year). */
export function findAllIntlCalendarDates(
  calendar: string,
  month: number | string,
  dayOfMonth: number,
  from: CalendarDay,
  to: CalendarDay,
): CalendarDay[] {
  const fmt = reader(calendar);
  if (!fmt) return [];
  const out: CalendarDay[] = [];
  const shortest = shortestMonth(calendar);
  const last = ordinal(to);
  for (let n = ordinal(from); n <= last; ) {
    const parts = fmt.formatToParts(new Date(n * DAY_MS));
    const dd = Number(parts.find((p) => p.type === 'day')?.value);
    if (!(dd > 0)) return out;
    if (dd === dayOfMonth && parts.find((p) => p.type === 'month')?.value === String(month)) out.push(fromOrdinal(n));
    // Reading a day is slow, so go straight to the first day that could be `dayOfMonth` again.
    n += dd < dayOfMonth ? dayOfMonth - dd : Math.max(1, shortest - dd + dayOfMonth);
  }
  return out;
}
