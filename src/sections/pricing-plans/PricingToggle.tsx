import { useRef } from 'react';
import { usePricingToggle } from './use-pricing-toggle';

/**
 * Headless island for the billing switch (see use-pricing-toggle.ts). The
 * switch, labels and both prices are server-rendered Astro markup; this
 * renders only a hidden marker the hook starts from.
 */
export default function PricingToggle() {
  const ref = useRef<HTMLSpanElement>(null);
  usePricingToggle(ref);
  return <span ref={ref} hidden data-pricing-anchor="" />;
}
