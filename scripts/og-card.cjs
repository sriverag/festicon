// Renders the social cards (1200×630 JPEG) from the built pages: demo/static/og.jpg for the landing page,
// demo/static/og/<set>.jpg for each set page, and examples/pottery-shop/public/og.jpg for the example shop.
// Run by hand after `npm run demo` (and the shop's own build) when a page changes, then build again so the cards
// are copied next to the pages. Name some to render only those: node scripts/og-card.cjs landing halloween shop
// Needs Playwright, which is not a dependency of this package.
const { chromium } = require('playwright');
const { resolve } = require('node:path');
const { readdirSync, mkdirSync } = require('node:fs');

const dist = resolve(__dirname, '../demo/dist');
const out = resolve(__dirname, '../demo/static');
const shop = resolve(__dirname, '../examples/pottery-shop');
const sets = readdirSync(resolve(__dirname, '../src/themes/sets')).map((file) => file.replace(/\.ts$/, ''));
const asked = process.argv.slice(2);
const wanted = (name) => !asked.length || asked.includes(name);
const shot = (page, path) => page.screenshot({ path, type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: 1200, height: 630 } });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

  // The landing page, in a set no season owns, with the headline as it reads before any festival is picked.
  if (wanted('landing')) {
    await page.goto(`file://${dist}/index.html`);
    await page.waitForTimeout(500);
    await page.evaluate(() => document.querySelector('.dock [data-pick="new-year"]').click());
    await page.waitForTimeout(600);
    await page.evaluate(() => {
      document.querySelector('.nav').remove();
      document.querySelector('.dock').remove();
      document.querySelector('.actions').remove();
      document.querySelector('#word').textContent = 'the holidays';
      document.querySelector('.bill-name').textContent = 'Festicon';
      document.querySelector('#status').textContent = 'Christmas, Halloween, Diwali, Eid, Lunar New Year and 13 more';
      document.querySelector('.lead').textContent = 'An open-source icon library that redraws your app’s icons for whatever your user is celebrating.';
      const style = document.createElement('style');
      style.textContent = '*{animation-play-state:paused!important}.hero-grid{min-height:586px!important;padding-block:40px!important}.s1{top:-70px!important}';
      document.head.append(style);
      scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    await shot(page, `${out}/og.jpg`);
  }

  // Each set page: its own hero, under the site's name.
  mkdirSync(`${out}/og`, { recursive: true });
  for (const id of sets.filter(wanted)) {
    await page.goto(`file://${dist}/${id}/index.html`);
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      document.querySelector('.actions').remove();
      document.querySelector('.nav nav').remove();
      const style = document.createElement('style');
      style.textContent = '*{animation-play-state:paused!important}.set-hero .hero-grid{min-height:562px!important;align-items:center}.set-hero .lead{font-size:1.75rem;max-width:22ch}';
      document.head.append(style);
      scrollTo(0, 0);
    });
    await page.waitForTimeout(300);
    await shot(page, `${out}/og/${id}.jpg`);
  }

  // The example shop on Halloween, enlarged so that its icons can be made out in a small preview.
  if (wanted('shop')) {
    const zoomed = await browser.newPage({ viewport: { width: 840, height: 441 }, deviceScaleFactor: 1200 / 840 });
    await zoomed.route('http://shop.example/**', (route) => {
      const { pathname } = new URL(route.request().url());
      return route.fulfill({ path: `${shop}/dist${pathname === '/' ? '/index.html' : pathname}` });
    });
    await zoomed.goto('http://shop.example/?day=halloween&bare');
    await zoomed.waitForTimeout(1200);
    await zoomed.screenshot({ path: `${shop}/public/og.jpg`, type: 'jpeg', quality: 82 });
  }
  await browser.close();
})();
