# festive-icons

Icons that dress up for whatever is being celebrated **where your user is**: pumpkins around Halloween, a Santa hat in December, a diya for Diwali, a lantern for Lunar New Year, a crescent for Eid. They switch over **automatically at local midnight**, with no deploy, no cron job and no server.

```html
<script type="module">
  import 'festive-icons/web-component';
</script>

<festive-icon name="bell" label="Notifications"></festive-icon>

<!-- or keep your existing icon library and just wrap it -->
<festive-decor><svg class="lucide lucide-house">…</svg></festive-decor>
```

## How it works

```
 date + region ──► calendar engine ──► active festival ──► theme ──► decorated icon
 (local midnight)   21 festivals,        "during" beats      corner badge
                    7 calendar systems   "before"/"after"    + knockout mask
```

1. **Calendar engine** (`src/calendar`) works out the observed days of each festival for any year. Fixed dates (Halloween), rules (4th Thursday of November), computus (Western and Orthodox Easter), and other calendars (Hebrew, Persian, Islamic Umm al-Qura via `Intl`). Lunar New Year, Diwali and Holi use checked date tables.
2. **Regions** (`src/calendar/regions.ts`) decide which festivals show by default in 136 countries. The region comes from your user's profile, or failing that from their time zone (and then their language). Users can add their own celebrations (`celebrate`) or opt out (`exclude`).
3. **Resolver** picks one festival per day. A festival on its actual days beats one that is approaching or winding down. Then priority. True ties (Christmas and Hanukkah overlap in 2027) alternate daily.
4. **Renderer** puts a small decoration on the icon's top corner and cuts the icon away underneath it, like a notification badge. It works on any 24-grid icon, and on other viewBoxes too.
5. **Runtime** re-checks at local midnight, when the tab becomes visible again, and hourly as a safety net (sleeping laptops, travellers changing time zone). It then pushes the change to every mounted icon.

### Why decorations and not redrawn icon sets

Redrawing every icon for every festival is 14 icons × 18 themes = 252 drawings for the built-in set alone. It's thousands if you use Lucide or Material. A corner decoration scales to **any** icon library at zero extra cost and leaves your icons recognizable. Themes *can* replace specific icons when it's worth it (Halloween turns the `user` icon into a ghost), but use that sparingly.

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
<festive-decor mono><i class="material-icons">home</i></festive-decor>
```

### React

```tsx
import { FestiveIcon, Festive, useFestiveTheme } from 'festive-icons/react';
import { House } from 'lucide-react';

<FestiveIcon name="bell" label="Notifications" />
<Festive><House /></Festive>                 // wrap any icon component
const { theme, active } = useFestiveTheme(); // e.g. to theme a banner too
```

Server-side rendering outputs plain icons. The client upgrades them after hydration, so a server and client in different time zones can't cause a hydration mismatch.

### Strings: SSR, email, native

```ts
import { renderIcon, decorateSvg, getActiveFestival } from 'festive-icons';

const theme = getActiveFestival(new Date(), { region: 'IN' })?.theme;
renderIcon('mail', theme);                          // built-in icon → SVG string
decorateSvg(readFileSync('lucide/house.svg', 'utf8'), theme);  // any library
```

`npm run icons:static` pre-renders every icon × theme to `dist-static/` along with a `manifest.json` of today's theme per region, for consumers that can't run JS.

### Options

| Option | |
|---|---|
| `region` | ISO country code. Unknown → New Year's only. |
| `celebrate` / `exclude` | Add or remove festival ids for this user. |
| `festivals` | Replace the region's list entirely. |
| `timeZone` | Evaluate "today" in this IANA zone instead of the device's. |
| `enabled` | Master switch. Bind it to a user setting. |
| `force` | Pin a theme (or `null`) for QA, previews or a remote kill switch. |
| `mono` / `tint` / `dir` | Single-colour decorations / recolour strokes / RTL placement. |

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

## Design rules for decorations

Flat, at most three colours, readable at 16px. Original, generic motifs only. **No snow**, because Christmas falls in summer in the southern hemisphere. No symbols that double as political or national emblems (Eid uses a crescent with a sparkle, not the crescent-and-star). Every decoration has a `mono` version that uses only `currentColor`, for strict design systems.

## Development

```bash
npm install
npm test             # vitest: dates, festivals, resolver, rendering, React SSR
npm run typecheck
npm run build        # → dist/
npm run demo         # → demo/dist/index.html (single self-contained page)
npm run icons:static # → dist-static/
```

Add a festival: add an entry to `FESTIVALS` (`src/calendar/festivals.ts`), a theme in `src/themes/index.ts`, add it to the relevant regions, and add a test with dates checked against at least two published sources.
