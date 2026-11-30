import { useRef } from 'react';
import { useNewsletterForm } from './use-newsletter-form';

/**
 * Wires the demo sign-up form of the post article (see use-newsletter-form.ts).
 * It renders only a hidden marker: the form stays server-rendered Astro
 * markup, and the hook finds the section root from the marker.
 */
export default function NewsletterForm() {
  const ref = useRef<HTMLSpanElement>(null);
  useNewsletterForm(ref);
  return <span ref={ref} hidden data-form-anchor="" />;
}
