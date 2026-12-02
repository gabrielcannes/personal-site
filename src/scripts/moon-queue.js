/* ChatGPT: todo mundo em fila, 40 cm por pessoa, passa da Lua.
   Desenha no canvas de #chatgpt .space a Terra, a Lua, a fila crescendo e
   posiciona os rótulos (km, China, Lua, Terra). Acende os marcos da lista
   (.marks li[data-km]) quando a fila passa de cada distância. */
import { $, clamp, fmtBi, fmtMil, VOLT } from './shared.js';

const PESSOAS = 1.2e9, METROS = 0.40, FILA_KM = PESSOAS * METROS / 1000, LUA_KM = 384400, CHINA_KM = 17600;
const frac = (v) => v - Math.floor(v);

export function initMoonQueue(reduce) {
  const box = $('#chatgpt .space'); if (!box) return;
  const cv = box.querySelector('canvas'), c = cv.getContext('2d');
  const num = $('#chatgpt .datum__big'), kmEl = box.querySelector('.space__km'), kmNum = kmEl.querySelector('span');
  const china = box.querySelector('.space__china'), moon = box.querySelector('.space__moon'), earth = box.querySelector('.space__earth');
  const items = [...document.querySelectorAll('.marks li')];
  const done = num.textContent; // texto final ("1,2 bi" / "1.2B"), já vem no HTML
  let p = reduce || !window.IntersectionObserver ? 1 : 0; // progresso 0..1

  /* bolinha feita de quadrados, com luz vinda de cima à esquerda */
  function ball(cx, cy, R, cell, shade) {
    c.fillStyle = '#060606'; c.beginPath(); c.arc(cx, cy, R + 3, 0, 7); c.fill();
    for (let gy = -R; gy < R; gy += cell) for (let gx = -R; gx < R; gx += cell) {
      const nx = (gx + cell / 2) / R, ny = (gy + cell / 2) / R, d = nx * nx + ny * ny;
      if (d > 1) continue;
      const lit = clamp(-0.45 * nx - 0.5 * ny + 0.74 * Math.sqrt(1 - d)) * shade(nx, ny);
      const side = cell * (0.35 + 0.5 * lit);
      c.fillStyle = 'rgba(242,242,236,' + (0.16 + 0.74 * lit).toFixed(2) + ')';
      c.fillRect(cx + gx + (cell - side) / 2, cy + gy + (cell - side) / 2, side, side);
    }
  }
  /* textura da Terra (continentes) e da Lua (crateras) */
  function land(x, y) { return Math.sin(x * 4.6 + 1.1) * Math.sin(y * 3.9 - 0.6) + 0.6 * Math.sin((x - y) * 6.3 + 2) > 0.22 ? 1.15 : 0.4; }
  function craters(x, y) {
    const hit = [[-0.32, -0.14, 0.3], [0.28, 0.36, 0.24], [0.3, -0.4, 0.2]].some((k) => Math.hypot(x - k[0], y - k[1]) < k[2]);
    return hit ? 0.5 : 1.25;
  }

  function paint() {
    const km = FILA_KM * p;
    const label = p >= 1 ? done : fmtBi(PESSOAS / 1e9 * p);
    if (num.textContent !== label) num.textContent = label;
    kmNum.textContent = fmtMil(km);
    items.forEach((li) => li.classList.toggle('on', km >= +li.getAttribute('data-km')));
    moon.classList.toggle('on', km >= LUA_KM);

    const w = box.clientWidth, h = box.clientHeight;
    if (!c || !w || !h) return;
    const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), H = Math.round(h * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);

    const narrow = w < 300;
    const R = Math.round(Math.min(w * (narrow ? 0.2 : 0.18), h * 0.11));   // raio da Terra
    const r = Math.max(13, Math.round(R * 0.55));                           // raio da Lua
    const s = narrow ? 6 : 11, step = s * 1.45;                             // quadrado da fila
    const x0 = Math.round(w * (narrow ? 0.54 : 0.5));
    const y0 = h - 2 * R - 2, top = narrow ? 20 : 30, L = y0 - top;         // y0: chão da fila
    const yOf = (k) => y0 - L * k / FILA_KM;
    const tip = yOf(km), yMoon = yOf(LUA_KM), xMoon = x0 + r + (narrow ? 11 : 34);

    /* estrelas */
    for (let i = 0; i < 70; i++) {
      c.fillStyle = 'rgba(242,242,236,' + (i % 3 ? 0.14 : 0.3) + ')';
      c.fillRect(frac(Math.sin(i * 12.9898) * 43758.5453) * w, frac(Math.sin(i * 78.233 + 3) * 24634.6345) * h, 2, 2);
    }
    /* linha tracejada na altura da Lua */
    c.strokeStyle = 'rgba(242,242,236,.3)'; c.lineWidth = 1; c.setLineDash([4, 6]);
    c.beginPath(); c.moveTo(0, Math.round(yMoon) + 0.5); c.lineTo(w, Math.round(yMoon) + 0.5); c.stroke(); c.setLineDash([]);

    ball(x0, h - R - 1, R, Math.max(4, R / 9), land);
    ball(xMoon, yMoon, r, Math.max(3, r / 6), craters);

    /* a fila: um quadrado atrás do outro */
    c.fillStyle = VOLT;
    for (let y = y0; y - s >= tip; y -= step) c.fillRect(x0 - s / 2, y - s, s, s);
    if (km > 0) { const head = s * 1.8; c.fillRect(x0 - head / 2, tip - head / 2, head, head); }

    /* risco onde a China acabaria */
    if (km >= CHINA_KM) { c.fillStyle = '#F2F2EC'; c.fillRect(x0 - s / 2 - (narrow ? 5 : 12), Math.round(yOf(CHINA_KM)), s + (narrow ? 10 : 24), 1); }

    /* um pulso quadrado quando passa pela Lua */
    const passed = (p - LUA_KM / FILA_KM) / 0.14;
    if (passed > 0 && passed < 1) {
      const q = r * (1.2 + 1.8 * passed);
      c.strokeStyle = 'rgba(212,255,63,' + (1 - passed).toFixed(2) + ')'; c.lineWidth = 2;
      c.strokeRect(xMoon - q, yMoon - q, q * 2, q * 2);
    }

    /* rótulos (HTML por cima do canvas) */
    const gap = narrow ? 6 : 18, edge = x0 - s / 2 - gap;
    const place = (el, left, y) => { el.style.transform = 'translate(' + Math.round(left) + 'px,' + Math.round(y) + 'px)'; };
    const kh = kmEl.offsetHeight, ch = china.offsetHeight, yC = yOf(CHINA_KM);
    place(kmEl, edge - kmEl.offsetWidth, Math.max(0, Math.min(tip - kh / 2, y0 - kh)));
    place(china, edge - china.offsetWidth, yC - ch / 2);
    china.classList.toggle('on', tip < yC - (kh + ch) / 2 - 4);
    place(earth, x0 + R + (narrow ? 6 : 14), h - R - earth.offsetHeight / 2);
    place(moon, narrow ? Math.min(x0 + s / 2 + 5, w - moon.offsetWidth) : xMoon + r + 12,
          narrow ? yMoon + r + 5 : yMoon - moon.offsetHeight / 2);
  }

  function play() {
    let start = null;
    requestAnimationFrame(function step(now) {
      if (start === null) start = now;
      const k = clamp((now - start) / 4200);
      p = k * k * (3 - 2 * k); paint();
      if (k < 1) requestAnimationFrame(step);
    });
  }

  paint();
  addEventListener('resize', paint);
  if (document.fonts) document.fonts.ready.then(paint);
  /* só começa quando a maior parte do desenho está visível */
  if (!reduce && window.IntersectionObserver) {
    const seen = new IntersectionObserver((entries) => {
      const en = entries[entries.length - 1];
      if (!(en.intersectionRatio >= 0.85 || en.intersectionRect.height >= innerHeight * 0.6)) return;
      seen.disconnect(); play();
    }, { threshold: [0.3, 0.5, 0.7, 0.85, 1] });
    seen.observe(box);
  }
}
