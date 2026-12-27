/* 04-tablas.js: las tablas de D16 y D17 desde DATOS.consulta y la columna que se abre en tres (D17). */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D || !D.consulta) return;
  const $$ = (el, s) => [...el.querySelectorAll(s)];
  const G = [['ansiedad', 'Ansiedad'], ['depresion', 'Depresión'], ['adaptativo', 'Adaptativo']];
  const P = D.consulta.porDiagnostico, valores = f => Object.fromEntries(G.map(([c, n]) => [c, f[n]]));
  D.tablasEsq = {
    descriptivos: { columnas: [{ clave: 'medida', nombre: 'Medida' }, { clave: 'sesiones', nombre: 'Sesiones' }], filas: 7, anchos: '64 36' },
    porGrupo: { columnas: [{ clave: 'medida', nombre: 'Medida' }, ...G.map(([clave, nombre]) => ({ clave, nombre }))], filas: 5, anchos: '22 25 27 26' },
    /* la fila del CV entra vacía y se llena en el paso 4 */
    grupos: P.map(f => f.medida === 'CV' ? { medida: f.medida } : { medida: f.medida, ...valores(f) }),
    cv: { [P.findIndex(f => f.medida === 'CV') + 1]: valores(P.find(f => f.medida === 'CV')) }
  };
  /* los colores de cada medida: por número de fila, para que no dependan del idioma */
  const CLASE = { Media: 'ta-media', 'Desviación estándar': 'ta-de', DE: 'ta-de', Rango: 'ta-rango', CV: 'ta-de' };
  const pintar = (el, id, filas) => $$(el, `${id} tbody tr`).forEach((tr, i) => { const c = CLASE[filas[i].medida]; if (c) tr.classList.add(c); });
  M.diapositiva('tablas-d16', { entrada(el) { pintar(el, '#tablas-desc', D.consulta.descriptivos); } });
  const medio = el => el.querySelector('#tablas-grupos tr.ta-de td.c-depresion');
  M.diapositiva('tablas-d17', {
    entrada(el) { pintar(el, '#tablas-grupos', P); medio(el).classList.remove('ta-fuera'); },
    pasos: {
      2(el, tl) {   /* TRANSFORMAR: las tres columnas salen de una sola */
        const filas = $$(el, '#tablas-grupos tr'), w = i => filas[0].cells[i].offsetWidth;
        [0, w(1), w(1) + w(2)].forEach((dx, i) => { if (i) tl.fromTo(filas.map(f => f.cells[i + 1]), { x: -dx }, { x: 0, duration: .9, ease: 'power2.inOut', immediateRender: false }, .35); });
      },
      3(el, tl) { tl.call(() => medio(el).classList.add('ta-fuera'), null, .05); }   /* la DE del medio baja con lo demás */
    }
  });
})();
