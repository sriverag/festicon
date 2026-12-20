import {
  BASE_ICON_NAMES, FESTIVALS, REGIONS, THEMES, addDays, computeState, configure, day, detectRegion, enabledFestivals,
  formatDay, getActiveFestival, getState, ordinal, renderIcon, startAutoSwap, toCalendarDay,
  type ActiveFestival, type BaseIconName, type FestiveConfig, type ThemeId,
} from '../src/index.js';
import '../src/adapters/web-component.js';
import { CAPTIONS } from './captions.generated.js';
import { LUCIDE } from './lucide.generated.js';
import { PALETTES, PLAIN, type Palette } from './palettes.js';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const icon = (name: BaseIconName, attrs = '') => `<festive-icon name="${name}"${attrs ? ' ' + attrs : ''}></festive-icon>`;
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
const themeIds = Object.keys(THEMES) as ThemeId[];
const todayStr = () => formatDay(toCalendarDay(new Date()));

/** Everything the visitor can change. Plain JSON, so it survives a reload of the page. */
interface State {
  region: string;
  date: string;
  /** 'auto' follows the calendar; 'none' is the everyday set. */
  pick: 'auto' | 'none' | ThemeId;
  mono: boolean;
  swap: boolean;
  /** Festivals switched on or off against the country's defaults. */
  plus: string[];
  minus: string[];
}
const state: State = { region: detectRegion() ?? 'US', date: todayStr(), pick: 'auto', mono: false, swap: true, plus: [], minus: [] };

// ---------- static markup ----------

$('spec').innerHTML = BASE_ICON_NAMES.map((n) => icon(n, `label="${n}"`)).join('');

$('dock').insertAdjacentHTML(
  'beforeend',
  `<button class="chip text" type="button" data-pick="auto"><span>Today</span></button>` +
    themeIds.map((id) => `<button class="chip" type="button" data-pick="${id}" title="${THEMES[id].name}">${icon(PALETTES[id].sign, `theme="${id}" data-keep`)}<span>${THEMES[id].name}</span></button>`).join('') +
    `<button class="chip" type="button" data-pick="none" title="Everyday icons">${icon('star', 'theme="none"')}<span>Everyday</span></button>`,
);

const NAV: [BaseIconName, string, string?][] = [
  ['home', 'Home'], ['mail', 'Inbox', '3'], ['calendar', 'Calendar'], ['chat', 'Messages'],
  ['folder', 'Files'], ['image', 'Photos'], ['trash', 'Trash'], ['settings', 'Settings'],
];
const GOODS = [['Enamel camping mug', '$18'], ['Merino hiking socks', '$24'], ['Beeswax candle', '$12']];
$('app').innerHTML =
  `<div class="app-nav">${NAV.map(([n, label, count], i) => `<div${i === 0 ? ' class="on"' : ''}>${icon(n)}${label}${count ? `<small>${count}</small>` : ''}</div>`).join('')}</div>` +
  `<div class="app-main"><div class="app-bar"><div class="app-search">${icon('search')}Search the shop</div>${icon('bell')}${icon('cart')}${icon('user')}</div>` +
  `<div class="goods">${GOODS.map(([name, price]) =>
    `<div class="good"><div class="shot">${icon('image')}</div><div class="good-row"><span>${name}</span>${icon('heart')}</div>` +
    `<div class="good-row"><span class="stars">${icon('star').repeat(5)}</span><span>${price}</span></div><div class="add">${icon('cart')}Add to cart</div></div>`).join('')}</div></div>`;
$('phone').innerHTML =
  `<div class="phone-top">${icon('search')}<span>Inbox</span>${icon('bell')}</div>` +
  `<div class="phone-list">` +
  ([['mail', 'Your order has shipped', 'Arriving Thursday'], ['calendar', 'Dinner on Saturday', '7:30 pm, at ours'], ['chat', 'Noor sent a message', '“On my way!”'], ['folder', 'Receipts', '12 files']] as const)
    .map(([n, a, b]) => `<div>${icon(n)}<span><b>${a}</b>${b}</span></div>`).join('') +
  `</div><div class="tabs">` +
  ([['home', 'Home'], ['search', 'Search'], ['cart', 'Cart'], ['heart', 'Saved'], ['user', 'You']] as const).map(([n, l]) => `<div>${icon(n)}${l}</div>`).join('') +
  `</div>`;

$('own').innerHTML = Object.values(LUCIDE).join('');

$('turned').innerHTML = BASE_ICON_NAMES.map((n) =>
  `<li>${icon(n, 'theme="none" class="was"')}<span class="to" aria-hidden="true">→</span>${icon(n, 'class="is"')}<div><b>${n}</b><span data-cap="${n}"></span></div></li>`).join('');

const vars = (p: Palette) => `--s-bg:${p.bg};--s-fg:${p.fg};--s-card:${p.card};--s-ink:${p.ink}`;
$('strips').innerHTML = themeIds.map((id) =>
  `<button class="strip" type="button" data-pick="${id}" style="${vars(PALETTES[id])}"><span>${THEMES[id].name}</span>` +
  `<span class="strip-icons">${BASE_ICON_NAMES.map((n) => icon(n, `theme="${id}" data-keep`)).join('')}</span></button>`).join('');

const regionSel = $<HTMLSelectElement>('region');
regionSel.innerHTML =
  `<option value="">Somewhere not listed</option>` +
  Object.keys(REGIONS).map((c) => [c, regionNames.of(c) ?? c] as const).sort((a, b) => a[1].localeCompare(b[1]))
    .map(([c, n]) => `<option value="${c}">${n}</option>`).join('');
$('togs').innerHTML = FESTIVALS.map((f) => `<label class="tog" for="f-${f.id}"><input type="checkbox" id="f-${f.id}" data-festival="${f.id}"><span>${f.name}</span></label>`).join('');

// ---------- the year ----------

interface Run { a: ActiveFestival; start: number; end: number }
const runCache = new Map<string, { days: number; runs: Run[] }>();
function yearRuns(year: number, opts: { region?: string; celebrate: string[]; exclude: string[] }) {
  const key = JSON.stringify([year, opts]);
  let hit = runCache.get(key);
  if (!hit) {
    const jan1 = day(year, 1, 1);
    const days = ordinal(day(year + 1, 1, 1)) - ordinal(jan1);
    const runs: Run[] = [];
    let cur: (Run & { key: string }) | undefined;
    for (let i = 0; i < days; i++) {
      const a = getActiveFestival(addDays(jan1, i), opts);
      const k = a ? `${a.festival.id}@${formatDay(a.occurrence.start)}` : '';
      if (cur && cur.key === k) cur.end = i;
      else {
        cur = a ? { key: k, a, start: i, end: i } : undefined;
        if (cur) runs.push(cur);
      }
    }
    runCache.set(key, (hit = { days, runs }));
  }
  return hit;
}

// ---------- drawing the page ----------

const short = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const long = new Intl.DateTimeFormat('en', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const utc = (c: { y: number; m: number; d: number }) => new Date(Date.UTC(c.y, c.m - 1, c.d));

function wallpaper(theme: ThemeId | null, color: string): string {
  // A loose scatter of the set's own icons, drawn in the text colour, for the hero's backdrop.
  const spots: [BaseIconName, number, number, number, number][] = [
    ['star', 18, 22, 1.5, -12], ['bell', 150, 8, 1.9, 14], ['heart', 232, 96, 1.4, -8], ['home', 60, 128, 2.1, 9],
    ['mail', 168, 190, 1.7, -15], ['cart', 14, 232, 1.5, 6], ['calendar', 250, 236, 1.3, 18], ['chat', 112, 262, 1.2, -6],
  ];
  const inner = spots.map(([n, x, y, s, r]) =>
    `<g transform="translate(${x} ${y}) rotate(${r} ${12 * s} ${12 * s}) scale(${s})">${renderIcon(n, theme, { mono: true }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner.replace(/currentColor/g, color)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function config(): FestiveConfig {
  const [y, m, d] = state.date.split('-').map(Number);
  const when = new Date(y!, m! - 1, d!, 12);
  return {
    region: state.region || 'XX', celebrate: state.plus, exclude: state.minus, now: () => when, allowUrlOverride: false,
    force: state.pick === 'auto' ? undefined : state.pick === 'none' ? null : state.pick,
  };
}

let stopSwap = () => {};
let swapKey = '';

function paint() {
  configure(config());
  const theme = getState().theme;
  const p = theme ? PALETTES[theme] : PLAIN;
  const root = document.documentElement;
  for (const [k, v] of Object.entries({ bg: p.bg, fg: p.fg, card: p.card, ink: p.ink, accent: p.accent, 'on-accent': p.onAccent })) root.style.setProperty(`--${k}`, v);
  root.style.setProperty('--wall', wallpaper(theme, p.fg));
  root.style.colorScheme = p.dark ? 'dark' : 'light';

  // What the calendar says for this place and date, whatever is being previewed.
  const opts = { region: state.region || undefined, celebrate: state.plus, exclude: state.minus };
  const [y, m, d] = state.date.split('-').map(Number);
  const today = day(y!, m!, d!);
  const real = getActiveFestival(today, opts);
  const place = state.region ? regionNames.of(state.region) ?? state.region : 'an unlisted country';
  const phase = !real ? '' : real.phase === 'during' ? 'today' : real.phase === 'before' ? `in ${real.daysUntil} day${real.daysUntil === 1 ? '' : 's'}` : 'just ended';
  const says = real ? `${real.festival.name}, ${phase}` : 'nothing being celebrated, so the everyday icons';
  $('status').textContent =
    state.pick === 'auto'
      ? `${long.format(utc(today))} in ${place}: ${says}.`
      : `Previewing ${theme ? THEMES[theme].name : 'the everyday icons'}. On ${short.format(utc(today))} in ${place} the calendar picks ${says}.`;
  $('word').textContent = theme ? THEMES[theme].name : state.pick === 'none' ? 'nothing today' : 'the holidays';
  $('spec-name').textContent = theme ? THEMES[theme].name : 'Everyday';

  document.querySelectorAll<HTMLElement>('[data-cap]').forEach((el) => {
    el.textContent = theme ? CAPTIONS[theme]![el.dataset.cap!]! : 'The everyday icon.';
  });
  document.querySelectorAll<HTMLElement>('[data-pick]').forEach((b) => {
    const on = b.dataset.pick === state.pick;
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('now', !on && b.classList.contains('chip') && b.dataset.pick === (real?.theme ?? ''));
    // On the accent-coloured active chip the icon is drawn in one colour.
    b.querySelector('.chip > festive-icon')?.toggleAttribute('mono', on);
  });
  // Keep the chosen chip in view inside the picker, without moving the page.
  const dock = $('dock');
  const chosen = dock.querySelector<HTMLElement>('[aria-pressed="true"]');
  if (chosen) {
    const a = chosen.getBoundingClientRect();
    const b = dock.getBoundingClientRect();
    if (a.left < b.left + 16 || a.right > b.right - 16) dock.scrollBy({ left: a.left - b.left - (b.width - a.width) / 2 });
  }
  dock.querySelector<HTMLElement>('[data-pick="auto"] span')!.textContent = real ? `Today: ${real.festival.name}` : 'Today';
  document.querySelectorAll('festive-icon:not([data-keep])').forEach((el) => el.toggleAttribute('mono', state.mono));

  // Country, date and switches.
  regionSel.value = state.region;
  $<HTMLInputElement>('date').value = state.date;
  $<HTMLInputElement>('mono').checked = state.mono;
  $<HTMLInputElement>('swap').checked = state.swap;
  const enabled = new Set(enabledFestivals(opts));
  document.querySelectorAll<HTMLInputElement>('[data-festival]').forEach((el) => (el.checked = enabled.has(el.dataset.festival!)));

  // The year ribbon.
  const { days, runs } = yearRuns(y!, opts);
  const jan1 = day(y!, 1, 1);
  const at = ordinal(today) - ordinal(jan1);
  $('year-title').textContent = `${y} in ${place}`;
  $('track').innerHTML =
    runs.map((r, i) => `<button class="seg" type="button" data-run="${i}" style="left:${(r.start / days) * 100}%;width:${((r.end - r.start + 1) / days) * 100}%;--s-bg:${PALETTES[r.a.theme].bg === p.card ? PALETTES[r.a.theme].accent : PALETTES[r.a.theme].bg}" title="${r.a.festival.name}" aria-label="${r.a.festival.name}"></button>`).join('') +
    `<span class="pin" style="left:${((at + 0.5) / days) * 100}%"></span>`;
  $('runs').innerHTML = runs.length
    ? runs.map((r, i) =>
        `<li><button type="button" data-run="${i}"${at >= r.start && at <= r.end ? ' class="on"' : ''}>${icon(PALETTES[r.a.theme].sign, `theme="${r.a.theme}" data-keep`)}<span>${r.a.festival.name}</span>` +
        `<time>${short.format(utc(addDays(jan1, r.start)))} – ${short.format(utc(addDays(jan1, r.end)))}</time></button></li>`).join('')
    : '<li class="small">Nothing is switched on for this user.</li>';
  jumps = runs.map((r) => {
    const first = Math.max(r.start, Math.min(r.end, ordinal(r.a.occurrence.start) - ordinal(jan1)));
    return formatDay(addDays(jan1, first));
  });

  // The Lucide row: restart only when its options change, so the swap itself is left to the library.
  const key = `${state.swap}:${state.mono}`;
  if (key !== swapKey) {
    stopSwap();
    stopSwap = state.swap ? startAutoSwap({ root: $('own'), mono: state.mono }) : () => {};
    swapKey = key;
  }
}
let jumps: string[] = [];

/** Repaint; when the celebration changes, let the new colours spread out from where the visitor clicked. */
function commit(ev?: Event) {
  const next = computeState({ ...config() }).theme;
  const doc = document as Document & { startViewTransition?: (fn: () => void) => { ready: Promise<void> } };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (next === getState().theme || !doc.startViewTransition || still || !ev) return paint();
  const box = ev.target instanceof Element ? ev.target.getBoundingClientRect() : undefined;
  const pe = ev as PointerEvent;
  const x = pe.clientX || (box ? box.left + box.width / 2 : innerWidth / 2);
  const y = pe.clientY || (box ? box.top + box.height / 2 : 0);
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition(paint).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 620, easing: 'cubic-bezier(.3,.7,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => {});
}

// ---------- events ----------

document.addEventListener('click', (ev) => {
  const t = ev.target as Element;
  const pick = t.closest<HTMLElement>('[data-pick]');
  if (pick) {
    state.pick = pick.dataset.pick as State['pick'];
    return commit(ev);
  }
  const run = t.closest<HTMLElement>('[data-run]');
  if (run) {
    state.date = jumps[Number(run.dataset.run)]!;
    state.pick = 'auto';
    return commit(ev);
  }
  const copy = t.closest<HTMLButtonElement>('.copy');
  if (copy) {
    const text = copy.parentElement!.querySelector('pre')!.textContent ?? '';
    const done = (label: string) => {
      copy.textContent = label;
      setTimeout(() => (copy.textContent = 'Copy'), 1600);
    };
    try {
      navigator.clipboard.writeText(text).then(() => done('Copied'), () => done('Select the text to copy'));
    } catch {
      done('Select the text to copy');
    }
  }
});
regionSel.addEventListener('change', (ev) => {
  state.region = regionSel.value;
  state.plus = [];
  state.minus = [];
  state.pick = 'auto';
  commit(ev);
});
$('date').addEventListener('change', (ev) => {
  const v = (ev.target as HTMLInputElement).value;
  if (!/^\d{4}-\d\d-\d\d$/.test(v)) return;
  state.date = v;
  state.pick = 'auto';
  commit(ev);
});
$('today').addEventListener('click', (ev) => {
  state.date = todayStr();
  state.pick = 'auto';
  commit(ev);
});
$('mono').addEventListener('change', (ev) => {
  state.mono = (ev.target as HTMLInputElement).checked;
  paint();
});
$('swap').addEventListener('change', (ev) => {
  state.swap = (ev.target as HTMLInputElement).checked;
  paint();
});
$('togs').addEventListener('change', (ev) => {
  const el = ev.target as HTMLInputElement;
  const id = el.dataset.festival!;
  const byDefault = enabledFestivals({ region: state.region || undefined }).includes(id);
  state.plus = state.plus.filter((f) => f !== id);
  state.minus = state.minus.filter((f) => f !== id);
  if (el.checked && !byDefault) state.plus.push(id);
  if (!el.checked && byDefault) state.minus.push(id);
  commit(ev);
});

// ---------- start, keeping the visitor's choices across a reload of the page ----------

const hot = (window as unknown as { claude?: { hot?: { snapshot(fn: () => unknown): void; ready?(fn: (data: Partial<State>) => void): void; data?: Partial<State> } } }).claude?.hot;
hot?.snapshot(() => state);
function start(saved: Partial<State> = {}) {
  if (saved && typeof saved === 'object') {
    if (typeof saved.region === 'string' && (saved.region === '' || saved.region in REGIONS)) state.region = saved.region;
    if (typeof saved.date === 'string' && /^\d{4}-\d\d-\d\d$/.test(saved.date)) state.date = saved.date;
    if (saved.pick === 'auto' || saved.pick === 'none' || (typeof saved.pick === 'string' && saved.pick in THEMES)) state.pick = saved.pick as State['pick'];
    if (typeof saved.mono === 'boolean') state.mono = saved.mono;
    if (typeof saved.swap === 'boolean') state.swap = saved.swap;
    if (Array.isArray(saved.plus)) state.plus = saved.plus.filter((f) => typeof f === 'string');
    if (Array.isArray(saved.minus)) state.minus = saved.minus.filter((f) => typeof f === 'string');
  }
  paint();
}
if (hot?.ready) hot.ready(start);
else start(hot?.data ?? {});
