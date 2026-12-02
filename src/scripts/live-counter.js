/* Contador "desde que você chegou": todo elemento com data-live="g" ou "c"
   mostra quantas visitas o Google / ChatGPT receberam desde que a página abriu. */
import { RATE } from './shared.js';

export function initLiveCounter(reduce) {
  const els = [...document.querySelectorAll('[data-live]')];
  function tick() {
    const s = performance.now() / 1000;
    els.forEach((el) => {
      el.textContent = Math.floor(s * RATE[el.getAttribute('data-live')]).toLocaleString('pt-BR');
    });
  }
  tick();
  setInterval(tick, reduce ? 1000 : 90);
}
