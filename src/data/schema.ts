/* Dados estruturados (schema.org, JSON-LD) que vão no <head> da página inicial.
   Dizem aos buscadores e às IAs quem é o Gabriel, o que ele oferece e como as
   duas versões (pt/en) se relacionam. Teste em https://validator.schema.org
   e em https://search.google.com/test/rich-results depois de publicar. */
import { site, content, whatsappNumber } from './site';
import { langMeta, langs, type Lang } from '../i18n';

export function structuredData(lang: Lang, siteUrl: URL | undefined) {
  const t = content[lang];
  // Sem SITE_URL os endereços ficam relativos: o JSON-LD continua válido.
  const abs = (path: string) => (siteUrl ? new URL(path, siteUrl).href : path);
  const home = abs('/');
  const pageUrl = abs(langMeta[lang].path);
  const id = { website: `${home}#website`, person: `${home}#person`, page: `${pageUrl}#webpage` };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id.website,
        url: home,
        name: site.name,
        inLanguage: langs.map((l) => langMeta[l].html),
        publisher: { '@id': id.person },
      },
      {
        '@type': 'WebPage',
        '@id': id.page,
        url: pageUrl,
        name: t.title,
        description: t.description,
        inLanguage: langMeta[lang].html,
        isPartOf: { '@id': id.website },
        about: { '@id': id.person },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(t.ogImage), width: 1200, height: 630 },
      },
      {
        '@type': 'Person',
        '@id': id.person,
        name: site.name,
        url: home,
        image: { '@type': 'ImageObject', url: abs(site.photo.src), width: site.photo.width, height: site.photo.height },
        jobTitle: t.person.jobTitle,
        description: t.description,
        knowsAbout: t.person.knowsAbout,
        sameAs: [t.links.linkedin],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: `+${whatsappNumber}`,
          url: t.links.whatsapp,
          availableLanguage: ['Portuguese', 'English'],
        },
        makesOffer: t.services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.what },
        })),
      },
    ],
  };
}
