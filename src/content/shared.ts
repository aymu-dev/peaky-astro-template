/**
 * Copy shared by several pages: the FAQ, the testimonials, the pricing plans
 * and the logo rows. Each page file in src/content/ imports what it needs, so
 * a change here shows up everywhere the block is used.
 *
 * Every name, company and quote is sample content. Replace it with your own.
 */
import type { ComponentProps } from 'astro/types';
import { image, photos } from '../data/photos';
import type FaqSplit from '../sections/faq-split/FaqSplit.astro';
import type TestimonialGrid from '../sections/testimonial-grid/TestimonialGrid.astro';

export const faq = {
  title: ['Frequent', 'Questions'],
  intro: 'Can’t find the answer you need?',
  contact: { label: 'Talk to us', href: '/#contact' },
  items: [
    {
      question: 'What is Peaky?',
      answer:
        'Peaky is a cloud platform that brings a set of finance and operations tools into one shared workspace, built to simplify daily work, improve teamwork, and keep output high.',
    },
    {
      question: 'What tools does Peaky include?',
      answer:
        'Peaky includes dashboards, budget planning, reporting and account syncing in one workspace, each made to cut busywork, help teams work together, and lift efficiency.',
    },
    {
      question: 'What are the main features of Peaky?',
      answer:
        'Peaky gives you live dashboards, budget planners, scheduled reports and secure account links, all designed to speed up routine tasks and keep every team aligned.',
    },
    {
      question: 'How can Peaky help my business?',
      answer:
        'Peaky replaces scattered spreadsheets with one clear view of your money, so your team spends less time collecting numbers and more time acting on them.',
    },
    {
      question: 'Does Peaky work for teams of any size?',
      answer:
        'Yes. Small teams start on the free plan and add seats as they grow, while larger companies use roles, approvals and audit logs to keep every department in step.',
    },
  ],
} satisfies ComponentProps<typeof FaqSplit>;

export const testimonials = {
  title: 'Loved by 14,000+ users',
  intro: 'Real Stories of Progress and Change from Teams Who Run Their Daily Work on Peaky’s Platform',
  items: [
    {
      quote:
        '“Peaky changed how our whole business runs. The clean platform and helpful support team let us tidy up our operations and spend our time on the work that matters most. Easy to recommend!”',
      name: 'Samuel Torres',
      role: 'Creative Director',
      photo: image(photos.samuel, 96, 96),
    },
    {
      quote:
        '“I can’t praise Peaky enough, and their support team always answers fast. They helped us work better across our teams and reach our business goals sooner than we ever thought we could.”',
      name: 'Ethan Hughes',
      role: 'Art Director',
      photo: image(photos.ethan, 96, 96),
    },
    {
      quote:
        '“Moving to Peaky was one of the best calls we have made. The platform put all of our data in one place and smoothed out our processes, saving us hours and money. And their support team helps us whenever we ask.”',
      name: 'Jonah Dale',
      role: 'Researcher',
      photo: image(photos.jonah, 96, 96),
    },
    {
      quote:
        '“We tried other tools first, but none came close to Peaky. The platform is simple, dependable, and full of features that helped us raise output and efficiency across our whole company.”',
      name: 'Daniel Morgan',
      role: 'Engineer',
      photo: image(photos.daniel, 96, 96),
    },
    {
      quote:
        '“We have used Peaky for a few months now, and the results already speak for themselves. It has helped us automate dull, repeated tasks, tidy our workflows, and talk to each other better.”',
      name: 'Marcus Lane',
      role: 'Analyst',
      photo: image(photos.marcus, 96, 96),
    },
    {
      quote:
        '“Peaky has been central to reaching our business goals. The platform is easy to learn, and their support team is always ready to help the moment we need them. A partner we trust with Peaky.”',
      name: 'Derek Chang',
      role: 'Programmer',
      photo: image(photos.derek, 96, 96),
    },
  ],
} satisfies ComponentProps<typeof TestimonialGrid>;

/** Plan names, the per-period prices and the features every card lists. */
export const plans = {
  toggle: { monthly: 'Monthly', yearly: 'Yearly' },
  items: [
    {
      name: 'Starter',
      audience: 'For solo founders',
      price: { monthly: '$29', yearly: '$19' },
      period: 'per seat, per month',
      features: ['Full Overview Dashboard', 'Simple Budget Planner', 'Monthly Finance Reports', '3 Linked Bank Accounts', 'Email Help Desk'],
      cta: { label: 'Start for Free', href: '/#contact' },
    },
    {
      name: 'Growth',
      badge: 'Top pick',
      audience: 'For solo founders',
      price: { monthly: '$49', yearly: '$39' },
      period: 'per seat, per month',
      features: ['Full Overview Dashboard', 'Simple Budget Planner', 'Monthly Finance Reports', '3 Linked Bank Accounts', 'Email Help Desk'],
      cta: { label: 'Start for Free', href: '/#contact' },
      featured: true,
    },
    {
      name: 'Scale',
      audience: 'For solo founders',
      price: { monthly: '$119', yearly: '$99' },
      period: 'per seat, per month',
      features: ['Full Overview Dashboard', 'Simple Budget Planner', 'Monthly Finance Reports', '3 Linked Bank Accounts', 'Email Help Desk'],
      cta: { label: 'Start for Free', href: '/#contact' },
    },
  ],
};

/** Invented client names for the logo rows; the marks are drawn in the logo-marquee section. */
export const clientLogos = ['Voltly', 'Nodal Labs', 'Crafto', 'Beatline', 'glimmr'];
export const partnerLogos = [
  { name: 'Arcshift', mark: 'bolt' as const },
  { name: 'Cubebox', mark: 'cube' as const },
  { name: 'Quillpath', mark: 'stripes' as const },
  { name: 'Orbitra', mark: 'ring' as const },
  { name: 'Hexabank', mark: 'hex' as const },
  { name: 'Starloom', mark: 'burst' as const },
];
