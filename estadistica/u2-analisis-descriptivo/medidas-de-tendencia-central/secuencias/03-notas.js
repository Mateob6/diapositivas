/* 03-notas.js: la tabla de cambios de D12, desde DATOS.notas, y los atenuados de D12 y D13. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !D || !D.notas) return;
  const n = D.notas, f = (v, d) => M.fmt(v, d), moda = m => m.length ? m.map(v => f(v, 1)).join(' y ') : 'No hay';
  const coma = v => v.toFixed(1).replace('.', ',');   /* con coma también en inglés: es la clave de su traducción */
  const fila = (cambio, m) => ({ cambio, media: f(m.media, 2), mediana: f(m.mediana, 1), moda: moda(m.modas) });
  D.notasTabla = {
    esquema: { columnas: [{ clave: 'cambio', nombre: 'Cambio' }, { clave: 'media', nombre: 'Media' }, { clave: 'mediana', nombre: 'Mediana' }, { clave: 'moda', nombre: 'Moda' }], filas: 4, anchos: '52 14 18.5 15.5' },
    textos: [fila('Las notas de partida', n.partida), ...n.cambios.map(c => fila(`${c.curso}: de\u00a0${coma(c.de)}\u00a0a\u00a0${coma(c.a)}`, c))]
  };
  /* en cada paso, lo que baja al 60 % */
  const tenue = (raiz, sel, col) => (el, tl) => tl.call(() => {
    const d = document.querySelector(raiz) || el;
    d.querySelectorAll('.no-tenue').forEach(x => x.classList.remove('no-tenue'));
    if (sel) d.querySelectorAll(sel).forEach(x => x.classList.add('no-tenue'));
    /* D12: la columna de la medida que se nombra queda encendida en la tabla, que es donde se comprueba */
    d.classList.remove('ve-media', 've-mediana', 've-moda');
    if (col) d.classList.add('ve-' + col);
  }, null, 0);
  M.secuencia('notas', {
    momentos: {
      '1.1': tenue('#notas-d12', ''),
      '1.8': tenue('#notas-d12', '.no-intro', 'media'),
      '1.9': tenue('#notas-d12', '.no-intro, .no-usos > :nth-child(1)', 'mediana'),
      '1.10': tenue('#notas-d12', '.no-intro, .no-usos > :nth-child(-n+2)', 'moda'),
      '2.3': tenue('#notas-d13', ''),
      '2.4': tenue('#notas-d13', '.no-media'),
      '2.5': tenue('#notas-d13', '.no-flechas')
    },
    reiniciar(sec) { sec.querySelectorAll('.no-tenue').forEach(x => x.classList.remove('no-tenue')); const d = sec.querySelector('#notas-d12'); if (d) d.classList.remove('ve-media', 've-mediana', 've-moda'); }
  });
})();
