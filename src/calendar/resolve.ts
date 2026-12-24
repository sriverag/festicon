import { type CalendarDay, addDays, formatDay, ordinal, toCalendarDay } from './dates.js';
import { FESTIVALS_BY_ID, type Festival, type Occurrence } from './festivals.js';
import { FALLBACK_FESTIVALS, REGIONS, regionCode, type RegionConfig, type RegionWindowOverride } from './regions.js';
import type { ThemeId } from '../themes/types.js';

export interface ResolveOptions {
  /** ISO 3166-1 alpha-2 country, in any case. Unknown/undefined → only globally shared festivals. */
  region?: string;
  /** Extra festival ids this user celebrates (e.g. from their profile). */
  celebrate?: string[];
  /** Festival ids to never show (user opt-out or product decision). */
  exclude?: string[];
  /** Replace the region's list entirely. */
  festivals?: string[];
  /** Evaluate the date in this IANA time zone instead of the runtime's. */
  timeZone?: string;
}

export type Phase = 'before' | 'during' | 'after';

export interface ActiveFestival {
  festival: Festival;
  theme: ThemeId;
  phase: Phase;
  occurrence: Occurrence;
  /**
   * Days until the day the festival is named for (negative once it has passed).
   * That is the first observed day unless the occurrence names a later one, so
   * on Christmas Eve this is 1 while `phase` is already `during`.
   */
  daysUntil: number;
}

function regionConfig(region?: string): RegionConfig | undefined {
  const code = regionCode(region);
  return code ? REGIONS[code] : undefined;
}

/** Which festival ids are enabled for these options. */
export function enabledFestivals(opts: ResolveOptions = {}): string[] {
  const base = opts.festivals ?? regionConfig(opts.region)?.festivals ?? FALLBACK_FESTIVALS;
  const set = new Set([...base, ...(opts.celebrate ?? [])]);
  for (const id of opts.exclude ?? []) set.delete(id);
  return [...set].filter((id) => Object.prototype.hasOwnProperty.call(FESTIVALS_BY_ID, id));
}

function windowFor(f: Festival, region?: string): Required<RegionWindowOverride> {
  const o = regionConfig(region)?.windows?.[f.id];
  return { lead: o?.lead ?? f.lead, trail: o?.trail ?? f.trail };
}

/** Every enabled festival whose decoration window includes `date`, best first. */
export function getActiveFestivals(date: Date | CalendarDay = new Date(), opts: ResolveOptions = {}): ActiveFestival[] {
  const today = date instanceof Date ? toCalendarDay(date, opts.timeZone) : date;
  const t = ordinal(today);
  const out: ActiveFestival[] = [];
  // Ranking measures distance to the first observed day, not to the named day.
  const startsIn = new Map<ActiveFestival, number>();

  for (const id of enabledFestivals(opts)) {
    const f = FESTIVALS_BY_ID[id]!;
    const { lead, trail } = windowFor(f, opts.region);
    // Windows can cross year boundaries (and Christmas lead in PH is 114 days),
    // so check occurrences starting in adjacent years too.
    for (const y of [today.y - 1, today.y, today.y + 1]) {
      for (const occ of f.occurrences(y)) {
        const s = ordinal(occ.start);
        const e = ordinal(occ.end);
        if (t < s - lead || t > e + trail) continue;
        const phase: Phase = t < s ? 'before' : t > e ? 'after' : 'during';
        const active: ActiveFestival = { festival: f, theme: f.theme, phase, occurrence: occ, daysUntil: ordinal(occ.main ?? occ.start) - t };
        startsIn.set(active, s - t);
        out.push(active);
      }
    }
  }

  const rank = (a: ActiveFestival) => (a.phase === 'during' ? 0 : 1);
  out.sort(
    (a, b) =>
      rank(a) - rank(b) ||
      b.festival.priority - a.festival.priority ||
      // Nearest first: an upcoming festival beats one that's winding down.
      Math.abs(startsIn.get(a)!) - Math.abs(startsIn.get(b)!),
  );

  // Genuine ties between festivals that are both underway (e.g. Christmas and
  // Hanukkah in 2027): each has the day it is named for, and the other days
  // rotate, so neither permanently wins.
  const top = out[0];
  if (top && top.phase === 'during') {
    const tied = out.filter((a) => a.phase === 'during' && a.festival.priority === top.festival.priority);
    if (tied.length > 1) {
      const named = tied.filter((a) => a.daysUntil === 0);
      const among = named.length ? named : tied;
      const pick = among[Math.abs(t) % among.length]!;
      return [pick, ...out.filter((a) => a !== pick)];
    }
  }
  return out;
}

/** The single festival to decorate for, or undefined for plain icons. */
export function getActiveFestival(date: Date | CalendarDay = new Date(), opts: ResolveOptions = {}) {
  return getActiveFestivals(date, opts)[0];
}

/** Upcoming festival windows for a region, for previews/admin UIs. */
export function upcomingFestivals(from: CalendarDay, days: number, opts: ResolveOptions = {}) {
  const seen = new Map<string, { festival: Festival; from: string }>();
  for (let i = 0; i < days; i++) {
    const d = addDays(from, i);
    const a = getActiveFestival(d, opts);
    if (a) {
      const key = `${a.festival.id}@${formatDay(a.occurrence.start)}`;
      if (!seen.has(key)) seen.set(key, { festival: a.festival, from: formatDay(d) });
    }
  }
  return [...seen.values()];
}
