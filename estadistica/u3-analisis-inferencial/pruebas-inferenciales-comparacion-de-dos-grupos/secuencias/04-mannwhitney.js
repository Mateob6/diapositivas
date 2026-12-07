/* 04-mannwhitney.js: S4-mannwhitney. El texto del marco sale de DATOS.esquemas.casos.satisfaccion, y lo que dibujan los
   verbos en el escenario (recintos y notas de la fila de rangos y de los histogramas) se retira al cambiar de logro. */
(() => {
  const M = window.Motor;
  const retirar = (sec, tl, at = 0) => {
    const els = [...sec.querySelectorAll(':scope > .escenario [data-v-creado]')].filter(e => !e.matches('svg.v-capa'));
    if (els.length) tl.to(els, { opacity: 0, duration: .3, ease: 'power1.out' }, at);
  };
  M.secuencia('mannwhitney', {
    preparar(sec) {
      const marco = sec.querySelector('#mannwhitney-marco'), d = window.DATOS || {};
      const caso = d.esquemas && d.esquemas.casos && d.esquemas.casos.satisfaccion;
      if (marco && caso) { marco.dataset.h0 = caso.h0; marco.dataset.h1 = caso.h1; marco.dataset.simbolos = caso.simbolos; }
    },
    momentos: {
      '2.5': retirar,   /* el recinto de las 30 posiciones altas se va al pasar a la H0 (antes de las medianas) */
      '3.0': retirar,
      '3.2': retirar,
      '4.0': retirar
    }
  });
})();
