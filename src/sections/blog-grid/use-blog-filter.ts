import { useEffect, type RefObject } from 'react';

/**
 * Category filter for the blog grid that contains `ref` (its `[data-section]`
 * root). The pills are server-rendered `button[data-filter]` (an empty value
 * means "all"); each card is an `li[data-category]`.
 * - Clicking a pill sets `aria-pressed` on it (and clears the others), and
 *   sets `data-filtered="out"` on every card of another category, which the
 *   markup hides with `data-[filtered=out]:hidden`.
 * - The live region `[data-filter-status]` announces how many posts show.
 * Without JavaScript nothing is filtered: every post shows.
 */
export function useBlogFilter(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root) return;
    const pills = [...root.querySelectorAll<HTMLButtonElement>('button[data-filter]')];
    const cards = [...root.querySelectorAll<HTMLElement>('li[data-category]')];
    const status = root.querySelector<HTMLElement>('[data-filter-status]');

    const apply = (filter: string) => {
      for (const pill of pills) pill.setAttribute('aria-pressed', String(pill.dataset.filter === filter));
      let shown = 0;
      for (const card of cards) {
        const match = !filter || card.dataset.category === filter;
        if (match) {
          delete card.dataset.filtered;
          shown += 1;
        } else {
          card.dataset.filtered = 'out';
        }
      }
      if (status) status.textContent = `${shown} ${shown === 1 ? 'post' : 'posts'} shown`;
    };

    const handlers = pills.map((pill) => {
      const onClick = () => apply(pill.dataset.filter ?? '');
      pill.addEventListener('click', onClick);
      return () => pill.removeEventListener('click', onClick);
    });
    return () => {
      for (const remove of handlers) remove();
    };
  }, [ref]);
}
