/**
 * Home page copy, one object per section, in page order. src/pages/index.astro
 * spreads each object into its section: <HeroDashboard {...home.hero} />.
 */
import type { ComponentProps } from 'astro/types';
import type IconCards from '../sections/icon-cards/IconCards.astro';
import type JourneyBento from '../sections/journey-bento/JourneyBento.astro';
import type FeatureRows from '../sections/feature-rows/FeatureRows.astro';
import type PricingPlans from '../sections/pricing-plans/PricingPlans.astro';
import type ContactSplit from '../sections/contact-split/ContactSplit.astro';
import { contact as contactDetails } from '../data/site';
import { clientLogos, faq, plans, testimonials } from './shared';

export const home = {
  hero: {
    badge: { label: 'Version 2.0 is live. See what’s new!', href: '/blog' },
    title: ['Grow Your Business', 'with Peaky'],
    intro: 'Powering Your Growth with Modern Cloud Software Made for Scale, Speed, Clarity, and Steady Results.',
    primary: { label: 'Start Free Trial', href: '/pricing' },
    secondary: { label: 'Talk to Sales', href: '#contact' },
  },
  logos: {
    caption: 'Relied on by thousands of teams around the world',
    logos: clientLogos,
  },
  intro: {
    title: ['We Help Your', 'Business Move Faster'],
    intro: 'Our goal is to give people and teams the tools to do their most inventive work.',
    items: [
      {
        icon: 'flow',
        title: 'Simpler Workflows',
        text: 'Work Together Across Teams and Projects with Peaky’s Clear, Shared and Easy-to-Use Planning Tools',
      },
      {
        icon: 'shield',
        title: 'Strong Data Safety',
        text: 'Keep Your Private Records Safe with Modern Encryption and Layered Security Controls built in',
      },
    ],
  } satisfies ComponentProps<typeof IconCards>,
  journey: {
    title: 'Our Story and Purpose',
    intro: 'Discover Our Path, Our Values, and Our Promise to Deliver Dependable Software That Helps Your Business Grow',
    integration: {
      title: 'Quick Integration',
      text: 'Peaky’s Open Connection Options Keep Every Tool in Sync.',
      stat: '200%',
      statLabel: 'Quicker Setup',
      note: 'Our goal is to give people and teams the room to do more.',
    },
    infrastructure: {
      title: 'Elastic Infrastructure',
      text: 'Peaky’s Elastic Infrastructure Grows with Your Rising Demand and Daily Workloads.',
      stat: '120k+',
      trend: '9.2%',
      statLabel: 'Active users across the globe',
      items: [
        { icon: 'user', title: 'Flexible User Journeys', text: 'Built Around Real Needs' },
        { icon: 'pen', title: 'Round-the-Clock Help', text: 'A Real Person Ready to Help' },
      ],
    },
  } satisfies ComponentProps<typeof JourneyBento>,
  how: {
    title: 'How Peaky Works',
    intro: 'Built to Make Your Day Simpler and Get the Most from Every Peaky Feature and Report',
    rows: [
      {
        chart: 'bars',
        stat: { value: '25%', trend: '9.2%', label: 'Typical revenue uplift' },
        title: 'Quick and Simple Onboarding for All.',
        text: 'Explore Our Guided and Friendly Setup Flow, Designed to Get Your Team Live and Working Quickly and With Ease.',
        cta: { label: 'See Details', href: '/pricing' },
      },
      {
        chart: 'radar',
        title: 'A Smooth Fit with the Way You Work.',
        text: 'See How Peaky Connects with the Systems and Processes You Already Use, Keeping Disruption Low and Output High.',
        cta: { label: 'See Details', href: '/case-studies' },
      },
      {
        chart: 'lines',
        stat: { value: '120k+', trend: '9.2%', label: 'Active users across the globe' },
        title: 'Expert Help at Every Single Stage.',
        text: 'Enjoy a Hands-On Onboarding Experience with Peaky, Where Our Specialists Offer Tailored Guidance and Support.',
        cta: { label: 'See Details', href: '/blog' },
      },
    ],
  } satisfies ComponentProps<typeof FeatureRows>,
  pricing: {
    title: 'Pick Your Plan',
    intro: 'Made to Keep Things Simple and Give You Full Access to Peaky’s Latest Smart Finance Tools',
    ...plans,
  } satisfies ComponentProps<typeof PricingPlans>,
  testimonials,
  faq,
  contact: {
    id: 'contact',
    headingLevel: 'h2' as const,
    title: ['Get in Touch with', 'the Peaky Team'],
    intro:
      'Whether you have a question about our plans, need a hand with setup, or want to learn how Peaky can help your business grow, we’re always happy to help you.',
    infoTitle: 'Contact Details:',
    info: [
      { label: 'Email:', value: contactDetails.email, href: `mailto:${contactDetails.email}` },
      { label: 'Phone:', value: contactDetails.phone, href: `tel:${contactDetails.phone.replace(/[^\d+]/g, '')}` },
    ],
    form: {
      fields: [
        { name: 'firstName', label: 'First Name *', placeholder: 'Your first name', type: 'text', required: true, half: true },
        { name: 'lastName', label: 'Last Name *', placeholder: 'Your last name', type: 'text', required: true, half: true },
        { name: 'email', label: 'Email*', placeholder: 'you@example.com', type: 'email', required: true },
        { name: 'subject', label: 'Subject*', placeholder: 'What is it about?', type: 'text', required: true },
        { name: 'message', label: 'Your Message', placeholder: 'Write your message here', type: 'textarea' },
      ],
      submit: 'Send Message',
      success: 'Thanks! This demo form does not send anything yet. Connect it to your form service.',
    },
  } satisfies ComponentProps<typeof ContactSplit>,
};
