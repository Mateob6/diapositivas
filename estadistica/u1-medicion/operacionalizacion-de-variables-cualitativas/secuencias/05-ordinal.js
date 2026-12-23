/* S5-ordinal (D20 a D24) · lo que no es declarativo.
   1. La caja del diagrama de los tipos en cada diapositiva (TRANSFORMAR: el mismo dibujo se mueve y cambia de tamaño;
      la capa de las bandejas lo sigue sola). Valores absolutos, en px de la caja fija del escenario (1640 × 815).
   2. Los recintos que dibujan los verbos sobre el escenario se apagan cuando su paso termina. */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  /* left, top, width, height en cada diapositiva de la secuencia (1 = D20, 2 = D21 nueva, sin árbol, … 6 = D25) */
  const ARBOL = {   // 23 dic: estilo «a los lados»
    1: { left: 780, top: -48, width: 860, height: 390 },
    3: { left: 0, top: 0, width: 1640, height: 800 },
    4: { left: 680, top: -22, width: 960, height: 790 },
    5: { left: 370, top: 46, width: 1270, height: 732 },
    6: { left: 0, top: 262, width: 850, height: 420 }
  };
  /* Formacion (13 dic, ronda 2): solo en la D23 del pie, abajo y a todo el ancho, para que las cinco cajas quepan en un renglón */
  const FORMACION = { 1: { left: 0, top: 322, width: 1640, height: 470 } };   // su tamaño natural a todo el ancho (letra de 34 px)
  const fig = (sec, s) => sec.querySelector(s);
  const mover = (de, a) => (sec, tl, at) => {
    const f = fig(sec, '#ordinal-tipos');
    if (f) tl.fromTo(f, Object.assign({}, ARBOL[de]), Object.assign({ duration: .8, ease: 'power2.inOut' }, ARBOL[a]), at);
  };
  const apagar = (sec, tl, at) => tl.call(() => sec.querySelectorAll('[data-v-creado]:not(svg.v-capa)').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
  const poner = sec => {
    const a = fig(sec, '#ordinal-tipos'); if (a) gsap.set(a, ARBOL[1]);
    const f = fig(sec, '#ordinal-formacion'); if (f) gsap.set(f, FORMACION[1]);
    /* los códigos de Formacion llevan su opacidad desde el comienzo, como al reconstruir (ida igual a vuelta; como Redes) */
    sec.querySelectorAll('#ordinal-formacion g.codigo-caja, #ordinal-hambre g.codigo-caja').forEach(e => { e.style.opacity = '1'; });
  };

  M.secuencia('ordinal', {
    preparar: poner,
    reiniciar: poner,
    momentos: {
      '1.3': apagar,
      '2.0': apagar,
      '3.0': mover(1, 3),
      '4.0': mover(3, 4),
      '5.0': mover(4, 5),
      '6.0': (sec, tl, at) => { apagar(sec, tl, at); mover(5, 6)(sec, tl, at); }
    }
  });
})();
