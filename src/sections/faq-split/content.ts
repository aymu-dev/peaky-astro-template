/**
 * Types and sample content for the faq-split section. Pass your own copy as
 * props from the page; these defaults only make <FaqSplit /> render a
 * complete section on its own.
 */

export interface FaqItem {
  /** The question, shown on the row button. */
  question: string;
  /** The answer, shown in the tinted box when the row is open. */
  answer: string;
}

/** A text link: label and address. */
export interface Link {
  label: string;
  href: string;
}

/** Heading on the left, one string per line (the lines join on small screens). */
export const defaultTitle: string[] = ['Common', 'Questions'];

export const defaultIntro = 'Still looking for an answer?';

export const defaultContact: Link = { label: 'Get in touch', href: '#contact' };

export const defaultItems: FaqItem[] = [
  {
    question: 'What does the product do?',
    answer: 'It brings the tools your team uses every day into one shared workspace, so routine work is simpler, teamwork is easier and output stays high.',
  },
  {
    question: 'Which tools are included?',
    answer: 'Dashboards, planning, reports and account syncing, each built to cut busywork and help teams work together.',
  },
  {
    question: 'What are the main features?',
    answer: 'Live dashboards, planners, scheduled reports and secure connections, all designed to speed up routine tasks and keep teams aligned.',
  },
  {
    question: 'How does it help my business?',
    answer: 'It replaces scattered spreadsheets with one clear view, so your team spends less time collecting numbers and more time acting on them.',
  },
  {
    question: 'Does it suit teams of any size?',
    answer: 'Yes. Small teams start free and add seats as they grow; larger companies use roles, approvals and audit logs.',
  },
];
