# Contributing

The most useful thing you can send is a correction from someone who celebrates the festival.

## Tell us about a holiday or a drawing

[Open an issue](https://github.com/sriverag/festicon/issues/new/choose). You don't need to write code. It helps to say
which country, which days people celebrate, and for how long the decorations are up.

## Correct a country

Every country is one line in [`src/calendar/regions.ts`](src/calendar/regions.ts). The comment at the top says what
belongs there: festivals that are public holidays or that nearly everyone marks, not every festival someone there
observes. Add a link or two that show it, and a test if the change is more than a name on the list.

## Add a festival

1. Add an entry to `FESTIVALS` in [`src/calendar/festivals.ts`](src/calendar/festivals.ts).
2. Give it a set: reuse one, or add a file in `src/themes/sets/` with its colours and a drawing for each of the 24
   icons, and register it in `src/themes/index.ts`. The comment above each drawing is the caption shown on the site.
3. Add it to the countries that celebrate it.
4. Test its dates against at least two published sources, for every year of a table.

## Fix a drawing

The rules are in the README, under [Design rules for the artwork](README.md#design-rules-for-the-artwork). Look at the
result small as well as large: icons are used at 16 to 24 pixels, and a shape that reads well at 200 can turn into
something else there.

A drawing is a string of SVG shapes on a 24-unit grid. Without a class, a shape is a line in the text colour. The classes
are explained at the top of [`src/themes/kit.ts`](src/themes/kit.ts).

## Run it

```bash
npm install
npm run demo       # builds the site into demo/dist; also needed once before the type check
npm run typecheck
npm test
npm run build
```

The [demo shop](examples/pottery-shop) shows a whole app with a change in it. Contributions are published under the
[MIT licence](LICENSE).
