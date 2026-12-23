/* 04-tablas.js: las tablas de D16 y D17 desde DATOS.consulta, la columna que se abre en tres (D17) y las cifras que se señalan en
   las salidas de R y Python (D14 y D18). */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D || !D.consulta) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  const G = [['ansiedad', 'Ansiedad'], ['depresion', 'Depresión'], ['adaptativo', 'Adaptativo']];
  D.tablasEsq = {
    descriptivos: { columnas: [{ clave: 'medida', nombre: 'Medida' }, { clave: 'sesiones', nombre: 'Sesiones' }], filas: 7, anchos: '55 45' },
    porGrupo: { columnas: [{ clave: 'medida', nombre: 'Medida' }, ...G.map(([clave, nombre]) => ({ clave, nombre }))], filas: 3, anchos: '22 25 27 26' },
    /* como en el Word: 10,9 y no 10,90 */
    grupos: D.consulta.porDiagnostico.map(f => ({ medida: f.medida, ...Object.fromEntries(G.map(([c, n]) => [c, String(f[n]).replace(/(,\d)0$/, '$1')])) }))
  };
  const pintar = (el, id) => $$(el, `${id} tbody tr`).forEach(tr => {
    const n = tr.cells[0].textContent.trim();
    tr.classList.toggle('ta-media', n === M.t('Media')); tr.classList.toggle('ta-mediana', n === M.t('Mediana'));
  });
  M.diapositiva('tablas-d16', {
    entrada(el) { pintar(el, '#tablas-desc'); },
    pasos: { 3(el, tl) { tl.call(() => llave(el), null, 0); } }
  });
  /* la llave entre las filas Media y Mediana, medida cuando la tabla ya está en su lugar */
  function llave(el) {
      const filas = $$(el, '#tablas-desc tbody tr'), a = filas.find(f => f.matches('.ta-media')), b = filas.find(f => f.matches('.ta-mediana')), nota = $(el, '.ta-nota');
      if (!a || !b) return;
      const alto = n => { let y = 0; for (let p = n; p && p !== el; p = p.offsetParent) y += p.offsetTop; return y; }, fig = $(el, '#tablas-desc');
      const y0 = alto(a) + 14, y1 = alto(b) + b.offsetHeight - 14, x = fig.offsetLeft + fig.offsetWidth + 14;
      Object.assign($(el, '.ta-llave').style, { left: x + 'px', top: y0 + 'px', height: y1 - y0 + 'px' });
      Object.assign(nota.style, { left: x + 40 + 'px', top: (y0 + y1) / 2 - nota.offsetHeight / 2 + 'px' });
  }
  M.diapositiva('tablas-d17', {
    entrada(el) { pintar(el, '#tablas-grupos'); },
    pasos: {
      2(el, tl) {   /* TRANSFORMAR: las tres columnas salen de una sola */
        const filas = $$(el, '#tablas-grupos tr'), w = i => filas[0].cells[i].offsetWidth;
        [0, w(1), w(1) + w(2)].forEach((dx, i) => { if (i) tl.fromTo(filas.map(f => f.cells[i + 1]), { x: -dx }, { x: 0, duration: .9, ease: 'power2.inOut', immediateRender: false }, .35); });
      }
    }
  });
  const marcar = id => M.diapositiva(id, {
    entrada(el) { $$(el, '.ta-m').forEach(m => m.classList.remove('ta-vista')); },
    pasos: { 3(el, tl) { tl.call(() => $$(el, '.ta-m').forEach(m => m.classList.add('ta-vista')), null, 0); } }
  });
  marcar('tablas-d14'); marcar('tablas-d18');
})();
