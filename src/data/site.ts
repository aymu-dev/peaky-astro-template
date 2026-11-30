/**
 * Site-wide settings: brand, navigation, menus, footer, contact and socials.
 * The layout, the SEO head, the header and the footer read them. Edit them
 * once here and every page follows.
 */

export interface Link {
  label: string;
  href: string;
}

/** One column of the header's "Explore" menu. */
export interface MenuGroup {
  title: string;
  links: Link[];
}

export const site = {
  name: 'Peaky',
  /** Short line used in the home page <title>; empty uses the name alone. */
  tagline: 'Finance software that grows with you',
  description:
    'Peaky is a cloud finance platform for growing teams: dashboards, budgets, reports and integrations in one calm, fast workspace.',
  /** BCP 47 language tag for <html lang> and og:locale. */
  locale: 'en',
  /** <meta name="theme-color">; keep it equal to --color-bg in src/styles/theme.css. */
  themeColor: '#05071a',
  /** Default social image (1200×630) in public/. null omits og:image. */
  ogImage: '/og-default.png' as string | null,
} as const;

/** Header: the links shown in the bar, the "Explore" menu and the call to action. */
export const header = {
  brand: site.name,
  homeHref: '/',
  menuLabel: 'Explore',
  menu: [
    {
      title: 'Product',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Features', href: '/#features' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Case Study Detail', href: '/case-studies/retail-sales-lift' },
        { label: 'Blog', href: '/blog' },
        { label: 'Blog Post', href: '/blog/ai-in-everyday-finance' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Contact', href: '/#contact' },
        { label: 'FAQ', href: '/#faq' },
        { label: '404 Page', href: '/404' },
      ],
    },
  ] satisfies MenuGroup[],
  links: [
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Talk to Us', href: '/#contact' },
  ] satisfies Link[],
  cta: { label: 'Start Your Free Trial', href: '/pricing' } satisfies Link,
};

export type SocialName = 'facebook' | 'instagram' | 'x' | 'linkedin';

/** Footer: tagline beside the logo, the two link rows, copyright and socials. */
export const footer = {
  brand: site.name,
  homeHref: '/',
  tagline: 'Tools that keep your numbers clear and your business moving',
  primaryLinks: [
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Talk to Us', href: '/#contact' },
  ] satisfies Link[],
  legalLinks: [
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/#faq' },
  ] satisfies Link[],
  copyright: ['Copyright © 2026 Peaky Labs.', 'Every Right Reserved'],
  socials: [
    { name: 'facebook', label: 'Peaky on Facebook', href: 'https://www.facebook.com/' },
    { name: 'instagram', label: 'Peaky on Instagram', href: 'https://www.instagram.com/' },
    { name: 'x', label: 'Peaky on X', href: 'https://x.com/' },
    { name: 'linkedin', label: 'Peaky on LinkedIn', href: 'https://www.linkedin.com/' },
  ] satisfies { name: SocialName; label: string; href: string }[],
};

/** Contact details used in the home page's contact section. Replace them with your own. */
export const contact = {
  email: 'hello@example.com',
  phone: '(555) 010-2040',
};
