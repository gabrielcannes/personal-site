/* /sitemap.xml: as duas versões da home, cada uma apontando para a outra
   (hreflang), como o Google recomenda para sites em mais de um idioma.
   Depois, o /blog e cada post publicado (só em português, sem hreflang),
   com lastmod = data de atualização ou de publicação.
   Só é gerado com SITE_URL definido (o sitemap exige endereços completos). */
import type { APIRoute } from 'astro';
import { langs, langMeta } from '../i18n';
import { getPosts, postPath } from '../lib/blog';

const day = (d: Date) => d.toISOString().slice(0, 10);

export const GET: APIRoute = async ({ site }) => {
  const head = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  const xml = { headers: { 'Content-Type': 'application/xml; charset=utf-8' } };
  if (!site) return new Response(head + '</urlset>\n', xml);
  const url = (path: string) => new URL(path, site).href;
  const lastmod = day(new Date());
  const alternates = [
    ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${langMeta[l].html}" href="${url(langMeta[l].path)}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('/')}"/>`,
  ].join('\n');
  const home = langs.map((l) => `  <url>\n    <loc>${url(langMeta[l].path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`);

  const posts = await getPosts();
  const entry = (path: string, date: Date) => `  <url>\n    <loc>${url(path)}</loc>\n    <lastmod>${day(date)}</lastmod>\n  </url>`;
  const latest = posts.map((p) => p.data.updatedDate ?? p.data.pubDate).sort((a, b) => b.getTime() - a.getTime())[0];
  const blog = [
    ...(latest ? [entry('/blog', latest)] : []),
    ...posts.map((p) => entry(postPath(p), p.data.updatedDate ?? p.data.pubDate)),
  ];

  return new Response(`${head}${[...home, ...blog].join('\n')}\n</urlset>\n`, xml);
};
