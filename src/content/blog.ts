/**
 * Blog: the list page (featured story + filterable grid) and one page per post
 * (src/pages/blog/[slug].astro). Every post is sample content.
 */
import type { ComponentProps } from 'astro/types';
import type BlogFeatured from '../sections/blog-featured/BlogFeatured.astro';
import type BlogGrid from '../sections/blog-grid/BlogGrid.astro';
import type PostArticle from '../sections/post-article/PostArticle.astro';
import { image, photos, type ImageProp } from '../data/photos';

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  /** ISO date for <time datetime>. */
  isoDate: string;
  author: string;
  photo: ImageProp;
}

const date = 'Monday, March 2, 2026';
const isoDate = '2026-03-02';

export const categories = ['All Topics', 'Company', 'Guides', 'Insights', 'Business', 'Technology'];

export const featuredPost: Post = {
  slug: 'new-tools-for-finance-teams',
  title: 'New Tools and Upgrades to Support Modern Finance Teams',
  excerpt:
    'Peaky rolls out a major product update with new tools for deeper financial analysis, stronger security controls, and a cleaner, easier interface built around what finance teams need today.',
  category: 'Latest News',
  date,
  isoDate,
  author: 'Samuel Torres',
  photo: image(photos.laptopCall, 900, 680),
};

export const posts: Post[] = [
  {
    slug: 'ai-in-everyday-finance',
    title: 'The Future of Money: Putting AI to Work in Finance',
    excerpt: 'Look at how AI and machine learning are reshaping finance, from automated trading to advice tailored to each customer.',
    category: 'Insights',
    date,
    isoDate,
    author: 'Jonah Dale',
    photo: image(photos.phoneNeon, 900, 700),
  },
  {
    slug: 'cloud-finance-tools',
    title: 'Cloud Tools: A New Way to Run Company Finances',
    excerpt: 'See the real gains AI and machine learning bring to logistics, from smarter routes to live supply chain tracking.',
    category: 'Technology',
    date,
    isoDate,
    author: 'Derek Chang',
    photo: image(photos.keyboard, 900, 700),
  },
  {
    slug: 'better-customer-experience',
    title: 'Building a Better Customer Experience in Finance',
    excerpt: 'Dig into the growing role of AI and machine learning in marketing, from focused ads to customer behaviour insights.',
    category: 'Guides',
    date,
    isoDate,
    author: 'Ethan Hughes',
    photo: image(photos.deskPlant, 900, 700),
  },
  {
    slug: 'staying-compliant',
    title: 'Staying Compliant with Rules in the Finance Sector',
    excerpt: 'Learn the key part AI and machine learning play in security, from spotting threats to automatic protection tools.',
    category: 'Company',
    date,
    isoDate,
    author: 'Marcus Lane',
    photo: image(photos.deskDenim, 900, 700),
  },
  {
    slug: 'cloud-budgeting',
    title: 'Cloud Tools: Changing How Teams Plan Their Budgets',
    excerpt: 'Explore the big steps AI and machine learning bring to farming, from precise planting to better harvest forecasts.',
    category: 'Business',
    date,
    isoDate,
    author: 'Daniel Morgan',
    photo: image(photos.tableLaptop, 900, 700),
  },
  {
    slug: 'ai-and-forecasting',
    title: 'The Future of Money: How AI Improves Forecasting',
    excerpt: 'Read about the strong effect AI and machine learning have on property, from home valuations to tailored listings.',
    category: 'Business',
    date,
    isoDate,
    author: 'Samuel Torres',
    photo: image(photos.deskMonitor, 900, 700),
  },
];

export const blogPage = {
  hero: {
    headingLevel: 'h1',
    title: 'News and Stories',
    intro: 'Keep Up with the Newest Trends, Tips, and Industry Ideas from the Peaky Team',
    cta: 'Read the Full Story',
    hrefBase: '/blog/',
  } satisfies ComponentProps<typeof BlogFeatured>,
  grid: {
    title: 'Read Our Blog',
    intro: 'Keep Up with the Newest Trends, Tips, and Industry Ideas from the Peaky Team',
    cta: 'Read the Full Post',
    hrefBase: '/blog/',
  } satisfies ComponentProps<typeof BlogGrid>,
};

/** Rich-text blocks of a post body. */
export type PostBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'steps'; items: { title: string; text: string }[] };

/** The post body (sample content shared by every post) and the sidebar sign-up card. */
export const postArticle = {
  publishedLabel: 'Published on:',
  cover: image(photos.phoneGradient, 1200, 480),
  newsletter: {
    title: 'Get the Latest Ideas in Your Inbox!',
    text: 'The best finance and technology news, tips, and trends sent straight to your inbox.',
    placeholder: 'Your email address',
    button: 'Sign Me Up',
    success: 'Thanks! This demo form does not send anything yet.',
  },
  blocks: [
    { type: 'h2', text: 'Using Data Analytics for Better Financial Planning' },
    { type: 'h3', text: 'What Big Data Brings to Money Decisions' },
    { type: 'p', text: 'In the fast world of finance, staying ahead takes more than gut feeling and experience. It takes a clear, data-led approach. Big data analytics has become a turning point, helping finance teams make better informed, more accurate, and more strategic decisions. This post looks at how big data is changing finance and shows how you can use analytics to reach better financial results.' },
    { type: 'h2', text: 'What Big Data Means in Finance' },
    { type: 'p', text: 'Big data is the huge volume of structured and unstructured data created by payments, customer conversations, market moves, and many other sources. Read the right way, this data reveals trends, patterns, and odd events that can strongly shape financial decisions.' },
    { type: 'p', text: 'In the fast world of finance, staying ahead takes more than gut feeling and experience. It takes a clear, data-led approach. Big data analytics has become a turning point, helping finance teams make better informed, more accurate, and more strategic decisions. This post looks at how big data is changing finance and shows how you can use analytics to reach better financial results.' },
    { type: 'h2', text: 'Main Benefits of Big Data Analytics in Finance' },
    {
      type: 'steps',
      items: [
        { title: 'Better Risk Control:', text: 'By studying past data and live market conditions, finance teams can predict and reduce risk more accurately. Big data helps spot threats and weak points early, so teams can act ahead of time to protect their assets.' },
        { title: 'Clearer Customer Insight:', text: 'Finance teams can build a full picture of customer behaviour, preferences, and needs through data analytics. That insight leads to more personal services that raise satisfaction and loyalty.' },
        { title: 'Smarter Investment Plans:', text: 'Big data analytics supports sharper market forecasts and trend reading, which leads to wiser investment choices. Analysts can use data to find strong opportunities and improve portfolio results.' },
        { title: 'Fraud Detection and Prevention:', text: 'Modern analytics can catch unusual patterns and odd events that may point to fraud. By watching payments all the time, finance teams can respond quickly to fraud and protect both the business and its customers.' },
        { title: 'Operational Efficiency:', text: 'Data analytics simplifies operations by finding slow spots and areas to improve. Finance teams can tune processes, cut costs, and lift overall output with data-led insight.' },
      ],
    },
    { type: 'h2', text: 'Real-World Uses' },
    { type: 'p', text: 'Big data is the huge volume of structured and unstructured data created by payments, customer conversations, market moves, and many other sources. Read the right way, this data reveals trends, patterns, and odd events that can strongly shape financial decisions.' },
    { type: 'p', text: 'In the fast world of finance, staying ahead takes more than gut feeling and experience. It takes a clear, data-led approach. Big data analytics has become a turning point, helping finance teams make better informed, more accurate, and more strategic decisions. This post looks at how big data is changing finance and shows how you can use analytics to reach better financial results.' },
    { type: 'h2', text: 'Conclusion' },
    { type: 'p', text: 'Big data analytics is changing finance, opening new chances to manage risk, understand customers, and run leaner. By putting data to work, finance teams can make smarter, more strategic choices that drive success in a complex market. Start using big data today and reshape your financial planning for a real edge. For more ideas and expert advice on big data in finance, follow our blog and explore the analytics tools in Peaky.' },
  ] satisfies PostBlock[],
} satisfies ComponentProps<typeof PostArticle>;
