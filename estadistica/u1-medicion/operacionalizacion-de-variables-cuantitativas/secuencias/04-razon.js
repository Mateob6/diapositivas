/* S4-razon (D16 a D19) · lo que no es declarativo.
   1. La caja del diagrama de los tipos en cada diapositiva (el mismo dibujo se mueve; valores absolutos, en px de la caja
      fija del escenario, 1640 × 815).
   2. El recuadro del 0 ms (D17.1) se apaga cuando su paso termina.
   3. (14 dic: la flecha de la D19.3 salió con las reglas, que pasaron a 04-reglas.*)
   4. GAP-local (puerta 2): la prueba de tiempo de reacción de la D17. Un toque en «Probar» apaga el círculo; se enciende
      tras una espera al azar (DATOS.medidas.reaccion.prueba) y el toque siguiente registra el tiempo: su marca (d) cae en
      la recta, con las copias del tramo de 200 ms, y la frase viva dice cuántas veces cabe. En el PDF no responde. */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  /* left, top, width, height en cada diapositiva de la secuencia (1 = D16, 3 = D18 y D19) */
  /* 14 dic: el diagrama solo va en la D16 (la D17 de la web); se oculta en la D17 y no vuelve */
  const TIPOS = { 1: { left: 800, top: -95, width: 840, height: 290 }   /* 23 dic: sube junto al título, que es corto */ };
  const apagar = (sec, tl, at) => tl.call(() => sec.querySelectorAll('[data-v-creado]:not(svg.v-capa)').forEach(e => gsap.set(e, { opacity: 0 })), null, at);

  /* ═════════ la prueba de tiempo de reacción (D17) ═════════ */
  const prueba = sec => {
    const b = sec.querySelector('.rz-probar'), frase = sec.querySelector('.rz-vivo'), fig = sec.querySelector('.rz-ms');
    if (!b || !frase || !fig || b._rz) return;
    b._rz = true;
    /* 14 dic: los textos que solo salen al tocar el botón se piden aquí, para que «traducir» los recoja en i18n/en.js */
    ['Espere la luz', '¡Ahora!', 'Antes de la luz. Se repite.', 'Intento'].forEach(M.t);
    const D = (window.DATOS && window.DATOS.medidas && window.DATOS.medidas.reaccion) || {};
    const P = D.prueba || { esperaMin: 1500, esperaMax: 4000, referencia: 200 }, tope = D.a || 700;
    const rot = b.querySelector('span');
    let fase = 'listo', espera = null, t0 = 0;
    const pintar = (f, texto) => { fase = f; b.dataset.fase = f; rot.textContent = M.t(texto); };
    const decir = t => { frase.textContent = t; };
    const listo = () => { if (espera) { espera.kill(); espera = null; } pintar('listo', 'Probar'); };
    /* 14 dic: cada intento deja su punto en la recta (puntos=+v de figure.medida) y la marca va al último */
    let n = 0;
    const registrar = ms => {
      const c = M.controlador(fig), v = Math.min(ms, tope);
      n += 1;
      if (c) c.aplicar(`marca=d:${v}; puntos=+${v}; cifras=no`);   /* la cifra va en la frase: sobre la marca taparía su punto */
      decir(`${M.t('Intento')} ${n}: ${M.fmt(ms, 0)} ms.`);
    };
    const reiniciar = () => {
      const c = M.controlador(fig);
      n = 0; listo(); decir('');
      if (c) c.aplicar('marca=d:no; puntos=no');
    };
    const borrar = sec.querySelector('.rz-reiniciar');
    if (borrar) {
      borrar.addEventListener('pointerdown', e => { e.stopPropagation(); if (!M.leyendo) reiniciar(); });
      borrar.addEventListener('click', e => { e.stopPropagation(); borrar.blur(); });
    }
    b.addEventListener('pointerdown', e => {
      e.stopPropagation();
      if (M.leyendo) return;
      const ahora = performance.now();
      if (fase === 'listo') {
        decir('');
        pintar('espera', 'Espere la luz');
        espera = gsap.delayedCall((P.esperaMin + Math.random() * (P.esperaMax - P.esperaMin)) / 1000, () => {
          espera = null;
          pintar('luz', '¡Ahora!');
          t0 = performance.now();
          requestAnimationFrame(() => { if (fase === 'luz') t0 = performance.now(); });   // cuando la luz ya se pintó
        });
      } else if (fase === 'espera') { listo(); decir(M.t('Antes de la luz. Se repite.')); }
      else { const ms = Math.max(1, Math.round(ahora - t0)); listo(); registrar(ms); }
    });
    b.addEventListener('click', e => { e.stopPropagation(); b.blur(); });
    /* lo hecho a mano dura hasta el próximo cambio de paso */
    document.addEventListener('motor:cambio', () => { n = 0; listo(); decir(''); });
  };

  const poner = sec => {
    const t = sec.querySelector('#razon-tipos');
    if (t) gsap.set(t, TIPOS[1]);
  };
  M.secuencia('razon', {
    preparar(sec) { poner(sec); prueba(sec); },
    reiniciar: poner,
    momentos: {
      '1.2': apagar,
      '2.2': apagar
    }
  });
})();
