/* 09-parrafo.js: lo propio de S9-parrafo (D31 a D34).
   2.0 · TRANSFORMAR (al entrar a la D33; 29 nov: sale la D32): las ocho etapas de la D31 (dos filas de cuatro) se reducen a los renglones de la lista de chequeo
         (x = 1070, y = 80 + 50·i, escala 0,94) y sus textos se van.
   3.0 · la cita se va con la D34; el tachado de «(360)» (lo dibuja NEGAR en la capa del escenario) se va con ella.
   Valores absolutos; sin globales. Lo demás es declarativo, en 09-parrafo.html. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap) return;
const COL = 413, FILA = [90, 420], LISTA = { x: 1070, y: 80, paso: 50, k: .94 };
const piezas = sec => ({
  etapas: [...sec.querySelectorAll(':scope > .escenario > .etapa')],
  descs: [...sec.querySelectorAll(':scope > .escenario > .etapa > .desc')]
});
const destino = i => ({ x: LISTA.x - (i % 4) * COL, y: LISTA.y + i * LISTA.paso - FILA[i >> 2], scale: LISTA.k });

M.secuencia('parrafo', {
  momentos: {
    '2.0'(sec, tl, at = 0) {
      const p = piezas(sec);
      tl.fromTo(p.descs, { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
      p.etapas.forEach((e, i) => tl.fromTo(e, { x: 0, y: 0, scale: 1 },
        Object.assign(destino(i), { duration: .9, ease: 'power2.inOut', immediateRender: false }), at + .2 + i * .03));
    },
    '3.0'(sec, tl, at = 0) {
      const capa = sec.querySelector(':scope > .escenario > svg.v-capa');
      const trazos = capa ? [...capa.querySelectorAll('[data-v-creado]')] : [];
      if (trazos.length) tl.fromTo(trazos, { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
    }
  },
  reiniciar(sec) {
    const p = piezas(sec);
    gsap.set(p.descs, { opacity: 1 });
    gsap.set(p.etapas, { x: 0, y: 0, scale: 1, transformOrigin: '0 0' });
  }
});
})();
