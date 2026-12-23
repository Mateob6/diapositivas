/* S3-intervalo (D10 a D15) · lo que no es declarativo.
   1. La caja del diagrama de los tipos en cada diapositiva y el lugar de la recta del año (el mismo dibujo se mueve y
      crece; valores absolutos, en px de la caja fija del escenario, 1640 × 815).
   2. Los recintos que dibujan los verbos sobre el escenario se apagan cuando su paso termina.
   3. En las capas: la pregunta del colegio, grande y sola, que sube y baja al 60 % (D10), y lo que baja al 60 % sin ser
      el paso siguiente (D13 y D14). */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  /* left, top, width, height en cada diapositiva de la secuencia (2 = D11 … 6 = D15) */
  const TIPOS = {
    2: { left: 700, top: 35, width: 940, height: 340 },   // 23 dic: estilo «a los lados»
    3: { left: 766, top: 35, width: 874, height: 300 }
  };
  /* 14 dic: en la D14 de la web ya no está el diagrama; la recta va a la derecha, a 880 px (la franja de la lámina y las
     viñetas quedan a la izquierda) */
  const ANIO = { 3: { left: 800, top: 395, width: 840 }, 4: { left: 530, top: 368, width: 860 } };
  const mover = (sel, CAJA, de, a) => (sec, tl, at) => {
    const f = sec.querySelector(sel);
    if (f) tl.fromTo(f, Object.assign({}, CAJA[de]), Object.assign({ duration: .8, ease: 'power2.inOut', immediateRender: false }, CAJA[a]), at);
  };
  const apagar = (sec, tl, at) => tl.call(() => sec.querySelectorAll('[data-v-creado]:not(svg.v-capa)').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
  /* PDF y celular (23 dic): la recta del CI queda en 60 y 120, las cifras del texto, sin correr el cero */
  if (/[?&](imprimir|movil)\b/.test(location.search) || matchMedia('(orientation: portrait) and (max-width: 760px)').matches)
    document.querySelectorAll('#intervalo-ci').forEach(f => { f.removeAttribute('data-estados'); f.removeAttribute('data-pasos-en'); f.removeAttribute('data-clase-en'); });
  const poner = sec => {
    const t = sec.querySelector('#intervalo-tipos'), a = sec.querySelector('#intervalo-anio');
    if (t) gsap.set(t, TIPOS[2]);
    if (a) gsap.set(a, ANIO[3]);
  };
  M.secuencia('intervalo', {
    preparar: poner,
    reiniciar: poner,
    momentos: {
      '2.0': apagar,
      '3.0': mover('#intervalo-tipos', TIPOS, 2, 3),
      '4.0': mover('#intervalo-anio', ANIO, 3, 4),
      '6.0': apagar
    }
  });

  /* ═════════ las capas ═════════ */
  const at60 = (tl, els, pos = 0) => { if (!M.lectura) tl.to(els, { opacity: 0.6, duration: 0.45 }, pos); };
  /* D10: la pregunta entra grande y sola, a media altura; con las reglas, sube a la línea del título, junto a «Ejemplo»
     (14 dic), y baja al 60 %. Lo que usa la franja de abajo se va cuando entra lo siguiente */
  const GRANDE = { x: 0, y: 250, scale: 1 }, CHICA = { x: 470, y: -76, scale: 0.46 };
  /* (también en el PDF y el celular: comparten la franja y se montarían) */
  const fuera = sel => (el, tl) => tl.to(el.querySelectorAll(sel), { opacity: 0, duration: .3 }, 0);
  M.diapositiva('intervalo-d10', {
    entrada(el) { gsap.set(el.querySelector('.iv-colegio'), Object.assign({ opacity: 1 }, GRANDE)); },
    pasos: {
      1: (el, tl) => {
        const q = el.querySelector('.iv-colegio');
        tl.fromTo(q, Object.assign({}, GRANDE), Object.assign({ duration: .8, ease: 'power2.inOut' }, CHICA), 0);
        at60(tl, q, 0.35);
      },
      5: fuera('.iv-q2'),
      11: fuera('.iv-tres')
    }
  });
  /* D13 (la D14 de la web; 14 dic): mientras la lámina del CI está a página completa (paso 3), la viñeta del año se oculta;
     con el CI (paso 4) vuelve al 60 % */
  /* D14 (la D15 de la web; 23 dic): las dos primeras ideas (lo que mide el cuestionario, que sigue en la Ruta) se van con la
     pregunta, y la pregunta, la respuesta y lo del doble usan su lugar con letra de 38 px. En el PDF y el celular van todas */
  M.diapositiva('intervalo-d14', {
    pasos: { 2: (el, tl) => { if (!M.lectura) tl.to(el.querySelectorAll('.iv-mide > li'), { opacity: 0, duration: .3 }, 0); } }
  });
  M.diapositiva('intervalo-d13', {
    entrada(el) {
      /* la viñeta del año entra en el paso 1: borrarle la opacidad la dejaba escrita sobre la lámina a página completa (también en la
         clase original; 23 dic) */
      gsap.set(el.querySelector('.iv-ej-anio'), M.lectura || M.leyendo ? { clearProps: 'opacity' } : { opacity: 0 });
      /* la lámina del CI espera, oculta, a página completa: al volver, el motor de hoy le quita esas medidas y «revisar» lo
         cuenta como distinto (23 dic; no se ve) */
      if (!M.lectura && !M.leyendo) gsap.set(el.querySelector('.iv-lam-ci'), { left: 0, top: 0, width: 1920, height: 1080, borderRadius: 0, '--lamina-velo': 1 });
    },
    pasos: {
      3: (el, tl) => { if (!M.lectura) tl.to(el.querySelector('.iv-ej-anio'), { opacity: 0, duration: .3 }, 0); },
      4: (el, tl) => { if (!M.lectura) tl.to(el.querySelector('.iv-ej-anio'), { opacity: .6, duration: .45 }, .5); }
    } });
})();
