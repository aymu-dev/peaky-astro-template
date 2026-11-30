/**
 * Sample copy and item types for the case study grid. The client name and
 * every story are placeholders: pass your own `cases` from the page.
 */

export interface CaseItem {
  /** Last part of the case page URL (`hrefBase` + slug). */
  slug: string;
  /** Client name shown beside the mark. */
  client: string;
  title: string;
  subtitle: string;
  summary: string;
}

export const defaultTitle = 'Customer Stories';

export const defaultIntro =
  'See how teams of every size use the product to save time, cut costs and grow, told through real projects across many industries.';

export const defaultCta = 'Read Full Case Study';

export const defaultHrefBase = '/case-studies/';

export const defaultCases: CaseItem[] = [
  { slug: 'sample-retail', client: 'Northfield', title: 'Faster Weekly Reporting', subtitle: 'How a Retail Team Saved Ten Hours a Week', summary: 'A retail finance team replaced spreadsheets with live dashboards and now closes its weekly report in one afternoon.' },
  { slug: 'sample-logistics', client: 'Northfield', title: 'Clearer Cash Flow', subtitle: 'How a Logistics Firm Planned Ahead', summary: 'Forecasts built from live data helped a logistics firm plan its spending a full quarter ahead with confidence.' },
  { slug: 'sample-health', client: 'Northfield', title: 'Fewer Billing Errors', subtitle: 'How a Clinic Group Cleaned Up Its Invoices', summary: 'Automatic checks caught invoice mistakes before they went out, so the billing team spent less time on corrections.' },
  { slug: 'sample-software', client: 'Northfield', title: 'One Shared Budget', subtitle: 'How a Software Company Aligned Its Teams', summary: 'Every department now plans against the same numbers, which made budget reviews shorter and far less stressful.' },
];
