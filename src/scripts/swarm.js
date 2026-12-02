/* ============================================================================
   Assinatura do site: o mesmo enxame de quadradinhos é o rosto, a poeira e
   o tráfego. Tudo desenhado num canvas fixo atrás da página (#swarm).

   Cenas, escolhidas pela posição da rolagem (ver scene()):
     face    na abertura: os pontos formam o retrato em cima da foto. Ao rolar,
             a foto some e os pontos explodem pela tela.
     dust    fim da abertura: os pontos viram poeira subindo devagar.
     stream  seção de tráfego: quadradinhos atravessam as faixas #laneG/#laneC,
             cada um são mil visitas, na proporção real entre Google e ChatGPT.
     off     resto da página: os pontos ficam parados e invisíveis.

   Também cuida da foto da abertura (#photo): ela aparece por uma linha de
   varredura (#scanline) e, com mouse, ganha uma "lente" que mostra os pontos.
   Só roda com movimento ligado (ver main.js).
   ========================================================================== */
import { $, clamp, smooth, VOLT, INK, DIM, RATE } from './shared.js';
import { DOTS } from './portrait-dots.js';

export function initSwarm() {
  var root = document.documentElement;
  var cv = $('#swarm'), x = cv.getContext('2d');
  if (!x) { root.classList.remove('motion'); return; }
  var photo = $('#photo'), scanline = $('#scanline');
  var sec = { hero: $('#inicio'), nums: $('#numeros'), traffic: $('#trafego'), serv: $('#servicos'), end: $('#diagnostico') };
  var lanes = [{ el: $('#laneG'), rate: RATE.g / 1000, color: INK }, { el: $('#laneC'), rate: RATE.c / 1000, color: VOLT }];

  var drawnScene = '', streamOn = false, lastShown = -1, t0 = scrollY < 10 ? null : -1e9, last = 0, lastScene = '', anchorY = null, streamA = 0;
  /* settled: no quadro anterior nenhum ponto se moveu; lastKey: o que define
     os alvos dos pontos naquele quadro. Se nada disso mudou, pula o laço. */
  var settled = false, lastKey = '', lastMask = '';

  /* ---- tamanho do canvas, com limite de densidade pra poupar GPU ---- */
  var W = 0, H = 0, dirty = true;
  function size() {
    var d = Math.min(devicePixelRatio || 1, innerWidth > 860 ? 1.75 : 1.5);
    dirty = true;
    W = root.clientWidth; H = innerHeight;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    x.setTransform(d, 0, 0, d, 0, 0);
  }
  size(); addEventListener('resize', function () { size(); lastShown = -1; });

  /* ---- amostras do retrato: posição (U,V), brilho (B) e se é contorno ---- */
  function solid(X, Y) {
    if (X < 0 || Y < 0 || X >= DOTS.c) return false;
    if (Y >= DOTS.r) return true;
    var ch = DOTS.d[Y].charAt(X); return ch !== '' && ch !== '.';
  }
  var list = [], gx, gy;
  for (gy = 0; gy < DOTS.r; gy++) for (gx = 0; gx < DOTS.c; gx++) {
    var ch = DOTS.d[gy].charAt(gx); if (ch === '' || ch === '.') continue;
    var edge = !(solid(gx - 1, gy) && solid(gx + 1, gy) && solid(gx, gy - 1) && solid(gx - 2, gy) && solid(gx + 2, gy));
    list.push([(gx + .5) / DOTS.c, (gy + .5) / DOTS.r, parseInt(ch, 16) / 15, edge]);
  }

  /* ---- estado de cada ponto, em arrays tipados (rápido com milhares) ----
     U,V alvo no retrato · B brilho · PX,PY posição atual · S tamanho atual
     L velocidade de aproximação · RX,RY posição aleatória (poeira) */
  var N = list.length;
  var F = function () { return new Float32Array(N); };
  var U = F(), V = F(), B = F(), PX = F(), PY = F(), S = F(), L = F(), RX = F(), RY = F();
  var EDGE = new Uint8Array(N), COL = new Uint8Array(N);
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var i = 0; i < N; i++) {
    U[i] = list[i][0]; V[i] = list[i][1]; B[i] = list[i][2]; EDGE[i] = list[i][3] ? 1 : 0;
    RX[i] = rnd(); RY[i] = rnd(); L[i] = 0.07 + rnd() * 0.09;
    PX[i] = rnd() * W; PY[i] = rnd() * H; S[i] = 0;
  }

  /* paleta: 0 a 7 cinzas do rosto, 8 limão, 9 claro, 10 apagado, 11 cinza do planeta */
  var PAL = [];
  for (var g = 0; g < 8; g++) { var v = Math.round(62 + 188 * g / 7); PAL.push('rgb(' + v + ',' + v + ',' + Math.round(v * .98) + ')'); }
  PAL.push(VOLT, INK, DIM, '#6a6a64');
  /* pontos agrupados por cor: um fillStyle por grupo em vez de um por ponto */
  var buckets = PAL.map(function () { return []; });

  /* mouse (só em telas com ponteiro fino) */
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches, mx = -999, my = -999;
  if (fine) {
    addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    document.addEventListener('pointerleave', function () { mx = my = -999; });
  }

  /* quanto da altura de uma seção já passou pelo topo da tela (0..1) */
  function progress(el) { var r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(r.height - innerHeight, 1)); }
  function scene() {
    if (sec.serv.getBoundingClientRect().top < H * 0.55) return 'off';
    var tr = sec.traffic.getBoundingClientRect();
    if (tr.top < H * 0.6 && tr.bottom > H * 0.45) return 'stream';
    if (sec.nums.getBoundingClientRect().top < H * 0.6) return 'off';
    return progress(sec.hero) < 0.74 ? 'face' : 'dust';
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    if (t0 === null) t0 = now;
    var dt = Math.min((now - last) / 1000 || 0.016, 0.05); last = now;
    var sc = scene(), i, tx, ty, ts, col, dy = 0;

    /* a foto: aparece por uma linha de varredura e volta a virar pontos na rolagem */
    var hp = progress(sec.hero);
    var intro = smooth(1.15, 2.3, (now - t0) / 1000);
    var shown = intro * (1 - smooth(0.06, 0.5, hp));
    if (shown !== lastShown) {
      lastShown = shown;
      photo.style.clipPath = 'inset(0 0 ' + ((1 - shown) * 100).toFixed(2) + '% 0)';
      scanline.style.opacity = shown > 0.004 && shown < 0.996 ? 1 : 0;
      scanline.style.transform = 'translateY(' + (shown * photo.offsetHeight).toFixed(1) + 'px)';
    }

    /* o rosto acompanha a foto: se ela rolou, os pontos rolam junto (dy) */
    var anchor = sc === 'face' ? photo : null;
    var r = anchor ? anchor.getBoundingClientRect() : null;
    if (r && sc === lastScene && anchorY !== null) dy = r.top - anchorY;
    anchorY = r ? r.top : null;
    lastScene = sc;

    /* lente: com o mouse sobre a foto, abre um buraco nela e afasta os pontos */
    var lens = false, R = 96;
    if (sc === 'face' && fine) {
      lens = mx > r.left && mx < r.right && my > r.top && my < r.bottom && hp < 0.4;
      var mask = lens ? 'radial-gradient(circle at ' + (mx - r.left) + 'px ' + (my - r.top) + 'px, transparent 0 62px, #000 104px)' : '';
      if (mask !== lastMask) { lastMask = mask; photo.style.webkitMaskImage = mask; photo.style.maskImage = mask; }
    }

    var explode = smooth(0.46, 0.74, hp), face = sc === 'face' ? r.width / DOTS.c : 0, moving = false;

    /* página parada: os alvos são os mesmos do quadro anterior e os pontos já
       chegaram. Pula o laço de milhares de pontos (poupa CPU e bateria) e
       reaproveita os grupos de cor do último quadro. A poeira se move sempre. */
    var key = sc + '|' + W + '|' + H + (sc === 'face' ? '|' + r.left + '|' + r.top + '|' + r.width + '|' + r.height + '|' + explode + (lens ? '|' + mx + '|' + my : '') : '');
    var skip = settled && !dy && sc !== 'dust' && key === lastKey;
    lastKey = key;

    if (!skip) for (i = 0; i < buckets.length; i++) buckets[i].length = 0;

    /* alvo de cada ponto na cena atual; ele se aproxima com inércia */
    if (!skip) for (i = 0; i < N; i++) {
      var dust = i % 11 === 0 ? 2.2 : 0;
      if (sc === 'face') {
        tx = r.left + U[i] * r.width; ty = r.top + V[i] * r.height;
        ts = face * (0.14 + 0.82 * Math.pow(B[i], 1.25));
        if (EDGE[i]) { ts = Math.max(ts, face * 0.36); col = 8; } else col = Math.min(7, Math.round(B[i] * 7));
        if (explode > 0) {
          tx += (RX[i] * W - tx) * explode; ty += (RY[i] * H - ty) * explode;
          ts += (dust - ts) * explode;
        }
        if (lens) {
          var ddx = tx - mx, ddy = ty - my, d = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
          if (d < R) { tx += ddx / d * (R - d) * 0.09; ty += ddy / d * (R - d) * 0.09; }
        }
      } else if (sc === 'dust') {
        tx = RX[i] * W; ty = ((RY[i] * H - now * 0.004 * (1 + RX[i])) % H + H) % H;
        ts = dust; col = i % 99 === 0 ? 8 : 10;
        if (Math.abs(ty - PY[i]) > H * 0.5) PY[i] = ty;
      } else {
        tx = PX[i]; ty = PY[i]; ts = 0; col = COL[i];
      }
      var kk = 1 - Math.pow(1 - L[i], dt * 60);
      if (!moving && (Math.abs(tx - PX[i]) > 0.4 || Math.abs(ty - PY[i] - dy) > 0.4 || Math.abs(ts - S[i]) > 0.15 || COL[i] !== col)) moving = true;
      PY[i] += dy;
      PX[i] += (tx - PX[i]) * kk; PY[i] += (ty - PY[i]) * kk;
      S[i] += (ts - S[i]) * kk;
      COL[i] = col;
      if (S[i] > 0.35) buckets[col].push(i);
    }

    settled = !moving;
    streamA += ((sc === 'stream' ? 1 : 0) - streamA) * Math.min(1, dt * 6);
    cv.setAttribute('data-scene', sc);
    /* nada mudou: não redesenha (poupa bateria com a página parada) */
    if (!moving && !dirty && !dy && streamA <= 0.02 && !streamOn && sc === drawnScene) return;
    dirty = false; drawnScene = sc; streamOn = streamA > 0.02;   /* trocar de cena sempre redesenha, pra não sobrar quadro velho na tela */
    x.clearRect(0, 0, W, H);
    for (var b = 0; b < buckets.length; b++) {
      var list2 = buckets[b]; if (!list2.length) continue;
      x.fillStyle = PAL[b];
      for (var j = 0; j < list2.length; j++) { i = list2[j]; x.fillRect(PX[i] - S[i] / 2, PY[i] - S[i] / 2, S[i], S[i]); }
    }

    /* tráfego: cada quadrado é mil visitas, na proporção real entre os dois */
    if (streamA > 0.02) {
      var t = now / 1000;
      lanes.forEach(function (lane) {
        var lr = lane.el.getBoundingClientRect(); if (lr.bottom < 0 || lr.top > H) return;
        var travel = 3.2, speed = lr.width / travel, sz = Math.max(5, Math.min(9, W / 170)) * streamA;
        x.fillStyle = lane.color;
        for (var q = Math.ceil((t - travel) * lane.rate); q <= t * lane.rate; q++) {
          var h = Math.abs(Math.sin(q * 12.9898) * 43758.5453) % 1;
          x.fillRect(lr.left + (t - q / lane.rate) * speed - sz / 2, lr.top + h * (lr.height - sz), sz, sz);
        }
      });
    }
  }
  requestAnimationFrame(frame);
}
