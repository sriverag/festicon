// Renders the social card (1200×630) from the built landing page, to demo/static/og.png.
// Run by hand after `npm run demo` when the hero changes; needs Playwright, which is not a dependency.
// Then convert the PNG to demo/static/og.jpg (the page links the JPEG) and delete the PNG.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto('file://' + require('node:path').resolve(__dirname, '../demo/dist/index.html'));
  await p.waitForTimeout(500);
  await p.evaluate(() => document.querySelector('.dock [data-pick="new-year"]').click());
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    document.querySelector('.nav').remove(); document.querySelector('.dock').remove();
    document.querySelector('#word').textContent = 'the holidays';
    document.querySelector('.bill-name').textContent = 'Festicon';
    document.querySelector('#status').textContent = 'Christmas, Halloween, Diwali, Eid, Lunar New Year and 13 more';
    document.querySelector('.actions').remove();
    document.querySelector('.lead').textContent = 'An open-source icon library that redraws your app’s icons for whatever your user is celebrating.';
    const s = document.createElement('style');
    s.textContent = '*{animation-play-state:paused!important}.hero-grid{min-height:586px!important;padding-block:40px!important}.s1{top:-70px!important}';
    document.head.append(s); scrollTo(0, 0);
  });
  await p.waitForTimeout(400);
  await p.screenshot({ path: require('node:path').resolve(__dirname, '../demo/static/og.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await b.close();
})();
