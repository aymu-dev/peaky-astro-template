/**
 * Sample copy for the not-found section. Replace it through the section's
 * props; these defaults only make <NotFound /> render a complete section on
 * its own.
 */

export const defaultTitle = 'Page Not Found.';

export const defaultIntro =
  'The page you were looking for is not here. It may have been moved or renamed, or the address may have a typo. Start again from the home page.';

/** The button under the text; null hides it. */
export const defaultCta: { label: string; href: string } | null = { label: 'Back to Home', href: '/' };
