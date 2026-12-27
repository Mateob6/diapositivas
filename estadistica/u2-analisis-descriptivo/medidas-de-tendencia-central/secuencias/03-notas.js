/* 03-notas.js: la cuenta de la media a mano, la mesa de «¿Qué medida usa todos los valores?» y los atenuados de «Un valor extremo».
   En las dos primeras, los números que ya están en pantalla vuelan a su nuevo papel: término de la suma o punto de la recta. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS, N = window.Numeros;
  if (!M || !D || !D.notas || !N) return;
  const n = D.notas, f = (v, d) => M.fmt(v, d), $$ = (el, s) => [...el.querySelectorAll(s)];

  /* ---------- la media, a mano: cada nota sale de la tabla y ocupa su lugar en la suma ---------- */
  M.diapositiva('notas-d11', {
    entrada(el) { gsap.set($$(el, '#notas-cuenta b, #notas-cuenta > .principal'), { x: 0, y: 0, opacity: 1 }); },
    pasos: { 3(el, tl) {
      if (M.leyendo) return;
      const k = el.getBoundingClientRect().width / el.offsetWidth, celdas = $$(el, '#notas-tabla td.num');
      $$(el, '#notas-cuenta b').forEach((b, i) => {
        const a = celdas[i].getBoundingClientRect(), r = b.getBoundingClientRect(), t = gsap.getProperty(b, 'x'), u = gsap.getProperty(b, 'y');
        tl.fromTo(b, { x: (a.right - r.right) / k + t, y: (a.top + a.height / 2 - r.top - r.height / 2) / k + u }, { x: 0, y: 0, duration: 1, ease: 'power2.inOut' }, .3 + i * .22);
      });
      tl.fromTo($$(el, '#notas-cuenta > .principal'), { opacity: 0 }, { opacity: 1, duration: .4 }, 2.5);
    } }
  });

  /* ---------- ¿qué medida usa todos los valores? ---------- */
  const X = v => 50 + v / 5 * 700, Y0 = 430, R = 25, CARRIL = i => 172 + i * 56, TX = 1120, COL = 145, FILA = [120, 316, 512];
  const orden = [n.partida, ...n.cambios], valoresDe = c => n.valores.map((v, i) => c && c.dato === i + 1 ? c.a : v);
  /* cada nota va en su carril, así ninguna tapa a otra aunque queden cerca */
  const lugares = vals => vals.map((v, i) => [X(v), CARRIL(i)]);
  const textos = m => [f(m.media, 2), f(m.mediana, 1), m.modas.length ? f(m.modas[0], 1) : M.t('No hay')];
  function mesa(el) {
    const fig = el.querySelector('#notas-mesa'); if (fig._m) return fig._m;
    const svg = N.pon(fig, 'svg', { viewBox: '0 0 1640 720' }), p = (t, a, x, g = svg) => N.pon(g, t, a, x);
    const recta = p('g', {});
    p('line', { class: 'ms-eje', x1: 20, x2: 800, y1: Y0, y2: Y0 }, null, recta);
    n.valores.forEach((v, i) => p('line', { class: 'ms-hilo', x1: 20, x2: 800, y1: CARRIL(i), y2: CARRIL(i) }, null, recta));
    [0, 1, 2, 3, 4, 5].forEach(v => { p('line', { class: 'ms-eje', x1: X(v), x2: X(v), y1: Y0, y2: Y0 + 10 }, null, recta); p('text', { class: 'ms-num', x: X(v), y: Y0 + 82 }, v, recta); });
    /* las tres marcas: el apoyo de la media, la línea de la mediana y el marco de la moda */
    const media = p('g', {}), mediana = p('g', {}), moda = p('g', {}), rayos = p('g', {});
    p('path', { class: 'ms-apoyo', d: `M0 ${Y0 + 3}l26 44h-52Z` }, null, media);
    p('line', { class: 'ms-mdn', x1: 0, x2: 0, y1: 128, y2: Y0 }, null, mediana); p('text', { class: 'ms-rot ms-r-mdn', x: 0, y: 102 }, M.t('mediana'), mediana);
    p('rect', { class: 'ms-moda', x: -34, y: CARRIL(2) - 34, width: 68, height: 124, rx: 34 }, null, moda);
    p('text', { class: 'ms-rot ms-r-media', x: 0, y: Y0 + 128 }, M.t('media'), media); p('text', { class: 'ms-rot ms-r-moda', x: 46, y: CARRIL(2) + 28 }, M.t('moda'), moda);
    const bolas = n.valores.map(v => N.crear(svg, f(v, 1), { r: R, letra: 27, grande: 64 }));
    const linea = bolas.map(() => p('line', { class: 'ms-rayo', x1: 0, y1: 0, x2: 0, y2: 0 }, null, rayos));
    const cambio = p('text', { class: 'ms-cambio', x: 410, y: 640 }, '');
    /* la tabla: una fila por medida y una columna por momento */
    const tab = p('g', {});
    ['Al inicio', 'Cambio 1', 'Cambio 2', 'Cambio 3'].forEach((t, c) => p('text', { class: 'ms-cab', x: TX + c * COL, y: 24 }, M.t(t), tab));
    p('line', { class: 'ms-eje', x1: 860, x2: 1640, y1: 58, y2: 58 }, null, tab);
    ['Media', 'Mediana', 'Moda'].forEach((t, r) => { p('text', { class: 'ms-fila', x: 860, y: FILA[r] }, M.t(t), tab); if (r) p('line', { class: 'ms-hilo', x1: 860, x2: 1640, y1: FILA[r] - 60, y2: FILA[r] - 60 }, null, tab); });
    const base = textos(orden[0]), celdas = orden.map((m, c) => textos(m).map((t, r) => p('text', { class: `ms-valor ms-v${r}${!c || t !== base[r] ? ' cambia' : ''}`, x: TX + c * COL, y: FILA[r] }, t)));
    return (fig._m = { recta, media, mediana, moda, rayos, linea, bolas, cambio, tab, celdas });
  }
  /* de dónde sale cada valor: del apoyo, de la línea o del marco */
  const origen = (m, r) => r === 0 ? [X(m.media), Y0 + 60] : r === 1 ? [X(m.mediana), 110] : [X(m.modas[0] ?? 3.9), CARRIL(2) + 28];
  const aLaTabla = (tl, q, c, en) => q.celdas[c].forEach((t, r) => {
    const [x, y] = origen(orden[c], r);
    tl.fromTo(t, { x: x - (TX + c * COL), y: y - FILA[r], opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: .9, ease: 'power2.inOut', immediateRender: false }, en + r * .25);
  });
  const mover = (tl, q, vals, en, dura = .8) => lugares(vals).forEach(([x, y], i) => tl.to(q.bolas[i].g, { x, y, duration: dura, ease: 'power2.inOut' }, en));
  const medidas = (tl, q, m, en) => {
    tl.to(q.media, { x: X(m.media), duration: .7, ease: 'power2.inOut' }, en).to(q.mediana, { x: X(m.mediana), duration: .7, ease: 'power2.inOut' }, en);
    tl.to(q.moda, { opacity: m.modas.length ? 1 : 0, duration: .4 }, en);
  };
  const pinta = (q, i, clase) => q.bolas.forEach((b, k) => { b.g.classList.toggle('nu-media', clase === 'media' || (i === k && clase === 'una')); });
  const prueba = c => (el, tl) => {        // el cambio c: la nota se mueve sola y el curso predice
    const q = mesa(el), k = n.cambios[c], i = k.dato - 1;
    if (c) { mover(tl, q, n.valores, 0, .5); medidas(tl, q, n.partida, 0); }
    tl.to(q.cambio, { opacity: 0, duration: .15 }, 0);
    tl.call(() => { q.bolas.forEach((b, j) => b.decir(f(n.valores[j], 1))); pinta(q, i, 'una'); q.cambio.textContent = `${f(k.de, 1)} → ${f(k.a, 1)}`; }, null, c ? .6 : .2);
    const t0 = c ? .8 : .4;
    tl.to(q.cambio, { opacity: 1, duration: .3 }, t0); mover(tl, q, valoresDe(k), t0 + .2, .9); tl.call(() => q.bolas[i].decir(f(k.a, 1)), null, t0 + .7);
  };
  const resultado = c => (el, tl) => { const q = mesa(el); medidas(tl, q, n.cambios[c], 0); aLaTabla(tl, q, c + 1, .6); };
  const alInicio = (tl, q) => { tl.to(q.cambio, { opacity: 0, duration: .2 }, 0); mover(tl, q, n.valores, 0, .6); medidas(tl, q, n.partida, 0); tl.call(() => { q.bolas.forEach((b, j) => b.decir(f(n.valores[j], 1))); pinta(q); }, null, .1); };
  const deja = (tl, q, cuales, en = 0) => tl.to(q.bolas.map(b => b.g), { opacity: i => M.leyendo || cuales.includes(i) ? 1 : .25, duration: .4 }, en);
  M.diapositiva('notas-d12', {
    preparar: mesa,
    entrada(el) {
      const q = mesa(el); q.bolas.forEach((b, i) => { b.decir(f(n.valores[i], 1)); N.suelto(b, 100 + i * 155, 250); }); pinta(q);
      gsap.set([q.recta, q.media, q.mediana, q.moda, q.cambio, q.rayos], { opacity: 0 }); gsap.set(q.tab, { opacity: 0 }); gsap.set(q.celdas.flat(), { opacity: 0, x: 0, y: 0 });
      gsap.set(q.media, { x: X(n.partida.media) }); gsap.set(q.mediana, { x: X(n.partida.mediana) }); gsap.set(q.moda, { x: X(n.partida.modas[0]) }); gsap.set(q.bolas.map(b => b.c), { attr: { 'data-m': '' } });
    },
    pasos: {
      2(el, tl) {
        const q = mesa(el), l = lugares(n.valores); tl.to([q.recta, q.tab], { opacity: 1, duration: .4 }, 0);
        q.bolas.forEach((b, i) => N.volar(tl, b, ...l[i], .3 + i * .25));
        [q.media, q.mediana, q.moda].forEach((g, i) => tl.to(g, { opacity: 1, duration: .4 }, 2.3 + i * .25)); aLaTabla(tl, q, 0, 2.9);
      },
      3: prueba(0), 4: resultado(0), 5: prueba(1), 6: resultado(1), 7: prueba(2), 8: resultado(2),
      9(el, tl) {       // la media: de cada bola sale una línea hacia el apoyo
        const q = mesa(el), l = lugares(n.valores), ax = X(n.partida.media); alInicio(tl, q); if (M.leyendo) return;
        tl.set(q.rayos, { opacity: 1 }, .6);
        q.linea.forEach((r, i) => { tl.set(r, { attr: { x1: l[i][0], y1: l[i][1], x2: l[i][0], y2: l[i][1] } }, .6); tl.to(r, { attr: { x2: ax, y2: Y0 + 22 }, duration: .7, ease: 'power2.inOut' }, .7 + i * .15); });
        tl.call(() => pinta(q, 0, 'media'), null, .7);
      },
      10(el, tl) {      // la mediana: se descartan por pares, de afuera hacia adentro
        const q = mesa(el); tl.to(q.rayos, { opacity: 0, duration: .3 }, 0); tl.call(() => pinta(q), null, 0);
        deja(tl, q, [1, 2, 3], .3); deja(tl, q, [2], .9); tl.call(() => q.bolas[2].g.classList.add('nu-mediana'), null, 1.3);
      },
      11(el, tl) {      // la moda: quedan las que se repiten
        const q = mesa(el); tl.call(() => q.bolas[2].g.classList.remove('nu-mediana'), null, 0); deja(tl, q, [2, 3], .1);
        tl.fromTo(q.moda, { scale: 1 }, { scale: 1.12, duration: .3, yoyo: true, repeat: 1, svgOrigin: `0 ${CARRIL(2) + 28}`, immediateRender: false }, .5);
      }
    }
  });

  /* ---------- un valor extremo: en cada paso, lo que baja al 60 % ---------- */
  const tenue = sel => (el, tl) => tl.call(() => {
    const d = document.querySelector('#notas-d13') || el;
    $$(d, '.no-tenue').forEach(x => x.classList.remove('no-tenue'));
    if (sel) $$(d, sel).forEach(x => x.classList.add('no-tenue'));
  }, null, 0);
  M.secuencia('notas', {
    momentos: { '1.3': tenue(''), '1.4': tenue('.no-media'), '1.5': tenue('.no-flechas') },
    reiniciar(sec) { $$(sec, '.no-tenue').forEach(x => x.classList.remove('no-tenue')); }
  });
})();
