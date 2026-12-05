# Peaky: Astro template

**[Live demo](https://peaky.aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=peaky)** · [Template page](https://aymu.dev/templates/peaky?utm_source=github&utm_medium=readme&utm_campaign=peaky) · [More Astro templates on Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=peaky)

Peaky is a dark, multi-page website template for SaaS and finance software, built with Astro 7,
Tailwind CSS v4 and small React islands: light headlines on deep navy, rounded cards, an original
product dashboard, chart rows, pricing with a monthly/yearly switch, a contact form, case studies
and a blog. Every section can also be installed on its own.

- Astro 7.4.13 with static output and TypeScript strict
- Tailwind CSS v4 through `@tailwindcss/vite`; design tokens in `src/styles/theme.css`
- React 19 islands (`@astrojs/react`) for the menu, drawer, toggles, accordions, filters, forms and scroll motion
- Pages built from self-contained sections in `src/sections/`
- No external scripts, fonts or CDNs at runtime (photos hotlinked from `images.unsplash.com` are
  the only remote files)

## Requirements

- Node.js >=22.23.4
- pnpm 11 (`packageManager` is pinned to `pnpm@11.22.0`; run `corepack enable` once)

This folder is its own pnpm root (it has its own `pnpm-workspace.yaml`), so it installs and builds
on its own, also inside another repository.

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server at http://localhost:4321 |
| `pnpm check` | Type-check `.astro`, `.ts` and `.tsx` files (`astro check`) |
| `pnpm build` | `astro check`, then build the static site into `dist/` |
| `pnpm build:only` | Build without the type check |
| `pnpm preview` | Serve the built `dist/` locally |

## Pages

| Route | File |
| --- | --- |
| `/` | `src/pages/index.astro` (landing page, contact form at `#contact`) |
| `/pricing` | `src/pages/pricing.astro` |
| `/case-studies`, `/case-studies/<slug>` | `src/pages/case-studies/` (one page per case in `src/content/cases.ts`) |
| `/blog`, `/blog/<slug>` | `src/pages/blog/` (one page per post in `src/content/blog.ts`) |
| 404 | `src/pages/404.astro` |

## Structure

```
astro.config.mjs        site URL, static output, Tailwind plugin, React integration
public/                 favicon.svg, og-default.png and other files served as-is
src/data/site.ts        brand, SEO defaults, header menu, footer links, contact, socials
src/data/photos.ts      photo ids and alt text
src/content/*.ts        all copy, one file per page (one object per section) plus shared.ts
src/styles/theme.css    design tokens (colours, fonts, radii) as Tailwind theme variables
src/styles/global.css   Tailwind, the Sora font, the tokens and a small base layer
src/layouts/            BaseLayout.astro (document shell) and PageLayout.astro (header + footer)
src/components/         SeoHead.astro (title, description, canonical, Open Graph, JSON-LD)
src/sections/<name>/    reusable page sections, one folder each
src/pages/              one file per route; pages compose sections and pass props
```

## Customize your site

| To change… | Edit |
| --- | --- |
| Brand name, header menu, bar links, call to action, footer links, socials, contact details | `src/data/site.ts` |
| The text of a page (one object per section, in page order) | `src/content/<page>.ts` |
| FAQ, testimonials, pricing plans, logo rows (shared by several pages) | `src/content/shared.ts` |
| Blog posts and case studies (each item becomes a page) | `src/content/blog.ts`, `src/content/cases.ts` |
| Photos (Unsplash ids and alt text) | `src/data/photos.ts` (credits in `PHOTO-CREDITS.md`) |
| Colours, fonts, radii | `src/styles/theme.css` |
| Order of the sections on a page | the page file in `src/pages/` |
| The logo mark | `Logo.astro` in `site-header/` and `site-footer/` |
| The dashboard mockup | `src/sections/hero-dashboard/assets/dashboard.png` |
| Animations | the island files (`*.tsx`, `use-*.ts`, `reveal.ts`) in each section folder |

The content files are type-checked against each section's props (`satisfies ComponentProps<…>`),
so `pnpm check` tells you when a field is misspelled or has the wrong shape.

Everything on the pages is sample content: the figures, plan prices, testimonials and names, the
client and case-study brands (all invented), the blog posts and `hello@example.com`. Replace them with your own. The contact and newsletter
forms are demos: they check the fields and show a note; connect them to your form service.

### Photos

People and office photos are free Unsplash photos, hotlinked from `images.unsplash.com` and
credited in `PHOTO-CREDITS.md`. The people shown are not the people named beside them. Replace a
photo by changing its id in `src/data/photos.ts`, or pass any image URL or a file in `public/` to
the section. Without a photo, a section shows a neutral photo slot.

### How a section folder is organised

```
src/sections/pricing-plans/
  PricingPlans.astro    the section: props and layout
  content.ts            sample copy and the item types
  PricingToggle.tsx     React island (with use-pricing-toggle.ts) for the monthly/yearly switch
  SectionMotion.tsx     scroll motion island (motion kit: use-section-motion.ts, reveal.ts)
  section.json          the section manifest
```

Each folder only imports its own files, so you can copy it into another Astro + Tailwind CSS v4
project (with `@astrojs/react` when it has an island) and use it on its own.

### Motion

On load the hero copy fades up line by line and the dashboard rises into place; as you scroll,
headings and cards fade up from 50px, charts draw themselves in, and the prices cross-fade when you
switch between monthly and yearly. The Explore menu grows out of its button, the mobile drawer
slides in from the right, FAQ answers and drawer groups open with a height animation and the
pricing switch slides. With `prefers-reduced-motion: reduce`, or without JavaScript, everything
shows in its final place.

## Sections

Each folder in `src/sections/` is one section. Sections:

- take all copy, links and images as props, each with a sample default, so `<HeroDashboard />`
  renders a complete section. Photo props have no default: without a photo a section shows a
  neutral photo slot, and it never loads a remote image by itself;
- import only files from their own folder;
- read colours, fonts and radii from CSS custom properties with built-in fallbacks
  (`bg-(--color-accent,#3a6ef2)`), so they look right without this template's tokens and adopt
  yours if you define the same names;
- use Tailwind utility classes only, and never restyle the rest of the page;
- work without JavaScript, are keyboard operable and respect `prefers-reduced-motion`.

## Add one section to another project

Every section in Peaky is also its own product on Aymu. If you only want the pricing table or the hero in a
site you already have, your AI coding tool can add it for you. Connect the [Aymu MCP server](https://aymu.dev/mcp?utm_source=github&utm_medium=readme&utm_campaign=peaky&utm_content=mcp)
(it signs you in through your browser, no API key) or run:

```bash
npx aymu add section <section id>
```

Browse [Peaky's sections on aymu.dev](https://aymu.dev/library/sections?template=peaky&utm_source=github&utm_medium=readme&utm_campaign=peaky&utm_content=sections). Sign in with a free
account and each section's page gives you its install command and a ready prompt. You see the planned file
changes before anything is written.

## Fonts

Sora (`@fontsource-variable/sora`, OFL-1.1), imported in `src/styles/global.css` and named in
`--font-display` and `--font-sans`. To change it, install another font package, import it there
and put its family first in those two tokens.

## Configuration

No environment variables are needed. Set `site` in `astro.config.mjs` to your production URL
(canonical and Open Graph URLs).

## Deploy

`pnpm build` writes a static site to `dist/`. Upload that folder to any static host.

## More templates in this style

Peaky is free. These paid templates on Aymu have a similar look, and come with the same section by section
install.

<table><tr>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/boost?utm_source=github&utm_medium=readme&utm_campaign=peaky&utm_content=more-boost"><img src="https://media.aymu.dev/media/ast_01m8dxe55c5vyzj4g9nw91vrgp/1280.png" alt="Boost Astro template"></a><br><b>Boost</b><br>Fintech SaaS in deep green, with three home layouts</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/shieldy?utm_source=github&utm_medium=readme&utm_campaign=peaky&utm_content=more-shieldy"><img src="https://media.aymu.dev/media/ast_01m8h8fxkrmtcw5m7z0e1aqd7m/1280.png" alt="Shieldy Astro template"></a><br><b>Shieldy</b><br>Dark site for Web3 and security products</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/forta?utm_source=github&utm_medium=readme&utm_campaign=peaky&utm_content=more-forta"><img src="https://media.aymu.dev/media/ast_01m8em6nnecv6qpjbh62nf7r7n/1280.png" alt="Forta Astro template"></a><br><b>Forta</b><br>Light site for security software, full of charts</td>
</tr></table>

See all of them at [aymu.dev](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=peaky&utm_content=more-all).

## Licence

The template code is free under the [MIT License](LICENSE), for personal and commercial projects.
Photos come from Unsplash (see [PHOTO-CREDITS.md](PHOTO-CREDITS.md)) and fonts keep their own
licences (see [LICENSES.md](LICENSES.md)).

Peaky is one of the free templates from [Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=peaky),
a library of Astro templates and sections you can also install with your AI coding tool.

## Support

Questions or bug reports: open an issue in this repository or email support@aymu.dev.
