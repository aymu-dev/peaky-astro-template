/**
 * Sample copy and item types for the plan comparison section. Replace the
 * copy through the section's props; these defaults only make
 * <PricingCompare /> render a complete section on its own.
 */

export interface Link {
  label: string;
  href: string;
}

/** One plan column. */
export interface ComparePlan {
  name: string;
  audience: string;
  /** Currency sign shown small before the price. */
  currency: string;
  price: string;
  /** Line under the price, e.g. "per month". */
  period: string;
  cta: Link;
  /** Tint this column to the bottom and give it the accent button. */
  featured?: boolean;
}

/** One feature row: `true` draws a check, `false` a dash, a string shows that text (e.g. "10 GB"). */
export interface CompareRow {
  label: string;
  values: (boolean | string)[];
}

export const defaultTitle = 'Compare the Plans';

export const defaultIntro = 'Every plan includes the essentials. Pick the one that fits your team today.';

export const defaultFeaturesLabel = 'What’s included';

export const defaultPlans: ComparePlan[] = [
  { name: 'Basic', audience: 'For freelancers', currency: '$', price: '15', period: 'per month', cta: { label: 'Get Started', href: '#' } },
  { name: 'Team', audience: 'For growing teams', currency: '$', price: '35', period: 'per month', cta: { label: 'Get Started', href: '#' }, featured: true },
  { name: 'Business', audience: 'For larger companies', currency: '$', price: '89', period: 'per month', cta: { label: 'Get Started', href: '#' } },
];

export const defaultRows: CompareRow[] = [
  { label: 'Shared Dashboard', values: [true, true, true] },
  { label: 'Budget Planner', values: [true, true, true] },
  { label: 'Scheduled Reports', values: [false, true, true] },
  { label: 'Linked Accounts', values: ['3', '10', 'Unlimited'] },
  { label: 'Priority Support', values: [false, false, true] },
];
