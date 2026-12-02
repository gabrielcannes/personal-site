/* Eventos de analytics (Google Analytics 4). O GA em si é carregado no <head>
   (layouts/BaseLayout.astro) só quando PUBLIC_GA_ID existe; sem ele, track()
   não faz nada (no `npm run dev` mostra o evento no console).

   Eventos:
     generate_lead     clique num botão do WhatsApp. cta_location diz qual:
                       header, hero, traffic, final. Marque como evento-chave
                       (conversão) no GA: Admin → Eventos → Marcar como chave.
     linkedin_click    clique no LinkedIn (cta_location: how, footer)
     language_switch   troca pelo link PT/EN (language: o idioma escolhido)
     section_view      a seção ficou no meio da tela por meio segundo, uma vez
                       por visita (section: o id, ex. servicos). Mostra até onde
                       leem; passar rolando rápido (ou pular por um #link) não conta.
     language_auto_redirect  disparado no <head> quando a detecção manda pra /en/

   Qualquer elemento com data-track="nome" vira evento ao ser clicado; os
   atributos data-track-<param>="valor" viram os parâmetros. */

export function track(name, params = {}) {
  const payload = { ...params, page_language: document.documentElement.lang };
  if (typeof window.gtag === 'function') window.gtag('event', name, payload);
  else if (import.meta.env.DEV) console.debug('[analytics]', name, payload);
}

function paramsOf(el) {
  const out = {};
  for (const [k, v] of Object.entries(el.dataset)) {
    // data-track-cta_location → dataset.trackCta_location → cta_location
    if (k.startsWith('track') && k !== 'track') out[k.slice(5).replace(/^./, (c) => c.toLowerCase())] = v;
  }
  return out;
}

export function initAnalytics() {
  document.addEventListener('click', (e) => {
    const el = e.target instanceof Element && e.target.closest('[data-track]');
    if (el) track(el.getAttribute('data-track'), paramsOf(el));
  });

  if (!window.IntersectionObserver) return;
  const DWELL = 500; // ms no meio da tela pra contar como vista
  const timers = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const el = en.target;
      if (!en.isIntersecting) { clearTimeout(timers.get(el)); timers.delete(el); return; }
      if (timers.has(el)) return;
      timers.set(el, setTimeout(() => {
        io.unobserve(el);
        track('section_view', { section: el.id });
      }, DWELL));
    });
  }, { rootMargin: '-50% 0px -50% 0px' }); // linha no meio da tela: funciona até em seção mais alta que a tela
  document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
}
