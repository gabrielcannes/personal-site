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

/* idioma da página (o lang do <html>: "pt-BR" ou "en") e números no formato dele */
export const LOCALE = document.documentElement.lang || 'pt-BR';
const PT = LOCALE.startsWith('pt');
export const fmtInt = (n) => Math.floor(n).toLocaleString(LOCALE);
/* bilhões com uma casa: "1,2 bi" / "1.2B" */
export const fmtBi = (n) => n.toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + (PT ? ' bi' : 'B');
/* milhares arredondados: "480 mil" / "480k" */
export const fmtMil = (n) => Math.round(n / 1000) + (PT ? ' mil' : 'k');

/* true quando a pessoa pediu menos movimento (o <html> não tem .motion) */
export const prefersReduced = () => !document.documentElement.classList.contains('motion');
