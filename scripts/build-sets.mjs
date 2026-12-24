// One static page per celebration: demo/dist/<set>/index.html, with each drawing beside it as <set>/<icon>.svg.
// The pages need no script to be read, so a crawler that does not run one still sees every icon and every note.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

export const SITE = 'https://sriverag.github.io/festicon/';
const REPO = 'https://github.com/sriverag/festicon';

// How people search for a set, where that differs from the set's own name.
const SEARCH_NAME = {
  'orthodox-easter': 'Orthodox Easter (Pascha)',
  'dia-de-muertos': 'Día de Muertos (Day of the Dead)',
};

// Text is escaped for HTML and set with typographic quotes.
const esc = (s) => String(s).replace(/"([^"]*)"/g, '“$1”').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '’');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const date = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const short = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const utc = (c) => new Date(Date.UTC(c.y, c.m - 1, c.d));
/** "Oct 31, 2027", "Dec 24 to 25, 2027", "Dec 31, 2026 to Jan 1, 2027". */
function span(o, lib) {
  const { start: a, end: b } = o;
  if (lib.ordinal(a) === lib.ordinal(b)) return date.format(utc(a));
  if (a.y !== b.y) return `${date.format(utc(a))} to ${date.format(utc(b))}`;
  return a.m === b.m ? `${short.format(utc(a))} to ${b.d}, ${b.y}` : `${short.format(utc(a))} to ${date.format(utc(b))}`;
}

/** The next three times a festival comes round, counted from the day of the build. */
function nextDates(festival, lib, today) {
  const out = [];
  for (let y = today.y - 1; y < today.y + 6 && out.length < 3; y++) {
    for (const o of festival.occurrences(y)) if (lib.ordinal(o.end) >= lib.ordinal(today) && out.length < 3) out.push(span(o, lib));
  }
  return out;
}

export function buildSets({ lib, css, captions, signs, fonts }) {
  const { THEMES, FESTIVALS, REGIONS, BASE_ICON_NAMES, renderIcon, toCalendarDay } = lib;
  const today = toCalendarDay(new Date());
  const ids = Object.keys(THEMES);
  const label = (id) => SEARCH_NAME[id] ?? THEMES[id].name;
  const mark = renderIcon('star', null, { size: '1em' });
  // Roughly how many ems a title's longest word takes in the display face, so the title can be sized to keep it on one line.
  const widest = (title) => Math.max(...title.split(' ').map((word) => [...word].reduce((n, c) => n + (/[i’.]/i.test(c) ? 0.5 : 1.08), 0.24)));

  for (const id of ids) {
    const name = THEMES[id].name;
    const url = `${SITE}${id}/`;
    const title = `${label(id)} icons: 24 free SVGs to copy | Festicon`;
    const desc = `24 free ${label(id)} icons as SVG, drawn one by one and MIT licensed. Copy one, or let Festicon swap the whole set into your app when ${name} comes round.`;
    const festivals = FESTIVALS.filter((f) => f.theme === id);
    const countries = Object.values(REGIONS).filter((r) => r.festivals.some((f) => festivals.some((x) => x.id === f))).length;
    const card = existsSync(`demo/static/og/${id}.jpg`) ? `${SITE}og/${id}.jpg` : `${SITE}og.jpg`;
    const stickers = [...new Set([signs[id], 'home', 'calendar', 'heart'])].slice(0, 3);
    const ld = {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Festicon', item: SITE },
        { '@type': 'ListItem', position: 2, name: `${label(id)} icons`, item: url },
      ],
    };

    const html = `<!DOCTYPE html>
<html lang="en" data-theme="${id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Festicon">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${fonts}
<style>
${css}
</style>
</head>
<body>
<header class="nav"><div class="container nav-in">
  <a class="mark" href="../">${mark}Festicon</a>
  <nav aria-label="Sections">
    <a href="#icons">The icons</a>
    <a href="#when">Dates</a>
    <a href="../#sets">All ${ids.length} sets</a>
    <a class="gh" href="${REPO}">GitHub</a>
    <a class="btn btn-secondary" href="#use">Add it</a>
  </nav>
</div></header>

<main id="top">
<section class="hero set-hero">
<div class="hero-art" aria-hidden="true"><span class="burst"></span><span class="dots"></span></div>
<div class="container grid hero-grid">
  <div class="hero-text">
    <h1 style="--widest: ${widest(name).toFixed(2)}"><span id="word">${esc(name)}</span> icons</h1>
    <p class="lead">24 free SVG icons, redrawn one by one for ${esc(name)}.</p>
    <div class="actions">
      <a class="btn btn-secondary" href="#icons">Get the icons</a>
      <a class="btn btn-secondary" href="../">See them swap in live</a>
    </div>
  </div>
  <div class="set-art" aria-hidden="true">
${stickers.map((n, i) => `    <span class="sticker t${i + 1}"><img src="${n}.svg" alt="" width="24" height="24"></span>`).join('\n')}
  </div>
</div>
</section>

<section class="stage" id="icons"><div class="container">
  <h2>The 24 icons</h2>
  <ul class="cards">
${BASE_ICON_NAMES.map((n) => `    <li>
      <img src="${n}.svg" alt="${esc(`${label(id)} ${n} icon`)}" width="24" height="24" loading="lazy">
      <h3>${cap(n)}</h3>
      <p>${esc(captions[id][n])}</p>
      <p class="card-acts"><button type="button" data-svg="${n}.svg">Copy</button><a href="${n}.svg" download="${id}-${n}.svg">Download</a></p>
    </li>`).join('\n')}
  </ul>
</div></section>

<section class="stage" id="when"><div class="container">
  <h2>When it shows up</h2>
  <div class="grid intro">
    <p class="lead">Festicon switches to this set by itself. It is on by default in ${countries} of ${Object.keys(REGIONS).length} countries, and any user can switch it on.</p>
    <span></span>
  </div>
  <table class="dates">
    <thead><tr><th scope="col">Festival</th><th scope="col">Next dates</th><th scope="col">Icons change</th></tr></thead>
    <tbody>
${festivals.map((f) => `      <tr><th scope="row">${esc(f.name)}</th><td>${nextDates(f, lib, today).map(esc).join('<br>')}</td><td>${f.lead} ${f.lead === 1 ? 'day' : 'days'} before</td></tr>`).join('\n')}
    </tbody>
  </table>
</div></section>

<section class="stage" id="use"><div class="container">
  <h2>Use the set</h2>
  <ol class="rows">
    <li class="grid">
      <div><h3>Install</h3><p>One import redraws the icon library you already use.</p></div>
      <div>
        <div class="code on-ink"><pre><code>npm install festicon</code></pre><button class="copy btn btn-secondary" type="button">Copy</button></div>
        <div class="code on-ink"><pre><code>import 'festicon/auto';</code></pre><button class="copy btn btn-secondary" type="button">Copy</button></div>
      </div>
    </li>
    <li class="grid">
      <div><h3>Preview it today</h3><p>Add this to any URL in your app.</p></div>
      <div class="code on-ink"><pre><code>?festive=${id}</code></pre><button class="copy btn btn-secondary" type="button">Copy</button></div>
    </li>
    <li class="grid">
      <div><h3>Or pin one icon</h3></div>
      <div class="code on-ink"><pre><code>&lt;festive-icon name="home" theme="${id}"&gt;&lt;/festive-icon&gt;</code></pre><button class="copy btn btn-secondary" type="button">Copy</button></div>
    </li>
  </ol>
</div></section>

<section class="stage" id="more"><div class="container">
  <h2>The other sets</h2>
  <ul class="others">
${ids.filter((o) => o !== id).map((o) => `    <li><a href="../${o}/" data-theme="${o}"><img src="../${o}/${signs[o]}.svg" alt="" width="24" height="24" loading="lazy">${esc(THEMES[o].name)}</a></li>`).join('\n')}
  </ul>
</div></section>
</main>

<footer class="foot"><div class="container">
  <p class="foot-statement"><a href="../">Festicon</a></p>
  <dl class="notes">
    <div class="grid"><dt>Not reviewed yet</dt><dd>Nobody who celebrates ${esc(name)} has reviewed these drawings yet. Show them to someone who does before shipping, and <a href="${REPO}/issues/new/choose">tell us</a> what to fix.</dd></div>
    <div class="grid"><dt>Source</dt><dd><a href="${REPO}">${REPO.slice(8)}</a></dd></div>
  </dl>
</div></footer>
<script>
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-svg], .copy');
  if (!b) return;
  const was = b.textContent;
  try {
    const text = b.dataset.svg ? await (await fetch(b.dataset.svg)).text() : b.parentElement.querySelector('pre').textContent;
    await navigator.clipboard.writeText(text);
    b.textContent = 'Copied';
  } catch { b.textContent = 'Use Download'; }
  setTimeout(() => (b.textContent = was), 1600);
});
</script>
</body>
</html>
`;
    mkdirSync(`demo/dist/${id}`, { recursive: true });
    writeFileSync(`demo/dist/${id}/index.html`, html);
    for (const n of BASE_ICON_NAMES) writeFileSync(`demo/dist/${id}/${n}.svg`, renderIcon(n, id) + '\n');
  }

  // What GitHub Pages serves for an address with nothing behind it, at any depth, so every link in it is absolute.
  const home = new URL(SITE).pathname;
  writeFileSync('demo/dist/404.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>No such holiday | Festicon</title>
<meta name="robots" content="noindex">
<link rel="icon" href="${home}favicon.svg" type="image/svg+xml">
<script>
// Every address here is in lower case, so /Diwali/ gets where it meant to go.
if (/[A-Z]/.test(location.pathname)) location.replace(location.pathname.toLowerCase() + location.search + location.hash);
</script>
${fonts}
<style>
${css}
</style>
</head>
<body>
<header class="nav"><div class="container nav-in">
  <a class="mark" href="${home}">${mark}Festicon</a>
  <nav aria-label="Sections"><a class="gh" href="${REPO}">GitHub</a></nav>
</div></header>
<main>
<section class="hero set-hero alone">
<div class="hero-art" aria-hidden="true"><span class="burst"></span><span class="dots"></span></div>
<div class="container grid hero-grid">
  <div class="hero-text">
    <h1 style="--widest: 8.8">No such <span id="word">holiday</span></h1>
    <p class="lead">There is no page at this address.</p>
    <div class="actions">
      <a class="btn btn-secondary" href="${home}">Go to the front page</a>
      <a class="btn btn-secondary" href="${home}#sets">See all ${ids.length} sets</a>
    </div>
  </div>
  <div class="set-art" aria-hidden="true">
${['calendar', 'search', 'location'].map((n, i) => `    <span class="sticker t${i + 1}">${renderIcon(n, null, { size: '1em' })}</span>`).join('\n')}
  </div>
</div>
</section>
</main>
</body>
</html>
`);

  // The list of pages, for search engines. A project site cannot have its own robots.txt, so this is submitted by hand.
  const lastmod = new Date().toISOString().slice(0, 10);
  writeFileSync('demo/dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ['', ...ids.map((id) => `${id}/`)].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`);

  /** The landing page's "All 18 sets" rows: a link to each set's page, and a button its script fills with the icons. */
  return ids.map((id) =>
    `<div class="strip" data-theme="${id}"><a class="strip-name" href="${id}/" title="${esc(label(id))} icons">${esc(THEMES[id].name)}</a>` +
    `<button class="strip-icons" type="button" data-pick="${id}" aria-label="Preview the ${esc(THEMES[id].name)} set on this page"></button></div>`).join('\n    ');
}
