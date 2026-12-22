# Wheel & Kiln, an example shop

A small shop built with React, Vite and [Lucide](https://lucide.dev). The app imports `festicon/auto` once, in
[`src/App.tsx`](src/App.tsx), and keeps using its Lucide icons as before. On ordinary days nothing changes. Around a
holiday the same icons put on that holiday's drawings.

**[Try it online](https://sriverag.github.io/festicon/shop/)**, or run it yourself:

First get the repository. Installing in its root also builds the library, which the shop uses from there.

```bash
git clone https://github.com/sriverag/festicon && cd festicon && npm install
```

Then start the shop:

```bash
cd examples/pottery-shop && npm install && npm run dev
```

The strip at the top is for trying other days. It is the shop's own, in [`src/PreviewBar.tsx`](src/PreviewBar.tsx), and
uses the library's preview options, `configure({ now, region })`. Add `?day=halloween` to the address to start on
Halloween, or `?bare` to hide the strip.

To add Festicon to an app of your own, install it from GitHub instead: `npm install github:sriverag/festicon`.

The pottery is modelled and rendered for this example, so there are no stock photos to credit.
