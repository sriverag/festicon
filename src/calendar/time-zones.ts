/**
 * Which country each IANA time zone belongs to, for the countries in REGIONS.
 * The time zone is a better signal of where someone *is* than the browser's
 * language: lots of people worldwide run en-US.
 *
 * Grouped by area and country to keep the download small, so
 * `America: { US: 'New_York Detroit …' }` stands for America/New_York,
 * America/Detroit and so on.
 *
 * Generated from the tz database, release 2026e. It includes the older names
 * that browsers still report (Asia/Calcutta, Europe/Kiev) or that a profile may
 * have stored (America/Montreal). Territories are under the country whose
 * public holidays they keep. Places with no defaults are left out on purpose:
 * `detectRegion` treats an unlisted place as unknown rather than guess.
 */
const ZONES: Record<string, Record<string, string>> = {
  Africa: {
    CI: 'Abidjan',
    CM: 'Douala',
    DZ: 'Algiers',
    EG: 'Cairo',
    ES: 'Ceuta',
    ET: 'Addis_Ababa',
    GH: 'Accra',
    KE: 'Nairobi',
    LY: 'Tripoli',
    MA: 'Casablanca',
    NG: 'Lagos',
    RW: 'Kigali',
    SD: 'Khartoum',
    SN: 'Dakar',
    SO: 'Mogadishu',
    TN: 'Tunis',
    TZ: 'Dar_es_Salaam',
    UG: 'Kampala',
    ZA: 'Johannesburg',
    ZM: 'Lusaka',
    ZW: 'Harare',
  },
  America: {
    AR:
      'Argentina/Buenos_Aires Argentina/Catamarca Argentina/ComodRivadavia Argentina/Cordoba Argentina/Jujuy ' +
      'Argentina/La_Rioja Argentina/Mendoza Argentina/Rio_Gallegos Argentina/Salta Argentina/San_Juan ' +
      'Argentina/San_Luis Argentina/Tucuman Argentina/Ushuaia Buenos_Aires Catamarca Cordoba Jujuy Mendoza Rosario',
    BO: 'La_Paz',
    BR:
      'Araguaina Bahia Belem Boa_Vista Campo_Grande Cuiaba Eirunepe Fortaleza Maceio Manaus Noronha Porto_Acre ' +
      'Porto_Velho Recife Rio_Branco Santarem Sao_Paulo',
    CA:
      'Atikokan Blanc-Sablon Cambridge_Bay Coral_Harbour Creston Dawson Dawson_Creek Edmonton Fort_Nelson Glace_Bay ' +
      'Goose_Bay Halifax Inuvik Iqaluit Moncton Montreal Nipigon Pangnirtung Rainy_River Rankin_Inlet Regina ' +
      'Resolute St_Johns Swift_Current Thunder_Bay Toronto Vancouver Whitehorse Winnipeg Yellowknife',
    CL: 'Coyhaique Punta_Arenas Santiago',
    CO: 'Bogota',
    CR: 'Costa_Rica',
    CU: 'Havana',
    DK: 'Danmarkshavn Godthab Nuuk Scoresbysund Thule',
    DO: 'Santo_Domingo',
    EC: 'Guayaquil',
    FR: 'Cayenne Guadeloupe Marigot Martinique Miquelon St_Barthelemy',
    GT: 'Guatemala',
    GY: 'Guyana',
    HN: 'Tegucigalpa',
    JM: 'Jamaica',
    MX:
      'Bahia_Banderas Cancun Chihuahua Ciudad_Juarez Ensenada Guadalajara Hermosillo Matamoros Mazatlan Merida ' +
      'Mexico_City Monterrey Ojinaga Santa_Isabel Tijuana',
    NI: 'Managua',
    NL: 'Aruba Curacao Kralendijk Lower_Princes',
    PA: 'Panama',
    PE: 'Lima',
    PR: 'Puerto_Rico',
    PY: 'Asuncion',
    SR: 'Paramaribo',
    SV: 'El_Salvador',
    TT: 'Port_of_Spain',
    US:
      'Adak Anchorage Atka Boise Chicago Denver Detroit Fort_Wayne Indiana/Indianapolis Indiana/Knox ' +
      'Indiana/Marengo Indiana/Petersburg Indiana/Tell_City Indiana/Vevay Indiana/Vincennes Indiana/Winamac ' +
      'Indianapolis Juneau Kentucky/Louisville Kentucky/Monticello Knox_IN Los_Angeles Louisville Menominee ' +
      'Metlakatla New_York Nome North_Dakota/Beulah North_Dakota/Center North_Dakota/New_Salem Phoenix Shiprock ' +
      'Sitka St_Thomas Virgin Yakutat',
    UY: 'Montevideo',
    VE: 'Caracas',
  },
  Antarctica: {
    AU: 'Macquarie',
  },
  Arctic: {
    NO: 'Longyearbyen',
  },
  Asia: {
    AE: 'Dubai',
    AF: 'Kabul',
    AM: 'Yerevan',
    AZ: 'Baku',
    BD: 'Dacca Dhaka',
    BH: 'Bahrain',
    BN: 'Brunei',
    CN: 'Chongqing Chungking Harbin Kashgar Shanghai Urumqi',
    CY: 'Famagusta Nicosia',
    GE: 'Tbilisi',
    HK: 'Hong_Kong',
    ID: 'Jakarta Jayapura Makassar Pontianak Ujung_Pandang',
    IL: 'Jerusalem Tel_Aviv',
    IN: 'Calcutta Kolkata',
    IQ: 'Baghdad',
    IR: 'Tehran',
    JO: 'Amman',
    JP: 'Tokyo',
    KG: 'Bishkek',
    KH: 'Phnom_Penh',
    KR: 'Seoul',
    KW: 'Kuwait',
    KZ: 'Almaty Aqtau Aqtobe Atyrau Oral Qostanay Qyzylorda',
    LA: 'Vientiane',
    LB: 'Beirut',
    LK: 'Colombo',
    MM: 'Rangoon Yangon',
    MN: 'Choibalsan Hovd Ulaanbaatar Ulan_Bator',
    MO: 'Macao Macau',
    MY: 'Kuala_Lumpur Kuching',
    NP: 'Kathmandu Katmandu',
    OM: 'Muscat',
    PH: 'Manila',
    PK: 'Karachi',
    PS: 'Gaza Hebron',
    QA: 'Qatar',
    RU:
      'Anadyr Barnaul Chita Irkutsk Kamchatka Khandyga Krasnoyarsk Magadan Novokuznetsk Novosibirsk Omsk Sakhalin ' +
      'Srednekolymsk Tomsk Ust-Nera Vladivostok Yakutsk Yekaterinburg',
    SA: 'Riyadh',
    SG: 'Singapore',
    SY: 'Damascus',
    TH: 'Bangkok',
    TJ: 'Dushanbe',
    TM: 'Ashgabat Ashkhabad',
    TR: 'Istanbul',
    TW: 'Taipei',
    UZ: 'Samarkand Tashkent',
    VN: 'Ho_Chi_Minh Saigon',
    YE: 'Aden',
  },
  Atlantic: {
    DK: 'Faeroe Faroe',
    ES: 'Canary',
    IS: 'Reykjavik',
    NO: 'Jan_Mayen',
    PT: 'Azores Madeira',
  },
  Australia: {
    AU:
      'ACT Adelaide Brisbane Broken_Hill Canberra Currie Darwin Eucla Hobart LHI Lindeman Lord_Howe Melbourne NSW ' +
      'North Perth Queensland South Sydney Tasmania Victoria West Yancowinna',
  },
  Europe: {
    AT: 'Vienna',
    BE: 'Brussels',
    BG: 'Sofia',
    BY: 'Minsk',
    CH: 'Zurich',
    CY: 'Nicosia',
    CZ: 'Prague',
    DE: 'Berlin Busingen',
    DK: 'Copenhagen',
    EE: 'Tallinn',
    ES: 'Madrid',
    FI: 'Helsinki Mariehamn',
    FR: 'Paris',
    GB: 'Belfast Gibraltar Guernsey Isle_of_Man Jersey London',
    GR: 'Athens',
    HR: 'Zagreb',
    HU: 'Budapest',
    IE: 'Dublin',
    IT: 'Rome',
    LT: 'Vilnius',
    LU: 'Luxembourg',
    LV: 'Riga',
    MD: 'Chisinau Tiraspol',
    ME: 'Podgorica',
    MK: 'Skopje',
    MT: 'Malta',
    NL: 'Amsterdam',
    NO: 'Oslo',
    PL: 'Warsaw',
    PT: 'Lisbon',
    RO: 'Bucharest',
    RS: 'Belgrade',
    RU: 'Astrakhan Kaliningrad Kirov Moscow Samara Saratov Ulyanovsk Volgograd',
    SE: 'Stockholm',
    SI: 'Ljubljana',
    SK: 'Bratislava',
    TR: 'Istanbul',
    UA: 'Kiev Kyiv Simferopol Uzhgorod Zaporozhye',
  },
  Indian: {
    FR: 'Reunion',
    MU: 'Mauritius',
    MV: 'Maldives',
  },
  Pacific: {
    CL: 'Easter',
    EC: 'Galapagos',
    FJ: 'Fiji',
    FR: 'Gambier Marquesas Noumea Tahiti Wallis',
    NZ: 'Auckland Chatham',
    PG: 'Bougainville Port_Moresby',
    US: 'Guam Honolulu Johnston Pago_Pago Saipan Samoa',
  },
};

/** "America/New_York" → "US". Has no inherited keys, so any string can be looked up in it. */
export const TIME_ZONE_REGIONS: Record<string, string> = Object.create(null);
for (const [area, countries] of Object.entries(ZONES)) {
  for (const [country, places] of Object.entries(countries)) {
    for (const place of places.split(' ')) TIME_ZONE_REGIONS[`${area}/${place}`] = country;
  }
}
