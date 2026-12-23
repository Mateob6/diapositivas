/* S3-cualicuanti (D9 a D13) · lo que no es declarativo.
   1. La caja del diagrama de los tipos en cada diapositiva (TRANSFORMAR: el mismo dibujo se mueve y cambia de tamaño;
      la capa de las bandejas lo sigue sola). Valores absolutos, en px de la caja fija del escenario (1640 × 815).
   2. Los recintos que dibujan los verbos sobre el escenario se apagan cuando su paso termina. */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  /* left, top, width, height en cada diapositiva de la secuencia (1 = D9 … 5 = D13) */
  const CAJA = {   // 23 dic: estilo «a los lados»
    1: { left: 730, top: 145, width: 910, height: 460 },
    2: { left: 0, top: -8, width: 1640, height: 330 },
    3: { left: 690, top: 72, width: 950, height: 700 },
    4: { left: 870, top: 41, width: 770, height: 720 },
    5: { left: -120, top: 250, width: 810, height: 400 }
  };
  const arbol = sec => sec.querySelector('#cualicuanti-tipos');
  const mover = (de, a) => (sec, tl, at) => {
    const f = arbol(sec);
    if (f) tl.fromTo(f, Object.assign({}, CAJA[de]), Object.assign({ duration: .8, ease: 'power2.inOut' }, CAJA[a]), at);
  };
  const apagar = (sec, tl, at) => tl.call(() => sec.querySelectorAll('[data-v-creado]:not(svg.v-capa)').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
  /* al preparar o reconstruir, la suma de la D14 vuelve a como está en el HTML (lo que dejó el paso 4 no se arrastra hacia atrás) */
  const poner = sec => {
    const f = arbol(sec); if (f) gsap.set(f, CAJA[1]);
    /* el motor sube la cifra de una marca cuando choca con la otra («32 mm» sobre «57 mm») y no la baja al quitar la marca:
       aquí vuelve a su altura al reconstruir, para que ir y volver den lo mismo (23 dic) */
    sec.querySelectorAll('#cualicuanti-analogica text.cifra-marca').forEach(t => {
      if (t.dataset.y0 == null) t.dataset.y0 = t.getAttribute('y'); else t.setAttribute('y', t.dataset.y0);
    });
    const suma = sec.querySelectorAll('.cc-sa, .cc-sb, .cc-tot');
    gsap.killTweensOf(suma); gsap.set(suma, { clearProps: 'all' });
    const tot = sec.querySelector('.cc-tot'); if (tot) tot.textContent = '1.175.979.989';
  };
  /* D12 (pie: D14), 13 dic: «intentar sumar dos cédulas». En el paso 4 cada número viaja de su cédula a su renglón de la
     suma y el total se cuenta desde el primero; el paso 5 lo tacha (NEGAR, en el HTML) */
  const PUNTOS = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const escala = () => { const l = document.getElementById('lienzo'); return (l && l.getBoundingClientRect().width / 1920) || 1; };
  const sumar = (sec, tl, at) => {
    const q = s => sec.querySelector(s);
    [['.cc-ced-a .cc-ced-num', '.cc-sa'], ['.cc-ced-b .cc-ced-num', '.cc-sb']].forEach(([de, a], i) => {
      const d = q(de), e = q(a);
      if (!d || !e) return;
      let o = null;
      const off = () => o || (o = (() => { const r = d.getBoundingClientRect(), s = e.getBoundingClientRect(), k = escala();
        return { x: (r.right - s.right) / k, y: (r.top - s.top) / k }; })());
      tl.fromTo(e, { x: () => off().x, y: () => off().y }, { x: 0, y: 0, duration: .9, ease: 'power2.inOut', immediateRender: false }, at + i * .25);
    });
    const tot = q('.cc-tot'), v = { n: 0 };
    if (!tot) return;
    tl.set(tot, { opacity: 0 }, at);
    tl.set(tot, { opacity: 1 }, at + 1.25);
    tl.fromTo(v, { n: 1144027385 }, { n: 1175979989, duration: .9, ease: 'power1.out', immediateRender: false,
      onUpdate: () => { tot.textContent = PUNTOS(v.n); } }, at + 1.25);
  };

  M.secuencia('cualicuanti', {
    preparar: poner,
    reiniciar: poner,
    momentos: {
      '2.0': mover(1, 2),
      '3.0': (sec, tl, at) => { apagar(sec, tl, at); mover(2, 3)(sec, tl, at); },   // 13 dic: apaga las flechas de la D12
      '4.0': (sec, tl, at) => { apagar(sec, tl, at); mover(3, 4)(sec, tl, at); },
      '4.2': apagar,
      '4.4': sumar,
      '5.0': (sec, tl, at) => { apagar(sec, tl, at); mover(4, 5)(sec, tl, at); }
    }
  });
})();
