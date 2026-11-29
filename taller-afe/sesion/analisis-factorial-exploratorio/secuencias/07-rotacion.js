/* 07-rotacion.js: lo propio de S7-rotacion (D25 a D27).
   GAP-local: el plano de cargas. Nueve puntos fijos (DATOS.nueve.sinRotar) y dos ejes que giran: juntos y
   perpendiculares (varimax) o cada uno por su lado (oblimin). La dirección de cada eje sale de los datos: las cargas
   rotadas son las coordenadas de los mismos puntos en los ejes nuevos (A = P·T'), así que T' se despeja por mínimos
   cuadrados y el coseno del ángulo entre los ejes de oblimin es la correlación entre factores (0,36).
   Los ejes se dibujan en función de la perilla (posición 0 a 2: sin rotar, varimax, oblimin) y de un giro de muestra
   (D25, paso 1). Momentos:
     1.1 · TRANSFORMAR  los ejes giran 30° y vuelven; recuadro en el RMSR, «no cambia»
     1.2 · SEÑALAR      una línea punteada por nube; los ejes, al 60 %
     1.3 · SEÑALAR      el arco entre las dos líneas, «no forman 90°»
     1.4 · SOSTENER     las notas se van
     2.0 · TRANSFORMAR  el plano crece; las líneas punteadas, en tinta al 60 %
     2.1 y 2.2          la perilla (motor) lleva los ejes; las notas de cada solución siguen a la perilla
     3.0 · TRANSFORMAR  el plano se reduce a la izquierda, con los ejes de oblimin
     3.3 · APARECER     el arco entre los dos ejes, con «r = 0,36»
     3.4 · SEÑALAR      el arco toma el foco, con su nota; los puntos, al 60 %, y los rótulos de grupo se van
   Todo con valores absolutos: retroceder y saltar reconstruyen el mismo estado. Sin variables globales. */
(() => {
'use strict';
const M = window.Motor, D = window.DATOS || {};
if (!M || !window.gsap || !D.nueve || !D.nueve.sinRotar) return;
const N = D.nueve, PTS = N.sinRotar, VERB = [0, 1, 2, 3, 4], ESPA = [5, 6, 7, 8];
const r1 = n => Math.round(n * 10) / 10, RAD = Math.PI / 180;

/* ---------- medidas, en unidades del viewBox (660 × 640) ---------- */
const U = 400, OX = 120, OY = 400;                       // px por unidad de carga y el origen
const px = (x, y) => [r1(OX + U * x), r1(OY - U * y)];
const polar = (r, a) => px(r * Math.cos(a * RAD), r * Math.sin(a * RAD));
const LARGO = [.98, .88], COLA = .22, R_ARCO = .34, NOTA_X = 298;
/* la caja del plano en el escenario (1640 × 770), por diapositiva */
const CAJA = [{ left: 840, top: 10, width: 640, height: 621 }, { left: 460, top: 0, width: 719, height: 698 }, { left: 0, top: 97, width: 594, height: 576 }];

/* ---------- la dirección de los ejes de cada solución ---------- */
function ejesDe(P) {
  const s = (f, g) => PTS.reduce((t, _, i) => t + f(i) * g(i), 0);
  const a = s(i => P[i][0], i => P[i][0]), b = s(i => P[i][0], i => P[i][1]), d = s(i => P[i][1], i => P[i][1]), det = a * d - b * b;
  return [0, 1].map(k => {
    const u = [0, 1].map(c => s(i => P[i][0], i => PTS[i][c])), v = [0, 1].map(c => s(i => P[i][1], i => PTS[i][c]));
    const t = k === 0 ? [(d * u[0] - b * v[0]) / det, (d * u[1] - b * v[1]) / det] : [(a * v[0] - b * u[0]) / det, (a * v[1] - b * u[1]) / det];
    return Math.atan2(t[1], t[0]) / RAD;
  });
}
const ANG = [[0, 90], ejesDe(N.varimax), ejesDe(N.oblimin)];       // sin rotar, varimax, oblimin (grados)
const centro = ks => [0, 1].map(c => ks.reduce((t, i) => t + PTS[i][c], 0) / ks.length);
const anguloDe = ks => { const c = centro(ks); return Math.atan2(c[1], c[0]) / RAD; };
const A_NUBE = [anguloDe(VERB), anguloDe(ESPA)];
const cajaDe = (ks, m) => {
  const ps = ks.map(i => px(PTS[i][0], PTS[i][1])), xs = ps.map(p => p[0]), ys = ps.map(p => p[1]);
  return { x: Math.min(...xs) - m, y: Math.min(...ys) - m, w: Math.max(...xs) - Math.min(...xs) + 2 * m, h: Math.max(...ys) - Math.min(...ys) + 2 * m };
};
/* la carga cruzada más alta de varimax: una verbal en el factor 2 o una espacial en el factor 1 */
const CRUZADA = Math.max(...VERB.map(i => Math.abs(N.varimax[i][1])), ...ESPA.map(i => Math.abs(N.varimax[i][0])));

/* ---------- construir ---------- */
const estados = new WeakMap();        // section.secuencia (o su copia de lectura) → sus piezas
function construir(sec) {
  const svg = sec.querySelector('#rotacion-plano');
  if (!svg) return null;
  const el = (tag, at, padre) => M.svg(tag, at || {}, padre || svg);
  const txt = (x, y, t, cls, padre) => { const e = el('text', { x: r1(x), y: r1(y), class: cls }, padre); e.textContent = t; return e; };
  const nota = (lineas, x, y, padre, cls = 'nota') => lineas.map((t, i) => txt(x, y + i * 36, t, cls, padre));
  const flecha = (x0, y0, x1, y1, padre) => {
    const a = Math.atan2(y1 - y0, x1 - x0), H = 18, W = 7, bx = x1 - H * Math.cos(a), by = y1 - H * Math.sin(a);
    el('path', { class: 'conector', d: `M${r1(x0)} ${r1(y0)} L${r1(bx)} ${r1(by)}` }, padre);
    el('path', { class: 'punta', d: `M${r1(x1)} ${r1(y1)} L${r1(bx - W * Math.sin(a))} ${r1(by + W * Math.cos(a))} L${r1(bx + W * Math.sin(a))} ${r1(by - W * Math.cos(a))} Z` }, padre);
  };
  const recinto = (c, padre) => el('rect', { class: 'recinto', x: r1(c.x), y: r1(c.y), width: r1(c.w), height: r1(c.h), rx: 18 }, padre);
  const E = { sec, svg, pos: 0, fase: 0, arcoEn: 'nubes', t: { giro: 0 } };

  /* las líneas punteadas, una por nube (D25, paso 2) */
  E.nubes = el('g', { class: 'nubes' });
  [[A_NUBE[0], 1, 'verbal'], [A_NUBE[1], .92, 'espacial']].forEach(([a, r, c]) => {
    const p = polar(r, a);
    el('line', { class: 'guia-nube ' + c, x1: OX, y1: OY, x2: p[0], y2: p[1] }, E.nubes);
  });
  /* los dos ejes */
  E.gEjes = el('g', { class: 'ejes' });
  E.ejes = [1, 2].map(k => {
    const g = el('g', { class: 'eje' }, E.gEjes);
    return { linea: el('line', {}, g), punta: el('polygon', {}, g), rot: txt(0, 0, M.t('Factor ' + k), '', g) };
  });
  el('circle', { class: 'origen', cx: OX, cy: OY, r: 5 }, E.gEjes);
  /* el arco: entre las dos líneas punteadas (D25) o entre los dos ejes (D27) */
  E.arco = el('path', { class: 'arco' });
  /* los 9 puntos y el rótulo de cada grupo */
  E.gPuntos = el('g', { class: 'puntos' });
  PTS.forEach((p, i) => { const q = px(p[0], p[1]); el('circle', { class: 'punto ' + (i < 5 ? 'verbal' : 'espacial'), cx: q[0], cy: q[1], r: 10 }, E.gPuntos); });
  const cv = cajaDe(VERB, 24), ce = cajaDe(ESPA, 24);
  E.gRotulos = el('g', { class: 'rotulos' });
  txt(cv.x + cv.w / 2, cv.y - 38, M.t('verbales'), 'grupo verbal', E.gRotulos).setAttribute('text-anchor', 'middle');
  txt(ce.x + ce.w + 10, ce.y + ce.h / 2, M.t('espaciales'), 'grupo espacial', E.gRotulos);

  /* el RMSR, fijo en una esquina, con su recuadro y su nota (D25, paso 1) */
  E.rmsr = el('text', { class: 'rmsr', x: 20, y: 596 });
  const sigla = el('tspan', { class: 'sigla' }, E.rmsr); sigla.textContent = 'RMSR';
  const valor = el('tspan', {}, E.rmsr); valor.textContent = ' = ' + M.fmt(N.rmsr2, 3);
  E.recRmsr = el('rect', { class: 'recinto', x: 6, y: 566, width: 316, height: 60, rx: 12, pathLength: 1 });
  E.notaRmsr = txt(12, 540, M.t('no cambia'), 'nota');

  /* las notas de la D25, entre las dos nubes */
  E.n12 = el('g'); nota([M.t('estructura simple:'), M.t('un eje por nube')], NOTA_X, 272, E.n12);
  E.n13 = el('g'); nota([M.t('no forman 90°')], NOTA_X, 300, E.n13);
  /* D27: la cifra del arco y su nota */
  /* «r = 0,36», pegado al borde de afuera del arco, a la altura de su mitad y lejos de la nube espacial; la nota, debajo */
  const pr = [OX + R_ARCO * U + 16, polar(R_ARCO, 30)[1]];        // a la derecha de lo más ancho del arco
  E.phi = el('text', { class: 'nota cifra', x: pr[0], y: pr[1] - 4 });
  el('tspan', { class: 'sim' }, E.phi).textContent = 'r';
  el('tspan', {}, E.phi).textContent = ' = ' + M.fmt(N.phi, 2);
  E.n34 = el('g'); nota([M.t('factores correlacionados:'), M.t('rotación oblicua')], pr[0], pr[1] + 32, E.n34);

  /* D26: los recintos de las nubes y la nota de cada solución, a la derecha del plano (siguen a la perilla) */
  E.rEsp = recinto(ce, el('g', { class: 'viva' }));
  E.rVerb = recinto(cv, el('g', { class: 'viva' }));
  E.nVar = el('g', { class: 'viva' });
  nota([M.t('cargas cruzadas'), M.t('de hasta') + ' ' + M.fmt(CRUZADA, 2)], 704, 120, E.nVar);
  flecha(694, 138, ce.x + ce.w + 4, ce.y + 26, E.nVar);
  E.nObl = el('g', { class: 'viva' });
  nota([M.t('cada nube en su eje')], 704, 332, E.nObl);
  flecha(694, 324, ce.x + ce.w + 4, ce.y + ce.h - 18, E.nObl);
  flecha(694, 342, cv.x + cv.w + 4, cv.y + 14, E.nObl);
  E.vivas = [E.rEsp.parentNode, E.rVerb.parentNode, E.nVar, E.nObl];

  E.ocultos = [E.nubes, E.arco, E.recRmsr, E.notaRmsr, E.n12, E.n13, E.phi, E.n34];
  estados.set(sec, E);
  return E;
}

/* ---------- pintar: los ejes, el arco y las notas vivas, en función de la perilla y del giro ---------- */
function pintar(E) {
  const p = Math.max(0, Math.min(2, E.pos)), i = Math.min(1, Math.floor(p)), t = p - i;
  const ang = [0, 1].map(k => ANG[i][k] + (ANG[i + 1][k] - ANG[i][k]) * t + E.t.giro);
  E.ejes.forEach((e, k) => {
    const a = ang[k], c = Math.cos(a * RAD), s = Math.sin(a * RAD);
    const de = px(-COLA * c, -COLA * s), a2 = px(LARGO[k] * c, LARGO[k] * s);
    const H = 22, W = 9, bx = a2[0] - H * c, by = a2[1] + H * s;
    e.linea.setAttribute('x1', de[0]); e.linea.setAttribute('y1', de[1]); e.linea.setAttribute('x2', r1(bx)); e.linea.setAttribute('y2', r1(by));
    e.punta.setAttribute('points', `${a2[0]},${a2[1]} ${r1(bx + W * s)},${r1(by + W * c)} ${r1(bx - W * s)},${r1(by - W * c)}`);
    /* el nombre, más allá de la punta: se aleja lo que ocupa el texto en esa dirección (no salta al girar) */
    const lejos = 20 + 60 * Math.abs(c) + 14 * Math.abs(s);
    e.rot.setAttribute('x', r1(a2[0] + lejos * c)); e.rot.setAttribute('y', r1(a2[1] - lejos * s));
  });
  const [a0, a1] = E.arcoEn === 'ejes' ? ang : A_NUBE, p0 = polar(R_ARCO, a0), p1 = polar(R_ARCO, a1), R = R_ARCO * U;
  E.arco.setAttribute('d', `M${p0[0]} ${p0[1]} A${R} ${R} 0 0 0 ${p1[0]} ${p1[1]}`);
  const enVar = E.fase >= 1 && Math.abs(p - 1) < .01, enObl = E.fase >= 2 && Math.abs(p - 2) < .01;
  [enVar || enObl, enObl, enVar, enObl].forEach((on, k) => E.vivas[k].classList.toggle('on', on));
}

/* ---------- D27: los recortes fijos de jamovi ----------
   La pantalla del motor conserva la proporción de la captura entera; aquí cada figura es una ventana de otra proporción:
   el marco (svg.m-pantalla) toma como viewBox la ventana y la figura, su tamaño a la escala pedida. */
function recortes(sec) {
  sec.querySelectorAll('figure.recorte[data-ventana]').forEach(f => {
    const v = f.dataset.ventana.trim().split(/\s+/).map(Number), s = +f.dataset.escala || 1, marco = f.querySelector(':scope > svg.m-pantalla');
    if (v.length !== 4 || !marco) return;
    f.style.setProperty('--s', s);
    f.style.width = r1(v[2] * s) + 'px'; f.style.height = r1(v[3] * s) + 'px';
    if (marco.getAttribute('viewBox') !== v.join(' ')) marco.setAttribute('viewBox', v.join(' '));
  });
}

/* ---------- piezas de los momentos ---------- */
const ver = (tl, els, at, d = .45) => tl.fromTo(els, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'power1.out', immediateRender: false }, at);
const quitar = (tl, els, at, d = .3) => tl.to(els, { autoAlpha: 0, duration: d, ease: 'power1.out' }, at);
const clase = (tl, els, c, on, at) => tl.call(() => els.forEach(e => e.classList.toggle(c, on)), null, at);
const poner = (tl, E, cambios, at) => tl.call(() => { Object.assign(E, cambios); pintar(E); }, null, at);
const mover = (tl, E, de, a, at) => tl.fromTo(E.svg, Object.assign({}, CAJA[de]), Object.assign({ duration: .8, ease: M.mov.cambio, immediateRender: false }, CAJA[a]), at);
const con = fn => (sec, tl, at = 0) => { const E = estados.get(sec); if (E) fn(E, tl, at); };

M.secuencia('rotacion', {
  preparar(sec) {
    const E = construir(sec);
    if (!E) return;
    /* la perilla manda: en el tutorial, a mano, al volver y al reconstruir */
    sec.addEventListener('motor:perilla', e => {
      const d = e.detail || {};
      if (!d.perilla || d.perilla.id !== 'rotacion-perilla') return;
      E.pos = d.posicion;
      pintar(E);
    });
    pintar(E);
    /* las pantallas se arman después de preparar(): los recortes se ponen enseguida (y en cada reinicio) */
    Promise.resolve().then(() => recortes(sec));
  },
  momentos: {
    /* 29 nov: sale la D25; la D26 (ahora la primera) empieza con el plano en su lugar y la perilla en Sin rotar */
    '1.1': con((E, tl, at) => { poner(tl, E, { fase: 1 }, at + .95); }),
    '1.2': con((E, tl, at) => { poner(tl, E, { fase: 2 }, at + .95); })
    /* 29 nov: la D27 pasó a dos columnas en su capa; el plano sale con data-sale-en="2.0" en el HTML */
  },
  reiniciar(sec) {
    recortes(sec);
    const E = estados.get(sec);
    if (!E) return;
    gsap.killTweensOf(E.t);
    Object.assign(E, { pos: 0, fase: 0, arcoEn: 'nubes' });
    E.t.giro = 0;
    [E.gEjes, E.gPuntos, E.gRotulos, E.nubes].forEach(g => g.classList.remove('m-atenuado'));
    E.nubes.classList.remove('gris');
    E.arco.classList.remove('foco');
    gsap.set(E.ocultos, { autoAlpha: 0 });
    gsap.set(E.recRmsr, { strokeDasharray: 'none', strokeDashoffset: 0 });
    gsap.set([E.rmsr, E.gRotulos], { autoAlpha: 1 });
    gsap.set(E.svg, CAJA[0]);
    pintar(E);
  }
});
})();
