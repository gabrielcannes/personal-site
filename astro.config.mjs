// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // O CSS fica num arquivo só, na ordem em que os componentes aparecem.
  build: { inlineStylesheets: 'never' },
  // Português na raiz (/), inglês em /en/. Ver src/i18n/index.ts.
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
});
