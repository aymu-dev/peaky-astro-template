import { useEffect, type RefObject } from 'react';

/**
 * Demo form for the section that contains `ref`: on submit it checks the
 * fields with the browser's own validation (required, email format) and,
 * when they pass, writes the `[data-form-success]` live region's
 * `data-message` into it (screen readers announce it) and clears the form.
 * Nothing is sent anywhere: connect the form to your own form service
 * (set its `action`, or post the FormData here) to make it real.
 */
export function useFormHandler(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const form = root?.querySelector<HTMLFormElement>('form[data-demo-form]');
    if (!form) return;
    const note = form.querySelector<HTMLElement>('[data-form-success]');
    // The island validates on submit, so the browser's own bubbles show only then.
    form.noValidate = true;
    const onSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        if (note) note.textContent = '';
        form.reportValidity();
        return;
      }
      form.reset();
      if (note) note.textContent = note.dataset.message ?? '';
    };
    const onInput = () => {
      if (note) note.textContent = '';
    };
    form.addEventListener('submit', onSubmit);
    form.addEventListener('input', onInput);
    return () => {
      form.removeEventListener('submit', onSubmit);
      form.removeEventListener('input', onInput);
    };
  }, [ref]);
}
