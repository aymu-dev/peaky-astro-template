import { useRef } from 'react';
import { useBlogFilter } from './use-blog-filter';

/**
 * Wires the category pills of the blog grid (see use-blog-filter.ts). It
 * renders only a hidden marker: the pills and cards stay server-rendered
 * Astro markup, and the hook finds the section root from the marker.
 */
export default function BlogFilter() {
  const ref = useRef<HTMLSpanElement>(null);
  useBlogFilter(ref);
  return <span ref={ref} hidden data-filter-anchor="" />;
}
