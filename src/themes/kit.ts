/*
 * Drawing kit shared by the icon sets.
 *
 * Every icon is drawn on the same 24×24 grid with 2px round strokes as the
 * plain set, so festive and plain icons can sit side by side.
 *
 * Colour classes (resolved by render.ts):
 *   class="a|b|c|d|e"       stroke in accent colour 1–5
 *   class="af|bf|cf|df|ef"  solid fill in accent colour 1–5, no stroke
 *   class="kf"              solid fill in currentColor, no stroke
 *   class="G"               a placed motif: filled in accent 1 unless a child says otherwise
 * Anything without a class is an outline in currentColor.
 */

const r2 = (v: number) => +v.toFixed(2);

// ── Outlines the plain icons are built from ──────────────────────────────────

export const HOME_SHELL = '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/>';
export const DOOR = '<path d="M10 20v-6h4v6"/>';
export const USER_SHELL = '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.600 8 7"/>';
/** Person drawn lower, leaving room for a hat. */
export const USER_LOW = '<circle cx="12" cy="10.600" r="3.200"/><path d="M5.500 21.200c0-3 2.900-4.800 6.500-4.800s6.500 1.800 6.500 4.800"/>';
export const BELL_SHELL = '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z"/>';
export const BELL_CLAPPER = '<path d="M10 21h4"/>';
export const LENS = '<circle cx="11" cy="11" r="7"/>';
export const HANDLE = '<path d="m20 20-4-4"/>';
export const FRAME = '<rect x="3" y="4" width="18" height="16" rx="2"/>';
export const CART_OPEN = '<path d="M3 4h2l2.400 11h10.200L20 8"/>';
export const CART = '<path d="M3 4h2l2.400 11h10.200L20 8H6.200"/>';
export const WHEELS = '<circle cx="9" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/>';
export const BUBBLE = '<path d="M4 4h16v12H9l-5 4Z"/>';
export const ENVELOPE = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 6.500 8.500 6.500 8.500-6.500"/>';
/** An opened envelope with a card standing in it. */
export const ENVELOPE_OPEN =
  '<path d="M3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9l-9 6.500Z"/><path d="M6 12.200V4.500a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7.700"/>';
export const CALENDAR = '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>';
export const FOLDER = '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>';
/** A bin whose lid is drawn in an accent colour. */
export const bin = (lid = 'a') => `<path class="${lid}" d="M4 7h16M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>`;

// ── Paths ────────────────────────────────────────────────────────────────────

/** The heart outline, `s` times the standard size, with its point at (cx, bottom). */
export function heartPath(cx: number, bottom: number, s = 1): string {
  const n = (v: number) => r2(v * s);
  return (
    `M${cx} ${bottom}L${r2(cx - 7.5 * s)} ${r2(bottom - 7.5 * s)}` +
    `a${n(4.6)} ${n(4.6)} 0 0 1 ${n(6.5)} ${n(-6.5)}l${n(1)} ${n(1)} ${n(1)} ${n(-1)}a${n(4.6)} ${n(4.6)} 0 0 1 ${n(6.5)} ${n(6.5)}Z`
  );
}

/** A four-point sparkle. */
export function spark(cx: number, cy: number, r: number, k = 0.3): string {
  const p: string[] = [];
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 ? r * k : r;
    const ang = (-90 + 45 * i) * (Math.PI / 180);
    p.push(`${(cx + rad * Math.cos(ang)).toFixed(2)} ${(cy + rad * Math.sin(ang)).toFixed(2)}`);
  }
  return `M${p.join('L')}Z`;
}

/** A star with `points` points (five by default). */
export function starPath(cx: number, cy: number, R: number, k = 0.45, points = 5): string {
  const p: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? R * k : R;
    const ang = (-90 + (180 / points) * i) * (Math.PI / 180);
    p.push(`${(cx + rad * Math.cos(ang)).toFixed(2)} ${(cy + rad * Math.sin(ang)).toFixed(2)}`);
  }
  return `M${p.join('L')}Z`;
}

/** A point on a circle; 0° is straight up, angles run clockwise. */
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))];
}

/** Short strokes radiating from a centre, between radii r1 and r2. */
export function rays(cx: number, cy: number, r1: number, r2_: number, angles: number[]): string {
  return angles
    .map((deg) => {
      const [x1, y1] = polar(cx, cy, r1, deg);
      const [x2, y2] = polar(cx, cy, r2_, deg);
      return `M${x1} ${y1}L${x2} ${y2}`;
    })
    .join('');
}

/** A burst of rays around a centre, cycling through the given colour classes. */
export function burst(cx: number, cy: number, r1: number, r2_: number, n: number, classes: string[], sw = 1.6, start = 0): string {
  return classes
    .map((cls, j) => {
      const angles = Array.from({ length: n }, (_, i) => i).filter((i) => i % classes.length === j).map((i) => start + (360 / n) * i);
      return `<path class="${cls}" stroke-width="${sw}" d="${rays(cx, cy, r1, r2_, angles)}"/>`;
    })
    .join('');
}

const DIGITS: Record<string, string> = {
  '0': 'M1.5 0C.6 0 0 1.2 0 3s.6 3 1.5 3S3 4.8 3 3 2.4 0 1.5 0Z',
  '1': 'M.6 1.4 2 0v6',
  '2': 'M0 1.2C.3.4 1 0 1.6 0 2.5 0 3 .7 3 1.5 3 2.5 2.2 3.3 0 6h3',
  '3': 'M0 .6C.5.2 1 0 1.6 0 2.5 0 3 .6 3 1.4 3 2.4 2.3 2.9 1.4 2.9 2.4 2.9 3 3.6 3 4.5 3 5.4 2.4 6 1.5 6 .9 6 .4 5.8 0 5.4',
  '4': 'M2.3 6V0L0 4.2h3',
  '5': 'M2.8 0H.5L.2 2.8C.6 2.5 1.1 2.4 1.6 2.4 2.5 2.4 3 3.2 3 4.2 3 5.2 2.4 6 1.5 6 .9 6 .4 5.8 0 5.4',
  '7': 'M0 0h3L1 6',
};

/** One digit, 3 wide and 6 tall before scaling, with its top-left corner at (x, y). */
export function digit(ch: string, x: number, y: number, s = 1, cls = 'a'): string {
  return `<path class="${cls}" stroke-width="${r2(1.8 / s)}" transform="translate(${r2(x)} ${r2(y)}) scale(${s})" d="${DIGITS[ch] ?? ''}"/>`;
}

/** A day-of-month number, centred at (12, cy). */
export function dateNumber(text: string, cy = 15.5, s = 1.2, cls = 'a'): string {
  const width = text.length * 3 + (text.length - 1) * 1.3;
  const x0 = 12 - (width * s) / 2;
  return [...text].map((ch, i) => digit(ch, x0 + i * 4.3 * s, cy - 3 * s, s, cls)).join('');
}

// ── Solid shapes, drawn in a 12×12 box ───────────────────────────────────────

export const HEART = 'M6 10.8 1.5 6.3C.2 5 .2 2.8 1.6 1.7 2.9.7 4.8 1 6 2.4 7.2 1 9.1.7 10.4 1.7c1.4 1.1 1.4 3.3.1 4.6Z';
export const EGG = 'M6 .6c2.6 0 4.6 3.8 4.6 6.5 0 2.5-2 4.3-4.6 4.3S1.4 9.6 1.4 7.1C1.4 4.4 3.4.6 6 .6Z';
export const DROP = 'M6 .8C7.8 3.4 9.8 5.6 9.8 7.6a3.8 3.8 0 0 1-7.6 0C2.2 5.6 4.2 3.4 6 .8Z';
export const FLAME = 'M6 .6C8.2 3.6 9.2 5.4 9.2 7.200a3.200 3.200 0 0 1-6.400 0C2.800 5.400 3.800 3.600 6 .6Z';
export const CRESCENT = 'M8.64 1.78A5.2 5.2 0 1 0 8.64 10.22 4.3 4.3 0 1 1 8.64 1.78Z';
export const LEAF = 'M6 .4 7.2 3 9.4 2.2 9 4.8 11.6 5.2 9.8 7.2 10.6 8.4 7 8.4 6.6 11.6H5.4L5 8.4H1.4L2.2 7.2.4 5.2 3 4.8 2.6 2.2 4.8 3Z';
/** A simple pointed leaf, tip up. */
export const BLADE = 'M6 .6C9.4 3.6 9.4 8.200 6 11.400 2.600 8.200 2.600 3.600 6 .6Z';
export const DIAMOND = 'M6 .8 10.400 6 6 11.200 1.600 6Z';
export const TULIP = 'M2.400 2.200 4.200 4 6 1.400 7.800 4 9.600 2.200C10.400 6.600 8.800 9.600 6 9.600S1.600 6.600 2.400 2.200Z';
export const SKULL =
  'M6 1C3.200 1 1.400 3 1.400 5.400c0 1.400.6 2.400 1.600 3.100V10c0 .6.4 1 1 1h4c.6 0 1-.4 1-1V8.500c1-.7 1.600-1.700 1.600-3.100C10.600 3 8.800 1 6 1ZM4.200 4a1.300 1.300 0 1 0 .010 0ZM7.800 4a1.300 1.300 0 1 0 .010 0ZM6 6.800l-.7 1.400h1.400Z';
export const DREIDEL = 'M5.300.3h1.400v2.300h2.900v4.600L6 11.700 2.400 7.200V2.600h2.900Z';
export const BAT =
  'M6 5 5.200 3.400 4.800 5.200C3.400 4 1.800 4.200.4 5.400c1.400.2 2.200 1 2.400 2.600 1-.6 2-.4 3.200 1.200C7.200 7.600 8.200 7.400 9.200 8c.2-1.600 1-2.400 2.400-2.600C10.200 4.200 8.600 4 7.200 5.200L6.800 3.400Z';

/**
 * Place a solid 12-box shape, centred at (cx, cy) and `size` units across,
 * optionally rotated by `rot` degrees.
 */
export function shape(d: string, cls: string, cx: number, cy: number, size: number, rot = 0): string {
  const k = r2(size / 12);
  const t = rot
    ? `translate(${r2(cx)} ${r2(cy)}) rotate(${rot}) scale(${k}) translate(-6 -6)`
    : `translate(${r2(cx - size / 2)} ${r2(cy - size / 2)}) scale(${k})`;
  return `<path class="${cls}" fill-rule="evenodd" transform="${t}" d="${d}"/>`;
}

/** Place 12-box markup (a motif) centred at (cx, cy), `size` units across. */
export const G = (motif: string, cx: number, cy: number, size: number) =>
  `<g class="G" transform="translate(${r2(cx - size / 2)} ${r2(cy - size / 2)}) scale(${+(size / 12).toFixed(4)})">${motif}</g>`;

export const dot = (cls: string, cx: number, cy: number, r: number) => `<circle class="${cls}" cx="${r2(cx)}" cy="${r2(cy)}" r="${r}"/>`;

/** Several dots: [x, y, radius, class]. */
export const dots = (pts: [number, number, number, string][]) => pts.map(([x, y, r, c]) => dot(c, x, y, r)).join('');

/** A flower: `n` round petals of radius `r`, set `R` from the centre, around a centre dot. */
export function flower(cx: number, cy: number, R: number, n: number, r: number, cls: string, centre?: string, centreR = r * 0.8, start = 0): string {
  let out = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = polar(cx, cy, R, start + (360 / n) * i);
    out += dot(cls, x, y, r);
  }
  return out + (centre ? dot(centre, cx, cy, centreR) : '');
}

/** A flame, `h` tall, standing on (cx, bottom). */
export const flame = (cls: string, cx: number, bottom: number, h: number) => shape(FLAME, cls, cx, bottom - h * 0.449, h * 1.224);

/** A ribbon bow with its knot at (cx, cy); `w` is the reach of each loop. */
export function bow(cls: string, cx: number, cy: number, w: number, knot?: string): string {
  const h = w * 0.62;
  const loop = (s: number) =>
    `M${r2(cx)} ${r2(cy)}c${r2(s * w * 0.4)} ${r2(-h)} ${r2(s * w)} ${r2(-h * 1.1)} ${r2(s * w)} ${r2(-h * 0.2)}c0 ${r2(h * 0.9)} ${r2(-s * w * 0.6)} ${r2(h * 0.7)} ${r2(-s * w)} ${r2(h * 0.2)}Z`;
  return `<path class="${cls}" d="${loop(-1)}${loop(1)}"/>` + (knot ? dot(knot, cx, cy, r2(w * 0.24)) : '');
}

/** Three message dots in a row, as a stroke of class `cls`. */
export const DOTS = (cls: string, y: number) => `<path class="${cls}" stroke-width="2.200" d="M9 ${y}h.010M12 ${y}h.010M15 ${y}h.010"/>`;

/** Mirror a drawing left-to-right across the icon. */
export const mirror = (svg: string) => `<g transform="matrix(-1 0 0 1 24 0)">${svg}</g>`;
