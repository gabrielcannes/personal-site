// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

/* Endereço público do site, sem barra no fim. Liga canonical, hreflang,
   og:url, imagem de compartilhamento absoluta e sitemap.xml.
   Padrão: o domínio de produção. SITE_URL (no .env ou na hospedagem) só é
   necessário pra sobrescrever, ex.: num deploy de prévia. Ver .env.example. */
const PRODUCTION_URL = 'https://gabrielcannes.com.br';
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: SITE_URL || PRODUCTION_URL,
  trailingSlash: 'ignore',
  // O CSS (~8 KB comprimido) vai embutido no HTML, na ordem em que os
  // componentes aparecem: a primeira pintura não espera nenhum arquivo extra.
  build: { inlineStylesheets: 'always' },
  // Português na raiz (/), inglês em /en/. Ver src/i18n/index.ts.
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
});
