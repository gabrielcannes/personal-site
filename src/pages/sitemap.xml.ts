/* /sitemap.xml: as duas versões da página, cada uma apontando para a outra
   (hreflang), como o Google recomenda para sites em mais de um idioma.
   Só é gerado com SITE_URL definido (o sitemap exige endereços completos). */
import type { APIRoute } from 'astro';
import { langs, langMeta } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const head = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  const xml = { headers: { 'Content-Type': 'application/xml; charset=utf-8' } };
  if (!site) return new Response(head + '</urlset>\n', xml);
  const url = (path: string) => new URL(path, site).href;
  const lastmod = new Date().toISOString().slice(0, 10);
  const alternates = [
    ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${langMeta[l].html}" href="${url(langMeta[l].path)}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('/')}"/>`,
  ].join('\n');
  const body = langs
    .map((l) => `  <url>\n    <loc>${url(langMeta[l].path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`)
    .join('\n');
  return new Response(`${head}${body}\n</urlset>\n`, xml);
};
