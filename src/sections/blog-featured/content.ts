/**
 * Sample copy and the post type for the featured story. Pass your own post
 * (with a photo) from the page; without a photo the card shows a neutral slot.
 */

export interface ImageProp {
  src: string;
  alt: string;
}

export interface FeaturedPost {
  /** Last part of the post URL (`hrefBase` + slug). */
  slug: string;
  title: string;
  excerpt: string;
  /** Green tag on the photo ("Latest News"). */
  category: string;
  /** Date as shown. */
  date: string;
  /** ISO date for <time datetime>. */
  isoDate: string;
  photo?: ImageProp;
}

export const defaultTitle = 'News and Stories';

export const defaultIntro = 'Product news, practical guides and ideas from the team, in one place.';

export const defaultCta = 'Read the Full Story';

export const defaultHrefBase = '/blog/';

export const defaultPost: FeaturedPost = {
  slug: 'sample-post',
  title: 'A Bigger Update for Teams That Run on Numbers',
  excerpt:
    'This release adds deeper reporting, stronger access controls and a cleaner workspace, shaped by what customers asked for most over the past year.',
  category: 'Latest News',
  date: 'Monday, March 2, 2026',
  isoDate: '2026-03-02',
};
