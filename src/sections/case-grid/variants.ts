/**
 * The two layouts of the case grid, as complete literal class strings so
 * Tailwind sees every class.
 *
 * center: the list page. A centred 72px page heading and intro, 72px above the grid.
 * left:   below an article ("More case studies"). A left-aligned 40px heading, 60px above the grid.
 */
export type Align = 'center' | 'left';

export const alignStyles: Record<Align, { section: string; head: string; title: string; grid: string }> = {
  center: {
    section: 'pt-11 lg:pt-10',
    head: 'mx-auto max-w-[47.25rem] text-center',
    title: 'text-[2.25rem] leading-[2.5875rem] tracking-[-0.1875rem] md:text-[3.5rem] md:leading-[1.15] lg:text-[4.5rem] lg:leading-[5.175rem]',
    grid: 'mt-9 lg:mt-[4.5rem]',
  },
  left: {
    section: 'pt-[3.125rem]',
    head: 'text-left',
    title: 'text-[2rem] leading-[3rem] tracking-[-0.0625rem] md:text-[2.5rem] md:leading-[3.5rem]',
    grid: 'mt-9 lg:mt-15',
  },
};
