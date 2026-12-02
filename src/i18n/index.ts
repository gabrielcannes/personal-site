/* Idiomas do site. Português fica na raiz (/) e inglês em /en/.
   Cada componente descobre o idioma com getLang(Astro.currentLocale) e
   escolhe o texto em um objeto { pt: ..., en: ... }. */

export const langs = ['pt', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'pt';

export const langMeta: Record<Lang, { html: string; og: string; path: string; label: string; name: string }> = {
  pt: { html: 'pt-BR', og: 'pt_BR', path: '/', label: 'PT', name: 'Português' },
  en: { html: 'en', og: 'en_US', path: '/en/', label: 'EN', name: 'English' },
};

export function getLang(locale: string | undefined): Lang {
  return locale === 'en' ? 'en' : 'pt';
}

