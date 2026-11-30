# Licences

## Template source

The Peaky template source (Astro components, sections, styles, scripts,
SVG illustrations, icons and placeholder content) is original work, released under the MIT License (see LICENSE).

All imagery is original SVG or CSS in this repository unless it is listed
below. No image is loaded from another site, except free Unsplash photos
hotlinked from `images.unsplash.com` when they are listed below with their
credits file. Sample names, logos, quotes and figures are fictional
placeholders.

## Fonts

Fonts are installed from npm and bundled into the build; no font is loaded
from a third-party CDN at runtime.

| Font | npm package | Version | Licence (SPDX) | Copyright / source |
| --- | --- | --- | --- | --- |
| Sora | `@fontsource-variable/sora` | 5.3.0 | OFL-1.1 | Sora Project Authors (Google Fonts) |

## Third-party images, icons and other assets

| Asset | Path | Licence (SPDX) | Source |
| --- | --- | --- | --- |
| Dashboard mockup | `src/sections/hero-dashboard/assets/dashboard.png` | Same as template | Original, rendered from our own HTML |
| People and office photos | hotlinked from `images.unsplash.com` (ids in `src/data/photos.ts`) | Unsplash License | Credited one by one in [PHOTO-CREDITS.md](PHOTO-CREDITS.md) |

## Build tooling

React and React DOM (MIT) and `@astrojs/react` (MIT) run the interactive islands. Astro (MIT), Tailwind CSS and `@tailwindcss/vite` (MIT), `@astrojs/check`
(MIT) and TypeScript (Apache-2.0) are development and build dependencies
installed from npm under their own licences.
