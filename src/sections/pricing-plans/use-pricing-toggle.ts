import { useEffect, type RefObject } from 'react';

/**
 * Wires the billing switch of the pricing section that contains `ref`:
 * a click on `[data-billing-switch]` flips `data-billing` on the section root
 * between "yearly" and "monthly" and updates the switch's `aria-checked`.
 * The markup styles both states with `group-data-[billing=…]/pricing:` variants
 * (knob position, label colours, which price is visible), so the hook only
 * changes attributes. Without JavaScript the server state (yearly) stays.
 */
export function usePricingToggle(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const toggle = root?.querySelector<HTMLButtonElement>('[data-billing-switch]');
    if (!root || !toggle) return;

    const onClick = () => {
      const yearly = root.dataset.billing !== 'yearly';
      root.dataset.billing = yearly ? 'yearly' : 'monthly';
      toggle.setAttribute('aria-checked', String(yearly));
    };
    toggle.addEventListener('click', onClick);
    return () => toggle.removeEventListener('click', onClick);
  }, [ref]);
}
