---
name: add-festive-icons
description: Add the festive-icons library to a web project so its UI icons are redrawn for whatever is being celebrated where the user is (Halloween, Christmas, Diwali, Lunar New Year, Eid and more) and switch back by themselves afterwards. Use when asked to add festive, seasonal or holiday icons, to make an app's icons change for Halloween or Christmas, or to set up, configure or debug festive-icons.
---

# Add festive-icons to a project

festive-icons redraws 14 common UI icons for 18 celebrations and picks the set from the user's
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
npm install github:sriverag/festive-icons
```

Use the project's package manager (`pnpm add`, `yarn add`, `bun add` take the same `github:` spec).
The package is not on the npm registry and the repository is private, so the install needs git
access to it. If it fails with a 404 or an authentication error, stop and tell the user; do not
try another package name. If `festive-icons` is already a dependency, skip this step.

## 3. Pick one way to make the icons festive

| The project… | Do this |
|---|---|
| renders in the browser and uses Lucide, Tabler, Feather, Font Awesome, Bootstrap Icons, Phosphor's web font, Remix Icon, MDI, Material Icons/Symbols or MUI icons | **Auto-swap.** Add `import 'festive-icons/auto';` to the client entry point. Nothing else changes. |
| is server-rendered React (Next.js, Remix) with one of those libraries | **Auto-swap after hydration**, with the component below. |
| uses a library that leaves no icon name in the DOM (Heroicons, react-icons, Phosphor's React components, an SVG sprite, hand-written SVGs) | **Mark the icons.** Either add `data-festive-icon="home"` to the icon's element and use auto-swap, or wrap it: `<Festive name="home">…</Festive>` in React, `<festive-swap name="home">…</festive-swap>` elsewhere. |
| has no icon library, or the user wants the built-in icons | **Use the elements**: `<festive-icon name="bell" label="Notifications">` after `import 'festive-icons/web-component';`, or `<FestiveIcon name="bell" label="Notifications" />` from `festive-icons/react`. |
| has no bundler | Copy `node_modules/festive-icons/dist/festive-icons.js` into the served folder and add `<script type="module" src="/festive-icons.js"></script>`. That one file registers the elements and starts auto-swap. |

Prefer auto-swap when it applies: it is one line and leaves the project's markup alone.

Server-rendered React, as a client component mounted once in the root layout:

```tsx
'use client';
import { useEffect } from 'react';
import { configure, startAutoSwap } from 'festive-icons';

export function FestiveIcons({ region }: { region?: string }) {
  useEffect(() => {
    configure({ region });
    return startAutoSwap(); // returns the function that stops it and restores every icon
  }, [region]);
  return null;
}
```

Do not import `festive-icons/auto` from server code or a shared module in a server-rendered app:
it starts as soon as the DOM is ready, which is before React has compared the server's HTML.

## 4. Only these icons change

There are festive drawings for 14 icons. Every other icon stays as it is during a festival. Say
so in your report; never imply the whole icon set is covered.

`home` `search` `user` `settings` `bell` `heart` `star` `cart` `mail` `calendar` `chat` `trash` `folder` `image`

Names from other libraries are understood (`house`, `magnifying-glass`, `shopping-cart`,
`envelope`, `trash-2`, `message-square`, `notifications`, `favorite`, `delete`, `photo`, `gear`,
`person`…). To check a name, call `resolveIconName('shopping_cart')` from `festive-icons`; it
returns the built-in name or `undefined`.

## 5. Configure it (only what the project can supply)

With no configuration the country is detected from the device's time zone. Add this where the
user is known, and only the lines the project has data for:

```ts
import { configure } from 'festive-icons';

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
`orthodox-christmas`, `christmas`. If one is rejected, read `FESTIVALS` from the package for the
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
- **An icon must never change** (a logo, a brand mark, a legal symbol). Put `data-festive-skip`
  on it or on any ancestor.
- **Icons inside a shadow root** are not scanned. Call `startAutoSwap({ root })` with an element
  inside that shadow root.
- **A strict Content-Security-Policy.** Auto-swap adds one `<style>` element. If inline styles are
  blocked, use the wrapper or element options instead.
- **Filled icon sets.** The festive drawings are outline icons with round 2-unit strokes. Next to
  a filled set (Material's default, Font Awesome solid) they look lighter for the length of the
  festival. Show the user the screenshot and let them decide; `startAutoSwap({ mono: true })`
  draws them in the text colour only, which sits closer to a single-colour set.
- **TypeScript and JSX.** `<festive-icon>` in TSX may need the element declared in
  `JSX.IntrinsicElements`; in React prefer `FestiveIcon` and `Festive` from `festive-icons/react`.

## Reference

Entry points: `festive-icons` (calendar, `configure`, `renderIcon`, `startAutoSwap`),
`festive-icons/auto`, `festive-icons/web-component`, `festive-icons/react`,
`festive-icons/browser` (the single-file build). The README in `node_modules/festive-icons` has
the full options table and the list of festivals with how each date is calculated.
