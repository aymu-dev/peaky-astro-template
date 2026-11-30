/** Pricing page copy, one object per section, in page order. */
import type { ComponentProps } from 'astro/types';
import type PricingCompare from '../sections/pricing-compare/PricingCompare.astro';
import type PricingPlans from '../sections/pricing-plans/PricingPlans.astro';
import { faq, plans } from './shared';

export const pricing = {
  plans: {
    headingLevel: 'h1' as const,
    title: 'Plans and Pricing',
    intro: 'Work Smoothly Across Teams and Projects with Peaky’s Complete and Simple-to-Use Shared Finance Workspace',
    ...plans,
  } satisfies ComponentProps<typeof PricingPlans>,
  compare: {
    title: 'Find the plan that fits you best',
    intro: 'Built to Make Your Day Simpler and Get the Most from Every Peaky Feature',
    featuresLabel: 'What’s included',
    plans: [
      { name: 'Starter', audience: 'For small teams', currency: '$', price: '49', period: 'per month', cta: { label: 'Choose Plan', href: '/#contact' } },
      { name: 'Growth', audience: 'For small teams', currency: '$', price: '99', period: 'per month', cta: { label: 'Choose Plan', href: '/#contact' }, featured: true },
      { name: 'Scale', audience: 'For small teams', currency: '$', price: '59', period: 'per month', cta: { label: 'Choose Plan', href: '/#contact' } },
    ],
    rows: [
      { label: 'Full Overview Dashboard', values: [true, true, true] },
      { label: 'Simple Budget Planner', values: [true, true, true] },
      { label: 'Monthly Finance Reports', values: [true, true, true] },
      { label: '3 Linked Bank Accounts', values: [true, true, true] },
      { label: 'Email Help Desk', values: [true, true, true] },
    ],
  } satisfies ComponentProps<typeof PricingCompare>,
  faq,
};
