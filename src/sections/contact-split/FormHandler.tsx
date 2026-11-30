import { useRef } from 'react';
import { useFormHandler } from './use-form-handler';

/**
 * Runs the demo form (see use-form-handler.ts). It renders only a hidden
 * marker: the form itself stays server-rendered Astro markup.
 */
export default function FormHandler() {
  const ref = useRef<HTMLSpanElement>(null);
  useFormHandler(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
