// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync } from 'node:fs';

// Prototype pages (round 3/4: "build it on /lab/<name> first"). Each
// src/lab/<name>.astro is served at /lab/<name> by `astro dev` only, so a lab
// page can never reach a production build. Restart dev after adding one.
const labPages = {
  name: 'vouch-lab-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      const dir = new URL('./src/lab/', import.meta.url);
      if (!existsSync(dir)) return;
      for (const file of readdirSync(dir)) {
        if (!file.endsWith('.astro')) continue;
        injectRoute({ pattern: `/lab/${file.slice(0, -'.astro'.length)}`, entrypoint: `./src/lab/${file}` });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://www.get-vouch.com',
  integrations: [labPages, sitemap()],
  vite: {
    plugins: [tailwindcss()]
  },
  // ~12 KB of CSS in total: inlining it removes the two render-blocking
  // requests the hero photo (the LCP element) was waiting behind.
  build: {
    inlineStylesheets: 'always',
  },
  // `sharp` hangs indefinitely on this machine when its native binary loads
  // (native module load issue, not a code problem). The noop service skips
  // real-time resizing/format conversion; source photos are pre-resized to
  // web-friendly dimensions instead. Revisit once sharp is fixed locally.
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop',
    },
  },
});