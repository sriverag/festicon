// Renders the social cards (1200×630 JPEG) from the built pages: demo/static/og.jpg for the landing page
// and demo/static/og/<set>.jpg for each set page.
// Run by hand after `npm run demo` when a hero changes, then build again so the cards are copied next to the pages.
// Needs Playwright, which is not a dependency of this package.
const { chromium } = require('playwright');
const { resolve } = require('node:path');
const { readdirSync, mkdirSync, existsSync } = require('node:fs');

const dist = resolve(__dirname, '../demo/dist');
const out = resolve(__dirname, '../demo/static');
const shot = (page, path) => page.screenshot({ path, type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: 1200, height: 630 } });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

  // The landing page, in a set no season owns, with the headline as it reads before any festival is picked.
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

  // Each set page: its own hero, under the site's name.
  mkdirSync(`${out}/og`, { recursive: true });
  for (const id of readdirSync(dist).filter((d) => existsSync(`${dist}/${d}/index.html`))) {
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
  await browser.close();
})();
