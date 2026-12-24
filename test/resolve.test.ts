import { describe, expect, it } from 'vitest';
import { day } from '../src/calendar/dates.js';
import { getActiveFestival, getActiveFestivals, enabledFestivals } from '../src/calendar/resolve.js';
import { REGIONS, TIME_ZONE_REGIONS, detectRegion, regionCode } from '../src/calendar/regions.js';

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
    // Dec 31: New Year's (during) beats Christmas (after)
    expect(at(2026, 12, 31, 'US')).toBe('new-year');
    // Dec 26, 2027: Hanukkah is underway, Christmas is over but its lights are still up
    expect(at(2027, 12, 26, 'US')).toBe('hanukkah');
  });

  it('gives each festival its own day when two are on, and rotates the other days', () => {
    // Hanukkah starts in the evening of Dec 24, 2027, and of Dec 20, 2030.
    for (const region of ['US', 'CA']) {
      expect([at(2027, 12, 24, region), at(2027, 12, 25, region), at(2027, 12, 26, region)]).toEqual(['hanukkah', 'christmas', 'hanukkah']);
      expect(at(2030, 12, 25, region)).toBe('christmas');
    }
    // Dec 24, 2030 is not named for either of them, and Dec 25, 2035 for both.
    for (const date of [day(2030, 12, 24), day(2035, 12, 25)]) {
      const both = getActiveFestivals(date, { region: 'US' }).map((x) => x.festival.id);
      expect(both.slice(0, 2).sort()).toEqual(['christmas', 'hanukkah']);
    }
    // Lebanon has two Easters, and in 2028 they are on the same days.
    const turns = [14, 15, 16, 17].map((d) => at(2028, 4, d, 'LB'));
    expect(new Set(turns)).toEqual(new Set(['easter', 'orthodox-easter']));
    expect([turns[2], turns[3]]).toEqual([turns[0], turns[1]]);
  });

  it('has an answer for any country in any year, however far away', () => {
    for (const region of Object.keys(REGIONS)) {
      for (const year of [1582, 1899, 1969, 2100, 2200]) {
        for (const [m, d] of [[1, 1], [2, 14], [4, 20], [12, 24]] as const) {
          const active = getActiveFestivals(day(year, m, d), { region });
          expect(active.every((a) => a?.festival), `${region} ${year}-${m}-${d}`).toBe(true);
        }
      }
    }
  });

  it('is not tricked by a celebration named after something every object has', () => {
    expect(enabledFestivals({ region: 'US', celebrate: ['constructor', '__proto__'] })).toEqual(enabledFestivals({ region: 'US' }));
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
    expect(at(2027, 1, 3, 'US')).toBeUndefined();
  });

  it('goes from Christmas to New Year’s without plain days in between', () => {
    const days = [25, 26, 27, 28, 29, 30, 31].map((d) => at(2026, 12, d, 'US'));
    expect(days).toEqual([...Array(5).fill('christmas'), ...Array(2).fill('new-year')]);
  });
});

describe('what each country celebrates', () => {
  it('keeps Christmas up to Epiphany where January 6 is a holiday', () => {
    for (const region of ['ES', 'IT', 'PL', 'SE', 'GR', 'MX', 'PR']) {
      expect(at(2027, 1, 1, region), region).toBe('new-year');
      expect(at(2027, 1, 6, region), region).toBe('christmas');
      expect(at(2027, 1, 7, region), region).toBeUndefined();
    }
    expect(at(2027, 1, 6, 'GB')).toBeUndefined();
  });

  it('Japan clears Christmas away on the 25th and gets ready for New Year’s', () => {
    expect([25, 26, 27, 28].map((d) => at(2026, 12, d, 'JP'))).toEqual(['christmas', undefined, undefined, 'new-year']);
  });

  it('Greece and Cyprus have their own Carnival, with Orthodox Easter', () => {
    expect(at(2027, 2, 9, 'DE')).toBe('carnival');
    for (const region of ['GR', 'CY']) {
      expect(at(2027, 2, 9, region)).toBeUndefined();
      expect(at(2027, 3, 14, region)).toBe('orthodox-carnival');
    }
  });

  it('Valentine’s Day is on the day each country keeps it', () => {
    expect(at(2027, 2, 14, 'AR')).toBe('valentines');
    expect(at(2026, 2, 14, 'AR')).toBe('carnival'); // both that day; Carnival is the bigger party
    expect(at(2026, 6, 12, 'BR')).toBe('dia-dos-namorados');
    expect(at(2026, 9, 19, 'CO')).toBe('amor-y-amistad');
    expect(enabledFestivals({ region: 'BR' })).not.toContain('valentines');
    expect(enabledFestivals({ region: 'CO' })).not.toContain('valentines');
  });

  it('Cuba has Christmas', () => {
    expect(at(2026, 12, 25, 'CU')).toBe('christmas');
  });

  it('decorates for the Eids, but not for Ramadan, where Muslims are a minority', () => {
    for (const region of ['KE', 'GH', 'ET']) {
      const ids = enabledFestivals({ region });
      expect(ids, region).toEqual(expect.arrayContaining(['eid-al-fitr', 'eid-al-adha']));
      expect(ids, region).not.toContain('ramadan');
    }
    expect(enabledFestivals({ region: 'NG' })).toContain('ramadan');
  });

  it('Egypt gets eggs for Sham el-Nessim, the Monday after Coptic Easter', () => {
    expect([10, 11, 12, 13, 14].map((d) => at(2026, 4, d, 'EG'))).toEqual([undefined, undefined, 'orthodox-easter', 'orthodox-easter', undefined]);
  });

  it('Nowruz lasts thirteen days in Iran and about five elsewhere', () => {
    expect(at(2026, 4, 1, 'IR')).toBe('nowruz');
    expect(at(2026, 3, 25, 'KZ')).toBe('nowruz');
    expect(at(2026, 3, 26, 'KZ')).toBeUndefined();
  });

  it('water festivals last as long as they do locally', () => {
    expect([15, 16, 17, 18].map((d) => at(2026, 4, d, 'TH'))).toEqual(['songkran', undefined, undefined, undefined]);
    expect([15, 16, 17, 18].map((d) => at(2026, 4, d, 'KH'))).toEqual(['songkran', 'songkran', undefined, undefined]);
    expect([15, 16, 17, 18].map((d) => at(2026, 4, d, 'MM'))).toEqual(['songkran', 'songkran', 'songkran', undefined]);
  });
});

describe('region detection', () => {
  it('prefers time zone over language', () => {
    expect(detectRegion({ timeZone: 'Asia/Kolkata', languages: ['en-US'] })).toBe('IN');
  });
  it('falls back to an explicit language region subtag', () => {
    expect(detectRegion({ timeZone: 'UTC', languages: ['es-MX'] })).toBe('MX');
    expect(detectRegion({ timeZone: 'Etc/GMT+3', languages: ['pt-BR'] })).toBe('BR');
    expect(detectRegion({ timeZone: undefined, languages: ['de-AT'] })).toBe('AT');
    expect(detectRegion({ timeZone: 'UTC', languages: ['en'] })).toBeUndefined();
    expect(detectRegion({ timeZone: 'UTC', languages: ['es-419', 'es-AR'] })).toBe('AR'); // Latin America, then Argentina
    expect(detectRegion({ timeZone: 'UTC', languages: ['not a tag', 'fr-FR'] })).toBe('FR');
  });
  it('does not guess for a place without defaults: en-US in Tirana is not the United States', () => {
    expect(detectRegion({ timeZone: 'Europe/Tirane', languages: ['en-US'] })).toBeUndefined();
    expect(detectRegion({ timeZone: 'Pacific/Apia', languages: ['en-US'] })).toBeUndefined();
    expect(detectRegion({ timeZone: 'UTC', languages: ['sq-AL', 'en-US'] })).toBeUndefined();
  });
  it('knows time zones by their older names too', () => {
    const zones = { 'Asia/Calcutta': 'IN', 'Europe/Kiev': 'UA', 'Asia/Saigon': 'VN', 'Asia/Rangoon': 'MM', 'Asia/Katmandu': 'NP', 'America/Buenos_Aires': 'AR', 'America/Indianapolis': 'US' };
    for (const [timeZone, region] of Object.entries(zones)) expect(detectRegion({ timeZone }), timeZone).toBe(region);
  });
  it('covers the whole of a large country', () => {
    const zones = ['America/Anchorage', 'America/Boise', 'America/Detroit', 'America/Indiana/Knox', 'America/Kentucky/Monticello', 'America/North_Dakota/Beulah', 'Pacific/Honolulu', 'Pacific/Guam'];
    for (const timeZone of zones) expect(detectRegion({ timeZone }), timeZone).toBe('US');
    for (const timeZone of ['Asia/Vladivostok', 'Asia/Yekaterinburg', 'Europe/Kaliningrad']) expect(detectRegion({ timeZone }), timeZone).toBe('RU');
  });
  it('has at least one time zone for every country in the table', () => {
    const reachable = new Set(Object.values(TIME_ZONE_REGIONS));
    expect(Object.keys(REGIONS).filter((code) => !reachable.has(code))).toEqual([]);
  });
  it('cannot be tricked into looking up an inherited key', () => {
    for (const key of ['constructor', '__proto__', 'toString']) {
      expect(TIME_ZONE_REGIONS[key], key).toBeUndefined();
      expect(detectRegion({ timeZone: key }), key).toBeUndefined();
      expect(enabledFestivals({ region: key }), key).toEqual(['new-year']);
    }
  });
});

describe('country codes', () => {
  it('accepts any case, the usual misspellings and the codes territories get from geo-IP services', () => {
    expect(['gb', ' UK ', 'El', 'gp', 'PR', 'GU'].map(regionCode)).toEqual(['GB', 'GB', 'GR', 'FR', 'PR', 'US']);
    expect([undefined, '', '  '].map(regionCode)).toEqual([undefined, undefined, undefined]);
    expect(at(2026, 12, 20, 'uk')).toBe('christmas');
    expect(at(2026, 9, 20, 'ph')).toBe('christmas'); // the country's own window applies as well
  });
});
