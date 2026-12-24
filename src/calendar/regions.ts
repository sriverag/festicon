import { TIME_ZONE_REGIONS } from './time-zones.js';

export { TIME_ZONE_REGIONS };

/**
 * Which festivals decorate by default in each country (ISO 3166-1 alpha-2).
 *
 * Principle: a region's default list holds festivals that are *publicly and
 * widely* visible there (public holidays, or near-universal secular custom),
 * not every festival anyone there observes. Personal celebrations are added
 * per user with the `celebrate` option, so a Diwali-celebrating user in Ohio
 * or a Christmas-celebrating user in Dubai still gets their decorations.
 *
 * Checked in December 2026 against three public lists: the `holidays` package
 * for Python, `date-holidays` for JavaScript, and officeholidays.com. A
 * holiday that at least two of them give as nationwide is in the table, except
 * where a comment says why not. Three groups are left out on purpose:
 *  - Good Friday on its own (India, Sri Lanka, Singapore). It is a solemn day
 *    off, and the Easter set is eggs and chicks.
 *  - All Souls' Day outside Mexico and Guatemala. The set is Día de Muertos.
 *  - Ramadan where Muslims are a minority (Kenya, Ghana, Ethiopia…). Both Eids
 *    are public holidays there; the month of fasting is not a public season.
 *
 * It is still a starting point. If your country looks wrong, please say so:
 * https://github.com/sriverag/festicon/issues/new/choose
 */

export interface RegionWindowOverride {
  /** Days before the first observed day. Negative starts after it. */
  lead?: number;
  /** Days after the last observed day. Negative stops before the last one. */
  trail?: number;
}

export interface RegionConfig {
  festivals: string[];
  /** Per-festival tweaks to the decoration window for local custom. */
  windows?: Record<string, RegionWindowOverride>;
}

/** Used when the region is unknown or not in the table. */
export const FALLBACK_FESTIVALS = ['new-year'];

const CHRISTIAN = ['new-year', 'easter', 'christmas'];
const WESTERN = ['new-year', 'valentines', 'easter', 'christmas'];
const ORTHODOX_JAN = ['new-year', 'orthodox-christmas', 'orthodox-easter'];
const ORTHODOX_DEC = ['new-year', 'christmas', 'orthodox-easter'];
const EIDS = ['eid-al-fitr', 'eid-al-adha'];
const ISLAMIC = ['ramadan', ...EIDS];
const NOWRUZ_ISLAMIC = ['nowruz', ...ISLAMIC];

type Windows = Record<string, RegionWindowOverride>;
/** Epiphany (Three Kings, Reyes) is a holiday too, so the season runs to January 6. */
const TO_EPIPHANY: Windows = { christmas: { trail: 12 } };
/** Christmas is a day off rather than a month of decorations. */
const CHRISTMAS_WEEK: Windows = { christmas: { lead: 7, trail: 1 } };
/** Nowruz is up to five days off, not Iran's thirteen. */
const SHORT_NOWRUZ: Windows = { nowruz: { trail: -8 } };

const r = (festivals: string[], windows?: Windows): RegionConfig => ({ festivals, windows });

export const REGIONS: Record<string, RegionConfig> = {
  // North America
  US: r([...WESTERN, 'st-patricks', 'halloween', 'thanksgiving-us', 'hanukkah']),
  CA: r([...WESTERN, 'st-patricks', 'thanksgiving-ca', 'halloween', 'hanukkah']),
  MX: r([...WESTERN, 'dia-de-muertos'], { christmas: { lead: 13, trail: 12 } }), // Guadalupe to Reyes

  // Central & South America, Caribbean
  AR: r([...WESTERN, 'carnival']),
  BO: r([...CHRISTIAN, 'carnival']), // Valentine's is September 21; not modelled yet
  BR: r([...CHRISTIAN, 'carnival', 'dia-dos-namorados']), // Valentine's is June 12
  CL: r(WESTERN),
  CO: r([...CHRISTIAN, 'carnival', 'amor-y-amistad'], TO_EPIPHANY), // Valentine's is in September
  CR: r(WESTERN),
  CU: r(WESTERN),
  DO: r([...WESTERN, 'carnival'], TO_EPIPHANY),
  EC: r([...WESTERN, 'carnival']),
  GT: r([...WESTERN, 'dia-de-muertos']),
  GY: r(['new-year', 'holi', 'easter', 'diwali', 'eid-al-adha', 'christmas']),
  HN: r(WESTERN),
  JM: r(CHRISTIAN),
  NI: r(WESTERN),
  PA: r([...WESTERN, 'carnival']),
  PE: r(WESTERN),
  PR: r([...WESTERN, 'halloween', 'thanksgiving-us'], TO_EPIPHANY),
  PY: r(WESTERN),
  SR: r([...CHRISTIAN, 'lunar-new-year', 'holi', 'diwali', ...EIDS]),
  SV: r(WESTERN),
  TT: r([...CHRISTIAN, 'carnival', 'diwali', 'eid-al-fitr']),
  UY: r([...CHRISTIAN, 'carnival']),
  VE: r([...WESTERN, 'carnival']),

  // Europe — western/central
  GB: r([...WESTERN, 'halloween']),
  IE: r([...WESTERN, 'st-patricks', 'halloween']),
  FR: r(WESTERN),
  DE: r([...WESTERN, 'carnival']),
  AT: r([...WESTERN, 'carnival'], TO_EPIPHANY),
  CH: r([...WESTERN, 'carnival']),
  NL: r([...WESTERN, 'carnival']),
  BE: r([...WESTERN, 'carnival']),
  LU: r([...WESTERN, 'carnival']),
  IT: r([...WESTERN, 'carnival'], TO_EPIPHANY),
  ES: r([...WESTERN, 'carnival'], TO_EPIPHANY),
  PT: r([...WESTERN, 'carnival']),
  PL: r(WESTERN, TO_EPIPHANY),
  CZ: r(WESTERN),
  SK: r(WESTERN, TO_EPIPHANY),
  HU: r(WESTERN),
  SI: r(WESTERN),
  HR: r([...WESTERN, 'carnival'], TO_EPIPHANY),
  DK: r(WESTERN),
  SE: r(WESTERN, TO_EPIPHANY),
  NO: r(WESTERN),
  FI: r(WESTERN, TO_EPIPHANY),
  IS: r(WESTERN),
  EE: r(WESTERN),
  LV: r(WESTERN),
  LT: r(WESTERN),
  MT: r([...WESTERN, 'carnival']),

  // Europe — Orthodox
  GR: r([...ORTHODOX_DEC, 'orthodox-carnival'], TO_EPIPHANY),
  CY: r([...ORTHODOX_DEC, 'orthodox-carnival'], TO_EPIPHANY),
  RO: r(ORTHODOX_DEC, TO_EPIPHANY),
  BG: r(ORTHODOX_DEC),
  UA: r(ORTHODOX_DEC), // moved Christmas to Dec 25 in 2023
  RU: r(ORTHODOX_JAN, { 'new-year': { lead: 7, trail: 7 } }), // New Year is the main winter holiday
  BY: r([...ORTHODOX_JAN, 'christmas'], { 'new-year': { lead: 7, trail: 7 } }), // both Christmases are public holidays
  RS: r(ORTHODOX_JAN),
  ME: r(ORTHODOX_JAN),
  MK: r([...ORTHODOX_JAN, 'eid-al-fitr']),
  GE: r(ORTHODOX_JAN),
  MD: r([...ORTHODOX_JAN, 'christmas']), // both Dec 25 and Jan 7 are public holidays
  AM: r(['new-year', 'armenian-christmas', 'easter']),

  // Middle East & North Africa
  SA: r(ISLAMIC),
  AE: r(['new-year', ...ISLAMIC]),
  QA: r(ISLAMIC),
  KW: r(['new-year', ...ISLAMIC]),
  BH: r(['new-year', ...ISLAMIC]),
  OM: r(ISLAMIC),
  YE: r(ISLAMIC),
  JO: r(['new-year', ...ISLAMIC, 'christmas'], CHRISTMAS_WEEK),
  LB: r([...CHRISTIAN, ...ISLAMIC, 'orthodox-easter']), // both Good Fridays are public holidays
  SY: r([...CHRISTIAN, ...ISLAMIC, 'orthodox-easter'], CHRISTMAS_WEEK), // both Easters are public holidays
  IQ: r(['new-year', ...NOWRUZ_ISLAMIC, 'christmas'], { ...SHORT_NOWRUZ, ...CHRISTMAS_WEEK }),
  // Sham el-Nessim, the Monday after Coptic Easter, is a national holiday with dyed eggs, for Egyptians of every faith.
  // So Easter Sunday and Monday, without Good Friday and the days before.
  EG: r(['new-year', ...ISLAMIC, 'orthodox-christmas', 'orthodox-easter'], { 'orthodox-easter': { lead: -2 } }),
  LY: r(ISLAMIC),
  TN: r(['new-year', ...ISLAMIC]),
  DZ: r(['new-year', ...ISLAMIC]),
  MA: r(['new-year', ...ISLAMIC]),
  PS: r(['new-year', ...ISLAMIC, 'christmas'], CHRISTMAS_WEEK),
  IL: r(['hanukkah']), // Rosh Hashanah, Passover, Purim: not modelled yet
  TR: r(['new-year', ...ISLAMIC]),
  IR: r(NOWRUZ_ISLAMIC),

  // Central & South Asia
  AF: r(NOWRUZ_ISLAMIC, SHORT_NOWRUZ),
  AZ: r(['new-year', ...NOWRUZ_ISLAMIC], SHORT_NOWRUZ),
  KZ: r(['new-year', 'nowruz', 'eid-al-adha', 'orthodox-christmas'], SHORT_NOWRUZ),
  UZ: r(['new-year', ...NOWRUZ_ISLAMIC], SHORT_NOWRUZ),
  TJ: r(['new-year', ...NOWRUZ_ISLAMIC], SHORT_NOWRUZ),
  KG: r(['new-year', ...NOWRUZ_ISLAMIC, 'orthodox-christmas'], SHORT_NOWRUZ),
  TM: r(['new-year', 'nowruz', ...EIDS], SHORT_NOWRUZ),
  PK: r(['new-year', ...ISLAMIC]),
  IN: r(['new-year', 'holi', 'diwali', ...EIDS, 'christmas'], CHRISTMAS_WEEK),
  NP: r(['holi', 'diwali', 'christmas'], CHRISTMAS_WEEK),
  BD: r(['new-year', ...ISLAMIC, 'christmas'], CHRISTMAS_WEEK),
  LK: r(['new-year', 'diwali', ...EIDS, 'christmas'], CHRISTMAS_WEEK),
  MV: r(['new-year', ...ISLAMIC]),

  // East Asia
  CN: r(['new-year', 'lunar-new-year']),
  HK: r([...CHRISTIAN, 'lunar-new-year']),
  MO: r(['new-year', 'lunar-new-year', 'christmas']),
  TW: r(['new-year', 'lunar-new-year']),
  KR: r(['new-year', 'lunar-new-year', 'valentines', 'christmas']),
  // Christmas comes down on the 25th, and New Year's decorations are up by the 28th.
  JP: r(['new-year', 'valentines', 'halloween', 'christmas'], { christmas: { trail: 0 }, 'new-year': { lead: 3, trail: 3 } }),
  MN: r(['new-year']), // Tsagaan Sar follows its own lunar calendar, up to a month from the Chinese one

  // Southeast Asia
  SG: r(['new-year', 'lunar-new-year', ...EIDS, 'diwali', 'christmas']),
  MY: r(['new-year', 'lunar-new-year', ...ISLAMIC, 'diwali', 'christmas']),
  ID: r([...CHRISTIAN, 'lunar-new-year', ...ISLAMIC]),
  BN: r(['new-year', 'lunar-new-year', ...ISLAMIC]), // Christmas is a public holiday, but public displays of it are restricted
  TH: r(['new-year', 'songkran']),
  LA: r(['new-year', 'songkran'], { songkran: { trail: 1 } }), // April 14–16
  KH: r(['new-year', 'songkran'], { songkran: { trail: 1 } }), // April 14–16
  MM: r(['new-year', 'lunar-new-year', 'songkran', 'eid-al-adha', 'diwali', 'christmas'], { songkran: { trail: 2 }, ...CHRISTMAS_WEEK }), // Thingyan, then New Year's Day on April 17
  VN: r(['new-year', 'lunar-new-year']),
  PH: r([...WESTERN, 'lunar-new-year', ...EIDS], { christmas: { lead: 114, trail: 12 } }), // the "-ber months", from September 1

  // Oceania
  AU: r([...WESTERN, 'halloween']),
  NZ: r(WESTERN),
  FJ: r([...CHRISTIAN, 'diwali']),
  PG: r(CHRISTIAN),

  // Sub-Saharan Africa
  ZA: r(CHRISTIAN),
  NG: r([...CHRISTIAN, ...ISLAMIC]),
  KE: r([...CHRISTIAN, ...EIDS]),
  TZ: r([...CHRISTIAN, ...EIDS]),
  UG: r([...CHRISTIAN, ...EIDS]),
  GH: r([...CHRISTIAN, ...EIDS]),
  SN: r([...CHRISTIAN, ...ISLAMIC], CHRISTMAS_WEEK),
  CI: r([...CHRISTIAN, ...ISLAMIC]),
  CM: r([...CHRISTIAN, ...EIDS]),
  ET: r(['orthodox-christmas', 'orthodox-easter', ...EIDS]),
  RW: r([...CHRISTIAN, ...EIDS]),
  ZW: r(CHRISTIAN),
  ZM: r(CHRISTIAN),
  MU: r(['new-year', 'lunar-new-year', 'diwali', 'eid-al-fitr', 'christmas']),
  SO: r(['new-year', ...ISLAMIC]),
  SD: r([...ISLAMIC, 'christmas', 'orthodox-christmas', 'orthodox-easter'], CHRISTMAS_WEEK),
};

/**
 * Codes that use another country's row: the spellings people type for the
 * United Kingdom and Greece, and territories that geo-IP services give a code
 * of their own but that keep their country's public holidays.
 */
const SAME_AS: Record<string, string> = {
  UK: 'GB', EL: 'GR',
  JE: 'GB', GG: 'GB', IM: 'GB', GI: 'GB',
  GU: 'US', VI: 'US', AS: 'US', MP: 'US',
  AX: 'FI', FO: 'DK', GL: 'DK', SJ: 'NO',
  GP: 'FR', MQ: 'FR', GF: 'FR', RE: 'FR', BL: 'FR', MF: 'FR', PM: 'FR', NC: 'FR', PF: 'FR', WF: 'FR',
  AW: 'NL', CW: 'NL', SX: 'NL', BQ: 'NL',
};

/**
 * The code to look a country up by: "uk" → "GB", "GP" (Guadeloupe) → "FR".
 * A code with no row of its own comes back in capitals.
 */
export function regionCode(region: string | undefined): string | undefined {
  const code = region?.trim().toUpperCase();
  return code ? SAME_AS[code] ?? code : undefined;
}

export interface RegionDetectionInput {
  timeZone?: string;
  languages?: readonly string[];
}

/** "Europe/Tirane" is a place. "UTC", "GMT" and "Etc/GMT+3" say nothing about where someone is. */
const A_PLACE = /^(?:Africa|America|Antarctica|Arctic|Asia|Atlantic|Australia|Europe|Indian|Pacific)\//;

/**
 * Best-effort region detection. Prefer passing the region from your user's
 * profile or a server-side geo lookup; this is the fallback.
 *
 * Order: time zone (where the user is), then the region subtag of their
 * preferred languages (e.g. "es-MX" → MX). Returns undefined if unknown, or if
 * the user is somewhere that has no defaults yet. That stops the search: many
 * people worldwide run en-US, and it does not put them in the United States.
 */
export function detectRegion(input: RegionDetectionInput = runtimeSignals()): string | undefined {
  const zone = input.timeZone;
  if (zone && A_PLACE.test(zone)) return TIME_ZONE_REGIONS[zone];
  for (const lang of input.languages ?? []) {
    try {
      // Only an explicit country counts: "en" and "es-419" (Latin America) name none.
      const code = regionCode(new Intl.Locale(lang).region);
      if (code && /^[A-Z]{2}$/.test(code)) return REGIONS[code] ? code : undefined;
    } catch {
      /* malformed tag */
    }
  }
  return undefined;
}

function runtimeSignals(): RegionDetectionInput {
  const timeZone = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return undefined;
    }
  })();
  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  return { timeZone, languages: nav?.languages ?? (nav?.language ? [nav.language] : []) };
}
