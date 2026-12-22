import { configure } from 'festicon';
import { useState } from 'react';

/**
 * A strip for trying other days. It only appears with ?date=2026-10-31 in the
 * address, and it uses the library's own preview options: a clock and a region.
 */
const DAYS = [
  { label: 'A Tuesday in March', date: '2027-03-09', region: 'US' },
  { label: 'Halloween', date: '2026-10-31', region: 'US' },
  { label: 'Christmas', date: '2026-12-25', region: 'US' },
  { label: 'Diwali', date: '2027-10-29', region: 'IN' },
];

const PLACES: Record<string, string> = { US: 'United States', IN: 'India' };

const query = new URLSearchParams(window.location.search);
const first = query.get('date');

function preview(date: string, region: string) {
  configure({ now: () => new Date(`${date}T12:00:00`), region });
}
if (first) preview(first, query.get('region') ?? 'US');

export function PreviewBar() {
  const [day, setDay] = useState({ date: first ?? '', region: query.get('region') ?? 'US' });
  if (!first || query.has('bare')) return null;

  const pick = (date: string, region: string) => {
    preview(date, region);
    setDay({ date, region });
  };
  const long = new Date(`${day.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="preview">
      <span>Preview the shop on</span>
      <div>
        {DAYS.map((d) => (
          <button key={d.label} data-day={d.label} aria-pressed={d.date === day.date} onClick={() => pick(d.date, d.region)}>{d.label}</button>
        ))}
      </div>
      <strong>{long}, {PLACES[day.region] ?? day.region}</strong>
    </div>
  );
}
