/**
 * Vertical rhythm of the article body, measured at 1440 and
 * 390: the space above each block depends on the block before it. Every value
 * is a complete literal class so Tailwind sees it.
 */
import type { CaseBlock } from './content';

type Kind = CaseBlock['type'];

/** 48px above headings, lists and images; 20px from a heading to its text; one empty line (27.2px) between paragraphs. */
const SPACE = {
  section: 'mt-12',
  afterHeading: 'mt-5',
  paragraph: 'mt-[1.7rem]',
  /** First block under the cover photo: 30px below 768px, 60px from 768px. */
  first: 'mt-[1.875rem] md:mt-15',
} as const;

/** The top margin class for a block, given the kind of the block before it (undefined for the first one). */
export function blockGap(previous: Kind | undefined, current: Kind): string {
  if (!previous) return SPACE.first;
  if (current === 'p' && (previous === 'h2' || previous === 'h3')) return SPACE.afterHeading;
  if (current === 'p' && previous === 'p') return SPACE.paragraph;
  return SPACE.section;
}
