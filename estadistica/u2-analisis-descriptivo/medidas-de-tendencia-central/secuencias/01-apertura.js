/* 01-apertura.js: los relevos y los atenuados de D2, D4 y D5. Los estados son clases o valores absolutos, así que ir, volver y
   saltar dan lo mismo. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const $$ = (el, s) => [...el.querySelectorAll(s)];
  const fuera = (tl, xs) => tl.to(xs, { opacity: 0, duration: .35 }, 0);
  /* solo lo de la lista queda al 60 % desde este paso */
  const tenues = (el, tl, s) => tl.call(() => {
    $$(el, '.ap-tenue').forEach(x => x.classList.remove('ap-tenue'));
    if (s) $$(el, s).forEach(x => x.classList.add('ap-tenue'));
  }, null, 0);
  const limpiar = el => $$(el, '.ap-tenue').forEach(x => x.classList.remove('ap-tenue'));

  M.diapositiva('apertura-d2', {
    entrada(el) { gsap.set($$(el, 'h2, .ap-abre'), { opacity: 1 }); },
    pasos: { 3(el, tl) { fuera(tl, $$(el, 'h2, .ap-abre')); } }
  });

  M.diapositiva('apertura-d4', {
    entrada(el) { limpiar(el); gsap.set($$(el, '.ap-estudio'), { opacity: 1 }); },
    pasos: {
      2(el, tl) { tenues(el, tl, '#apertura-estudio'); },
      3(el, tl) { tenues(el, tl, '#apertura-estudio, #apertura-importa'); },
      4(el, tl) { fuera(tl, $$(el, '.ap-estudio')); }
    }
  });

  M.diapositiva('apertura-d5', {
    entrada: limpiar,
    pasos: {
      3(el, tl) { tenues(el, tl, '#apertura-f1'); },
      4(el, tl) { tenues(el, tl, '#apertura-una > *'); },
      5(el, tl) { tenues(el, tl, '#apertura-una > *, #apertura-f3'); },
      6(el, tl) { tenues(el, tl, ''); }
    }
  });
})();
