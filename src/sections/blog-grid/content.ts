/**
 * Sample copy and the post type for the blog grid. Pass your own posts (with
 * photos) from the page; without a photo a card shows a neutral slot.
 */

export interface ImageProp {
  src: string;
  alt: string;
}

export interface PostItem {
  /** Last part of the post URL (`hrefBase` + slug). */
  slug: string;
  title: string;
  excerpt: string;
  /** Green tag on the photo; also what the filter pills match. */
  category: string;
  /** Date as shown. */
  date: string;
  /** ISO date for <time datetime>. */
  isoDate: string;
  photo?: ImageProp;
}

export const defaultTitle = 'From the Blog';

export const defaultIntro = 'Guides, product notes and ideas for teams that want clearer numbers.';

/** The first category shows every post. */
export const defaultCategories = ['All Topics', 'Guides', 'Product', 'Insights'];

export const defaultCta = 'Read the Full Post';

export const defaultHrefBase = '/blog/';

const date = 'Monday, March 2, 2026';
const isoDate = '2026-03-02';

export const defaultPosts: PostItem[] = [
  { slug: 'sample-guide', title: 'Five Habits of Teams That Close the Month Fast', excerpt: 'Small changes to how you collect and check numbers that add up to days saved every month.', category: 'Guides', date, isoDate },
  { slug: 'sample-product', title: 'What Is New in the Reporting Workspace', excerpt: 'A quick tour of the new filters, shared views and exports in this month’s release.', category: 'Product', date, isoDate },
  { slug: 'sample-insight', title: 'Why Live Data Beats the Weekly Spreadsheet', excerpt: 'How teams that plan from live numbers spot problems earlier and argue less about the figures.', category: 'Insights', date, isoDate },
  { slug: 'sample-guide-2', title: 'A Simple Budget Review in One Afternoon', excerpt: 'A step-by-step way to review spending with every team lead without a week of meetings.', category: 'Guides', date, isoDate },
];
