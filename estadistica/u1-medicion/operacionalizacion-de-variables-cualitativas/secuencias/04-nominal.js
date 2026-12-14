/* S4-nominal (D14 a D19) · lo que no es declarativo.
   1. La caja del diagrama de los tipos y la de Redes en cada diapositiva (TRANSFORMAR: el mismo dibujo se mueve y cambia
      de tamaño; la capa de las bandejas lo sigue sola). Valores absolutos, en px de la caja fija del escenario (1640 × 815).
   2. Los recintos que dibujan los verbos sobre el escenario se apagan cuando su paso termina. */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  /* left, top, width, height en cada diapositiva de la secuencia (1 = D14 … 6 = D19) */
  const ARBOL = {
    1: { left: 840, top: 140, width: 800, height: 420 },
    2: { left: 840, top: 0, width: 800, height: 310 },
    3: { left: 0, top: 0, width: 1640, height: 722 },
    6: { left: 0, top: 300, width: 780, height: 400 }
  };
  const REDES = {
    2: { left: 710, top: 330, width: 930, height: 485 },
    4: { left: 710, top: 130, width: 930, height: 330 }
  };
  const fig = (sec, s) => sec.querySelector(s);
  const mover = (sel, CAJA, de, a) => (sec, tl, at) => {
    const f = fig(sec, sel);
    if (f) tl.fromTo(f, Object.assign({}, CAJA[de]), Object.assign({ duration: .8, ease: 'power2.inOut' }, CAJA[a]), at);
  };
  const apagar = (sec, tl, at) => tl.call(() => sec.querySelectorAll('[data-v-creado]:not(svg.v-capa)').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
  const poner = sec => {
    const a = fig(sec, '#nominal-tipos'), r = fig(sec, '#nominal-redes');
    if (a) gsap.set(a, ARBOL[1]);
    if (r) gsap.set(r, REDES[2]);
    /* los códigos de Redes llevan su opacidad desde el comienzo, como al reconstruir (ida igual a vuelta) */
    sec.querySelectorAll('#nominal-redes g.codigo-caja').forEach(e => { e.style.opacity = '1'; });
    /* la mascota va sin códigos (data-codigos="no"): ocultos desde el comienzo, como al reconstruir */
    sec.querySelectorAll('.nm-masc g.codigo-caja').forEach(e => { e.style.opacity = '0'; });
  };
  /* D20 del pie, paso 4 (13 dic): con la mascota, la regla «Excluyentes» vuelve al 100 % */
  const excluyentes = (sec, tl, at) => {
    const li = sec.querySelector('#nominal-d17 .nm-reglas > li:nth-child(2)');
    if (li) tl.to(li, { opacity: 1, duration: .45 }, at);
  };

  M.secuencia('nominal', {
    preparar: poner,
    reiniciar: poner,
    momentos: {
      '2.0': mover('#nominal-tipos', ARBOL, 1, 2),
      '2.3': apagar,
      '3.0': (sec, tl, at) => { apagar(sec, tl, at); mover('#nominal-tipos', ARBOL, 2, 3)(sec, tl, at); },
      '4.0': apagar,
      '4.4': excluyentes,
      '5.0': apagar,
      '6.0': (sec, tl, at) => { apagar(sec, tl, at); mover('#nominal-tipos', ARBOL, 3, 6)(sec, tl, at); }
    }
  });
})();
