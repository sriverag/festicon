import {
  BASE_ICON_NAMES, REGIONS, THEMES, FESTIVALS_BY_ID, configure, getState, subscribe, detectRegion,
  getActiveFestivals, upcomingFestivals, toCalendarDay, formatDay, type ThemeId,
} from '../src/index.js';
import '../src/adapters/web-component.js';
// Lucide icons, inlined at build time, to show decorating a third-party library.
import { LUCIDE } from './lucide.generated.js';

const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T;
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
const detected = detectRegion();

const regionSel = $<HTMLSelectElement>('#region');
regionSel.innerHTML =
  `<option value="">Unknown / not listed (fallback)</option>` +
  Object.keys(REGIONS)
    .map((c) => [c, regionNames.of(c) ?? c] as const)
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(([c, n]) => `<option value="${c}">${n}</option>`)
    .join('');
regionSel.value = detected ?? 'US';

const dateIn = $<HTMLInputElement>('#date');
dateIn.value = formatDay(toCalendarDay(new Date()));
const celebrate = $<HTMLSelectElement>('#celebrate');
celebrate.innerHTML = Object.values(FESTIVALS_BY_ID).map((f) => `<option value="${f.id}">${f.name}</option>`).join('');
const force = $<HTMLSelectElement>('#force');
force.innerHTML = `<option value="">Follow calendar</option><option value="none">Plain (off)</option>` +
  Object.values(THEMES).map((t) => `<option value="${t.id}">${t.name}</option>`).join('');
const mono = $<HTMLInputElement>('#mono');
const rtl = $<HTMLInputElement>('#rtl');

$('#builtin').innerHTML = BASE_ICON_NAMES.map((n) => `<figure><festive-icon name="${n}" size="32" label="${n}"></festive-icon><figcaption>${n}</figcaption></figure>`).join('');
$('#lucide').innerHTML = Object.entries(LUCIDE).map(([n, svg]) => `<figure><festive-decor>${svg}</festive-decor><figcaption>${n}</figcaption></figure>`).join('');
$('#gallery').innerHTML = Object.values(THEMES).map((t) =>
  `<button class="chip" data-theme="${t.id}"><festive-icon name="star" size="28" theme="${t.id}"></festive-icon><span>${t.name}</span></button>`).join('');
$('#gallery').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button');
  if (b) { force.value = b.dataset.theme!; apply(); }
});

function apply() {
  const [y, m, d] = dateIn.value.split('-').map(Number);
  const when = new Date(y!, m! - 1, d!, 12);
  const extra = [...celebrate.selectedOptions].map((o) => o.value);
  const region = regionSel.value || undefined;
  configure({
    region: region ?? 'XX', celebrate: extra, now: () => when,
    force: force.value === '' ? undefined : force.value === 'none' ? null : (force.value as ThemeId),
    allowUrlOverride: false,
  });
  document.querySelectorAll('festive-icon:not([theme]), festive-decor').forEach((el) => {
    el.toggleAttribute('mono', mono.checked);
    el.setAttribute('dir', rtl.checked ? 'rtl' : 'ltr');
  });
  document.querySelectorAll<HTMLElement>('#builtin, #lucide').forEach((el) => (el.dir = rtl.checked ? 'rtl' : 'ltr'));

  const s = getState();
  const all = getActiveFestivals(when, { region, celebrate: extra });
  $('#status').innerHTML = s.theme
    ? `<b>${THEMES[s.theme].name}</b>${s.active ? ` <span class="pill">${s.active.phase === 'before' ? `in ${s.active.daysUntil} day${s.active.daysUntil === 1 ? '' : 's'}` : s.active.phase === 'during' ? 'today' : 'just ended'}</span>` : ' <span class="pill">forced</span>'}` +
      (all.length > 1 ? `<div class="muted">Also active: ${all.slice(1).map((a) => a.festival.name).join(', ')}</div>` : '')
    : `<b>No festival</b> <span class="muted">— plain icons</span>`;
  const up = upcomingFestivals(toCalendarDay(when), 366, { region, celebrate: extra });
  $('#upcoming').innerHTML = up.length
    ? up.map((u) => `<li><festive-icon name="star" size="20" theme="${u.festival.theme}"></festive-icon><span>${u.festival.name}</span><time>${u.from}</time></li>`).join('')
    : '<li class="muted">Nothing in the next year for this region.</li>';
  $('#region-list').textContent = region ? (REGIONS[region]?.festivals ?? []).map((id) => FESTIVALS_BY_ID[id]?.name).join(' · ') : 'New Year’s only';
}

[regionSel, dateIn, celebrate, force, mono, rtl].forEach((el) => el.addEventListener('input', apply));
$('#today').addEventListener('click', () => { dateIn.value = formatDay(toCalendarDay(new Date())); force.value = ''; apply(); });
$('#detected').textContent = detected ? `${regionNames.of(detected)} (from ${Intl.DateTimeFormat().resolvedOptions().timeZone})` : 'not detected';
subscribe(() => {});
apply();
