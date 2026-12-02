/* Link PT/EN do topo ([data-lang]): guarda a escolha em localStorage "lang".
   O script de detecção no <head> (layouts/BaseLayout.astro) respeita essa
   escolha e não redireciona mais quem já escolheu. */
export function initLangSwitch() {
  document.querySelectorAll('[data-lang]').forEach((a) => {
    a.addEventListener('click', () => {
      try { localStorage.setItem('lang', a.getAttribute('data-lang')); } catch (e) { /* modo privado */ }
    });
  });
}
