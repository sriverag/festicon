# Changelog

## 0.1.2

### Fixed

- **Next.js:** a page that imports `festicon/react` builds again. The new `<AutoSwap />` turns auto-swap on from a
  server-rendered layout. It waits for the sections that React hydrates later (`<Suspense>`, `loading.js`).
- **Astro:** auto-swap leaves an island alone until it has started. React used to throw it away and draw it again.
- **Icons that are buttons or links** (`<button class="bi bi-search" aria-label="Search">`) can be clicked during a
  festival, and screen readers still hear their name.
- **Ratings and like buttons:** a filled star or heart stays filled, and follows a click, so a rating can still be read
  during a festival.
- **Your own style:** auto-swap keeps the colour and stroke width an icon has (`<House color="red" />`) and follows them
  when they change. Icons you mark by hand are drawn at their full size, whatever grid they use.
- **MUI 7 and later** leave no icon names in a production build. Their icons are now recognised by their drawing.
- **Other libraries:** many more names are recognised, and icons that only look alike by name are left alone (Lucide's
  `delete` is the backspace key).
- **Freezing:** two auto-swaps with different settings on one page undid each other's work for ever, and the page locked
  up. Now the last one started takes over.
- **The elements in React and Vue:** `<festive-icon theme="halloween">` no longer fails with an error in React 19 and Vue.
  `mono={false}`, which React 18 and Vue write as `mono="false"`, is off.
- **Settings:** a theme or a time zone that doesn't exist is ignored. It used to throw an error.
- **Countdowns:** code that listens for changes is told about each new day before a festival (`daysUntil`).
- **Speed:** going through a whole year of days, as a calendar page does, took more than two seconds in countries that
  follow the Islamic or Persian calendar. It takes a few milliseconds.
- A Node script that asks for the current theme ends when it is done.
- Everything works under a strict Content-Security-Policy. Auto-swap and the elements work with Trusted Types and in
  Windows' high-contrast mode too, and auto-swap no longer draws the icons in `<Festive>` a second time.

### Changed

- `<FestiveIcon>` renders the `<svg>` alone, without a `<span>` around it, and passes other props on to it. It takes the
  names of other libraries, like the rest of the package.
- `<festive-icon>` and `<festive-swap>` draw in a shadow root. `::part(icon)` styles the `<svg>` in `<festive-icon>`.
- New: `filled`, for a star or a heart that is on, in both components, both elements and `renderIcon`.
- `festicon/react` asks for React 18 or later. It never worked in 17, though the package said so.

### Countries and holidays

- All 136 countries were checked against three public lists of holidays, and 70 of them changed: which festivals they mark,
  for how many days, or both.
- New: Dia dos Namorados (Brazil), Amor y Amistad (Colombia), Apokries (Greece and Cyprus) and Armenian Christmas.
- Valentine's Day is on in most of Latin America. Ramadan is no longer on by default in Kenya, Tanzania, Uganda, Ghana,
  Cameroon and Ethiopia, where Muslims are a minority. Both Eids stay.
- When two festivals are on at once, each has the day it is named for. Christmas Day in the US and Canada showed Hanukkah
  in some years (2030 and 2038).
- Christmas stays up through December 29, or January 6 where Epiphany is a holiday. It used to end on December 26.
- Diwali's dates now run to 2030.
- The country is found from twice as many time zones. `region` takes any case, `UK` and `EL`, and territories such as
  Guadeloupe and Guam.

### Drawings

- Three new ones: Diwali's plus, and Thanksgiving's user and arrow. The old ones looked like something else when small.

## 0.1.1

- The README on npm says how to install from npm.

## 0.1.0

- First release: 24 icons, 18 sets, 136 countries.
