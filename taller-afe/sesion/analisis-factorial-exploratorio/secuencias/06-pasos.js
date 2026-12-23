/* 06-pasos.js: lo propio de S6-pasos (D20 a D24).
   D21, entrada (2.0), TRANSFORMAR: las siete etapas de la D20 se reducen hasta el lugar del mapa de la secuencia (el del
   motor, que aparece en esa diapositiva) y se van.
   29 nov: D21 a D24 pasaron a dos columnas en sus capas (cómo se saca y cómo se interpreta, sin los resultados de la
   base): ya no hay rectas, barras ni gráfica dibujadas con los datos (la versión anterior está en el respaldo de la
   sesión). Valores absolutos; sin globales. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap) return;
const r1 = n => Math.round(n * 10) / 10;

/* ---------- las etapas de la D20 → el mapa de la secuencia (2.0) ----------
   El mapa del motor va arriba a la derecha del lienzo: sus círculos (radio 22) quedan, en px del escenario, con el
   centro en (1282 + 56·i, −172). 23 dic: las etapas van en columna (una fila de 100 px cada una). Cada número viaja hasta el suyo y se encoge; los nombres y las preguntas se van. */
const ETAPA = { x: 34, y: 4 + 34, paso: 100 }, MAPA = { x: 1282, paso: 56, y: -172, d: 44 / 68 };
const piezas = sec => ({
  caja: sec.querySelector('#pasos-etapas'),
  nums: [...sec.querySelectorAll('#pasos-etapas .num')],
  textos: [...sec.querySelectorAll('#pasos-etapas .texto, #pasos-etapas .hilo')]
});

M.secuencia('pasos', {
  momentos: {
    '2.0'(sec, tl, at = 0) {
      const p = piezas(sec);
      if (!p.caja) return;
      tl.fromTo(p.textos, { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
      p.nums.forEach((n, i) => tl.fromTo(n, { x: 0, y: 0, scale: 1 },
        { x: r1(MAPA.x + MAPA.paso * i - ETAPA.x), y: r1(MAPA.y - (ETAPA.y + ETAPA.paso * i)), scale: MAPA.d, duration: .8, ease: 'power2.inOut', immediateRender: false }, at + .1));
      tl.fromTo(p.caja, { autoAlpha: 1 }, { autoAlpha: 0, duration: .25, ease: 'power1.out', immediateRender: false }, at + .9);
    }
  },
  reiniciar(sec) {
    const p = piezas(sec);
    if (!p.caja) return;
    gsap.set(p.textos, { opacity: 1 });
    gsap.set(p.nums, { x: 0, y: 0, scale: 1 });
    gsap.set(p.caja, { autoAlpha: 1 });
  }
});
})();
