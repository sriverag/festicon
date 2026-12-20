# festive-icons

An icon set that is **redrawn for whatever is being celebrated where your user is**. Around Halloween the home icon becomes a haunted house, the profile icon a ghost and the calendar a tombstone marked 31. In December the cart is a sleigh, the cog a wreath and the search handle a candy cane. There are 18 festive sets, from Diwali to Lunar New Year to Eid, and every icon in every one is drawn by hand: 252 drawings, no templates. The set switches **automatically at local midnight**, with no deploy, no cron job and no server.

```html
<script type="module">
  import 'festive-icons/web-component';
</script>

<festive-icon name="bell" label="Notifications"></festive-icon>

<!-- or keep your existing icon library: your icon shows normally,
     and the festive drawing takes its place during a festival -->
<festive-swap name="house"><svg class="lucide lucide-house">…</svg></festive-swap>
```

## How it works

```
 date + region ──► calendar engine ──► active festival ──► that festival's icon set
 (local midnight)   21 festivals,        "during" beats      14 icons × 18 sets
                    7 calendar systems   "before"/"after"
```

1. **Calendar engine** (`src/calendar`) works out the observed days of each festival for any year. Fixed dates (Halloween), rules (4th Thursday of November), computus (Western and Orthodox Easter), and other calendars (Hebrew, Persian, Islamic Umm al-Qura via `Intl`). Lunar New Year, Diwali and Holi use checked date tables.
2. **Regions** (`src/calendar/regions.ts`) decide which festivals show by default in 136 countries. The region comes from your user's profile, or failing that from their time zone (and then their language). Users can add their own celebrations (`celebrate`) or opt out (`exclude`).
3. **Resolver** picks one festival per day. A festival on its actual days beats one that is approaching or winding down. Then priority. True ties (Christmas and Hanukkah overlap in 2027) alternate daily.
4. **Icon sets** (`src/themes/sets`, one file per festival). Every one of the 14 icons has its own drawing in every one of the 18 sets (252 in total; the type system and a test both enforce it).
5. **Runtime** re-checks at local midnight, when the tab becomes visible again, and hourly as a safety net (sleeping laptops, travellers changing time zone). It then pushes the change to every mounted icon.

### How the sets are drawn

Each icon is reimagined as something from the festival, while still doing its job. Nothing is stamped on or shared between sets. A few examples:

| | search | settings | bell | cart | mail | trash |
|---|---|---|---|---|---|---|
| **Halloween** | an eyeball on a broomstick | two bones | wears a witch's hat | trick-or-treat bucket | flies in on bat wings | something is looking out |
| **Lunar New Year** | an old coin on a red cord | chopsticks and dumplings | knot and tassel | mandarins | the red envelope | a broom, sweeping out the old year |
| **Ramadan** | looking for the new moon | sunrise and sunset | a lit lantern | dates and water | sealed with a crescent | plain, patterned |
| **Diwali** | a rangoli on a sparkler | a chakri (spinning firework) | brass temple bell | rockets | rangoli seal | spent rocket sticks |
| **Thanksgiving** | a drumstick | fork and knife (a place setting) | a cloche: dinner is served | pumpkin and corn | the flap is a slice of pie | raked leaves |
| **Songkran** | a bowl of scented water | rippling tracks, droplet knobs | splashing | a bucket of water | sealed in a waterproof pouch | soaked |

Some ideas carry a little of the festival's meaning: the Ramadan calendar counts the days of the fast, the Hanukkah calendar counts eight nights, the Pascha calendar shows two calendars (old style and new), the Holi calendar shows the full moon the festival falls on, and the Nowruz calendar shows a sunrise ("new day").

All drawings use the same 24-unit grid and 2-unit round stroke as Lucide, Feather and Tabler. Outlines stay in `currentColor`, so they follow your text colour in light and dark mode. Accents use the festival's colours (up to five), or `currentColor` with `mono`. The shared drawing kit (shells, hearts, stars, flames, flowers, placement helpers) is in `src/themes/kit.ts`.

## Usage

### Any framework: Web Components

```js
import { configure } from 'festive-icons';
import 'festive-icons/web-component';

configure({
  region: currentUser.country,        // best signal; omit to auto-detect
  celebrate: currentUser.holidays,    // e.g. ['diwali', 'eid-al-fitr']
  enabled: currentUser.prefs.seasonal !== false,
});
```

```html
<festive-icon name="home" size="24" label="Home"></festive-icon>
<festive-icon name="cart" theme="none"></festive-icon>      <!-- pin plain -->
<festive-swap name="shopping_cart"><i class="material-icons">shopping_cart</i></festive-swap>
```

### React

```tsx
import { FestiveIcon, Festive, useFestiveTheme } from 'festive-icons/react';
import { House } from 'lucide-react';

<FestiveIcon name="bell" label="Notifications" />
<Festive name="house"><House /></Festive>    // keep your library; swapped during festivals
const { theme, active } = useFestiveTheme(); // e.g. to theme a banner too
```

Server-side rendering outputs plain icons. The client upgrades them after hydration, so a server and client in different time zones can't cause a hydration mismatch.

### Keeping your own icon library

`<festive-swap>` and `<Festive>` take the name your library uses (`house`, `shopping-cart`, `envelope`, `magnifying-glass`…) and map it to the matching festive drawing. Outside festivals your icon renders untouched. During one, the festive drawing replaces it at the same size.

Two limits to know about:

- Only the 14 icons listed in `src/icons/base.ts` have festive drawings. Any other icon stays plain during a festival. To cover more of your app, add the icon to `BASE_ICONS` and a drawing for it in each set (the type system will list the sets that are missing one).
- The festive drawings are outline icons. They sit well next to Lucide, Feather, Tabler and outline Heroicons, and will look out of place next to filled sets such as Material's default style.

### Strings: SSR, email, native

```ts
import { renderIcon, getActiveFestival } from 'festive-icons';

const theme = getActiveFestival(new Date(), { region: 'IN' })?.theme;
renderIcon('mail', theme);   // → SVG string
```

`npm run icons:static` pre-renders every icon in every set to `dist-static/` along with a `manifest.json` of today's set per region, for consumers that can't run JS.

### Options

| Option | |
|---|---|
| `region` | ISO country code. Unknown → New Year's only. |
| `celebrate` / `exclude` | Add or remove festival ids for this user. |
| `festivals` | Replace the region's list entirely. |
| `timeZone` | Evaluate "today" in this IANA zone instead of the device's. |
| `enabled` | Master switch. Bind it to a user setting. |
| `force` | Pin a theme (or `null`) for QA, previews or a remote kill switch. |
| `mono` | Draw the whole icon in `currentColor`. |

Add `?festive=halloween` to any URL to preview a theme (`?festive=off` to disable, `?festive=auto` to reset). The choice is remembered in localStorage.

## Festivals

| Festival | Date source | Default regions (examples) |
|---|---|---|
| New Year's | Fixed | Almost everywhere (the fallback) |
| Lunar New Year | **Table 2025–2035** | CN, TW, HK, SG, MY, VN, KR, ID, MU |
| Valentine's Day | Fixed | US, EU, KR, JP, PH, AU |
| Carnival | Easter − 47 | BR, DE, IT, ES, TT, CO, GR |
| St. Patrick's | Fixed | IE, US, CA |
| Holi | **Table 2025–2030** | IN, NP, GY, SR |
| Nowruz | Persian calendar (`Intl`) | IR, AF, AZ, Central Asia, IQ |
| Ramadan, Eid al-Fitr, Eid al-Adha | Umm al-Qura (`Intl`) | MENA, PK, BD, ID, MY, NG, KE, SG |
| Easter / Orthodox Easter | Computus | Western / Orthodox Christian countries |
| Songkran | Fixed (Apr 13–15) | TH, LA, KH, MM |
| Halloween | Fixed | US, CA, IE, GB, JP, AU |
| Día de Muertos | Fixed | MX, GT |
| Diwali | **Table 2025–2029** | IN, NP, SG, MY, LK, FJ, TT, MU |
| Thanksgiving | US / CA rules | US, CA |
| Hanukkah | Hebrew calendar (`Intl`) | IL, US, CA |
| Christmas / Orthodox Christmas | Fixed | Most of the world / RU, RS, GE, ET, EG |

Some regions have local tweaks. Philippine Christmas starts in September (the "-ber months"). New Year's is the main winter holiday in Russia. Japanese Shōgatsu runs past Jan 1.

## Accuracy: read this before you ship

- **Tables need upkeep.** Diwali and Holi follow the Hindu lunisolar calendar. Lunar New Year follows the official Chinese calendar. There is no exact formula we can run in a browser, so these use tables. Outside a table the festival **shows nothing rather than show on the wrong day**. A test fails once a table covers less than two years ahead, and CI runs weekly, so you'll know long before.
- **Don't trust `Intl` for the Chinese calendar.** ICU gets Lunar New Year 2027 (Feb 7, should be Feb 6) and 2030 (Feb 2, should be Feb 3) wrong, because those new moons fall within minutes of midnight in China. We only use `Intl` where it is exact: the Hebrew calendar (arithmetic), the Persian calendar, and Umm al-Qura (ICU embeds Saudi Arabia's official tables).
- **Islamic dates depend on the moon.** Many countries start Eid a day before or after Umm al-Qura, based on local moon sighting. Eid windows include a spare day to absorb that. If you need the exact local date, override it from your backend.
- **Sources disagree.** For Holi 2027–2030, the panchang and the Indian government gazette differ by a day. The table covers both days rather than picking one.
- **Region defaults are a starting point**, not an authority on anyone's culture. Have people from your key markets review `regions.ts`. Festivals not modelled yet: Rosh Hashanah, Passover, Vesak, Mid-Autumn, Pongal, Kwanzaa, Pride, national days.

## Design rules for the artwork

- Original, generic drawings only. No characters, logos or brand art.
- **No snow.** Christmas falls in summer in the southern hemisphere.
- No symbols that double as political or national emblems. The Ramadan and Eid star icons never carry a crescent (a test checks it), and no six-pointed star is used for Hanukkah.
- **Nothing sacred on the trash icon.** Bins get the harmless leftovers: gift wrap, raked leaves, gelt wrappers, spent rocket sticks. The crescent, the lantern, the red Pascha egg and the festival lights are kept out of them by a test.
- No caricatures of people. Profiles wear hats, ears, wings or garlands, or hold a lamp; none imitates dress or features.
- Every icon must still read as itself. A cart is still a cart.

## Development

```bash
npm install
npm test             # vitest: dates, festivals, resolver, rendering, React SSR
npm run typecheck
npm run build        # → dist/
npm run demo         # → demo/dist/index.html (single self-contained page)
npm run icons:static # → dist-static/
```

Add a festival: add an entry to `FESTIVALS` (`src/calendar/festivals.ts`), an icon set in `src/themes/sets/` (its colours and a drawing for each of the 14 icons), register it in `src/themes/index.ts`, add it to the relevant regions, and add a test with dates checked against at least two published sources.
