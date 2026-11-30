/**
 * Sample copy and types for the blog post article. Pass your own post,
 * cover, sign-up copy and body blocks from the page.
 */

export interface ImageProp {
  src: string;
  alt: string;
}

export interface PostMeta {
  title: string;
  /** Green tag above the title. */
  category: string;
  /** Date as shown. */
  date: string;
  /** ISO date for <time datetime>. */
  isoDate: string;
  author: string;
}

/** One rich-text block of the post body. */
export type PostBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'steps'; items: { title: string; text: string }[] };

/** Copy of the sticky sign-up card (a demo form: it shows `success` instead of sending). */
export interface Newsletter {
  title: string;
  text: string;
  placeholder: string;
  button: string;
  success: string;
}

export const defaultPost: PostMeta = {
  title: 'How Clear Numbers Help Teams Decide Faster',
  category: 'Guides',
  date: 'Monday, March 2, 2026',
  isoDate: '2026-03-02',
  author: 'Sample Author',
};

export const defaultPublishedLabel = 'Published on:';

export const defaultByLabel = 'By';

export const defaultNewsletter: Newsletter = {
  title: 'Get New Posts by Email',
  text: 'One short email when a new guide or story goes live. No spam.',
  placeholder: 'Your email address',
  button: 'Subscribe',
  success: 'Thanks! This demo form does not send anything yet.',
};

export const defaultBlocks: PostBlock[] = [
  { type: 'h2', text: 'Start with the Question' },
  { type: 'h3', text: 'Why the first step matters' },
  { type: 'p', text: 'Open the post with the problem your reader has and the answer they will leave with. Keep it to a few sentences.' },
  { type: 'h2', text: 'Three Things to Try' },
  {
    type: 'steps',
    items: [
      { title: 'Agree on one source:', text: 'Pick the report everyone works from, so meetings start from the same numbers.' },
      { title: 'Review weekly:', text: 'A short weekly look catches problems while they are still small.' },
      { title: 'Share the view:', text: 'Give every team lead access to the same live view instead of exported files.' },
    ],
  },
  { type: 'h2', text: 'Conclusion' },
  { type: 'p', text: 'Close with the one idea a reader should remember and where to go next.' },
];
