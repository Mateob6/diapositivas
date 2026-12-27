/* 03-medidas.js: el foco entre las dos tablas de D12, los datos y los rótulos de D13 y las cifras que se señalan en D14. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D || !D.precios) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];

  /* ---------- D12 · al comprobar, el cursor pasa a la tabla que sigue ---------- */
  const enfocar = (el, s) => { if (M.instantaneo || M.leyendo || !el.classList.contains('on')) return; const i = $(el, s); if (i) i.focus(); };
  M.diapositiva('medidas-d12', { entrada(el) { gsap.set($$(el, '#medidas-cuentas b'), { x: 0, y: 0, opacity: 1 }); const n = $(el, '#medidas-dos th.c-n1'); if (n) n.innerHTML = n.textContent.replace(/^N/, '<i>N</i>'); }, pasos: {
    2(el, tl) { tl.call(() => enfocar(el, '#medidas-uno input.casilla-entrada'), null, 1.4); },
    4(el, tl) { tl.call(() => enfocar(el, '#medidas-dos td.c-n1 input'), null, 1.4); },
    5(el, tl) {   /* cada cuadrado sale de la tabla y ocupa su lugar en la suma */
      if (M.leyendo || M.instantaneo) return;
      const k = el.getBoundingClientRect().width / el.offsetWidth, celdas = $$(el, '#medidas-uno tbody tr:not(.f-suma) td:last-child'), b = $$(el, '#medidas-cuentas .md-frac b');
      b.forEach((n, i) => { const a = celdas[i].getBoundingClientRect(), r = n.getBoundingClientRect(); tl.fromTo(n, { x: (a.left + a.width / 2 - r.left - r.width / 2) / k, y: (a.top + a.height / 2 - r.top - r.height / 2) / k }, { x: 0, y: 0, duration: 1, ease: 'power2.inOut' }, .3 + i * .2); });
      tl.fromTo($(el, '#medidas-cuentas .md-f:first-child > .secundario'), { opacity: 0 }, { opacity: 1, duration: .4 }, 2.3);
    }
  } });

  /* ---------- D13 · la tabla y las barras, desde DATOS.precios ---------- */
  const P = D.precios, K = Object.keys(P.nombres);
  D.medidasEsq = {
    precios: { columnas: [{ clave: 'precio', nombre: 'Precio' }, { clave: 'media', nombre: 'Media (miles)' }, { clave: 'de', nombre: 'DE (miles)' }, { clave: 'cv', nombre: 'CV' }], filas: K.length, anchos: '27 30 26 17' },
    filas: K.map(k => ({ precio: P.nombres[k], media: M.fmt(P.resumen[k].M, 0), de: M.fmt(P.resumen[k].DE, 0) })),
    cv: Object.fromEntries(K.map((k, i) => [i + 1, { cv: M.fmt(P.resumen[k].CV, 0) + ' %' }]))
  };
  /* una parte de un SVG, en px de la caja de su figura: con offset* y getBBox, para que no cuente el desplazamiento de la entrada */
  const medir = (fig, n) => { const svg = $(fig, 'svg'), k = fig.offsetWidth / svg.viewBox.baseVal.width, b = n.getBBox(); return { x: fig.offsetLeft + b.x * k, y: fig.offsetTop + b.y * k, w: b.width * k, h: b.height * k }; };
  function ubicar13(el) {
    const recta = $(el, '#medidas-recta');
    K.forEach(k => {
      const pt = $(el, `.md-punto-${k}`), c = $(recta, `.punto.k-${k} circle.punto`);
      if (c) { const q = medir(recta, c); pt.style.left = Math.max(0, q.x + q.w / 2 - pt.offsetWidth / 2) + 'px'; pt.style.top = q.y + q.h / 2 - 72 + 'px'; }
    });
  }
  const tenue = (el, s, si) => $$(el, s).forEach(n => n.classList.toggle('md-tenue', si));
  M.diapositiva('medidas-d13', {
    entrada(el) { gsap.set($(el, '.md-caso'), { autoAlpha: 1 }); tenue(el, '.md-cortes > li, .md-punto', false); ubicar13(el); },
    pasos: {
      5(el, tl) { tl.to($(el, '.md-caso'), { autoAlpha: 0, duration: .3 }, 0); },
      6(el, tl) { tl.call(() => tenue(el, '.md-punto-almuerzo', !M.leyendo), null, 0); },
      7(el, tl) { tl.call(() => { tenue(el, '.md-punto-almuerzo', false); tenue(el, '.md-punto-arriendo, .md-cortes > li:nth-child(1)', !M.leyendo); }, null, 0); },
      8(el, tl) { tl.call(() => tenue(el, '.md-cortes > li, .md-punto', false), null, 0); }
    }
  });

  /* ---------- D14 · las cifras de R y Python que se señalan, y el lugar de la frase de la base según el programa ---------- */
  const lugar = el => el.classList.toggle('md-codigo', !!$(el, '[data-variante="jamovi"]')?.hidden);
  document.addEventListener('motor:variante', () => $$(document, '#medidas-d14').forEach(lugar));
  M.diapositiva('medidas-d14', {
    entrada(el) { lugar(el); $$(el, '.md-m').forEach(m => m.classList.remove('md-vista')); },
    pasos: { 3(el, tl) { tl.call(() => $$(el, '.md-m').forEach(m => m.classList.add('md-vista')), null, 0); } }
  });

  /* ---------- ¿Cuándo usar el CV?: el curso toca una opción y sale el CV; el clic siguiente también lo muestra ---------- */
  const juego = document.getElementById('uso-cv-juego');
  if (juego) juego.addEventListener('click', ev => {
    const fila = ev.target.closest('.uj-tabla tbody tr'), caso = fila && fila.closest('.uso-caso'); if (!caso || M.leyendo) return;
    ev.stopPropagation(); if (document.activeElement) document.activeElement.blur(); $$(caso, 'tbody tr').forEach(f => f.classList.remove('uj-si', 'uj-no'));
    const bien = fila.dataset.k === caso.dataset.buena; fila.classList.add(bien ? 'uj-si' : 'uj-no');
    if (!bien) $$(caso, 'tbody tr')[+caso.dataset.buena].classList.add('uj-si');
    caso.classList.add('uj-visto'); gsap.set($(caso, '.uj-resp'), { opacity: 1 });
  });
  M.diapositiva('uso-cv', {
    entrada(el) { $$(el, '.uso-caso').forEach(c => c.classList.remove('uj-visto')); $$(el, 'tr').forEach(f => f.classList.remove('uj-si', 'uj-no')); },
    pasos: Object.fromEntries([0, 1, 2].map(i => [2 * i + 2, (el, tl) => { const c = $$(el, '.uso-caso')[i]; tl.call(() => { c.classList.add('uj-visto'); $$(c, 'tbody tr')[+c.dataset.buena].classList.add('uj-si'); }, null, 0); }]))
  });
})();
