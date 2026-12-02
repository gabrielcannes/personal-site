/* Sem movimento: nada fica preso na tela e todo texto já nasce visível.
   Precisa rodar ANTES do ScrollCraft.mount, porque muda os atributos que
   o motor lê. */
export function applyReducedMotion() {
  document.querySelectorAll('[data-sc-act="pin"]').forEach((el) => {
    el.setAttribute('data-sc-act', 'flow');
    el.removeAttribute('data-sc-span');
  });
  document.querySelectorAll('[data-sc-cue],[data-sc-in]').forEach((el) => {
    el.removeAttribute('data-sc-cue');
    el.removeAttribute('data-sc-in');
  });
}
