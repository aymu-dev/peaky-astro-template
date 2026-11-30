/** Types and sample content for the centred hero. Pass your own from the page. */

export interface Link {
  label: string;
  href: string;
}

export const sample = {
  badge: { label: 'Version 2.0 is out. Read the notes!', href: '#' } as Link | null,
  title: ['Run Your Finances', 'with Northpeak'],
  intro: 'One calm workspace for budgets, reports and cash flow, built to grow with your team from day one.',
  primary: { label: 'Start Free Trial', href: '#' } as Link | null,
  secondary: { label: 'Book a Demo', href: '#' } as Link | null,
};

/** How far the dashboard rises during the entrance (the original rises 150px). */
export const dashboardRise =
  'data-[enter=hidden]:translate-y-[9.375rem] data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_1s_cubic-bezier(0.22,1,0.36,1)_0.35s,translate_1.2s_cubic-bezier(0.22,1,0.36,1)_0.35s]';
