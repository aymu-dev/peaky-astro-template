// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  // Replace with your production URL. It is used for canonical links and
  // absolute Open Graph URLs.
  site: 'https://www.obriennetworking.com',
  output: 'static',
  // React powers the interactive islands (menu, drawer, toggles, accordions, scroll motion).
  integrations: [react()],
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
