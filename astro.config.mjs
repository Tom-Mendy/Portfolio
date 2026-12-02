// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://tom-mendy.com',
  fonts: [
    {
      name: 'Manrope',
      cssVariable: '--font-manrope',
      provider: fontProviders.fontsource(),
      weights: ['200 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'sans-serif'],
    },
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      provider: fontProviders.fontsource(),
      weights: ['100 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
  integrations: [sitemap({
    filter: page => page !== 'https://tom-mendy.com/' && !page.endsWith('.md'),
    i18n: {
      defaultLocale: 'fr',
      locales: {
        fr: 'fr',
        en: 'en',
      },
    },
    serialize(item) {
      const frLink = item.links?.find(link => link.lang === 'fr');
      if (frLink && !item.links?.some(link => link.lang === 'x-default')) {
        item.links = [...(item.links ?? []), { lang: 'x-default', url: frLink.url }];
      }
      if (item.url.includes('/articles/talos-linux/')) {
        item.lastmod = '2026-11-25';
      } else {
        item.lastmod = '2026-12-02';
      }
      return item;
    },
  })],
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
