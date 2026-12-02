/* Constantes e utilitários usados por mais de um script. */

export const $ = (s) => document.querySelector(s);
export const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
/* curva suave de a até b (smoothstep) */
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/* cores do desenho em canvas (as mesmas de global.css) */
export const VOLT = '#D4FF3F', INK = '#F2F2EC', DIM = '#353532';

/* visitas por segundo: média mensal de outubro de 2026 (Similarweb)
   dividida pelos segundos do mês. g = google.com, c = chatgpt.com */
export const RATE = { g: 88.44e9 / (31 * 86400), c: 6.048e9 / (31 * 86400) };

/* true quando a pessoa pediu menos movimento (o <html> não tem .motion) */
export const prefersReduced = () => !document.documentElement.classList.contains('motion');
