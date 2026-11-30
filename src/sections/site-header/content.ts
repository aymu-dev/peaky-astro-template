/** Types and sample content for the header. Pass your own from the page (src/data/site.ts). */

export interface Link {
  label: string;
  href: string;
}

/** One column of the "Explore" menu. */
export interface MenuGroup {
  title: string;
  links: Link[];
}

export const sampleMenu: MenuGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const sampleLinks: Link[] = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];

export const sampleCta: Link = { label: 'Start Free Trial', href: '/pricing' };
