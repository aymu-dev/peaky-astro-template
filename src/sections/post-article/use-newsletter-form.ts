import { useEffect, type RefObject } from 'react';

/**
 * Demo behaviour for the sign-up form in the section that contains `ref` (its
 * `[data-section]` root): on submit (after the browser's own email check) it
 * sends nothing, clears the field and shows the form's success note in the
 * live region `[data-form-status]` (its text comes from `data-success` on the
 * form). Replace this hook with a call to your mailing list provider.
 */
export function useNewsletterForm(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const form = root?.querySelector<HTMLFormElement>('form[data-newsletter]');
    const status = root?.querySelector<HTMLElement>('[data-form-status]');
    if (!form || !status) return;

    const onSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      form.reset();
      status.textContent = form.dataset.success ?? '';
    };
    form.addEventListener('submit', onSubmit);
    return () => form.removeEventListener('submit', onSubmit);
  }, [ref]);
}
