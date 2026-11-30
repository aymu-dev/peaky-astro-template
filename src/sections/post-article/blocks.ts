/**
 * Vertical rhythm of the post body, measured at 1440 and 390:
 * the space above each block depends on the block before it. Every value is a
 * complete literal class so Tailwind sees it.
 */
import type { PostBlock } from './content';

type Kind = PostBlock['type'];

const SPACE = {
  /** 48px above an h2 and above a list. */
  section: 'mt-12',
  /** 33px from an h2 to its h3. */
  subheading: 'mt-[2.0625rem]',
  /** 20px from a heading to its text. */
  afterHeading: 'mt-5',
  /** One empty line (27.2px) between paragraphs. */
  paragraph: 'mt-[1.7rem]',
} as const;

/** The top margin class for a block, given the kind of the block before it (undefined for the first one). */
export function blockGap(previous: Kind | undefined, current: Kind): string {
  if (!previous) return 'mt-0';
  if (current === 'h3' && previous === 'h2') return SPACE.subheading;
  if (current === 'p' && (previous === 'h2' || previous === 'h3')) return SPACE.afterHeading;
  if (current === 'p' && previous === 'p') return SPACE.paragraph;
  return SPACE.section;
}
