import { defineConfig } from 'astro/config';

const customSite = process.env.AFC_SITE_URL;
const customBase = process.env.AFC_SITE_BASE;

export default defineConfig({
  site: customSite || 'https://afccanete.github.io',
  output: 'static',
  trailingSlash: 'always',
  ...(customBase === undefined
    ? { base: '/web-afc' }
    : customBase
      ? { base: customBase }
      : {}),
});
