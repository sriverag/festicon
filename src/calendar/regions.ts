/**
 * Which festivals decorate by default in each country (ISO 3166-1 alpha-2).
 *
 * Principle: a region's default list holds festivals that are *publicly and
 * widely* visible there (public holidays, or near-universal secular custom),
 * not every festival anyone there observes. Personal celebrations are added
 * per user with the `celebrate` option, so a Diwali-celebrating user in Ohio
 * or a Christmas-celebrating user in Dubai still gets their decorations.
 *
 * This table is a starting point. Have people from each market review it.
 */

export interface RegionWindowOverride {
  lead?: number;
  trail?: number;
}

export interface RegionConfig {
  festivals: string[];
  /** Per-festival tweaks to the decoration window for local custom. */
  windows?: Record<string, RegionWindowOverride>;
}

/** Used when the region is unknown or not in the table. */
export const FALLBACK_FESTIVALS = ['new-year'];

const WESTERN = ['new-year', 'valentines', 'easter', 'christmas'];
const ORTHODOX_JAN = ['new-year', 'orthodox-christmas', 'orthodox-easter'];
const ORTHODOX_DEC = ['new-year', 'christmas', 'orthodox-easter'];
const ISLAMIC = ['ramadan', 'eid-al-fitr', 'eid-al-adha'];
const LATAM = ['new-year', 'easter', 'christmas'];
const NOWRUZ_ISLAMIC = ['nowruz', ...ISLAMIC];
const AFRICA_MIXED = ['new-year', 'easter', 'christmas', ...ISLAMIC];

const r = (festivals: string[], windows?: RegionConfig['windows']): RegionConfig => ({ festivals, windows });

export const REGIONS: Record<string, RegionConfig> = {
  // North America
  US: r(['new-year', 'valentines', 'st-patricks', 'easter', 'halloween', 'thanksgiving-us', 'hanukkah', 'christmas']),
  CA: r(['new-year', 'valentines', 'st-patricks', 'easter', 'thanksgiving-ca', 'halloween', 'hanukkah', 'christmas']),
  MX: r(['new-year', 'valentines', 'easter', 'dia-de-muertos', 'christmas'], { christmas: { lead: 13 } }),

  // Central & South America, Caribbean
  BR: r([...LATAM, 'carnival']),
  AR: r(LATAM),
  BO: r([...LATAM, 'carnival']),
  CL: r(LATAM),
  CO: r([...LATAM, 'carnival']),
  CR: r(LATAM),
  CU: r(['new-year']),
  DO: r([...LATAM, 'carnival']),
  EC: r([...LATAM, 'carnival']),
  GT: r([...LATAM, 'dia-de-muertos']),
  HN: r(LATAM),
  JM: r(LATAM),
  NI: r(LATAM),
  PA: r([...LATAM, 'carnival']),
  PE: r(LATAM),
  PR: r([...LATAM, 'halloween', 'thanksgiving-us']),
  PY: r(LATAM),
  SV: r(LATAM),
  TT: r(['new-year', 'carnival', 'easter', 'diwali', 'eid-al-fitr', 'christmas']),
  UY: r([...LATAM, 'carnival']),
  VE: r([...LATAM, 'carnival']),
  GY: r(['new-year', 'holi', 'easter', 'diwali', 'eid-al-adha', 'christmas']),
  SR: r(['new-year', 'holi', 'diwali', 'eid-al-fitr', 'christmas']),

  // Europe — western/central
  GB: r([...WESTERN, 'halloween']),
  IE: r([...WESTERN, 'st-patricks', 'halloween']),
  FR: r(WESTERN),
  DE: r([...WESTERN, 'carnival']),
  AT: r([...WESTERN, 'carnival']),
  CH: r([...WESTERN, 'carnival']),
  NL: r([...WESTERN, 'carnival']),
  BE: r([...WESTERN, 'carnival']),
  LU: r([...WESTERN, 'carnival']),
  IT: r([...WESTERN, 'carnival']),
  ES: r([...WESTERN, 'carnival']),
  PT: r([...WESTERN, 'carnival']),
  PL: r(WESTERN),
  CZ: r(WESTERN),
  SK: r(WESTERN),
  HU: r(WESTERN),
  SI: r(WESTERN),
  HR: r([...WESTERN, 'carnival']),
  DK: r(WESTERN),
  SE: r(WESTERN),
  NO: r(WESTERN),
  FI: r(WESTERN),
  IS: r(WESTERN),
  EE: r(WESTERN),
  LV: r(WESTERN),
  LT: r(WESTERN),
  MT: r([...WESTERN, 'carnival']),

  // Europe — Orthodox
  GR: r([...ORTHODOX_DEC, 'carnival']),
  CY: r(ORTHODOX_DEC),
  RO: r(ORTHODOX_DEC),
  BG: r(ORTHODOX_DEC),
  UA: r(ORTHODOX_DEC), // moved Christmas to Dec 25 in 2023
  RU: r(ORTHODOX_JAN, { 'new-year': { lead: 7, trail: 7 } }), // New Year is the main winter holiday
  BY: r(ORTHODOX_JAN, { 'new-year': { lead: 7, trail: 7 } }),
  RS: r(ORTHODOX_JAN),
  ME: r(ORTHODOX_JAN),
  MK: r(ORTHODOX_JAN),
  GE: r(ORTHODOX_JAN),
  MD: r([...ORTHODOX_JAN, 'christmas']), // both Dec 25 and Jan 7 are public holidays
  AM: r(['new-year', 'easter']), // Armenian Christmas is Jan 6; not modelled yet

  // Middle East & North Africa
  SA: r([...ISLAMIC]),
  AE: r(['new-year', ...ISLAMIC]),
  QA: r(ISLAMIC),
  KW: r(ISLAMIC),
  BH: r(ISLAMIC),
  OM: r(ISLAMIC),
  YE: r(ISLAMIC),
  JO: r(['new-year', ...ISLAMIC, 'christmas']),
  LB: r(['new-year', ...ISLAMIC, 'easter', 'christmas']),
  SY: r([...ISLAMIC, 'christmas']),
  IQ: r([...ISLAMIC, 'nowruz', 'christmas']),
  EG: r(['new-year', ...ISLAMIC, 'orthodox-christmas']),
  LY: r(ISLAMIC),
  TN: r(['new-year', ...ISLAMIC]),
  DZ: r(['new-year', ...ISLAMIC]),
  MA: r(['new-year', ...ISLAMIC]),
  PS: r([...ISLAMIC, 'christmas']),
  IL: r(['hanukkah']), // Rosh Hashanah, Passover, Purim: not modelled yet
  TR: r(['new-year', ...ISLAMIC]),
  IR: r(NOWRUZ_ISLAMIC),

  // Central & South Asia
  AF: r(NOWRUZ_ISLAMIC),
  AZ: r(['new-year', ...NOWRUZ_ISLAMIC]),
  KZ: r(['new-year', 'nowruz', 'eid-al-adha', 'orthodox-christmas']),
  UZ: r(['new-year', ...NOWRUZ_ISLAMIC]),
  TJ: r(['new-year', ...NOWRUZ_ISLAMIC]),
  KG: r(['new-year', ...NOWRUZ_ISLAMIC, 'orthodox-christmas']),
  TM: r(['new-year', 'nowruz']),
  PK: r(['new-year', ...ISLAMIC]),
  IN: r(['new-year', 'holi', 'diwali', 'eid-al-fitr', 'eid-al-adha', 'christmas']),
  NP: r(['holi', 'diwali']),
  BD: r(['new-year', ...ISLAMIC, 'christmas']),
  LK: r(['new-year', 'diwali', 'eid-al-fitr', 'christmas']),
  MV: r(ISLAMIC),

  // East Asia
  CN: r(['new-year', 'lunar-new-year']),
  HK: r(['new-year', 'lunar-new-year', 'easter', 'christmas']),
  MO: r(['new-year', 'lunar-new-year', 'christmas']),
  TW: r(['new-year', 'lunar-new-year']),
  KR: r(['new-year', 'lunar-new-year', 'valentines', 'christmas']),
  JP: r(['new-year', 'valentines', 'halloween', 'christmas'], { 'new-year': { trail: 3 } }), // Shōgatsu
  MN: r(['new-year']),

  // Southeast Asia
  SG: r(['new-year', 'lunar-new-year', 'eid-al-fitr', 'eid-al-adha', 'diwali', 'christmas']),
  MY: r(['new-year', 'lunar-new-year', ...ISLAMIC, 'diwali', 'christmas']),
  ID: r(['new-year', 'lunar-new-year', ...ISLAMIC, 'christmas']),
  BN: r(ISLAMIC),
  TH: r(['new-year', 'songkran']),
  LA: r(['new-year', 'songkran']),
  KH: r(['new-year', 'songkran']),
  MM: r(['songkran']),
  VN: r(['new-year', 'lunar-new-year']),
  PH: r(['new-year', 'valentines', 'easter', 'christmas', 'eid-al-fitr'], { christmas: { lead: 100 } }), // the "-ber months"

  // Oceania
  AU: r([...WESTERN, 'halloween']),
  NZ: r(WESTERN),
  FJ: r(['new-year', 'easter', 'diwali', 'christmas']),
  PG: r(LATAM),

  // Sub-Saharan Africa
  ZA: r(['new-year', 'easter', 'christmas']),
  NG: r(AFRICA_MIXED),
  KE: r(AFRICA_MIXED),
  TZ: r(AFRICA_MIXED),
  UG: r(AFRICA_MIXED),
  GH: r(AFRICA_MIXED),
  SN: r(['new-year', ...ISLAMIC, 'christmas']),
  CI: r(AFRICA_MIXED),
  CM: r(AFRICA_MIXED),
  ET: r(['orthodox-christmas', 'orthodox-easter', ...ISLAMIC]),
  RW: r(['new-year', 'easter', 'christmas', 'eid-al-fitr']),
  ZW: r(['new-year', 'easter', 'christmas']),
  ZM: r(['new-year', 'easter', 'christmas']),
  MU: r(['new-year', 'lunar-new-year', 'diwali', 'eid-al-fitr', 'christmas']),
  SO: r(ISLAMIC),
  SD: r([...ISLAMIC, 'christmas']),
};

/**
 * IANA time zone → country, for regions we have defaults for. Time zone is a
 * better signal of where someone *is* than browser language (lots of people
 * worldwide run en-US). Zones shared across countries are omitted.
 */
export const TIME_ZONE_REGIONS: Record<string, string> = {
  'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Phoenix': 'US',
  'America/Los_Angeles': 'US', 'America/Anchorage': 'US', 'Pacific/Honolulu': 'US', 'America/Detroit': 'US',
  'America/Indiana/Indianapolis': 'US', 'America/Boise': 'US',
  'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Edmonton': 'CA', 'America/Winnipeg': 'CA',
  'America/Halifax': 'CA', 'America/St_Johns': 'CA', 'America/Regina': 'CA',
  'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Tijuana': 'MX', 'America/Cancun': 'MX',
  'America/Guadalajara': 'MX', 'America/Merida': 'MX', 'America/Chihuahua': 'MX',
  'America/Sao_Paulo': 'BR', 'America/Manaus': 'BR', 'America/Fortaleza': 'BR', 'America/Recife': 'BR',
  'America/Bahia': 'BR', 'America/Belem': 'BR',
  'America/Argentina/Buenos_Aires': 'AR', 'America/Buenos_Aires': 'AR', 'America/La_Paz': 'BO',
  'America/Santiago': 'CL', 'America/Bogota': 'CO', 'America/Costa_Rica': 'CR', 'America/Havana': 'CU',
  'America/Santo_Domingo': 'DO', 'America/Guayaquil': 'EC', 'America/Guatemala': 'GT',
  'America/Tegucigalpa': 'HN', 'America/Jamaica': 'JM', 'America/Managua': 'NI', 'America/Panama': 'PA',
  'America/Lima': 'PE', 'America/Puerto_Rico': 'PR', 'America/Asuncion': 'PY', 'America/El_Salvador': 'SV',
  'America/Port_of_Spain': 'TT', 'America/Montevideo': 'UY', 'America/Caracas': 'VE',
  'America/Guyana': 'GY', 'America/Paramaribo': 'SR',
  'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE',
  'Europe/Vienna': 'AT', 'Europe/Zurich': 'CH', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE',
  'Europe/Luxembourg': 'LU', 'Europe/Rome': 'IT', 'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES',
  'Europe/Lisbon': 'PT', 'Europe/Warsaw': 'PL', 'Europe/Prague': 'CZ', 'Europe/Bratislava': 'SK',
  'Europe/Budapest': 'HU', 'Europe/Ljubljana': 'SI', 'Europe/Zagreb': 'HR', 'Europe/Copenhagen': 'DK',
  'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Helsinki': 'FI', 'Atlantic/Reykjavik': 'IS',
  'Europe/Tallinn': 'EE', 'Europe/Riga': 'LV', 'Europe/Vilnius': 'LT', 'Europe/Malta': 'MT',
  'Europe/Athens': 'GR', 'Asia/Nicosia': 'CY', 'Europe/Nicosia': 'CY', 'Europe/Bucharest': 'RO',
  'Europe/Sofia': 'BG', 'Europe/Kyiv': 'UA', 'Europe/Kiev': 'UA', 'Europe/Moscow': 'RU',
  'Asia/Yekaterinburg': 'RU', 'Asia/Novosibirsk': 'RU', 'Asia/Vladivostok': 'RU', 'Europe/Samara': 'RU',
  'Asia/Krasnoyarsk': 'RU', 'Asia/Irkutsk': 'RU', 'Europe/Kaliningrad': 'RU',
  'Europe/Minsk': 'BY', 'Europe/Belgrade': 'RS', 'Europe/Podgorica': 'ME', 'Europe/Skopje': 'MK',
  'Asia/Tbilisi': 'GE', 'Europe/Chisinau': 'MD', 'Asia/Yerevan': 'AM', 'Europe/Istanbul': 'TR',
  'Asia/Riyadh': 'SA', 'Asia/Dubai': 'AE', 'Asia/Qatar': 'QA', 'Asia/Kuwait': 'KW', 'Asia/Bahrain': 'BH',
  'Asia/Muscat': 'OM', 'Asia/Aden': 'YE', 'Asia/Amman': 'JO', 'Asia/Beirut': 'LB', 'Asia/Damascus': 'SY',
  'Asia/Baghdad': 'IQ', 'Africa/Cairo': 'EG', 'Africa/Tripoli': 'LY', 'Africa/Tunis': 'TN',
  'Africa/Algiers': 'DZ', 'Africa/Casablanca': 'MA', 'Asia/Gaza': 'PS', 'Asia/Hebron': 'PS',
  'Asia/Jerusalem': 'IL', 'Asia/Tel_Aviv': 'IL', 'Asia/Tehran': 'IR',
  'Asia/Kabul': 'AF', 'Asia/Baku': 'AZ', 'Asia/Almaty': 'KZ', 'Asia/Qyzylorda': 'KZ', 'Asia/Tashkent': 'UZ',
  'Asia/Samarkand': 'UZ', 'Asia/Dushanbe': 'TJ', 'Asia/Bishkek': 'KG', 'Asia/Ashgabat': 'TM',
  'Asia/Karachi': 'PK', 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Kathmandu': 'NP',
  'Asia/Katmandu': 'NP', 'Asia/Dhaka': 'BD', 'Asia/Colombo': 'LK', 'Indian/Maldives': 'MV',
  'Asia/Shanghai': 'CN', 'Asia/Urumqi': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Macau': 'MO', 'Asia/Taipei': 'TW',
  'Asia/Seoul': 'KR', 'Asia/Tokyo': 'JP', 'Asia/Ulaanbaatar': 'MN',
  'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Kuching': 'MY', 'Asia/Jakarta': 'ID',
  'Asia/Makassar': 'ID', 'Asia/Jayapura': 'ID', 'Asia/Pontianak': 'ID', 'Asia/Brunei': 'BN',
  'Asia/Bangkok': 'TH', 'Asia/Vientiane': 'LA', 'Asia/Phnom_Penh': 'KH', 'Asia/Yangon': 'MM',
  'Asia/Rangoon': 'MM', 'Asia/Ho_Chi_Minh': 'VN', 'Asia/Saigon': 'VN', 'Asia/Manila': 'PH',
  'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Brisbane': 'AU', 'Australia/Perth': 'AU',
  'Australia/Adelaide': 'AU', 'Australia/Hobart': 'AU', 'Australia/Darwin': 'AU',
  'Pacific/Auckland': 'NZ', 'Pacific/Fiji': 'FJ', 'Pacific/Port_Moresby': 'PG',
  'Africa/Johannesburg': 'ZA', 'Africa/Lagos': 'NG', 'Africa/Nairobi': 'KE', 'Africa/Dar_es_Salaam': 'TZ',
  'Africa/Kampala': 'UG', 'Africa/Accra': 'GH', 'Africa/Dakar': 'SN', 'Africa/Abidjan': 'CI',
  'Africa/Douala': 'CM', 'Africa/Addis_Ababa': 'ET', 'Africa/Kigali': 'RW', 'Africa/Harare': 'ZW',
  'Africa/Lusaka': 'ZM', 'Indian/Mauritius': 'MU', 'Africa/Mogadishu': 'SO', 'Africa/Khartoum': 'SD',
};

export interface RegionDetectionInput {
  timeZone?: string;
  languages?: readonly string[];
}

/**
 * Best-effort region detection. Prefer passing the region from your user's
 * profile or a server-side geo lookup; this is the fallback.
 *
 * Order: time zone (where the user is), then the region subtag of their
 * preferred languages (e.g. "es-MX" → MX). Returns undefined if unknown.
 */
export function detectRegion(input: RegionDetectionInput = runtimeSignals()): string | undefined {
  if (input.timeZone && TIME_ZONE_REGIONS[input.timeZone]) return TIME_ZONE_REGIONS[input.timeZone];
  for (const lang of input.languages ?? []) {
    try {
      // Only an explicit subtag counts: a bare "en" says nothing about location.
      const region = new Intl.Locale(lang).region;
      if (region && REGIONS[region]) return region;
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
