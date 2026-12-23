/* S3-taller (D9 y D10) · GAP-local: la historia del taller contra el estrés, en 3D con Tres.escena y respaldo SVG.
   Una columna por estudiante (DATOS.taller), una franja de diez semanas en el piso y la coordinadora.
   Lo que se ve es una función de los números de `est`, que mueven las tweens de cada paso. */
(() => {
  const M = window.Motor, D = window.DATOS && window.DATOS.taller;
  if (!M || !M.componente || !D) return;
  const PLANO = new URLSearchParams(location.search).has('plano');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  const salida = t => 1 - Math.pow(1 - clamp(t), 3);

  /* ───────── la disposición (unidades de la escena) ───────── */
  const N = D.n, COLS = 10, FILAS = Math.ceil(N / COLS), DX = 1, DZ = 1.25, R = 0.3, ALTO = 2.4 / D.escala[1];
  const col = Array.from({ length: N }, (_, i) => {
    const f = Math.floor(i / COLS), c = i % COLS;
    return { i, x: (c - (COLS - 1) / 2) * DX + (f % 2 ? 0.25 : -0.25), z: (f - (FILAS - 1) / 2) * DZ - 0.6,
      antes: D.antes[i], despues: D.despues[i], tipo: D.tipo[i], resp: D.respondio[i], orden: i / (N - 1) };
  });
  const CAL = D.calendario, ZF = 2.7, xSem = s => (s - (CAL.semanas + 1) / 2) * DX;
  const P0 = CAL.parciales[0], P1 = CAL.parciales[CAL.parciales.length - 1];
  const REC = { x0: xSem(P0) - 0.62, x1: xSem(P1) + 0.62, z0: ZF - 0.5, z1: ZF + 1.15 };
  const COORD = { x: -2.6, z: 4.3 };
  const nBaja = D.tipo.filter(t => t === 'baja').length, nSube = D.tipo.filter(t => t === 'sube').length;
  const nIgual = N - nBaja - nSube, nNo = D.respondio.filter(r => !r).length;
  const xMed = (REC.x0 + REC.x1) / 2;
  /* rótulos: clave del estado, texto, clase y ancla */
  const ROT = [
    ['rAntes', M.t('Estrés antes del taller'), '', [0, 3.6, -2.5]],
    ['rDesp', M.t('Estrés al terminar'), '', [0, 3.6, -2.5]],
    ['rLey', M.t(`${nBaja} bajaron mucho`), 'r-baja', [-4.0, 3.0, -2.5]],
    ['rLey', M.t(`${nIgual} casi igual`), 'r-tenue', [0.5, 3.0, -2.5]],
    ['rLey', M.t(`${nSube} subieron`), 'r-sube', [4.3, 3.0, -2.5]],
    ['rSes', M.t('Ocho sesiones'), 'r-tenue', [-0.5, 0, ZF + 0.9]],
    ['rMed', M.t('Medición final'), '', [xMed - 0.2, 0, REC.z1 + 0.55]],
    ['rMed', M.t('y fin de parciales'), 'r-l2', [xMed - 0.2, 0, REC.z1 + 0.55]],
    ['rNo', M.t(`${nNo} no respondieron`), '', [0, 3.6, -2.5]],
    ['rCoord', M.t('¿El taller funcionó?'), 'r-pregunta', [-1.4, 0, COORD.z + 0.15]]
  ];

  const INICIO = { llega: 0, cambio: 0, sem: 0, marca: 0, rec: 0, dimCol: 0, dimFr: 0, apaga: 0, coord: 0, lejos: 0,
    velo: 0, lCol: 0, lFr: 0, lAp: 0, lCo: 0, rot: 1, rAntes: 0, rDesp: 0, rLey: 0, rSes: 0, rMed: 0, rNo: 0, rCoord: 0 };

  /* ───────── el modelo: de `est` a lo que se ve (lo usan el 3D y el respaldo) ───────── */
  function deColumna(c, est) {
    const llega = salida(clamp(est.llega * 1.6 - 0.6 * c.orden));
    const tc = suave(clamp(est.cambio * 1.5 - 0.5 * c.orden));
    const ap = c.resp ? 0 : est.apaga * (1 - est.lCol);            // apagada: no respondió
    const osc = c.resp ? 0 : est.lAp;                               // D10: las 15 toman la tinta
    const luz = Math.max(est.lCol, osc);
    return { h: (c.antes + (c.despues - c.antes) * tc) * ALTO * llega, tc, ap: ap * (1 - osc), osc,
      d: Math.max(est.dimCol, est.velo * (1 - luz), ap * (1 - osc)) };
  }
  const deSemana = (s, est) => {
    const on = s === CAL.medicionAntes ? clamp(est.llega * 2) : s === CAL.medicionFinal ? est.cambio : clamp(est.sem - (s - 2));
    return { on, d: Math.max(est.dimFr, est.velo) * (1 - (s >= P0 ? est.lFr : 0)) };
  };
  const dFranja = est => Math.max(est.dimFr, est.velo) * (1 - est.lFr);
  const dCoord = est => est.velo * (1 - est.lCo);
  const dAnillos = est => Math.max(est.dimCol, est.velo * (1 - est.lCol));

  /* ═════════ la figura en 3D ═════════ */
  function figura3D(fig, est) {
    const Tres = window.Tres, { THREE } = Tres, esc = Tres.escena(fig, { margen: 0.55, giro: 1.4, vuelve: false });   // nota del docente (11 dic): que se pueda mover más
    const dentro = new THREE.Group();                 // la escena, inclinada hacia la cámara para ver las filas
    dentro.rotation.x = 0.5;
    esc.grupo.add(dentro);
    const mat = () => new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0 });
    const malla = (geo, m, sombra = true) => { const x = new THREE.Mesh(geo, m); x.castShadow = sombra; x.receiveShadow = true; dentro.add(x); return x; };

    const piso = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16 }));
    piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; dentro.add(piso);

    const gCil = new THREE.CylinderGeometry(R, R, 1, 32), gAro = new THREE.TorusGeometry(R + 0.07, 0.022, 8, 40);
    const mAro = mat();
    const cols = col.map(c => {
      const m = malla(gCil, mat()); m.position.set(c.x, 0, c.z);
      const a = malla(gAro, mAro, false); a.rotation.x = Math.PI / 2; a.position.set(c.x, c.antes * ALTO, c.z);
      return { m, a };
    });
    const gLosa = new THREE.BoxGeometry(0.86, 0.08, 0.6);
    const sems = Array.from({ length: CAL.semanas }, (_, k) => { const m = malla(gLosa, mat()); m.position.set(xSem(k + 1), 0.04, ZF); return m; });
    const mPin = mat(), gPalo = new THREE.CylinderGeometry(0.035, 0.035, 0.7, 12), gBola = new THREE.SphereGeometry(0.13, 20, 14);
    const pin = s => { const g = new THREE.Group(); const p = new THREE.Mesh(gPalo, mPin), b = new THREE.Mesh(gBola, mPin);
      p.position.y = 0.35; b.position.y = 0.78; p.castShadow = b.castShadow = true; g.add(p, b); g.position.set(xSem(s), 0.1, ZF); dentro.add(g); return g; };
    const pinA = pin(CAL.medicionAntes), pinF = pin(CAL.medicionFinal);
    const anchoBarra = (P1 - P0) * DX + 0.86, mBarra = mat();
    const barra = malla(new THREE.BoxGeometry(anchoBarra, 0.1, 0.4), mBarra); barra.position.set(xSem(P0) - 0.43 + anchoBarra / 2, 0.05, ZF + 0.72);
    const mRec = mat();
    const lado = (w, d, x, z) => { const m = malla(new THREE.BoxGeometry(w, 0.05, d), mRec, false); m.position.set(x, 0.03, z); return m; };
    const rw = REC.x1 - REC.x0, rd = REC.z1 - REC.z0, rx = (REC.x0 + REC.x1) / 2, rz = (REC.z0 + REC.z1) / 2;
    const rec = [lado(rw + 0.06, 0.06, rx, REC.z0), lado(rw + 0.06, 0.06, rx, REC.z1), lado(0.06, rd, REC.x0, rz), lado(0.06, rd, REC.x1, rz)];
    const mCo = mat(), gCo = new THREE.Group();
    const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.42, 1.25, 28), mCo), cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.23, 28, 20), mCo);
    cuerpo.position.y = 0.625; cabeza.position.y = 1.55; cuerpo.castShadow = cabeza.castShadow = true; cuerpo.receiveShadow = true;
    gCo.add(cuerpo, cabeza); gCo.position.set(COORD.x, 0, COORD.z); dentro.add(gCo);

    const rot = ROT.map(([clave, txt, clase, p]) => ({ clave, local: new THREE.Vector3(...p),
      r: esc.rotulo(txt, clase, [0, 0, 0], () => est[clave] * est.rot * (clave === 'rMed' ? 1 - 0.4 * est.dimFr : 1)) }));

    const P = {}, tmp = new THREE.Color(), neutro = new THREE.Color(), gris = new THREE.Color();
    const mira = new THREE.Vector3(), miraLocal = new THREE.Vector3(xSem(P0) - 0.9, 0.5, ZF + 0.3);
    const pon = (m, base, d, extra = 0) => m.color.copy(base).lerp(P.fondo, clamp(0.4 * d + extra));
    const minimo = v => Math.max(v, 1e-4);

    esc.figura({
      caja: { x: 0, y: 1.0, ancho: 13.4, alto: 7.6 },
      foco: () => ({ mira, nitido: mira }),
      pintar() {
        ['fondo', 'tinta', 'tinta-2', 'linea', 'principal', 'secundario'].forEach(n => { P[n] = esc.color(n); });
        neutro.copy(P.tinta).lerp(P.fondo, 0.3);
        gris.copy(P.tinta).lerp(P.fondo, 0.6);
      },
      actualizar() {
        const s = 1.2 - 0.12 * est.lejos;
        dentro.scale.setScalar(s);
        dentro.updateMatrix();
        rot.forEach(x => x.r.p.copy(x.local).applyMatrix4(dentro.matrix));
        mira.copy(miraLocal).applyMatrix4(dentro.matrix);
        col.forEach((c, i) => {
          const e = deColumna(c, est), { m, a } = cols[i], h = minimo(e.h);
          m.scale.y = h; m.position.y = h / 2;
          tmp.copy(neutro).lerp(c.tipo === 'baja' ? P.principal : c.tipo === 'sube' ? P.secundario : neutro, e.tc);
          tmp.lerp(gris, e.ap).lerp(P.tinta, e.osc);
          pon(m.material, tmp, e.d, 0.12 * e.ap);
          a.scale.setScalar(minimo(e.tc));
        });
        pon(mAro, P.tinta, dAnillos(est));
        sems.forEach((m, k) => {
          const e = deSemana(k + 1, est);
          tmp.copy(P.linea).lerp(neutro, e.on);
          pon(m.material, tmp, e.d);
          m.position.y = 0.04 + 0.05 * e.on;
        });
        const df = dFranja(est);
        pinA.scale.setScalar(minimo(salida(est.llega * 2)));
        pinF.scale.setScalar(minimo(salida(est.cambio)));
        pon(mPin, P.tinta, df);
        barra.scale.x = minimo(est.marca); barra.position.x = xSem(P0) - 0.43 + anchoBarra * est.marca / 2;
        barra.scale.y = minimo(est.marca);
        pon(mBarra, P.tinta, df);
        rec.forEach(m => { m.scale.y = minimo(est.rec); m.scale.x = m.scale.z = est.rec > 0.001 ? 1 : 1e-4; });
        pon(mRec, P.principal, df);
        gCo.scale.setScalar(minimo(salida(est.coord)));
        tmp.copy(P.tinta).lerp(P.principal, est.lCo);
        pon(mCo, tmp, dCoord(est));
        return false;
      },
      firma: () => Object.values(est).join(',')
    });
    let vivo = false;
    if (window.ResizeObserver) new ResizeObserver(() => { if (vivo || M.lectura) esc.activar(); }).observe(fig);
    return {
      esc,
      reiniciar() { esc.reiniciar(); },
      entrada(tl, at) { esc.entrada(tl, at); vivo = true; esc.activar(); },
      zoom: (tl, a, dur, pos) => tl.to(esc.vista, { zoom: a, duration: dur, ease: 'power2.inOut' }, pos),
      dibujar: () => esc.marcar(),
      detener() { vivo = false; esc.pausar(); }
    };
  }

  /* ═════════ el respaldo SVG: los mismos datos y los mismos pasos, en proyección oblicua ═════════ */
  function figuraSVG(fig, est) {
    fig.classList.add('plano');
    const svg = M.svg('svg', { class: 'plano-fig', viewBox: '0 0 860 640', 'aria-hidden': 'true' }, fig);
    const U = 66, px = (x, y, z) => [430 + x * U, 372 - y * 60 + z * 40];
    const sems = Array.from({ length: CAL.semanas }, (_, k) => { const [x, y] = px(xSem(k + 1), 0, ZF); return M.svg('rect', { class: 'p-sem', x: x - 28, y: y - 12, width: 56, height: 24, rx: 4 }, svg); });
    const [bx, by] = px(xSem(P0) - 0.43, 0, ZF + 0.72);
    const barra = M.svg('rect', { class: 'p-barra', x: bx, y: by - 8, width: 0, height: 16, rx: 3 }, svg);
    const pin = s => { const [x, y] = px(xSem(s), 0, ZF); const g = M.svg('g', {}, svg); M.svg('rect', { class: 'p-pin', x: x - 2, y: y - 50, width: 4, height: 44 }, g); M.svg('circle', { class: 'p-pin', cx: x, cy: y - 54, r: 8 }, g); return g; };
    const pinA = pin(CAL.medicionAntes), pinF = pin(CAL.medicionFinal);
    const [r0x, r0y] = px(REC.x0, 0, REC.z0), [r1x, r1y] = px(REC.x1, 0, REC.z1);
    const rec = M.svg('rect', { class: 'p-rec', x: r0x, y: r0y - 62, width: r1x - r0x, height: r1y - r0y + 62, rx: 8 }, svg);
    const cols = col.map(c => { const g = M.svg('g', {}, svg);
      return { g, r: M.svg('rect', { class: 'p-col t-' + c.tipo, rx: 6, width: 2 * R * U }, g), a: M.svg('ellipse', { class: 'p-anillo', rx: R * U + 5, ry: 7 }, g) }; });
    const [cx, cy] = px(COORD.x, 0, COORD.z);
    const co = M.svg('g', {}, svg);
    M.svg('path', { class: 'p-coord', d: `M${cx - 28} ${cy} L${cx - 13} ${cy - 80} L${cx + 13} ${cy - 80} L${cx + 28} ${cy} Z` }, co);
    M.svg('circle', { class: 'p-coord', cx, cy: cy - 100, r: 15 }, co);
    const rot = ROT.map(([clave, txt, clase, p]) => { const [x, y] = px(...p); const t = M.svg('text', { class: clase, x, y }, svg); t.textContent = txt; return { clave, t }; });
    const dibujar = () => {
      col.forEach((c, i) => {
        const e = deColumna(c, est), [x, y] = px(c.x, 0, c.z), h = e.h * 60, k = cols[i];
        k.r.setAttribute('x', x - R * U); k.r.setAttribute('y', y - h); k.r.setAttribute('height', Math.max(0, h));
        k.r.style.setProperty('--tc', (e.tc * (1 - e.ap)).toFixed(3));
        k.r.classList.toggle('p-oscura', e.osc > 0.5);
        k.a.setAttribute('cx', x); k.a.setAttribute('cy', y - c.antes * ALTO * 60);
        k.a.style.opacity = e.tc.toFixed(3);
        k.g.style.opacity = (1 - 0.4 * e.d - 0.12 * e.ap).toFixed(3);
      });
      sems.forEach((r, k) => { const e = deSemana(k + 1, est); r.style.setProperty('--on', e.on.toFixed(3)); r.style.opacity = (1 - 0.4 * e.d).toFixed(3); });
      const o = (1 - 0.4 * dFranja(est));
      barra.setAttribute('width', ((P1 - P0) * DX + 0.86) * U * est.marca); barra.style.opacity = o.toFixed(3);
      pinA.style.opacity = (clamp(est.llega * 2) * o).toFixed(3); pinF.style.opacity = (est.cambio * o).toFixed(3);
      rec.style.opacity = (est.rec * o).toFixed(3);
      co.style.opacity = (est.coord * (1 - 0.4 * dCoord(est))).toFixed(3);
      co.style.setProperty('--on', est.lCo.toFixed(3));
      rot.forEach(x => { x.t.style.opacity = (est[x.clave] * est.rot * (x.clave === 'rMed' ? 1 - 0.4 * est.dimFr : 1)).toFixed(3); });
    };
    dibujar();
    return { reiniciar: dibujar, entrada() {}, zoom() {}, dibujar, detener() {} };
  }

  /* ═════════ el objeto del motor ═════════ */
  M.componente('#taller-fig, .taller3d', fig => {
    const est = Object.assign({}, INICIO);
    const sec = fig.closest('.secuencia') || document;
    const conds = [...sec.querySelectorAll('.taller-cond')], claves = [...sec.querySelectorAll('.taller-k')];
    let f = null;
    if (!PLANO && window.Tres && window.Tres.soporta()) {
      try { f = figura3D(fig, est); }
      catch (err) { console.warn('taller3d: sin 3D, va la versión SVG.', err); fig.replaceChildren(); fig.classList.remove('tres'); fig.removeAttribute('data-interactivo'); }
    }
    if (!f) f = figuraSVG(fig, est);
    fig.setAttribute('role', 'img');

    const a = (tl, props, dur = 0.8, pos = 0, ease = 'power2.inOut') => tl.to(est, Object.assign({ duration: dur, ease, onUpdate: f.dibujar }, props), pos);
    const paso = fn => (tl, at = 0) => {
      const arma = sub => { fn(sub); };
      if (f.esc) f.esc.paso(arma)(tl, at); else { const sub = window.gsap.timeline(); arma(sub); tl.add(sub, at); }
    };
    const clave = (tl, k) => tl.fromTo(claves.filter(b => b.dataset.k === String(k)), { '--t-k': 0 }, { '--t-k': 1, duration: 0.6, ease: 'power2.out' }, 0);

    const pasos = [
      /* 1.1 Variabilidad: pasan las ocho sesiones y las mismas columnas cambian de altura */
      paso(tl => { a(tl, { sem: CAL.sesiones.length }, 1.6, 0, 'none'); a(tl, { cambio: 1 }, 2, 0.9, 'none');
        a(tl, { rAntes: 0 }, 0.4, 0); a(tl, { rSes: 1 }, 0.5, 0.5); a(tl, { rDesp: 1 }, 0.5, 1); a(tl, { rLey: 1 }, 0.6, 2.4); }),
      /* 1.2 Incertidumbre: la cámara se acerca a la franja; la medición final y el fin de los parciales, en la misma semana */
      paso(tl => { f.zoom(tl, 0.75, 1.4, 0); a(tl, { dimCol: 1 }, 0.8, 0); a(tl, { rLey: 0, rDesp: 0, rSes: 0 }, 0.4, 0);
        a(tl, { marca: 1 }, 0.9, 0.6); a(tl, { rec: 1 }, 0.5, 1.4); a(tl, { rMed: 1 }, 0.5, 1.5); }),
      /* 1.3 Falta de información: se apagan las columnas de quienes no respondieron */
      paso(tl => { f.zoom(tl, 0, 1.3, 0); a(tl, { dimCol: 0, dimFr: 1 }, 0.8, 0); a(tl, { apaga: 1 }, 1.2, 0.7); a(tl, { rNo: 1 }, 0.5, 1.3); }),
      /* 1.4 la coordinadora frente a las columnas; la cámara se aleja y las tres condiciones bajan al 60 % */
      paso(tl => { a(tl, { lejos: 1 }, 1.4, 0); a(tl, { coord: 1 }, 1, 0.5, 'none'); a(tl, { rCoord: 1 }, 0.5, 1.2);
        if (!M.lectura) tl.fromTo(conds, { '--t-at': 1 }, { '--t-at': 0.6, duration: 0.6, ease: 'power1.out' }, 0); }),
      /* 2.0 la escena se reduce (lo hace el motor) y baja al 60 %; sin rótulos */
      paso(tl => { a(tl, { velo: 1, rot: 0 }, 0.8, 0); }),
      /* 2.1 a 2.4: cada condición se enciende en la parte de la escena que la mostró */
      paso(tl => { a(tl, { lCol: 1 }, 0.8, 0); clave(tl, 1); }),
      paso(tl => { a(tl, { lCol: 0, lFr: 1 }, 0.8, 0); clave(tl, 2); }),
      paso(tl => { a(tl, { lFr: 0, lAp: 1 }, 0.8, 0); clave(tl, 3); }),
      paso(tl => { a(tl, { lAp: 0, lCo: 1 }, 0.8, 0); })
    ];
    return {
      reset() {
        Object.assign(est, INICIO);
        window.gsap.set(conds, { '--t-at': 1 });
        window.gsap.set(claves, { '--t-k': 0 });
        f.reiniciar();
      },
      /* 1.0 llegan en cascada las 40 columnas, cada una con la altura de su estrés antes del taller */
      entrada(tl, at = 0) {
        f.entrada(tl, at);
        tl.fromTo(est, { llega: 0 }, { llega: 1, duration: 2.4, ease: 'none', onUpdate: f.dibujar }, at);
        tl.fromTo(est, { rAntes: 0 }, { rAntes: 1, duration: 0.5, onUpdate: f.dibujar }, at + 1.2);
      },
      pasos: () => pasos.map(entrar => ({ entrar })),
      detener: () => f.detener()
    };
  });
})();
