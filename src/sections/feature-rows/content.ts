/**
 * Sample copy and item types for the feature rows section. Replace the copy
 * through the section's props; these defaults only make <FeatureRows />
 * render a complete section on its own.
 */

/** Which chart mockup a row's card shows. */
export type ChartKind = 'bars' | 'radar' | 'lines';

export interface Link {
  label: string;
  href: string;
}

/** A figure shown in a raised box under the chart. */
export interface Stat {
  value: string;
  /** Small rising trend beside the value, e.g. "9.2%"; empty hides it. */
  trend?: string;
  label: string;
}

/** One row: a chart card beside a title, a text and a button. Rows alternate sides. */
export interface FeatureRow {
  chart: ChartKind;
  /** Figure box under the chart (bars and lines only; the radar has no room for it). */
  stat?: Stat;
  title: string;
  text: string;
  /** Button under the text; null hides it. */
  cta?: Link | null;
}

export const defaultTitle = 'How It Works';

export const defaultIntro = 'Three steps from sign-up to a clear, shared picture of how your business is doing.';

export const defaultRows: FeatureRow[] = [
  {
    chart: 'bars',
    stat: { value: '32%', trend: '7.5%', label: 'More qualified visits' },
    title: 'Set Up in an Afternoon.',
    text: 'A Guided Setup Walks Your Team Through Every Step, So You Are Live and Seeing Numbers the Same Day.',
    cta: { label: 'Learn More', href: '#' },
  },
  {
    chart: 'radar',
    title: 'Fits Into Your Week.',
    text: 'Connect the Tools and Routines You Already Have, Without Changing How Your Team Likes to Work.',
    cta: { label: 'Learn More', href: '#' },
  },
  {
    chart: 'lines',
    stat: { value: '40k+', trend: '6.1%', label: 'Reports shared each month' },
    title: 'Help Whenever You Need It.',
    text: 'Specialists Answer Your Questions and Review Your Setup, From the First Login to Your Busiest Season.',
    cta: { label: 'Learn More', href: '#' },
  },
];
