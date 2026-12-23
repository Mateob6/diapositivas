/* 09-parrafo.js: lo propio de S9-parrafo (D31 a D34).
   2.0 · TRANSFORMAR (al entrar a la D33; 29 nov: sale la D32): las ocho etapas de la D31 (23 dic: dos columnas de cuatro) se reducen a los renglones de la lista de chequeo
         (LISTA) y sus textos se van.
   3.0 · la cita se va con la D34; el tachado de «(360)» (lo dibuja NEGAR en la capa del escenario) se va con ella.
   Valores absolutos; sin globales. Lo demás es declarativo, en 09-parrafo.html. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap) return;
const COL = 820, FILA = 180, LISTA = { x: 1040, y: 96, paso: 42, k: .85 }, GUIA = { x: 1010, y: 24, paso: 84, k: 1 };   // GUIA: la lista, más grande, en la actividad
const piezas = sec => ({
  etapas: [...sec.querySelectorAll(':scope > .escenario > .etapa')],
  descs: [...sec.querySelectorAll(':scope > .escenario > .etapa > .desc')]
});
const destino = (i, L = LISTA) => ({ x: L.x - (i >> 2) * COL, y: L.y + i * L.paso - (i % 4) * FILA, scale: L.k });

M.secuencia('parrafo', {
  momentos: {
    '2.0'(sec, tl, at = 0) {
      const p = piezas(sec);
      tl.fromTo(p.descs, { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
      tl.set(p.descs, { display: 'none' }, at + .32);
      p.etapas.forEach((e, i) => tl.fromTo(e, { x: 0, y: 0, scale: 1 },
        Object.assign(destino(i), { duration: .9, ease: 'power2.inOut', immediateRender: false }), at + .2 + i * .03));
      /* la cita espera a que la lista llegue a su columna: si no, los nombres cruzan sobre ella */
      const cita = [...sec.querySelectorAll('#parrafo-c3 > p')];
      tl.set(cita, { opacity: 0 }, at);
      tl.fromTo(cita, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'power1.out', immediateRender: false }, at + 1.05);
    },
    '3.0'(sec, tl, at = 0) {
      /* 23 dic: sin la cita, la guía de 8 partes crece (es lo que se usa en la actividad) */
      piezas(sec).etapas.forEach((e, i) => tl.fromTo(e, destino(i), Object.assign(destino(i, GUIA), { duration: .8, ease: 'power2.inOut', immediateRender: false }), at + .1));
      const capa = sec.querySelector(':scope > .escenario > svg.v-capa');
      const trazos = capa ? [...capa.querySelectorAll('[data-v-creado]')] : [];
      if (trazos.length) tl.fromTo(trazos, { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
    }
  },
  reiniciar(sec) {
    const p = piezas(sec);
    gsap.set([...p.descs, ...sec.querySelectorAll('#parrafo-c3 > p')], { opacity: 1 });
    gsap.set(p.descs, { display: 'block' });
    gsap.set(p.etapas, { x: 0, y: 0, scale: 1, transformOrigin: '0 0' });
  }
});
})();
