/* A frase da seção 2 (#words) acende palavra por palavra conforme a rolagem.
   O CSS deixa cada <span> apagado e o .on acende. */
import { $, clamp } from './shared.js';

export function initWordReveal() {
  const words = $('#words');
  if (!words) return;
  const spans = [...words.querySelectorAll('span')];
  function light() {
    const r = words.getBoundingClientRect();
    const n = Math.round(clamp((innerHeight * 0.9 - r.top) / (innerHeight * 0.5)) * spans.length);
    spans.forEach((s, i) => s.classList.toggle('on', i < n));
  }
  addEventListener('scroll', light, { passive: true });
  light();
}
