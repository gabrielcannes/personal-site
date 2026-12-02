// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

/* Endereço público do site, sem barra no fim (ex.: https://gabrielcannes.com).
   Vem de SITE_URL (no .env ou na hospedagem). Sem ele o site funciona, mas
   ficam de fora o que precisa de endereço completo: canonical, hreflang,
   og:url, imagem de compartilhamento absoluta, sitemap.xml. Ver .env.example. */
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
if (!SITE_URL && process.argv.includes('build')) {
  console.warn('\n⚠️  SITE_URL não definido: o build sai sem canonical, hreflang e sitemap. Ver .env.example.\n');
}

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: SITE_URL || undefined,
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
