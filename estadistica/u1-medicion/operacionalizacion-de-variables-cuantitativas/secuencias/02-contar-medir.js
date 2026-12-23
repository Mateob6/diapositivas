/* S2-contar-medir (D4 a D9) · lo que no es declarativo.
   1. (14 dic, cosecha) La mano que cuenta y la regla que mide de la D4 pasó al motor: figure.conteo-medida3d
      (motor/tres/tres.js), con sus pasos en data-estados. Aquí solo queda su lugar (el .css) y cuándo recibe el puntero.
   2. El lugar de las dos rectas en cada diapositiva (el mismo dibujo se mueve; valores absolutos en px de la caja fija).
      Desde el 13 dic la discreta también cambia de ancho: 880 px en la D5 y 1300 en la D6 (el dibujo crece con su ancho).
   3. Lo que baja al 60 % y vuelve en las capas (D4 y D5), y qué figura recibe el puntero en cada diapositiva.
   4. Pieza propia de la D5 (13 dic): la fila de los hermanos (div.cm-fila). Una persona en plano (el maniquí de la D4,
      `silueta`) sobre cada entero de la recta, que aparece con cada salto de la marca (2.3), y media persona sobre el
      2,5, que aparece y se tacha (2.4). El lugar de cada persona sale de los puntos de la recta.
   5. Tanda 3 (13 dic): en la D7 las dos rectas miden 880 px, como en la D5; en la D8 se van (cada ejemplo trae su regla) y
      vuelven en la D9; la guía de mirada de la D7 y la D9 (al entrar una viñeta, las anteriores bajan al 60 %). */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !M.componente || !gsap) return;

  /* el maniquí en plano de la fila de los hermanos de la D5 (el mismo del respaldo SVG de la D4, que ya es del motor): de `arriba` a `abajo`,
     centrado en cx; mide 120/324 de su alto de ancho */
  const silueta = (padre, cx, arriba, abajo, cls = 'cm-z') => {
    const h = abajo - arriba, u = h / 324, g = M.svg('g', {}, padre), z = (tag, at) => M.svg(tag, Object.assign({ class: cls }, at), g);
    z('circle', { cx, cy: arriba + 27 * u, r: 27 * u });
    z('rect', { x: cx - 36 * u, y: arriba + 60 * u, width: 72 * u, height: 125 * u, rx: 16 * u });
    [-1, 1].forEach(l => {
      z('rect', { x: cx + l * 50 * u - 10 * u, y: arriba + 62 * u, width: 20 * u, height: 120 * u, rx: 10 * u });
      z('rect', { x: cx + l * 18 * u - 14 * u, y: arriba + 189 * u, width: 28 * u, height: 135 * u, rx: 12 * u });
    });
    return g;
  };

  /* la figura solo recibe el puntero en su diapositiva */
  document.addEventListener('motor:cambio', e => {
    const d = e.detail || {}, id = d.el && d.el.id;
    document.querySelectorAll('section.secuencia#contar-medir').forEach(sec => { sec.dataset.activa = id || ''; });
  });

  /* ═════════ el lugar de las rectas (left, top y width, en px de la caja fija; k = 2 es la D5 … 6, la D9) ═════════
     En la D8 (k = 5) no se ven: esperan, ocultas, en su lugar de la D9 */
  const POS = {
    disc: { 2: { left: 850, top: 420, width: 790 }, 3: { left: 25, top: 522, width: 1100 }, 4: { left: 925, top: 90, width: 715 }, 5: { left: 860, top: 110, width: 760 }, 6: { left: 860, top: 130, width: 750 } },
    cont: { 4: { left: 925, top: 380, width: 715 }, 5: { left: 860, top: 380, width: 760 }, 6: { left: 860, top: 440, width: 750 } }
  };
  const recta = (sec, q) => sec.querySelector(q === 'disc' ? 'figure[id="contar-medir-disc"]' : 'figure[id="contar-medir-cont"]');
  const mover = (q, de, a) => (sec, tl, at) => {
    const f = recta(sec, q);
    if (f) tl.fromTo(f, Object.assign({}, POS[q][de]), Object.assign({ duration: .8, ease: 'power2.inOut', immediateRender: false }, POS[q][a]), at);
  };
  /* ═════════ la fila de los hermanos (pieza propia de la D5): una persona sobre cada entero y media sobre el 2,5 ═════════ */
  const FILA = { ancho: POS.disc[2].width, alto: 290, n: 5, hasta: 3 };
  const fila = sec => {
    const caja = sec.querySelector('.cm-fila');
    if (!caja) return null;
    if (caja._fila) return caja._fila;
    /* el lugar de cada entero sale de los puntos de la recta (el primero y el último; la regla mide 780 en su dibujo) */
    const f = recta(sec, 'disc'), cx = f ? [...f.querySelectorAll('circle.punto')].map(c => +c.getAttribute('cx')).filter(Number.isFinite) : [];
    const x0 = cx.length > 1 ? cx[0] : 42, x1 = cx.length > 1 ? cx[cx.length - 1] : 732, k = FILA.ancho / 780;
    const X = v => (x0 + v / 5 * (x1 - x0)) * k, H = FILA.alto, w = H * 120 / 324;
    const svg = M.svg('svg', { viewBox: `0 0 ${FILA.ancho} ${H}`, 'aria-hidden': 'true' }, caja);
    const pers = Array.from({ length: FILA.n }, (_, i) => { const g = silueta(svg, X(i + 1), 0, H, 'cm-pz'); g.setAttribute('class', 'cm-p'); return g; });
    /* media persona: la mitad izquierda de un maniquí, centrada sobre el 2,5 */
    const xm = X(2.5), defs = M.svg('defs', {}, svg), clip = M.svg('clipPath', { id: 'contar-medir-mitad' }, defs);
    M.svg('rect', { x: xm - w / 4 - 4, y: -4, width: w / 2 + 4, height: H + 8 }, clip);
    const media = M.svg('g', { class: 'cm-media', 'clip-path': 'url(#contar-medir-mitad)' }, svg);
    silueta(media, xm + w / 4, 0, H, 'cm-pz');
    const tacha = M.svg('path', { class: 'cm-tacha', d: `M${(xm - 34).toFixed(1)} ${(H / 2 - 34).toFixed(1)}l68 68m0 -68l-68 68` }, svg);
    return (caja._fila = { pers, media, tacha });
  };
  const filaCero = sec => { const F = fila(sec); if (F) gsap.set([...F.pers, F.media, F.tacha], { opacity: 0 }); };
  const baja = () => M.lectura ? 1 : 0.6;
  /* a mano (la marca queda libre desde el 2.4): hay tantas personas como diga la marca; al volver, las del paso */
  document.addEventListener('motor:perilla', e => {
    const d = e.detail || {}, f = d.figura, sec = f && f.id === 'contar-medir-disc' ? f.closest('section.secuencia') : null;
    if (!sec || sec.dataset.activa !== 'contar-medir-d5' || !(d.origen === 'mano' || d.origen === 'vuelta')) return;
    const F = fila(sec);
    if (!F) return;
    if (d.origen === 'mano') F.pers.forEach((p, i) => gsap.set(p, { opacity: i < Math.round(d.valor) ? 1 : 0 }));
    else if (d.final) F.pers.forEach((p, i) => gsap.set(p, { opacity: i < FILA.hasta ? baja() : 0 }));
  });
  const poner = sec => {
    const d = recta(sec, 'disc'), c = recta(sec, 'cont');
    if (d) gsap.set(d, POS.disc[2]);
    if (c) gsap.set(c, POS.cont[4]);
    filaCero(sec);
  };
  M.secuencia('contar-medir', {
    preparar: poner,
    reiniciar: poner,
    momentos: {
      /* 2.3: con cada salto de la marca (0 → 1 → 2 → 3) aparece una persona sobre su entero. La marca entra en 0 a los
         0,5 s y cada salto dura 0,45 s, con 0,12 s de pausa (figure.medida, viajar) */
      '2.3': (sec, tl, at) => {
        const F = fila(sec);
        if (!F) return;
        for (let i = 0; i < FILA.hasta; i++) tl.fromTo(F.pers[i], { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, at + .5 + i * .57 + .2);
      },
      /* 2.4 NEGAR: media persona sobre el 2,5, que aparece y se tacha; las tres personas bajan al 60 % */
      '2.4': (sec, tl, at) => {
        const F = fila(sec);
        if (!F) return;
        tl.fromTo(F.pers.slice(0, FILA.hasta), { opacity: 1 }, { opacity: baja(), duration: .4, immediateRender: false }, at);
        tl.fromTo(F.media, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .1);
        tl.fromTo(F.tacha, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at + .7);
      },
      '3.0': mover('disc', 2, 3),
      '4.0': mover('disc', 3, 4),
      /* 5.0 (tanda 3): las dos rectas se van (cada ejemplo de la D8 trae su regla) y esperan en su lugar de la D9 */
      '5.0': (sec, tl, at) => ['disc', 'cont'].forEach(q => {
        const f = recta(sec, q);
        if (!f) return;
        tl.fromTo(f, { opacity: 1 }, { opacity: 0, duration: .4, immediateRender: false }, at);
        tl.fromTo(f, Object.assign({}, POS[q][4]), Object.assign({ duration: 0, immediateRender: false }, POS[q][5]), at + .4);
      }),
      /* 6.0: vuelven en la D9, ya en su lugar */
      '6.0': (sec, tl, at) => ['disc', 'cont'].forEach(q => {
        const f = recta(sec, q);
        if (f) tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: .5, immediateRender: false }, at + .2);
      })
    }
  });

  /* ═════════ las capas ═════════ */
  const at60 = (tl, els, pos = 0) => { if (!M.lectura) tl.to(els, { opacity: 0.6, duration: 0.45 }, pos); };
  /* D4: con «Magnitud», el bloque del conteo baja al 60 % (13 dic: ya no hay paso 5 del celular) */
  M.diapositiva('contar-medir-d4', {
    pasos: {
      3: (el, tl) => at60(tl, el.querySelector('.cm-v-izq'))
    }
  });
  /* D5: «Valores separados.» baja al 60 % cuando entra la viñeta siguiente; con el ejemplo (paso 3 desde el 13 dic), vuelve */
  M.diapositiva('contar-medir-d5', {
    pasos: {
      2: (el, tl) => at60(tl, el.querySelector('.cm-lado > li')),
      3: (el, tl) => tl.to(el.querySelector('.cm-lado > li'), { opacity: 1, duration: 0.45 }, 0)
    }
  });
  /* D7 y D9 (tanda 3): al entrar una viñeta, la anterior baja al 60 % (guía de mirada); en la D9, con el señalamiento del
     recuadro a las cuatro (paso 5), todas vuelven */
  const deLista = (sel, k) => (el, tl) => at60(tl, el.querySelectorAll(sel)[k - 2]);
  M.diapositiva('contar-medir-d7', {
    pasos: { 2: deLista('.cm-lado > li', 2), 3: deLista('.cm-lado > li', 3), 4: deLista('.cm-lado > li', 4) }
  });
  M.diapositiva('contar-medir-d9', {
    pasos: {
      2: deLista('.cm-reglas > li', 2), 3: deLista('.cm-reglas > li', 3), 4: deLista('.cm-reglas > li', 4),
      5: (el, tl) => { if (!M.lectura) tl.to(el.querySelectorAll('.cm-reglas > li'), { opacity: 1, duration: 0.45 }, 0); }
    }
  });
})();
