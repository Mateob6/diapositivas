/* S2-contar-medir (D4 a D9) · lo que no es declarativo.
   1. GAP-local de la D4: la mano que cuenta y la regla que mide, en 3D (Tres.escena) y con su respaldo SVG de los mismos
      pasos. El maniquí es el de la Clase 3 (01-ruta.js: esfera, cilindros y cápsulas), aquí de un solo material por
      persona. Lo que se ve es una función de los números de `est`, que mueven las tweens de cada paso.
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
  const PLANO = new URLSearchParams(location.search).has('plano');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const salida = t => 1 - Math.pow(1 - clamp(t), 3);
  const N = 4;                                                     // cuatro personas, cuatro dedos
  const INICIO = { llega: 0, dimI: 0, dimD: 0, esc: 0, zoom: 0, lateM: 0, lateR: 0 };
  for (let i = 0; i < N; i++) { INICIO['d' + i] = 0; INICIO['p' + i] = 0; }

  /* el maniquí en plano, común a la D4 (el respaldo SVG) y a la fila de los hermanos de la D5: de `arriba` a `abajo`,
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

  /* ═════════ la escena en 3D ═════════ */
  function figura3D(fig, est) {
    const Tres = window.Tres, { THREE } = Tres;
    const esc = Tres.escena(fig, { fov: 12, margen: 0.3 });
    const dentro = new THREE.Group();
    esc.grupo.add(dentro);
    const mat = () => new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0 });
    const malla = (padre, geo, m, x, y, z = 0, sx = 1, sz = 1) => {
      const o = new THREE.Mesh(geo, m);
      o.position.set(x, y, z); o.scale.set(sx, 1, sz); o.castShadow = o.receiveShadow = true;
      padre.add(o); return o;
    };
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ opacity: 0.16 }));
    piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; esc.grupo.add(piso);

    /* el maniquí de la Clase 3 (01-ruta.js), con las geometrías compartidas y un solo material */
    const medio = (rt, rb, h, atras) => new THREE.CylinderGeometry(rt, rb, h, 32, 1, false, atras ? Math.PI / 2 : -Math.PI / 2, Math.PI);
    const G = {
      cabeza: new THREE.SphereGeometry(0.52, 32, 24), cuello: new THREE.CylinderGeometry(0.2, 0.22, 0.4, 20), nariz: new THREE.SphereGeometry(0.11, 12, 10),
      pecho: [medio(0.98, 0.76, 1.45, false), medio(0.98, 0.76, 1.45, true)], cintura: [medio(0.76, 0.86, 0.95, false), medio(0.76, 0.86, 0.95, true)],
      hombro: new THREE.SphereGeometry(0.27, 20, 14), brazo: new THREE.CapsuleGeometry(0.2, 0.95, 6, 16), antebrazo: new THREE.CapsuleGeometry(0.17, 0.9, 6, 16),
      mano: new THREE.SphereGeometry(0.2, 16, 12), muslo: new THREE.CapsuleGeometry(0.3, 1.2, 6, 18), pierna: new THREE.CapsuleGeometry(0.23, 1.25, 6, 18),
      pie: new THREE.BoxGeometry(0.4, 0.2, 0.8)
    };
    const maniqui = (m, x, s) => {
      const g = new THREE.Group();
      malla(g, G.cabeza, m, 0, 6.45); malla(g, G.cuello, m, 0, 5.84); malla(g, G.nariz, m, 0, 6.4, 0.52);
      [0, 1].forEach(i => { malla(g, G.pecho[i], m, 0, 4.95, 0, 1, 0.55); malla(g, G.cintura[i], m, 0, 3.75, 0, 1, 0.55); });
      [-1, 1].forEach(l => {
        malla(g, G.hombro, m, l * 1.16, 5.42); malla(g, G.brazo, m, l * 1.3, 4.72); malla(g, G.antebrazo, m, l * 1.34, 3.5); malla(g, G.mano, m, l * 1.36, 2.78);
        malla(g, G.muslo, m, l * 0.42, 2.4); malla(g, G.pierna, m, l * 0.42, 0.95); malla(g, G.pie, m, l * 0.42, 0.1, 0.2);
      });
      g.position.x = x; g.scale.setScalar(s);
      dentro.add(g); return g;
    };

    /* mitad izquierda: la mano (palma, muñeca, pulgar y cuatro dedos que se levantan) y cuatro personas */
    const HX = -15, mMano = mat(), mDedos = [], mPers = [], dedos = [];
    const mano = new THREE.Group();
    mano.position.set(HX, 3.6, 0); dentro.add(mano);
    malla(mano, new THREE.BoxGeometry(2.1, 2.2, 0.62), mMano, 0, 0);                          // la palma
    malla(mano, new THREE.CylinderGeometry(0.62, 0.7, 1.3, 24), mMano, 0, -1.7, 0, 1, 0.5);   // la muñeca
    const pulgar = new THREE.Group();
    pulgar.position.set(-1.0, -0.45, 0.5); pulgar.rotation.z = -1.2;
    malla(pulgar, new THREE.CapsuleGeometry(0.25, 1.0, 6, 16), mMano, 0, 0.6);
    mano.add(pulgar);
    [1.5, 1.75, 1.6, 1.2].forEach((largo, i) => {
      const m = mat(), g = new THREE.Group();
      g.position.set(-0.78 + i * 0.52, 1.1, 0.3);
      malla(g, new THREE.CapsuleGeometry(0.22, largo, 6, 16), m, 0, largo / 2 + 0.1);
      mano.add(g); dedos.push(g); mDedos.push(m);
    });
    for (let i = 0; i < N; i++) { const m = mat(); mPers.push(m); maniqui(m, -11.6 + i * 3, 0.9); }

    /* mitad derecha: la regla vertical con sus marcas, la escuadra y la persona que se mide (la cabeza queda entre dos marcas) */
    const RX = 6.6, TOPE = 6.75, ARRIBA = 7.9;
    const mRegla = mat(), mTic = mat(), mEsc = mat(), mMedido = mat();
    const regla = new THREE.Group();
    regla.position.set(RX, 0, 0); dentro.add(regla);
    malla(regla, new THREE.BoxGeometry(0.62, 8.3, 0.14), mRegla, 0, 4.15);
    const gTic = [new THREE.BoxGeometry(0.3, 0.05, 0.03), new THREE.BoxGeometry(0.48, 0.07, 0.03)];
    for (let k = 1; k <= 16; k++) { const mayor = k % 2 === 0; const t = malla(regla, gTic[+mayor], mTic, mayor ? 0.07 : 0.16, k * 0.5, 0.08); t.castShadow = false; }
    const escuadra = new THREE.Group();
    malla(escuadra, new THREE.BoxGeometry(3.0, 0.14, 1.1), mEsc, 1.35, 0.07, 0.1);            // la tabla que baja hasta la cabeza
    malla(escuadra, new THREE.BoxGeometry(0.9, 0.7, 0.4), mEsc, 0, 0.35, 0);                  // la corredera sobre la regla
    regla.add(escuadra);
    maniqui(mMedido, RX + 1.9, TOPE / 6.97);
    const mira = new THREE.Vector3(RX + 0.9, 6.5, 0), nitido = new THREE.Vector3(RX, TOPE, 0.1);

    const P = {}, neutro = new THREE.Color(), claro = new THREE.Color(), tmp = new THREE.Color();
    const pone = (m, base, lit, dim) => { tmp.copy(base).lerp(P.principal, lit).lerp(P.fondo, 0.4 * dim); m.color.copy(tmp); };
    esc.figura({
      caja: { x: 0, y: 3.95, ancho: 33, alto: 8.5 },
      foco: () => ({ mira, nitido }),
      pintar() {
        ['fondo', 'tinta', 'principal'].forEach(n => { P[n] = esc.color(n); });
        neutro.copy(P.tinta).lerp(P.fondo, 0.42);
        claro.copy(P.tinta).lerp(P.fondo, 0.6);
      },
      actualizar() {
        dentro.scale.setScalar(Math.max(1e-4, salida(est.llega)));
        esc.vista.zoom = est.zoom;
        pone(mMano, neutro, 0, est.dimI);
        for (let i = 0; i < N; i++) {
          dedos[i].rotation.x = 2.45 * (1 - est['d' + i]);                 // doblado sobre la palma → levantado
          pone(mDedos[i], neutro, est['d' + i], est.dimI);
          pone(mPers[i], neutro, est['p' + i], est.dimI);
        }
        mano.scale.setScalar(1 + 0.1 * est.lateM);
        pone(mRegla, claro, 0, est.dimD); pone(mTic, P.tinta, 0, est.dimD);
        pone(mEsc, P.principal, 1, est.dimD); pone(mMedido, neutro, 0, est.dimD);
        escuadra.position.y = ARRIBA + (TOPE - ARRIBA) * est.esc;
        regla.scale.set(1 + 0.25 * est.lateR, 1, 1 + 0.25 * est.lateR);
        return false;
      },
      firma: () => Object.values(est).join(',')
    });
    return {
      reiniciar() { esc.reiniciar(); },
      entrada(tl, at) { esc.entrada(tl, at); esc.activar(); },
      paso: fn => esc.paso(fn),
      dibujar: () => esc.marcar(),
      detener: () => esc.pausar()
    };
  }

  /* ═════════ el respaldo SVG: la misma escena en plano, con los mismos números ═════════ */
  function figuraSVG(fig, est) {
    const svg = M.svg('svg', { class: 'cm-plano', viewBox: '0 0 1640 430', 'aria-hidden': 'true' }, fig);
    const gI = M.svg('g', {}, svg), gD = M.svg('g', {}, svg);
    const z = (padre, tag, at) => M.svg(tag, Object.assign({ class: 'cm-z' }, at), padre);
    /* la mano: palma, muñeca, pulgar y cuatro dedos que crecen al levantarse */
    const gMano = M.svg('g', {}, gI);
    z(gMano, 'rect', { x: 150, y: 370, width: 70, height: 50, rx: 10 });
    z(gMano, 'rect', { x: 118, y: 232, width: 134, height: 150, rx: 22 });
    z(gMano, 'rect', { x: 84, y: 262, width: 30, height: 86, rx: 15, transform: 'rotate(-24 99 348)' });
    const LARGO = [104, 122, 110, 84];
    const dedos = LARGO.map((_, i) => z(gMano, 'rect', { x: 122 + i * 33, y: 204, width: 27, height: 40, rx: 13 }));
    const pers = Array.from({ length: N }, (_, i) => silueta(gI, 395 + i * 125, 130, 420));
    /* la regla, sus marcas, la escuadra y la persona que se mide */
    const gRegla = M.svg('g', {}, gD);
    M.svg('rect', { class: 'cm-regla', x: 1065, y: 24, width: 34, height: 396, rx: 4 }, gRegla);
    for (let k = 1; k <= 16; k++) M.svg('line', { class: 'cm-tic', x1: 1066, x2: k % 2 ? 1082 : 1094, y1: 420 - k * 24, y2: 420 - k * 24 }, gRegla);
    silueta(gD, 1180, 96, 420);
    const escuadra = M.svg('rect', { class: 'cm-escuadra', x: 1058, y: 30, width: 200, height: 9, rx: 3 }, gD);
    const dibujar = () => {
      svg.style.opacity = clamp(est.llega).toFixed(3);
      gI.style.opacity = ((1 - 0.4 * est.dimI) * (1 - clamp(est.zoom))).toFixed(3);
      gD.style.opacity = (1 - 0.4 * est.dimD).toFixed(3);
      for (let i = 0; i < N; i++) {
        const d = est['d' + i], h = 40 + LARGO[i] * d;
        dedos[i].setAttribute('y', (244 - h).toFixed(1)); dedos[i].setAttribute('height', h.toFixed(1));
        dedos[i].style.setProperty('--lit', d.toFixed(3));
        pers[i].style.setProperty('--lit', est['p' + i].toFixed(3));
      }
      gMano.setAttribute('transform', `translate(185 320) scale(${(1 + 0.1 * est.lateM).toFixed(3)}) translate(-185 -320)`);
      gRegla.setAttribute('transform', `translate(1082 222) scale(${(1 + 0.25 * est.lateR).toFixed(3)} 1) translate(-1082 -222)`);
      escuadra.setAttribute('y', (30 + 57 * est.esc).toFixed(1));
      gD.setAttribute('transform', `translate(1150 96) scale(${(1 + 1.1 * clamp(est.zoom)).toFixed(3)}) translate(-1150 -96)`);
    };
    dibujar();
    return { reiniciar: dibujar, entrada() {}, paso: fn => (tl, at = 0) => { const sub = gsap.timeline(); fn(sub); tl.add(sub, at); }, dibujar, detener() {} };
  }

  /* ═════════ el objeto del motor ═════════ */
  M.componente('figure.cm-mano', fig => {
    const est = Object.assign({}, INICIO);
    let f = null;
    if (!PLANO && window.Tres && window.Tres.soporta()) {
      try { f = figura3D(fig, est); }
      catch (err) { console.warn('contar-medir: sin 3D, va la versión SVG.', err); fig.querySelectorAll('canvas, svg').forEach(e => e.remove()); fig.classList.remove('tres'); }
    }
    if (!f) f = figuraSVG(fig, est);
    fig.setAttribute('role', 'img');
    const dibujar = () => f.dibujar();
    const a = (tl, props, dur = 0.6, pos = 0, ease = 'power2.inOut') => tl.to(est, Object.assign({ duration: dur, ease, onUpdate: dibujar }, props), pos);
    const late = (tl, clave, pos) => { a(tl, { [clave]: 1 }, 0.3, pos, 'power2.out'); a(tl, { [clave]: 0 }, 0.45, pos + 0.3, 'power2.inOut'); };
    const pasos = [
      /* 1.1 con la viñeta «Conteo.», la mitad derecha baja al 60 % */
      f.paso(tl => a(tl, { dimD: 1 }, 0.5)),
      /* 1.2 ESCALAR: un dedo por persona, una tras otra; cada persona contada toma el principal */
      f.paso(tl => { for (let i = 0; i < N; i++) { a(tl, { ['p' + i]: 1 }, 0.4, i * 0.8); a(tl, { ['d' + i]: 1 }, 0.55, i * 0.8 + 0.1, 'back.out(1.6)'); } }),
      /* 1.3 con la viñeta «Magnitud.», la izquierda baja al 60 % y la derecha vuelve */
      f.paso(tl => { a(tl, { dimI: 1 }, 0.5); a(tl, { dimD: 0 }, 0.5); }),
      /* 1.4 ESCALAR: la escuadra baja hasta la cabeza; la vista se acerca, la escuadra queda entre dos marcas y la vista vuelve */
      f.paso(tl => { a(tl, { esc: 1 }, 1.3, 0); a(tl, { zoom: 1 }, 1.2, 0.7); a(tl, { zoom: 0 }, 1.1, 4.2); })
      /* (13 dic: salió el paso 1.5, «En el celular.», con el latido de la mano y la regla) */
    ];
    return {
      reset() { Object.assign(est, INICIO); f.reiniciar(); f.dibujar(); },
      entrada(tl, at = 0) {
        f.entrada(tl, at);
        tl.fromTo(est, { llega: 0 }, { llega: 1, duration: 1.2, ease: 'none', onUpdate: dibujar }, at);
      },
      pasos: () => pasos.map(entrar => ({ entrar })),
      detener: () => f.detener()
    };
  });

  /* la figura solo recibe el puntero en su diapositiva */
  document.addEventListener('motor:cambio', e => {
    const d = e.detail || {}, id = d.el && d.el.id;
    document.querySelectorAll('section.secuencia#contar-medir').forEach(sec => { sec.dataset.activa = id || ''; });
  });

  /* ═════════ el lugar de las rectas (left, top y width, en px de la caja fija; k = 2 es la D5 … 6, la D9) ═════════
     En la D8 (k = 5) no se ven: esperan, ocultas, en su lugar de la D9 */
  const POS = {
    disc: { 2: { left: 760, top: 385, width: 880 }, 3: { left: 170, top: 483, width: 1300 }, 4: { left: 760, top: 160, width: 880 }, 5: { left: 860, top: 150, width: 780 }, 6: { left: 860, top: 150, width: 780 } },
    cont: { 4: { left: 760, top: 420, width: 880 }, 5: { left: 860, top: 380, width: 780 }, 6: { left: 860, top: 380, width: 780 } }
  };
  const recta = (sec, q) => sec.querySelector(q === 'disc' ? 'figure[id="contar-medir-disc"]' : 'figure[id="contar-medir-cont"]');
  const mover = (q, de, a) => (sec, tl, at) => {
    const f = recta(sec, q);
    if (f) tl.fromTo(f, Object.assign({}, POS[q][de]), Object.assign({ duration: .8, ease: 'power2.inOut', immediateRender: false }, POS[q][a]), at);
  };
  /* ═════════ la fila de los hermanos (pieza propia de la D5): una persona sobre cada entero y media sobre el 2,5 ═════════ */
  const FILA = { ancho: POS.disc[2].width, alto: 215, n: 5, hasta: 3 };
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
