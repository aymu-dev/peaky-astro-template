/**
 * Sample copy and block types for the case study article. Pass your own
 * title, intro, client, cover and blocks from the page.
 */

export interface ImageProp {
  src: string;
  alt: string;
}

/** One rich-text block of the article body. An image block without `image` renders a neutral photo slot. */
export type CaseBlock =
  | { type: 'h2' | 'h3' | 'lead' | 'p'; text: string }
  | { type: 'list'; items: { lead: string; text: string }[] }
  | { type: 'image'; image?: ImageProp };

export const defaultTitle = 'How a Retail Team Grew Sales';

export const defaultIntro = 'A short summary of the customer story: who the client is, what they set out to do and what changed.';

export const defaultClient = 'Northfield';

export const defaultBlocks: CaseBlock[] = [
  { type: 'p', text: 'Open with the context of the story: the market the client works in, the size of the team and why the project mattered to them at that moment.' },
  { type: 'h2', text: 'The Challenge' },
  { type: 'h3', text: 'What stood in the way' },
  { type: 'p', text: 'Describe the problem in the client’s own terms: slow reports, scattered data or rising costs, and what it was costing them each month.' },
  { type: 'h2', text: 'Our Approach' },
  { type: 'p', text: 'Explain what you set up, how long it took and who was involved, so a reader in the same position can picture the work.' },
  { type: 'image' },
  { type: 'h2', text: 'Results' },
  { type: 'lead', text: 'Within a few months the team saw clear gains:' },
  {
    type: 'list',
    items: [
      { lead: 'Faster reporting:', text: 'the weekly report now takes an afternoon instead of two days.' },
      { lead: 'Lower costs:', text: 'fewer manual steps freed the team for planning work.' },
    ],
  },
  { type: 'h2', text: 'Conclusion' },
  { type: 'p', text: 'Close with what the client plans next and one sentence a reader can take away.' },
];
