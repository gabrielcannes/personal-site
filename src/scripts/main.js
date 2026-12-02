/* ============================================================================
   Ponto de entrada dos scripts da página. A ordem aqui é a ordem em que as
   coisas precisam acontecer:

     1. se a pessoa pediu menos movimento, desliga os pins e as entradas
     2. liga o motor de rolagem (scrollcraft), que lê os data-sc-* do HTML
     3. liga os comportamentos de cada seção
     4. só com movimento: frase palavra por palavra e o enxame
   ========================================================================== */
import '../lib/scrollcraft.js'; // define window.ScrollCraft
import { prefersReduced } from './shared.js';
import { applyReducedMotion } from './reduced-motion.js';
import { initLiveCounter } from './live-counter.js';
import { initGoogleGrid } from './google-grid.js';
import { initMoonQueue } from './moon-queue.js';
import { initDataTabs } from './data-tabs.js';
import { initLangSwitch } from './lang-switch.js';
import { initAnalytics } from './analytics.js';
import { initWordReveal } from './word-reveal.js';
import { initSwarm } from './swarm.js';

const reduce = prefersReduced();

if (reduce) applyReducedMotion();
window.ScrollCraft.mount(document.body);

initLiveCounter(reduce);   // contadores [data-live] no topo, no tráfego e no fim
initGoogleGrid(reduce);    // #google: grade de 4 bilhões de pessoas
initMoonQueue(reduce);     // #chatgpt: fila que passa da Lua
initDataTabs();            // menu Google / ChatGPT / Visitas
initLangSwitch();          // link PT/EN do topo guarda a escolha
initAnalytics();           // eventos: cliques no WhatsApp, seções vistas…

if (!reduce) {
  initWordReveal();        // #porque: frase acende palavra por palavra
  initSwarm();             // canvas #swarm: retrato, poeira e tráfego
}
