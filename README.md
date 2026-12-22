# festicon

An icon set that is **redrawn for whatever is being celebrated where your user is**. Around Halloween the home icon becomes a haunted house, the profile icon a ghost and the calendar a tombstone marked 31. In December the cart is a sleigh, the cog a wreath and the search handle a candy cane. There are 18 festive sets, from Diwali to Lunar New Year to Eid, and every icon in every one has its own drawing: 432 in all, no templates. The set switches **automatically at local midnight**, with no deploy, no cron job and no server.

**[See it live](https://sriverag.github.io/festicon/)**: pick a celebration and watch every icon change. Each set also has its own page with every drawing as an SVG to copy or download, for example [Halloween](https://sriverag.github.io/festicon/halloween/), [Diwali](https://sriverag.github.io/festicon/diwali/) and [Christmas](https://sriverag.github.io/festicon/christmas/). For a whole app that uses it, try the [demo shop](https://sriverag.github.io/festicon/shop/), built with React and Lucide ([its code](examples/pottery-shop)).

## Quick start

### 1. Install

```bash
npm install github:sriverag/festicon
```

The package is not on the npm registry yet, so it installs straight from GitHub. It has no runtime dependencies. Everything (calendar, 136 regions, all 18 sets) is about 38 KB gzipped.

### 2. Make your icons festive

Pick one. They can be mixed.

**One line, keeping the icon library you already use.** Add this to your client entry point:

```js
import 'festicon/auto';
```

It finds the icons already on the page (Lucide, Tabler, Feather, Font Awesome, Bootstrap Icons, Phosphor, Material Icons, MUI and more) and draws the festive version in their place for as long as a festival lasts. Your markup does not change. [Details and limits](#auto-swap).

**An element, in any framework.**

```html
<script type="module">
  import 'festicon/web-component';
</script>

<festive-icon name="bell" label="Notifications"></festive-icon>
```

**React**, including server rendering.

```tsx
import { FestiveIcon, Festive } from 'festicon/react';
import { House } from 'lucide-react';

<FestiveIcon name="bell" label="Notifications" />
<Festive name="house"><House /></Festive>   // your icon, swapped during festivals
```

### 3. Tell it who the user is (optional)

With no configuration, the country is detected from the device's time zone. If you know more, pass it:

```js
import { configure } from 'festicon';

configure({
  region: currentUser.country,        // best signal; omit to auto-detect
  celebrate: currentUser.holidays,    // e.g. ['diwali', 'eid-al-fitr']
  enabled: currentUser.prefs.seasonal !== false,
});
```

### 4. Preview it

Add `?festive=halloween` to any URL of your app to see a set without waiting for October. `?festive=off` shows the plain icons and `?festive=auto` goes back to the calendar. The choice is remembered in localStorage.

### No bundler?

`npm run build` also produces one self-contained file, `dist/festicon.js`. Copy it next to your pages:

```html
<script type="module" src="/festicon.js"></script>
```

That registers `<festive-icon>` and `<festive-swap>` and starts auto-swap. To configure it, import from the same file in an inline module: `import { configure } from '/festicon.js'`.

## Set it up with Claude Code

The repository doubles as a Claude Code plugin with one skill, `add-festicon`. It inspects the project (framework, icon library, server rendering, where the user's country lives), installs the package, wires up the right option from step 2, and checks the result with a preview.

```
/plugin install festicon --marketplace sriverag/festicon
```

Then ask Claude to "add festive icons to this app", or run `/festicon:add-festicon`. The one-step install line needs Claude Code 2.1.275 or later; on older versions run `/plugin marketplace add sriverag/festicon` and then `/plugin install festicon@festicon`.

Prefer not to install a plugin? The skill ships in the package. Copy it into your project:

```bash
mkdir -p .claude/skills && cp -r node_modules/festicon/skills/add-festicon .claude/skills/
```

The skill itself is [`skills/add-festicon/SKILL.md`](skills/add-festicon/SKILL.md). It is plain Markdown, so it also works as instructions for other coding agents.

## How it works

```
 date + region ──► calendar engine ──► active festival ──► that festival's icon set
 (local midnight)   21 festivals,        "during" beats      24 icons × 18 sets
                    7 calendar systems   "before"/"after"
```

1. **Calendar engine** (`src/calendar`) works out the observed days of each festival for any year. Fixed dates (Halloween), rules (4th Thursday of November), computus (Western and Orthodox Easter), and other calendars (Hebrew, Persian, Islamic Umm al-Qura via `Intl`). Lunar New Year, Diwali and Holi use checked date tables.
2. **Regions** (`src/calendar/regions.ts`) decide which festivals show by default in 136 countries. The region comes from your user's profile, or failing that from their time zone (and then their language). Users can add their own celebrations (`celebrate`) or opt out (`exclude`).
3. **Resolver** picks one festival per day. A festival on its actual days beats one that is approaching or winding down. Then priority. True ties (Christmas and Hanukkah overlap in 2027) alternate daily.
4. **Icon sets** (`src/themes/sets`, one file per festival). Every one of the 24 icons has its own drawing in every one of the 18 sets (432 in total; the type system and a test both enforce it).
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

## Usage in detail

### Auto-swap

```js
import 'festicon/auto';                 // starts when the DOM is ready

import { startAutoSwap } from 'festicon'; // or start it yourself
const stop = startAutoSwap({ root: document.querySelector('#app'), mono: false });
```

It recognises an icon by the name its library leaves in the DOM:

| Library | Recognised from |
|---|---|
| Lucide (`lucide`, `lucide-react`…) | `<svg class="lucide lucide-house">` |
| Tabler | `<svg class="icon icon-tabler icon-tabler-home">`, `<i class="ti ti-home">` |
| Feather | `<svg class="feather feather-home">` |
| Font Awesome | `<i class="fa-solid fa-house">`, `<svg class="svg-inline--fa fa-house">` |
| Bootstrap Icons | `<i class="bi bi-house">` |
| Phosphor (web font) | `<i class="ph ph-house">` |
| Remix Icon, Material Design Icons | `<i class="ri-home-line">`, `<i class="mdi mdi-home">` |
| Material Icons / Symbols | `<span class="material-icons">home</span>` |
| MUI icons | `<svg class="MuiSvgIcon-root" data-testid="HomeIcon">` |
| Anything else | add `data-festive-icon="home"` to the icon's element |

How it swaps: nothing is removed. The festive drawing is added as one extra child (a `<g>` inside an SVG icon, a small `<svg>` inside an icon-font element) and the original is hidden with CSS, so the icon keeps its box and frameworks that own the node keep working. When the festival ends, or you call `stop()`, the extra child is removed. A `MutationObserver` picks up icons that are added, renamed or re-rendered later.

Limits:

- **Server-rendered React.** Don't import `festicon/auto` there: it would change the DOM before React has compared it with the server's HTML. Call `startAutoSwap()` in a `useEffect` in a client component in your root layout, or use `<Festive>`.
- **Libraries that leave no name in the DOM** (Heroicons, react-icons, Phosphor's React components, SVG sprites) are not recognised. Mark those icons with `data-festive-icon`, or wrap them.
- **Shadow DOM** is not scanned. Pass an element inside the shadow root as `root`.
- It adds one `<style>` element to the page, which a strict Content-Security-Policy may block.
- Put `data-festive-skip` on anything that must never change (a logo, for example), or on an ancestor.

Checked in a real browser against Lucide, Font Awesome, Bootstrap Icons, Phosphor, Material Icons and Tabler's web font. The other rows in the table are covered by unit tests on their class names only.

### Web Components

```html
<festive-icon name="home" size="24" label="Home"></festive-icon>
<festive-icon name="cart" theme="none"></festive-icon>      <!-- pin plain -->
<festive-swap name="shopping_cart"><i class="material-icons">shopping_cart</i></festive-swap>
```

Both elements accept `theme="halloween"` or `theme="none"` to pin a set, and `mono` to draw in the text colour only.

### React

```tsx
import { FestiveIcon, Festive, useFestiveTheme } from 'festicon/react';
import { House } from 'lucide-react';

<FestiveIcon name="bell" label="Notifications" />
<Festive name="house"><House /></Festive>    // keep your library; swapped during festivals
const { theme, active } = useFestiveTheme(); // e.g. to theme a banner too
```

Server-side rendering outputs plain icons. The client upgrades them after hydration, so a server and client in different time zones can't cause a hydration mismatch.

### What changes and what doesn't

Whichever option you use, two limits apply:

- Only the 24 icons listed in `src/icons/base.ts` have festive drawings (`home`, `search`, `user`, `settings`, `bell`, `heart`, `star`, `cart`, `mail`, `calendar`, `chat`, `trash`, `folder`, `image`, `menu`, `close`, `check`, `plus`, `arrow`, `download`, `share`, `lock`, `clock`, `location`). Any other icon stays plain during a festival. Names from other libraries (`house`, `shopping-cart`, `envelope`, `magnifying-glass`…) are mapped to these. To cover more of your app, add the icon to `BASE_ICONS` and a drawing for it in each set (the type system will list the sets that are missing one).
- The festive drawings are outline icons. They sit well next to Lucide, Feather, Tabler and outline Heroicons, and will look lighter next to filled sets such as Material's default style or Font Awesome solid.

### Strings: SSR, email, native

```ts
import { renderIcon, getActiveFestival } from 'festicon';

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

`mono` (draw the whole icon in `currentColor`) is not a `configure` option. Set it where the icon is drawn: the `mono` attribute or prop, `renderIcon(name, theme, { mono: true })`, or `startAutoSwap({ mono: true })`.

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
npm test             # vitest: dates, festivals, resolver, rendering, React SSR, auto-swap
npm run typecheck
npm run build        # → dist/ (modules) and dist/festicon.js (single-file browser build)
npm run demo         # → demo/dist/index.html, the landing page (single self-contained file)
npm run icons:static # → dist-static/
```

Add a festival: add an entry to `FESTIVALS` (`src/calendar/festivals.ts`), an icon set in `src/themes/sets/` (its colours and a drawing for each of the 24 icons), register it in `src/themes/index.ts`, add it to the relevant regions, and add a test with dates checked against at least two published sources.
