# Wheel & Kiln, an example shop

A small shop built with React, Vite and [Lucide](https://lucide.dev). The app imports `festicon/auto` once, in
[`src/App.tsx`](src/App.tsx), and keeps using its Lucide icons as before. On ordinary days nothing changes. Around a
holiday the same icons put on that holiday's drawings.

Get the repository. Installing in its root also builds the library, which the shop uses from there.

```bash
git clone https://github.com/sriverag/festicon && cd festicon && npm install
```

Then start the shop:

```bash
cd examples/pottery-shop && npm install && npm run dev
```

Open the address Vite prints with `?date=2026-10-31` added, for example `http://localhost:5173/?date=2026-10-31`. That
shows a strip for trying other days. It uses the library's own preview options, `configure({ now, region })`.

To add Festicon to an app of your own, install it from GitHub instead: `npm install github:sriverag/festicon`.

The pottery is modelled and rendered for this example, so there are no stock photos to credit.
