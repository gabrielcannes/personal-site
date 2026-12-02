/* Google: grade de 830 quadrados, cada um são 10 milhões de pessoas.
   Acende uma vez quando aparece na tela, e o número grande conta junto.
   Depois fica pronta: dá pra ir e voltar sem esperar de novo. */
import { clamp, fmtBi, INK, DIM } from './shared.js';

const TOTAL = 830;

export function initGoogleGrid(reduce) {
  const grids = [...document.querySelectorAll('[data-grid]')].map((el) => {
    const num = el.parentNode.querySelector('.datum__big');
    return {
      el,
      num,
      lit: 400,               // quadrados acesos: 4 bilhões
      color: INK,
      done: num.textContent,  // texto final ("4 bi+" / "4B+"), já vem no HTML
      p: reduce || !window.IntersectionObserver ? 1 : 0, // progresso 0..1
    };
  });

  function paint(g) {
    const w = g.el.clientWidth, h = g.el.clientHeight, c = g.el.getContext('2d');
    const n = g.lit * g.p;
    const label = g.p >= 1 ? g.done : fmtBi(Math.round(n) / 100);
    if (g.num.textContent !== label) g.num.textContent = label;
    if (!c || !w || !h) return;
    const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), H = Math.round(h * d);
    if (g.el.width !== W || g.el.height !== H) { g.el.width = W; g.el.height = H; }
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    const cols = Math.max(10, Math.round(Math.sqrt(TOTAL * w / h))), rows = Math.ceil(TOTAL / cols);
    const cell = Math.min(w / cols, h / rows), ox = (w - cols * cell) / 2, oy = (h - rows * cell) / 2;
    for (let i = 0; i < TOTAL; i++) {
      const on = i < n;
      let side = cell * 0.68;
      // os últimos acesos nascem maiores e encolhem: dá a sensação de "acendendo"
      if (on && g.p < 1) side *= 1 + 0.5 * Math.max(0, 1 - (n - i) / (g.lit * 0.12));
      c.fillStyle = on ? g.color : DIM;
      c.fillRect(ox + (i % cols) * cell + (cell - side) / 2, oy + Math.floor(i / cols) * cell + (cell - side) / 2, side, side);
    }
  }

  function play(g) {
    let start = null;
    requestAnimationFrame(function step(now) {
      if (start === null) start = now;
      const k = clamp((now - start) / 1400);
      g.p = k * k * (3 - 2 * k); paint(g);
      if (k < 1) requestAnimationFrame(step);
    });
  }

  grids.forEach(paint);
  addEventListener('resize', () => grids.forEach(paint));
  if (!reduce && window.IntersectionObserver) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        grids.forEach((g) => { if (g.el === en.target) play(g); });
      });
    }, { threshold: 0.45 });
    grids.forEach((g) => io.observe(g.el));
  }
}
