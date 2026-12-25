import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://saifur.com.bd',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Keep component scripts as separate files so the CSP can forbid inline JS.
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          entryFileNames: '_astro/[name].[hash].js',
        },
      },
    },
  },
  image: {
    responsiveStyles: true,
  },
});
