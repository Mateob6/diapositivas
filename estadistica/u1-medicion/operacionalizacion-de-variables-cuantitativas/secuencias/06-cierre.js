/* S6-cierre (D24 a D27) · lo que no es declarativo: la caja del diagrama de los tipos en cada diapositiva
   (el mismo dibujo se mueve; valores absolutos, en px de la caja fija del escenario, 1640 × 815).
   2 = D25 (el quiz, a la derecha con sus cuatro bandejas); 4 = D27 (reducido abajo a la derecha, sin bandejas). */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  const TIPOS = {
    2: { left: 590, top: 0, width: 1050, height: 815 },   /* 14 dic: más angosto, para la mesa del quiz (como la Clase 3) */
    4: { left: 700, top: 545, width: 940, height: 268 }
  };
  const poner = sec => { const t = sec.querySelector('#cierre-tipos'); if (t) gsap.set(t, TIPOS[2]); };
  M.secuencia('cierre', {
    preparar: poner,
    reiniciar: poner,
    momentos: {
      /* en la D26 el escenario está oculto: el árbol cambia de caja sin verse y aparece en la D27.1 */
      '4.0': (sec, tl, at) => {
        const t = sec.querySelector('#cierre-tipos');
        if (t) tl.fromTo(t, Object.assign({}, TIPOS[2]), Object.assign({ duration: .01, immediateRender: false }, TIPOS[4]), at);
      }
    }
  });
})();
