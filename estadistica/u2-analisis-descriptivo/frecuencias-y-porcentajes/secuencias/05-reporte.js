/* 05-reporte.js: D21. La plantilla y su ejemplo se ven juntos en el paso 2: la plantilla se corre a la derecha cuando entra el
   ejemplo, y en el paso 3 le deja ese lugar a las preguntas (antes salía al entrar el ejemplo). En la lectura (PDF y celular),
   el CSS la deja sobre el ejemplo. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const X = 886;                                    /* de la columna izquierda (140) a la de las preguntas, con su aire (1026) */
  M.diapositiva('cruce-d20', {
    entrada(el) { gsap.set(el.querySelector('.c20-plantilla'), { x: 0 }); },
    pasos: {
      2(el, tl) { tl.fromTo(el.querySelector('.c20-plantilla'), { x: 0 }, { x: X, duration: .7, ease: 'power2.inOut', immediateRender: false }, 0); },
      3(el, tl) { tl.fromTo(el.querySelector('.c20-plantilla'), { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, 0); }
    }
  });
})();
