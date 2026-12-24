---
name: add-festicon
description: Add the festicon library to a web project so its UI icons are redrawn for whatever is being celebrated where the user is (Halloween, Christmas, Diwali, Lunar New Year, Eid and more) and switch back by themselves afterwards. Use when asked to add festive, seasonal or holiday icons, to make an app's icons change for Halloween or Christmas, or to set up, configure or debug festicon.
---

# Add festicon to a project

festicon redraws 24 common UI icons for 18 celebrations and picks the set from the user's
country and today's date, in the browser. Your job is to wire it into this project with the
smallest change that works, then prove it works.

## 1. Look before you change anything

Find out, from the project's files rather than by asking:

- **Package manager**: which lockfile is present (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lockb`).
- **Framework and rendering**: React, Next.js (app or pages router), Remix, Vue, Nuxt, Svelte, Astro, plain HTML. Is anything server-rendered?
- **Icon library**: check `package.json` and a few components. Look for `lucide`, `lucide-react`, `@tabler/icons*`, `feather-icons`, `react-feather`, `@fortawesome/*`, `bootstrap-icons`, `@phosphor-icons/*`, `material-icons`, `material-symbols`, `@mui/icons-material`, `@heroicons/*`, `react-icons`, an SVG sprite, or hand-written SVGs.
- **The client entry point** (`src/main.tsx`, `app/layout.tsx`, `src/main.ts`, `index.html`…).
- **Where the user's country and preferences live**, if there is a signed-in user and a settings page.

## 2. Install

```bash
npm install festicon
```

Use the project's package manager (`pnpm add`, `yarn add`, `bun add`). If it fails with a 404 or an
authentication error, stop and tell the user; do not try another package name. If `festicon` is already a dependency, skip this step.

## 3. Pick one way to make the icons festive

| The project… | Do this |
|---|---|
| renders in the browser and uses Lucide, Tabler, Feather, Font Awesome, Bootstrap Icons, Phosphor's web font, Remix Icon, MDI, Material Icons/Symbols or MUI icons | **Auto-swap.** Add `import 'festicon/auto';` to the client entry point. Nothing else changes. |
| is server-rendered React (Next.js, Remix) with one of those libraries | **`<AutoSwap />`** from `festicon/react` (React 18 or later), once in the root layout, as below. |
| is server-rendered Vue or Svelte (Nuxt, SvelteKit) with one of those libraries | **`startAutoSwap()`** from `festicon`, called in the root layout's `onMounted` or `onMount`. |
| is an Astro site with one of those libraries | **Auto-swap**, as `<script>import 'festicon/auto';</script>` in the layout. It leaves each island alone until that one has started. |
| uses a library that leaves no icon name in the DOM (Heroicons, react-icons, Phosphor's React components, an SVG sprite, hand-written SVGs) | **Mark the icons.** Either add `data-festive-icon="home"` to the icon's element and use auto-swap, or wrap it: `<Festive name="home">…</Festive>` in React, `<festive-swap name="home">…</festive-swap>` elsewhere. |
| has no icon library, or the user wants the built-in icons | **Use the elements**: `<festive-icon name="bell" label="Notifications">` after `import 'festicon/web-component';`, or `<FestiveIcon name="bell" label="Notifications" />` from `festicon/react`. |
| has no bundler | Add `<script type="module" src="https://cdn.jsdelivr.net/npm/festicon@0.1/dist/festicon.js"></script>`, or copy that one file into the served folder. It registers the elements and starts auto-swap. |

Prefer auto-swap when it applies: it is one line and leaves the project's markup alone.

Server-rendered React (in Next.js, `app/layout.tsx`; it can stay a server component):

```tsx
import { AutoSwap } from 'festicon/react';

<body>
  {children}
  <AutoSwap region={user?.country} />
</body>
```

`<AutoSwap>` renders nothing. It starts after hydration, takes the options from step 5 as props,
and puts every icon and option back when it unmounts. Sections in `<Suspense>` wait for their turn. Do not import `festicon/auto` in a server-rendered React,
Vue or Svelte app: it starts as soon as the DOM is ready, before the framework has compared the server's HTML.

## 4. Only these icons change

There are festive drawings for 24 icons. Every other icon stays as it is during a festival. Say
so in your report; never imply the whole icon set is covered.

`home` `search` `user` `settings` `bell` `heart` `star` `cart` `mail` `calendar` `chat` `trash` `folder` `image`
`menu` `close` `check` `plus` `arrow` `download` `share` `lock` `clock` `location`

Names from other libraries are understood (`house`, `magnifying-glass`, `shopping-cart`,
`envelope`, `trash-2`, `message-square`, `notifications`, `favorite`, `delete`, `photo`, `gear`,
`person`…). To check a name, call `resolveIconName('shopping_cart')` from `festicon`; it
returns the built-in name or `undefined`.

## 5. Configure it (only what the project can supply)

With no configuration the country is detected from the device's time zone. Add this where the
user is known, and only the lines the project has data for:

```ts
import { configure } from 'festicon';

configure({
  region: user.country,            // ISO code such as 'IN'; omit to detect from the time zone
  celebrate: user.holidays,        // festival ids this user added, e.g. ['diwali', 'eid-al-fitr']
  exclude: ['halloween'],          // festivals never to show
  enabled: user.prefs.seasonalIcons !== false, // a settings switch
});
```

`configure` can be called again whenever these change; every icon redraws.

If the app has a settings page, offer to add a "Seasonal icons" switch bound to `enabled`. Ask
before adding it: it is a product decision, not part of the wiring.

Festival ids: `new-year`, `lunar-new-year`, `valentines`, `carnival`, `st-patricks`, `holi`,
`nowruz`, `ramadan`, `eid-al-fitr`, `eid-al-adha`, `easter`, `orthodox-easter`, `songkran`,
`halloween`, `dia-de-muertos`, `diwali`, `thanksgiving-us`, `thanksgiving-ca`, `hanukkah`,
`christmas`, `orthodox-christmas`, `armenian-christmas`, `dia-dos-namorados` (Brazil),
`amor-y-amistad` (Colombia), `orthodox-carnival` (Greece, Cyprus). If one is rejected, read `FESTIVALS` from the package for the
current list.

## 6. Check it

1. Run the project's type check and tests.
2. Start the app and open it with `?festive=halloween` added to the URL. The covered icons should
   be redrawn; the rest unchanged; nothing should shift position.
3. Open it with `?festive=off`: every icon is the original again.
4. Open it with `?festive=auto` to clear the preview. The choice is kept in `localStorage`, so
   skipping this leaves your browser stuck on the preview.

If you can drive a browser, take a screenshot of step 2 and look at it. If you cannot run the
app, say so plainly instead of reporting it as verified.

## 7. Report

Tell the user: which option you used and the files you touched; which of their icons are covered
and which are not; how to preview (`?festive=<set>`); and what is detected automatically (country
from the time zone) versus what they could pass in.

## Things that go wrong

- **Nothing changes, no errors.** Today may simply have no festival for the detected country.
  Test with `?festive=halloween`, not by waiting.
- **Auto-swap misses an icon.** Its element carries no name the library recognises. Add
  `data-festive-icon="<name>"` to it.
- **The icon is an `<img>`.** It can't hold a drawing. Put `data-festive-icon="<name>"` on an element around it.
- **Ratings and like buttons.** Auto-swap keeps a filled star or heart filled, and follows a click. For icons marked by hand, say
  which it is (`data-festive-icon="star-filled"`); on `FestiveIcon`, `Festive` and the elements, set `filled`.
- **An icon must never change** (a logo, a brand mark, a legal symbol). Put `data-festive-skip`
  on it or on any ancestor.
- **Icons inside a shadow root** are not scanned. Call `startAutoSwap({ root })` with an element
  inside that shadow root.
- **An icon-font element that also holds its label** (`<a class="fa fa-home">Home</a>`) is left
  alone. Give the icon an element of its own.
- **Styles don't reach the drawing in `<festive-icon>`.** It is in a shadow root: colour and font size are inherited,
  and `festive-icon::part(icon)` styles the `<svg>`.
- **Filled icon sets.** The festive drawings are outline icons with round 2-unit strokes. Next to
  a filled set (Material's default, Font Awesome solid) they look lighter for the length of the
  festival. Show the user the screenshot and let them decide; `startAutoSwap({ mono: true })`
  draws them in the text colour only, which sits closer to a single-colour set.
- **TypeScript and JSX.** `<festive-icon>` in TSX may need the element declared in
  `JSX.IntrinsicElements`; in React prefer `FestiveIcon` and `Festive` from `festicon/react`.

## Reference

Entry points: `festicon` (calendar, `configure`, `renderIcon`, `startAutoSwap`),
`festicon/auto`, `festicon/web-component`, `festicon/react`,
`festicon/browser` (the single-file build). The README in `node_modules/festicon` has
the full options table and the list of festivals with how each date is calculated.
