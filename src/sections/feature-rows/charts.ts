/**
 * Data and geometry for the three chart mockups (BarsChart, RadarChart,
 * LinesChart). Every value is sample data drawn in SVG user units; change the
 * numbers to reshape a chart.
 */

/** Art colours used only inside the charts (the theme tokens cover the blues). */
export const chartArt = {
  /** Radar series and the top line. */
  violet: '#8e6cf7',
  /** Radar series. */
  pink: '#e15bd1',
  /** Middle line. */
  lilac: '#c3b4fb',
} as const;

/* ---------- Stacked bars ---------- */

/** viewBox of the bar chart: 344 wide, bars stand on y = BAR_BASE. */
export const BAR_VIEW = { width: 344, height: 212 } as const;
export const BAR_BASE = 186;
export const BAR_WIDTH = 16;
/** Horizontal guide lines (y values). */
export const BAR_GUIDES = [2, 39, 76, 113, 150, 186];

/** One bar per month: [bottom (accent), middle (accent-soft), top (surface-3)] heights. */
export const barData: [number, number, number][] = [
  [55, 48, 42],
  [67, 58, 52],
  [43, 38, 32],
  [57, 52, 44],
  [42, 38, 32],
  [63, 57, 48],
  [55, 48, 44],
  [57, 52, 44],
  [55, 48, 44],
  [61, 54, 46],
  [67, 58, 52],
  [51, 46, 40],
];

/** Month labels, every second bar. */
export const barMonths = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];

/** x of bar `i`: twelve bars spread across the width. */
export const barX = (i: number) => 12 + i * ((BAR_VIEW.width - 24 - BAR_WIDTH) / 11);

/* ---------- Radar ---------- */

export const RADAR_VIEW = { width: 340, height: 340 } as const;
export const RADAR_CENTER = { x: 170, y: 172 } as const;
export const RADAR_RADIUS = 128;
export const radarDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
/** Ring values shown as pills on the Mon axis (outermost first). */
export const radarRings = [1000, 800, 600, 400, 200];
/** Three series, one value (0–1000) per day, Mon first. */
export const radarSeries: { color: 'pink' | 'violet' | 'blue'; values: number[] }[] = [
  { color: 'violet', values: [820, 640, 540, 300, 260, 1000, 420] },
  { color: 'blue', values: [560, 900, 420, 980, 520, 640, 780] },
  { color: 'pink', values: [500, 1000, 120, 700, 130, 600, 960] },
];

/** Point at `value` (0–1000) on axis `i` of seven, Mon at the top, clockwise. */
export function radarPoint(i: number, value: number): [number, number] {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
  const r = (value / 1000) * RADAR_RADIUS;
  return [RADAR_CENTER.x + r * Math.cos(angle), RADAR_CENTER.y + r * Math.sin(angle)];
}

export const radarPolygon = (values: number[]) =>
  values.map((v, i) => radarPoint(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');

/* ---------- Wavy lines ---------- */

export const LINE_VIEW = { width: 344, height: 176 } as const;
export const lineMonths = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];

interface Wave {
  /** y at the left edge. */
  start: number;
  /** How far the line climbs from left to right. */
  rise: number;
  /** Wiggle height. */
  amp: number;
  /** Phase, so the lines don't wiggle in step. */
  phase: number;
}

/** A wavy, rising polyline across the chart width (deterministic, sampled every 3 units). */
export function wavePath({ start, rise, amp, phase }: Wave): string {
  const points: string[] = [];
  for (let x = 0; x <= LINE_VIEW.width; x += 3) {
    const t = x / LINE_VIEW.width;
    const y = start - rise * t + amp * Math.sin(x / 5.2 + phase) * (0.6 + t) + amp * 0.5 * Math.sin(x / 2.3 + phase * 2);
    points.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
  }
  return points.join('');
}

/** The three lines, top to bottom. */
export const lineSeries: { color: 'violet' | 'lilac' | 'blue'; wave: Wave }[] = [
  { color: 'violet', wave: { start: 112, rise: 92, amp: 7, phase: 0.4 } },
  { color: 'lilac', wave: { start: 128, rise: 40, amp: 4.5, phase: 2.1 } },
  { color: 'blue', wave: { start: 166, rise: 34, amp: 4.5, phase: 4.2 } },
];
