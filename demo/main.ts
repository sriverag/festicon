import {
  BASE_ICON_NAMES, FESTIVALS, REGIONS, THEMES, addDays, configure, day, detectRegion, enabledFestivals,
  formatDay, getActiveFestival, getState, isThemeId, ordinal, startAutoSwap, toCalendarDay,
  type ActiveFestival, type BaseIconName, type FestiveConfig, type ThemeId,
} from '../src/index.js';
import '../src/adapters/web-component.js';
import { CAPTIONS } from './captions.generated.js';
import { LUCIDE } from './lucide.generated.js';
import { SIGNS } from './palettes.js';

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

$('spec').innerHTML = BASE_ICON_NAMES.map((n, i) => `<span class="cell" style="--i:${i}">${icon(n, `label="${n}"`)}</span>`).join('');

// Every celebration goes past on the strip under the hero, twice over so the loop has no seam.
const tick = themeIds.map((id) => `<span class="tick">${icon(SIGNS[id], `theme="${id}" data-keep`)}${THEMES[id].name}</span>`).join('');
$('ticker').innerHTML = tick + tick;

$('dock').insertAdjacentHTML(
  'beforeend',
  `<button class="chip text" type="button" data-pick="auto"><span>Today</span></button>` +
    themeIds.map((id) => `<button class="chip" type="button" data-pick="${id}" title="${THEMES[id].name}">${icon(SIGNS[id], `theme="${id}" data-keep`)}<span>${THEMES[id].name}</span></button>`).join('') +
    `<button class="chip" type="button" data-pick="none" title="Everyday icons">${icon('star', 'theme="none"')}<span>Everyday</span></button>`,
);

$('own').innerHTML = Object.values(LUCIDE).join('');

$('turned').innerHTML = BASE_ICON_NAMES.map((n) =>
  `<li><b>${n}</b>${icon(n, 'theme="none" class="was"')}${icon(n, 'class="is"')}<span data-cap="${n}"></span></li>`).join('');

// The rows are in the page source, each with a link to its set's page; the button beside it gets the icons.
// Every set prints in its own two inks: data-theme on the row scopes the colour tokens to it.
document.querySelectorAll<HTMLElement>('#strips .strip-icons').forEach((el) => {
  el.innerHTML = BASE_ICON_NAMES.map((n) => icon(n, `theme="${el.dataset.pick}" data-keep`)).join('');
});
// A copy of this page hosted anywhere else has no set pages beside it, so its links go to the real site.
if (location.protocol === 'https:' && location.hostname !== 'sriverag.github.io') {
  document.querySelectorAll<HTMLAnchorElement>('#strips a').forEach((a) => {
    a.href = `https://sriverag.github.io/festicon/${a.getAttribute('href')}`;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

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
let inked: string | undefined;

function paint() {
  configure(config());
  const theme = getState().theme;
  // The page is re-inked in the celebration's two colours (css/tokens.css).
  document.documentElement.dataset.theme = theme ?? 'none';

  // What the calendar says for this place and date, whatever is being previewed.
  const opts = { region: state.region || undefined, celebrate: state.plus, exclude: state.minus };
  const [y, m, d] = state.date.split('-').map(Number);
  const today = day(y!, m!, d!);
  const real = getActiveFestival(today, opts);
  const place = state.region ? regionNames.of(state.region) ?? state.region : 'an unlisted country';
  const phase = !real ? '' : real.daysUntil > 0 ? `in ${real.daysUntil} day${real.daysUntil === 1 ? '' : 's'}` : real.phase === 'during' ? 'today' : 'just ended';
  const says = real ? `${real.festival.name}, ${phase}` : 'nothing being celebrated, so the everyday icons';
  $('status').textContent =
    state.pick === 'auto'
      ? `${long.format(utc(today))} in ${place}: ${says}.`
      : `Previewing ${theme ? THEMES[theme].name : 'the everyday icons'}. On ${short.format(utc(today))} in ${place} the calendar picks ${says}.`;
  $('word').textContent = theme ? THEMES[theme].name : state.pick === 'none' ? 'nothing today' : 'the holidays';
  $('spec-name').textContent = theme ? THEMES[theme].name : 'Everyday';
  // A new set is stamped in: the specimen's icons land one after another and the word is re-inked.
  if (inked !== undefined && inked !== (theme ?? 'none')) {
    for (const el of [$('spec'), $('word')]) {
      el.classList.remove('fresh');
      void el.offsetWidth;
      el.classList.add('fresh');
    }
  }
  inked = theme ?? 'none';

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

  // The demo shop opens on the celebration picked here, or on today.
  $<HTMLAnchorElement>('shop').href = theme && state.pick !== 'auto' ? `shop/?day=${theme}` : 'shop/';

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
    runs.map((r, i) => `<button class="seg" type="button" data-run="${i}" data-theme="${r.a.theme}" style="left:${(r.start / days) * 100}%;width:${((r.end - r.start + 1) / days) * 100}%" title="${r.a.festival.name}" aria-label="${r.a.festival.name}"></button>`).join('') +
    `<span class="pin" style="left:${((at + 0.5) / days) * 100}%"></span>`;
  $('runs').innerHTML = runs.length
    ? runs.map((r, i) => {
        const on = at >= r.start && at <= r.end;
        return `<li><button type="button" data-run="${i}"${on ? ' class="on"' : ''}>${icon(SIGNS[r.a.theme], `theme="${r.a.theme}" data-keep${on ? ' mono' : ''}`)}<span>${r.a.festival.name}</span>` +
          `<time>${short.format(utc(addDays(jan1, r.start)))} to ${short.format(utc(addDays(jan1, r.end)))}</time></button></li>`;
      }).join('')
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

/** Repaint. The press does not tween: the new inks are simply there. */
const commit = (_ev?: Event) => paint();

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
    if (typeof saved.region === 'string' && (saved.region === '' || Object.keys(REGIONS).includes(saved.region))) state.region = saved.region;
    if (typeof saved.date === 'string' && /^\d{4}-\d\d-\d\d$/.test(saved.date)) state.date = saved.date;
    if (saved.pick === 'auto' || saved.pick === 'none' || isThemeId(saved.pick)) state.pick = saved.pick as State['pick'];
    if (typeof saved.mono === 'boolean') state.mono = saved.mono;
    if (typeof saved.swap === 'boolean') state.swap = saved.swap;
    if (Array.isArray(saved.plus)) state.plus = saved.plus.filter((f) => typeof f === 'string');
    if (Array.isArray(saved.minus)) state.minus = saved.minus.filter((f) => typeof f === 'string');
  }
  paint();
}
if (hot?.ready) hot.ready(start);
else start(hot?.data ?? {});
