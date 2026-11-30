/**
 * Sample copy and item types for the pricing plans section. Replace the copy
 * through the section's props; these defaults only make <PricingPlans />
 * render a complete section on its own.
 */

export interface Link {
  label: string;
  href: string;
}

/** Labels either side of the billing switch. */
export interface BillingToggle {
  monthly: string;
  yearly: string;
}

export interface Plan {
  name: string;
  /** Short line under the name, e.g. "For small teams". */
  audience: string;
  /** Green badge beside the name; empty hides it. */
  badge?: string;
  /** Price per billing period, as shown (currency included). */
  price: { monthly: string; yearly: string };
  /** Line under the price, e.g. "per seat, per month". */
  period: string;
  features: string[];
  cta: Link;
  /** Tint the card (the recommended plan). */
  featured?: boolean;
}

export const defaultTitle = 'Simple Pricing';

export const defaultIntro = 'Start free, upgrade when your team grows. Every plan includes the core workspace.';

export const defaultToggle: BillingToggle = { monthly: 'Monthly', yearly: 'Yearly' };

const sampleFeatures = ['Shared Dashboard', 'Budget Planner', 'Monthly Reports', 'Three Linked Accounts', 'Email Support'];

export const defaultPlans: Plan[] = [
  {
    name: 'Basic',
    audience: 'For freelancers',
    price: { monthly: '$15', yearly: '$12' },
    period: 'per seat, per month',
    features: sampleFeatures,
    cta: { label: 'Start for Free', href: '#' },
  },
  {
    name: 'Team',
    badge: 'Popular',
    audience: 'For growing teams',
    price: { monthly: '$35', yearly: '$29' },
    period: 'per seat, per month',
    features: sampleFeatures,
    cta: { label: 'Start for Free', href: '#' },
    featured: true,
  },
  {
    name: 'Business',
    audience: 'For larger companies',
    price: { monthly: '$89', yearly: '$75' },
    period: 'per seat, per month',
    features: sampleFeatures,
    cta: { label: 'Start for Free', href: '#' },
  },
];
