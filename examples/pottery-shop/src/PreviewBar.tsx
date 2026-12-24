import { configure, FESTIVALS_BY_ID, getState } from 'festicon';
import { useEffect, useRef, useState } from 'react';

/**
 * A strip for looking at the shop on other days, using the library's own preview options: a clock and a region.
 * It starts on the visitor's real day and country. `?day=halloween` in the address starts on that day instead, and so
 * does the library's own `?festive=halloween`. `?bare` hides the strip.
 */
interface Day {
  id: string;
  label: string;
  date?: Date;
  region?: string;
}

const today = new Date();
today.setHours(0, 0, 0, 0);
const year = today.getFullYear();

/** When a festival comes round next, from the library's calendar. */
function next(festival: string): Date | undefined {
  return [year, year + 1]
    .flatMap((y) => FESTIVALS_BY_ID[festival].occurrences(y))
    .map(({ start, main = start }) => new Date(main.y, main.m - 1, main.d, 12))
    .find((date) => date >= today);
}

/** The first Tuesday of the next March, when nothing is being celebrated in the US. */
function ordinary(): Date {
  const date = new Date(today.getMonth() < 2 ? year : year + 1, 2, 1, 12);
  date.setDate(1 + ((9 - date.getDay()) % 7));
  return date;
}

const DAYS: Day[] = [
  { id: 'today', label: 'Today' },
  ...[
    { id: 'halloween', label: 'Halloween', date: next('halloween'), region: 'US' },
    { id: 'christmas', label: 'Christmas', date: next('christmas'), region: 'US' },
    { id: 'diwali', label: 'Diwali', date: next('diwali'), region: 'IN' },
    { id: 'lunar-new-year', label: 'Lunar New Year', date: next('lunar-new-year'), region: 'SG' },
    { id: 'eid', label: 'Eid', date: next('eid-al-fitr'), region: 'EG' },
    { id: 'march', label: 'A Tuesday in March', date: ordinary(), region: 'US' },
  ].filter((day) => day.date), // some festivals come from published tables, which end
];

const places = new Intl.DisplayNames(['en'], { type: 'region' });
const query = new URLSearchParams(window.location.search);
const asked = query.get('day') ?? query.get('festive');
const first = DAYS.find((day) => day.id === asked) ?? DAYS[0];

function preview({ date, region }: Day) {
  // Without a date and a region, the library goes back to the real ones.
  configure({ now: date && (() => date), region, allowUrlOverride: false });
}
preview(first);

export function PreviewBar() {
  const [day, setDay] = useState(first);
  const row = useRef<HTMLDivElement>(null);
  // On a phone the row of days scrolls sideways: keep the chosen one in view.
  useEffect(() => {
    row.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [day]);
  if (query.has('bare')) return null;

  const { region } = getState();
  const date = (day.date ?? new Date()).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <aside className="preview" aria-label="Look at the shop on other days">
      <p><b>Demo shop</b> Pick a day</p>
      <div ref={row} role="group" aria-label="Pick a day">
        {DAYS.map((d) => (
          <button key={d.id} data-day={d.id} aria-pressed={d === day} onClick={() => { preview(d); setDay(d); }}>{d.label}</button>
        ))}
      </div>
      <strong>{date}{region && `, ${places.of(region)}`}</strong>
      <a href="https://sriverag.github.io/festicon/">Get Festicon</a>
    </aside>
  );
}
