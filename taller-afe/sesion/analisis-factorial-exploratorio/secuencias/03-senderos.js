/* 03-senderos.js: lo propio de la secuencia S3-senderos (D7 a D16 del Word), con el guion del 28 nov
   (STYLE.md, principio 11: un protagonista, un apoyo y texto; cada paso con su guía de mirada; un caso por secuencia).
   Cuatro diagramas de senderos (motor/senderos.js), cada uno con su papel:
     #senderos-sd    el caso, las pruebas de Holzinger: crece de 3 a 5 y a 9 pruebas (D7, D10 a D15)
     #senderos-tab   el tablero de fichas de la D8 y la D9 (aplicación aparte)
     #senderos-sd2   la copia que se aparta y se vuelve formativa en la D15
     #senderos-app   la figura de aplicación de la D16 (funciones ejecutivas y matemáticas)
   y dos triángulos (motor/datos.js): #senderos-m5 (D11, con cifras, filas alineadas a las pruebas) y #senderos-m9
   (D13 y D14, en tonos, con la base). Aquí van los datos y los estados, el lugar de cada figura en el escenario
   (1640 × 750), las guías que se dibujan sobre las figuras (D7, D14 y D16), la perilla a mano y el clic de la D7. */
(() => {
'use strict';
const M = window.Motor, D = window.DATOS || {};
if (!M || !M.senderos || !D.nueve || !D.verbal) return;

/* ═════════ 1 · datos ═════════ */
const EM = ' ';                                        // una latente sin nombre (un solo factor, el tercero)
const mapa = (ks, f) => Object.fromEntries(ks.map((k, i) => [k, f(k, i)]));
const VERB = D.verbal.claves;                               // info parr orac clas signif
const TODAS = D.nueve.claves;                               // … percep cubos tablero rombos
const ESPA = TODAS.slice(5);
const LARGO = k => D.nombres[k], CORTO = k => D.cortos[k];
const UNO = mapa(VERB, (k, i) => D.verbal.cargas1[i]);      // cargas de un factor: 0,841 0,813 0,879 0,734 0,841
const R5 = D.verbal.r, RES5 = D.verbal.residuos1;
const H2 = D.nueve.factores[1].comunalidades;               // comunalidades con dos factores
const r5 = (a, b) => R5[VERB.indexOf(a)][VERB.indexOf(b)], res5 = (a, b) => RES5[VERB.indexOf(a)][VERB.indexOf(b)];
const cv = k => 'F1-' + k, ce = k => 'F2-' + k, u = k => k + '-u', v = k => k + '-v';
const f2 = n => M.fmt(n, 2);

/* D11: el triángulo al controlar el factor: r − c · (carga × carga) */
const controlada = c => R5.map((f, i) => f.map((n, j) => (i !== j ? n + c * (RES5[i][j] - n) : n)));
D.s3 = { mitad: controlada(.5), resVerbal: controlada(1) };

/* ---------- el caso: Habilidad verbal y las pruebas de Holzinger ----------
   El orden de declaración (parr, signif, orac…) deja las dos curvas entre pruebas en el mismo nivel; el lugar de cada
   prueba en la columna lo dicen las filas de cada estado. */
const DECL = ['parr', 'signif', 'orac', 'info', 'clas', ...ESPA];
const filas = ks => mapa(ks, (k, i) => i);
const NUEVE = VERB.map(cv).concat(ESPA.map(ce));
const DOS = { F1: 'principal', F2: 'secundario', 'F1-*': 'principal', 'F2-*': 'secundario' };
const K1 = { unir: { latentes: ['F1', 'F2'], nombre: EM }, salen: ['F3'], entran: NUEVE,
  papeles: { F1: 'tinta', 'F1-*': 'tinta', 'F2-*': 'tinta' }, comunalidad: { signif: 0 } };
const K2 = { separar: ['F1', 'F2'], salen: ['F3'], entran: ['F1-signif'], nombres: { F1: 'Verbal', F2: 'Espacial' }, papeles: DOS, comunalidad: { signif: 0 } };
const K3 = { separar: { de: 'F1', sale: 'F3' }, entran: ['F3', 'F3-signif'], salen: ['F1-signif'], comunalidad: { signif: 1 }, foco: ['F3', 'F3-signif'] };
/* D7: comprensión de párrafos y significado de palabras van juntas (la curva de 0,70 las une sin pasar sobre otra
   prueba); la curva la dibuja la capa de guías, así que el foco del paso 4 va a una parte que no se ve */
const TRES = ['parr', 'signif', 'orac'];
const FOCO7 = { 1: TRES, 2: ['F1'], 3: ['F1-orac'], 4: ['parr-signif'], 5: ['orac-u'] };

const ESTADOS = [
  /* D7 · los símbolos, uno por clic; el foco de cada paso es su símbolo */
  { en: '1.1', entran: TRES, filas: filas(TRES), compactar: true, foco: FOCO7[1] },
  { en: '1.2', entran: ['F1'], foco: FOCO7[2] },
  { en: '1.3', entran: TRES.map(cv), foco: FOCO7[3] },
  { en: '1.4', foco: FOCO7[4] },
  { en: '1.5', entran: TRES.map(u), foco: FOCO7[5] },
  /* D8 y D9 · el caso sale (el tablero es otra figura) */
  { en: '2.0', salen: ['todo'], dur: .5 },
  /* D10 · la causa común: cinco pruebas, las flechas, las cargas que cuentan y las partes únicas */
  { en: '3.0', entran: ['F1', ...VERB], filas: filas(VERB), compactar: true },
  { en: '3.1', entran: VERB.map(cv) },
  { en: '3.2', entran: VERB.map(k => v(cv(k))) },
  { en: '3.3', entran: VERB.map(u) },
  /* D11 · el triángulo entra a la derecha de las pruebas; la celda señalada y sus dos cargas */
  { en: '4.0', salen: ['unicas'] },
  { en: '4.1', foco: ['F1-orac', 'F1-signif'] },
  { en: '4.2', foco: ['F1-orac', 'F1-signif'] },
  { en: '4.3', foco: ['F1-orac', 'F1-signif'] },
  { en: '4.4' },
  { en: '4.5', atenuar: ['F1', ...VERB, ...VERB.map(cv)] },
  /* D12 · el diagrama reducido: Y1 y Y2 en foco, la curva entre ellas y lo que queda con el factor fijo */
  { en: '5.0', salen: ['valores'], nombres: Object.assign(mapa(VERB, CORTO), { orac: 'Y<sub>1</sub>', signif: 'Y<sub>2</sub>' }),
    atenuar: ['info', 'parr', 'clas', 'F1-info', 'F1-parr', 'F1-clas'], avivar: ['F1', 'orac', 'signif', 'F1-orac', 'F1-signif'] },
  { en: '5.1', entran: ['signif-orac', 'signif-orac-v'] },
  { en: '5.2', nombres: { F1: 'η' }, papeles: { 'signif-orac': 'tenue' }, valores: { 'signif-orac': res5('orac', 'signif') } },
  { en: '5.3' },
  /* D13 · nueve pruebas; un factor, dos, tres y de vuelta a dos */
  { en: '6.0', salen: ['signif-orac', 'cargas'], avivar: ['todo'], entran: ESPA, filas: filas(TODAS), compactar: true,
    nombres: Object.assign({ F1: 'Habilidad verbal' }, mapa(TODAS, CORTO)), papeles: { 'signif-orac': 'tinta' } },
  Object.assign({ en: '6.1' }, K1),
  Object.assign({ en: '6.2' }, K2),
  Object.assign({ en: '6.3' }, K3),
  { en: '6.4', salen: ['F3'], entran: ['F1-signif'], comunalidad: { signif: 0 } },
  /* D14 · el diagrama sale mientras el triángulo vuelve a la base; en 8.3 los bloques se condensan en dos factores */
  { en: '7.0', salen: ['todo'], dur: .5 },
  { en: '7.3', separar: ['F1', 'F2'], entran: TODAS.concat(NUEVE), nombres: { F1: 'Verbal', F2: 'Espacial' }, papeles: DOS },
  { en: '7.4', comunalidad: mapa(TODAS, (k, i) => H2[i]) }
];
M.senderos.datos('senderos-sd', {
  latentes: [
    { id: 'F1', nombre: 'Habilidad verbal', papel: 'principal' },
    { id: 'F2', nombre: 'Espacial', papel: 'secundario' },
    { id: 'F3', nombre: EM, papel: 'tinta' }
  ],
  indicadores: DECL.map(k => ({ id: k, nombre: LARGO(k) })),
  cargas: [
    ...VERB.map(k => ({ de: 'F1', a: k, valor: UNO[k] })),
    ...ESPA.map(k => ({ de: 'F2', a: k })),
    { de: 'F3', a: 'signif', papel: 'tinta' }
  ],
  relaciones: [
    { a: 'parr', b: 'signif', puntas: 2, valor: r5('parr', 'signif') },
    { a: 'signif', b: 'orac', puntas: 2, valor: r5('orac', 'signif'), 'data-clase-en': '6.2:punteada 7.0:-punteada' }
  ],
  unicas: true,
  inicio: 'vacio',
  medidas: { diagonal: 60, alto: 640, ancho: 1040 },
  estados: ESTADOS
});

/* ---------- el tablero de la D8 (7 ítems de bfi) y de la D9 (7 pruebas de Holzinger) ---------- */
const x = i => 'x' + (i + 1), X7 = [0, 1, 2, 3, 4, 5, 6].map(x);
const BFI = D.bfi7, ORDEN_BFI = ['E3', 'N1', 'E4', 'N3', 'N4', 'E5', 'N5'];      // E y N alternados; N4, la ambigua
const bfi = ORDEN_BFI.map(k => { const j = BFI.claves.indexOf(k); return { nombre: BFI.items[j], n: BFI.cargas[j][0], e: BFI.cargas[j][1], ext: k[0] === 'E' }; });
const VAL_BFI = { 'F1-F2': BFI.phi, 'F1-x5': bfi[4].e };
bfi.forEach((it, i) => { if (it.ext) VAL_BFI['F1-' + x(i)] = it.e; else VAL_BFI['F2-' + x(i)] = it.n; });
const ESP = D.espacial, ORDEN_ESP = ['percep', 'numfig', 'cubos', 'figpal', 'recfig', 'tablero', 'rombos'];   // recfig, la ambigua
const esp = ORDEN_ESP.map(k => { const j = ESP.claves.indexOf(k); return { nombre: ESP.nombres[j], v: ESP.cargas[j][0], m: ESP.cargas[j][1], mem: k === 'numfig' || k === 'figpal' }; });
const VAL_ESP = { 'F1-F2': ESP.phi, 'F1-x5': esp[4].m };
esp.forEach((it, i) => { if (it.mem) VAL_ESP['F1-' + x(i)] = it.m; else VAL_ESP['F2-' + x(i)] = it.v; });
const ESTADOS_TAB = [
  /* 29 nov: sale la D8 de personalidad; el tablero entra con las pruebas espaciales de Holzinger */
  { en: '2.0', entran: ['F1', 'F2', ...X7, 'F1-F2'], atenuar: ['F1-F2'], mover: { F1: { fila: 1 }, F2: { fila: 5 } }, orden: X7,
    nombres: Object.assign({ F1: 'Memoria de figuras', F2: 'Visualización espacial' }, mapa(X7, (k, i) => esp[i].nombre)),
    papeles: { 'F1-*': 'principal', 'F2-*': 'secundario' },
    fichas: mapa(X7, (k, i) => (i === 4 ? 'F2 F1' : esp[i].mem ? 'F1' : 'F2')) },
  { en: '2.1', mover: { F1: { fila: .5 }, F2: { fila: 4.5 } } },   /* la propuesta es el paso del arrastre (data-pasos-en="2.1") */
  { en: '2.2', entran: ['valores'], avivar: ['F1-F2'], valores: VAL_ESP },
  { en: '2.3', foco: ['x5', 'F1-x5', 'F2-x5'] },
  { en: '3.0', salen: ['todo'], dur: .5 }
];
M.senderos.datos('senderos-tab', {
  latentes: [{ id: 'F1', nombre: 'Extraversión', papel: 'principal' }, { id: 'F2', nombre: 'Neuroticismo', papel: 'secundario' }],
  indicadores: bfi.map((it, i) => ({ id: x(i), nombre: it.nombre })),
  cargas: [],
  relaciones: [{ a: 'F1', b: 'F2', puntas: 2, valor: 0 }],
  inicio: 'vacio',
  medidas: { diagonal: 60, ancho: 1000, alto: 590, lineas: 1 },   /* 23 dic: nombres en un renglón, para leerlos a 34 px */
  estados: ESTADOS_TAB
});

/* ═════════ 2 · el lugar de cada figura (px del escenario) ═════════
   Cada diagrama va a escala s (estilo «a los lados», 23 dic: la que lleva su letra a 34 px en cada diapositiva): su caja mide su encuadre por s y se ancla por el centro de las
   latentes (lat), así un cambio de nombres no mueve las pruebas. arriba: el borde de su caja. */
const D7 = { lat: 146, arriba: -106, s: 1.3 }, D13 = { lat: 620, arriba: 28 };
const L_M5 = 29, L_M9 = 34, S_D11 = 1.12;                   // letra de cada triángulo (data-letra) y escala de la D11 del Word (la diez)
const FIGS = {
  sd: { sel: '#senderos-sd', estados: ESTADOS, inicio: { left: 342, top: -9, width: 955, height: 768 }, alInstante: ['3.0', '7.3'],
    lugar: en => ({ 1: D7, 2: D7, 3: { lat: 676, arriba: -14, s: 1.2 }, 4: { lat: 612, arriba: -67, s: S_D11 }, 5: { lat: 822, arriba: -64, s: 1.25 }, 6: D13,
      7: en === '7.0' ? D13 : { lat: 1130, arriba: 34 } })[+en.split('.')[0]] },
  tab: { sel: '#senderos-tab', estados: ESTADOS_TAB, inicio: { left: 452, top: 0, width: 915, height: 750 }, alInstante: [], lugar: () => ({ lat: 770, arriba: -4, s: 1.25 }) }
};
const EASE = 'power2.inOut';
const q = (sec, s) => sec.querySelector(s);
const ctl = (sec, s) => { const e = q(sec, s); return e && M.controlador ? M.controlador(e) : null; };
const r1 = n => Math.round(n * 10) / 10;
const estadoDe = sec => (sec._s3 = sec._s3 || { cajas: {}, geo: {}, senal: 0 });

function mover(sec, clave, el, caja, tl, at, dur = .8, instante = false) {
  const st = estadoDe(sec), de = st.cajas[clave] || caja;
  st.cajas[clave] = caja;
  if (!el) return;
  if (instante || Object.keys(caja).every(k => de[k] === caja[k])) { tl.set(el, caja, at); return; }
  tl.fromTo(el, Object.assign({}, de), Object.assign({ duration: dur, ease: EASE, immediateRender: false }, caja), at);
}
function cajaFig(sec, f, en) {
  const c = ctl(sec, f.sel);
  if (!c || !c.plan) return null;
  const g = c.plan()._, l = f.lugar(en), s = l.s || 1, alto = c.medidas().alto;
  return { left: r1(l.lat + g.x0 * s), top: l.arriba, width: r1(g.w * s), height: r1(alto * s) };
}
/* el plano de un diagrama después de un estado, sin animar (el motor reinicia el diagrama enseguida) */
function planoEn(sec, f, hasta) {
  const c = ctl(sec, f.sel);
  if (!c || !c.plan || !c.reset) return null;
  c.reset();
  for (let i = 0; i < f.estados.length; i++) { c.estado(f.estados[i], null, 0, i); if (f.estados[i].en === hasta) break; }
  const r = { p: c.plan(), m: c.medidas() };
  c.reset();
  return r;
}

/* ---------- los triángulos: sus celdas pegadas a la derecha de las pruebas, cada fila a la altura de su rectángulo ---------- */
let lienzo2d = null;
const ancho = (t, fuente) => { lienzo2d = lienzo2d || document.createElement('canvas').getContext('2d'); lienzo2d.font = fuente; return lienzo2d.measureText(String(t)).width; };
/* dónde empiezan las celdas dentro del SVG de la matriz (las mismas cuentas de motor/datos.js, con su data-letra) */
function origenMatriz(claves, S, L) {
  const sans = '400 ' + L + 'px "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif';
  const w = Math.max(...claves.map(k => ancho(M.t(CORTO(k)), sans))), girar = w > S - 10;
  return { x0: 6 + Math.ceil(w) + 16, y0: 6 + (girar ? Math.ceil((w + L) * Math.SQRT1_2 + 16) : Math.ceil(L * 1.25 + 12)) };
}
function cajaMatriz(sec, sel, claves, S, celdasX, filaY, L, s = 1) {
  const m = q(sec, sel), vb = m && m.viewBox && m.viewBox.baseVal;
  if (!vb || !vb.width) return null;
  const o = origenMatriz(claves, S, L);
  m.setAttribute('width', r1(vb.width)); m.setAttribute('height', r1(vb.height));
  return { left: r1(celdasX - o.x0 * s), top: r1(filaY - (o.y0 + S / 2) * s), width: r1(vb.width * s), height: r1(vb.height * s), attr: { viewBox: `0 0 ${r1(vb.width)} ${r1(vb.height)}` } };
}
const INICIO_M = { m5: { left: 1080, top: 130, width: 500, height: 460 }, m9: { left: 1020, top: 60, width: 620, height: 630 } };
/* la caja de cada triángulo sale del plano del caso en su diapositiva (D11 y D13): siempre la misma */
function cajasMatrices(sec) {
  const st = estadoDe(sec);
  if (!st.geo.m) {
    const a = planoEn(sec, FIGS.sd, '4.0'), b = planoEn(sec, FIGS.sd, '6.0');
    if (!a || !b) return null;
    const la = FIGS.sd.lugar('4.0'), lb = FIGS.sd.lugar('6.0');
    const m5 = cajaMatriz(sec, '#senderos-m5', VERB, 100, la.lat + (a.m.xInd + a.p._.wI) * la.s + 24, la.arriba + a.p.parr.y * la.s, L_M5, la.s);
    const m9 = cajaMatriz(sec, '#senderos-m9', TODAS, 66, lb.lat + b.m.xInd + b.p._.wI + 20, lb.arriba + b.p.parr.y, L_M9);
    if (!m5 || !m9) return null;
    st.geo.m = { m5, m9 };
  }
  return st.geo.m;
}

/* ═════════ 3 · las guías que se dibujan sobre las figuras, en px del escenario (D7, D14 y D16) ═════════ */
const attrs = (el, o) => { if (el) for (const k in o) el.setAttribute(k, typeof o[k] === 'number' ? r1(o[k]) : o[k]); };
const estilo = (el, o) => { if (el) for (const k in o) el.style[k] = typeof o[k] === 'number' ? r1(o[k]) + 'px' : o[k]; };
const marco = (x0, y0, x1, y1, r = 12) => `M${r1(x0 + r)} ${r1(y0)} H${r1(x1 - r)} Q${r1(x1)} ${r1(y0)} ${r1(x1)} ${r1(y0 + r)} V${r1(y1 - r)} Q${r1(x1)} ${r1(y1)} ${r1(x1 - r)} ${r1(y1)} H${r1(x0 + r)} Q${r1(x0)} ${r1(y1)} ${r1(x0)} ${r1(y1 - r)} V${r1(y0 + r)} Q${r1(x0)} ${r1(y0)} ${r1(x0 + r)} ${r1(y0)}`;
const linea = (x0, y0, x1, y1) => `M${r1(x0)} ${r1(y0)} L${r1(x1)} ${r1(y1)}`;

/* D7: un recinto por símbolo, su nota (la viñeta) y el conector entre los dos */
function guiasD7(sec) {
  const st = estadoDe(sec), g = st.geo.d7 || (st.geo.d7 = planoEn(sec, FIGS.sd, '1.5'));
  if (!g) return;
  const { p, m } = g, l = D7, s = l.s, X = a => l.lat + a * s, Y = b => l.arriba + b * s, P = 10;
  const iz = m.xInd, de = m.xInd + p._.wI, h = p.parr.h / 2, xr = X(de);
  /* la curva de dos puntas entre comprensión de párrafos y significado de palabras: sale de la esquina de arriba de
     una y llega a la de abajo de la otra, por fuera de las flechas cortas de las partes únicas (regla 10) */
  const yA = Y(p.parr.y) - 34, yB = Y(p.signif.y) + 34, x0 = xr + 35, xo = xr + 230, tope = x0 + .75 * (xo - x0);
  attrs(q(sec, '#senderos-a7'), { d: `M${r1(x0)} ${r1(yA)} C${r1(xo)} ${r1(yA)} ${r1(xo)} ${r1(yB)} ${r1(x0)} ${r1(yB)}` });
  [['#senderos-a7p1', yA], ['#senderos-a7p2', yB]].forEach(([id, y]) => attrs(q(sec, id), { d: `M${r1(xr + 6)} ${r1(y)} L${r1(x0)} ${r1(y - 12)} L${r1(x0)} ${r1(y + 12)} Z` }));
  attrs(q(sec, '#senderos-a7v'), { x: tope + 16, y: (yA + yB) / 2 });
  const R = {
    1: [X(iz) - P, Y(p.parr.y - h) - P, X(de) + P, Y(p.orac.y + h) + P],
    2: [X(-p._.rx) - P, Y(p.F1.y - p._.ry) - P, X(p._.rx) + P, Y(p.F1.y + p._.ry) + P],
    3: [X(iz - 6 - m.tramo + 22), Y(p.orac.y) - 20, X(iz - 6 - 24 - 8), Y(p.orac.y) + 20],
    4: [xr + 2, yA - 18, tope + 16 + 84, yB + 18],
    5: [X(de + 2), Y(p.orac.y) - 20, X(de + 6 + 64 + 4), Y(p.orac.y) + 20]
  };
  for (const k in R) attrs(q(sec, '#senderos-r' + k), { d: marco(...R[k]) });
  const cx = k => (R[k][0] + R[k][2]) / 2, cy = k => (R[k][1] + R[k][3]) / 2, bajo = Y(p.orac.y + h) + 44;
  /* 1, arriba de los rectángulos · 2, arriba de la elipse · 3 y 5, abajo · 4, a la derecha de la curva */
  estilo(q(sec, '#senderos-n1'), { left: cx(1) - 480, width: 960, bottom: 750 - (R[1][1] - 18) });
  attrs(q(sec, '#senderos-c1'), { d: linea(cx(1), R[1][1] - 14, cx(1), R[1][1]) });
  estilo(q(sec, '#senderos-n2'), { left: 0, width: 360, bottom: 750 - (R[2][1] - 18) });
  attrs(q(sec, '#senderos-c2'), { d: linea(cx(2), R[2][1] - 14, cx(2), R[2][1]) });
  estilo(q(sec, '#senderos-n3'), { left: 0, width: 690, top: bajo });
  attrs(q(sec, '#senderos-c3'), { d: linea(cx(3), bajo - 4, cx(3), R[3][3]) });
  estilo(q(sec, '#senderos-n4'), { left: R[4][2] + 22, width: 1640 - R[4][2] - 22, top: cy(4) - 111 });
  attrs(q(sec, '#senderos-c4'), { d: linea(R[4][2], cy(4), R[4][2] + 16, cy(4)) });
  estilo(q(sec, '#senderos-n5'), { left: 770, width: 600, top: bajo });
  attrs(q(sec, '#senderos-c5'), { d: linea(cx(5), bajo - 4, cx(5), R[5][3]) });
}
/* D11 y D13: el recinto «casi cero» sobre todo el triángulo, con su rótulo debajo · D13: la nota del tercer factor,
   entre las dos elipses de abajo, y su conector */
function guiasTriangulos(sec) {
  const st = estadoDe(sec), cm = st.geo.m;
  if (cm) {
    [['q5', cm.m5, origenMatriz(VERB, 100, L_M5), 4 * 100 * S_D11, S_D11], ['q9', cm.m9, origenMatriz(TODAS, 66, L_M9), 8 * 66, 1]].forEach(([id, caja, o, lado, s]) => {
      const X0 = caja.left + o.x0 * s, Y0 = caja.top + o.y0 * s, cx = X0 + lado / 2, bajo = Y0 + lado + 6;
      attrs(q(sec, '#senderos-' + id), { d: marco(X0 - 6, Y0 - 6, X0 + lado + 6, bajo, 10) });
      attrs(q(sec, '#senderos-' + id + 'c'), { d: linea(cx, bajo, cx, bajo + 22) });
      attrs(q(sec, '#senderos-' + id + 't'), { x: cx, y: bajo + 42 });
    });
    /* D13: el recinto sobre el bloque espacial (cubos, tablero y rombos con percepción, cubos y tablero) y su nota */
    {
      const o = origenMatriz(TODAS, 66, L_M9), S = 66, X0 = cm.m9.left + o.x0, Y0 = cm.m9.top + o.y0, cx = X0 + 6.5 * S, arriba = Y0 + 5 * S - 4;
      attrs(q(sec, '#senderos-be'), { d: marco(X0 + 5 * S - 4, arriba, X0 + 8 * S + 4, Y0 + 8 * S + 4, 8) });
      ['1', '2'].forEach(k => { attrs(q(sec, '#senderos-be-c' + k), { d: linea(cx, arriba - 20, cx, arriba) }); attrs(q(sec, '#senderos-be-t' + k), { x: X0 + 5 * S + (k === '1' ? 4 : 24), y: arriba - 38 }); });
    }
    /* el RMSR, dentro del triángulo (en su esquina vacía) */
    estilo(q(sec, '#senderos-rmsr'), { right: 1640 - (cm.m9.left + origenMatriz(TODAS, 66, L_M9).x0 + 8 * 66 - 16) });
  }
  const g = st.geo.d13 || (st.geo.d13 = planoEn(sec, FIGS.sd, '6.3'));
  if (!g) return;
  const { p } = g, l = D13, y = l.arriba + p.F3.y, borde = l.lat - p._.rx - 14, arriba = y + p._.ry + 146;
  estilo(q(sec, '#senderos-n-f3'), { right: 1640 - borde, top: arriba });
  attrs(q(sec, '#senderos-c-f3'), { d: linea(borde - 10, arriba + 2, l.lat - p._.rx * .97, y + p._.ry * .3) });
}
/* D9 del Word (23 dic): la nota de la ficha ambigua, sobre la columna, y su línea hasta el rectángulo (en inglés la columna es más angosta; el largo
   de la línea va en el CSS: la propuesta siempre deja esa ficha en la tercera fila) */
function notaAmbigua(sec) {
  const st = estadoDe(sec), g = st.geo.tab || (st.geo.tab = planoEn(sec, FIGS.tab, '2.2')), n = q(sec, '#senderos-ambigua-9');
  if (!g || !n) return;
  const l = FIGS.tab.lugar(), der = l.lat + (g.m.xInd + g.p._.wI) * l.s;
  estilo(n, { right: 1640 - der + 13 });
}
/* D14: un recinto en cada bloque del triángulo ordenado (las cuatro verbales entre sí y las espaciales entre sí) */
function guiasBloques(sec) {
  const cm = estadoDe(sec).geo.m;
  if (!cm) return;
  const o = origenMatriz(TODAS, 66, L_M9), S = 66, X0 = 1640 - cm.m9.width + o.x0, Y0 = 40 + o.y0;
  attrs(q(sec, '#senderos-b-verbal'), { d: marco(X0 - 3, Y0 - 3, X0 + 4 * S + 3, Y0 + 4 * S + 3, 8) });
  attrs(q(sec, '#senderos-b-espacial'), { d: marco(X0 + 5 * S - 3, Y0 + 5 * S - 3, X0 + 8 * S + 3, Y0 + 8 * S + 3, 8) });
}
/* D14: recintos en Cubos y en Completar oraciones, con su comunalidad */
function guiasD14(sec) {
  const st = estadoDe(sec), g = st.geo.d14 || (st.geo.d14 = planoEn(sec, FIGS.sd, '7.4'));
  if (!g) return;
  const { p, m } = g, l = FIGS.sd.lugar('7.4'), iz = l.lat + m.xInd, de = iz + p._.wI;
  [['cubos', 'senderos-h-cubos'], ['orac', 'senderos-h-orac']].forEach(([k, id]) => {
    const y = l.arriba + p[k].y, h = p[k].h / 2;
    attrs(q(sec, '#' + id), { d: marco(iz - 7, y - h - 7, de + 7, y + h + 7, 10) });
    attrs(q(sec, '#' + id + '-v'), { x: de + 22, y });
  });
}
/* las notas con cifras salen de los datos (se escriben en el atributo que lee el verbo al llegar su paso) */
function notas(sec) {
  const nota = (id, t) => { const e = q(sec, '#' + id); if (e) e.setAttribute('data-nota', t); };
  const cs = VERB.map(k => UNO[k]), la = UNO.orac, lb = UNO.signif, r = r5('orac', 'signif');
  nota('senderos-g-cargas', `${M.t('cargas: de')} ${f2(Math.min(...cs))} ${M.t('a')} ${f2(Math.max(...cs))}`);
  nota('senderos-g-producto', `${f2(la)} × ${f2(lb)} = ${f2(la * lb)}`);
  nota('senderos-g-residuo', `${f2(r)} − ${f2(la * lb)} = ${f2(res5('orac', 'signif'))}: ${M.t('el residuo')}`);
  nota('senderos-g-mitad', f2(r - .5 * la * lb));
  const R1 = D.nueve.factores[0].residuos, bloque = [];
  for (let i = 5; i < 9; i++) for (let j = 5; j < i; j++) bloque.push(R1[i][j]);
  const tb = q(sec, '#senderos-be-t1'), ta = q(sec, '#senderos-a7v');
  if (tb) tb.textContent = `${M.t('de')} ${f2(Math.min(...bloque))} ${M.t('a')} ${f2(Math.max(...bloque))}`;
  if (ta) ta.textContent = f2(r5('parr', 'signif'));
  [['cubos', 'senderos-h-cubos-v'], ['orac', 'senderos-h-orac-v']].forEach(([k, id]) => { const e = q(sec, '#' + id); if (e) e.textContent = f2(H2[TODAS.indexOf(k)]); });
}

/* ═════════ 4 · la perilla a mano y el clic de la D7 ═════════ */
const indiceD = (sec, d) => [...document.querySelectorAll('#lienzo .diapositiva')].indexOf(sec.querySelectorAll(':scope > .diapositiva')[d - 1]) + 1;
const enD = (sec, d) => M.estado && M.estado().diapositiva === indiceD(sec, d);
function vivo(tl) { if (M.instantaneo || M.lectura) { tl.progress(1); tl.kill(); } return tl; }

function oirPerilla(sec) {
  sec.addEventListener('motor:perilla', e => {
    const d = e.detail || {};
    if (!(d.perilla && d.perilla.id === 'senderos-control') || !(d.origen === 'mano' || d.origen === 'vuelta') || !enD(sec, 4)) return;
    const m = ctl(sec, '#senderos-m5');
    if (m) m.mezclar(R5, D.s3.resVerbal, d.posicion / 100);
  });
}
/* GAP-local de la D7: con los cinco pasos hechos, un clic en un símbolo lo vuelve a señalar (el foco del diagrama, que
   es su SEÑALAR) con su recinto y su nota al 100 %; un clic en el fondo vuelve al estado del paso 5. No cambia el paso */
const TIPO7 = { indicador: 1, latente: 2, carga: 3, relacion: 4, unica: 5 };
function clicSimbolos(sec) {
  const fig = q(sec, '#senderos-sd');
  if (!fig) return;
  const libre = () => { const e = M.estado ? M.estado() : null; return !!e && e.diapositiva === indiceD(sec, 1) && e.paso >= 5; };
  const senalar = k => {
    const sd = ctl(sec, '#senderos-sd');
    if (sd) vivo(sd.estado({ foco: FOCO7[k] }, gsap.timeline(), 0));
    for (let j = 1; j <= 5; j++) {
      ['#senderos-n' + j, '#senderos-c' + j].concat(j === 4 ? ['#senderos-arco7'] : []).forEach(s => { const e = q(sec, s); if (e) e.classList.toggle('m-atenuado', j !== k); });
      gsap.set(q(sec, '#senderos-r' + j), { opacity: j === k ? 1 : 0 });
    }
    estadoDe(sec).senal = k;
  };
  /* el clic se oye en la sección: en una parte del diagrama la señala; en el fondo, vuelve al paso 5 (una vez) */
  sec.addEventListener('click', e => {
    if (!libre() || (e.target.closest && e.target.closest('button, a, input, [data-interactivo]'))) return;
    const parte = e.target.closest ? e.target.closest('#senderos-sd .sd-parte') : null;
    const tipo = parte && +getComputedStyle(parte).opacity > .5 ? Object.keys(TIPO7).find(t => parte.classList.contains(t)) : null;
    if (e.target.closest && e.target.closest('#senderos-arco7')) { e.stopPropagation(); senalar(4); }
    else if (tipo) { e.stopPropagation(); senalar(TIPO7[tipo]); }
    else if (estadoDe(sec).senal && estadoDe(sec).senal !== 5) { e.stopPropagation(); senalar(5); }
  });
  document.addEventListener('motor:cambio', () => { estadoDe(sec).senal = 0; fig.classList.toggle('clic', libre()); });
}

/* ═════════ la secuencia ═════════ */
const momentos = {};
const con = (clave, fn) => { const antes = momentos[clave]; momentos[clave] = (sec, tl, at = 0) => { if (antes) antes(sec, tl, at); fn(sec, tl, at); }; };
/* después de cada estado de cada diagrama, su caja */
Object.keys(FIGS).forEach(clave => {
  const f = FIGS[clave];
  f.estados.forEach(e => con(e.en, (sec, tl, at) => {
    const caja = cajaFig(sec, f, e.en);
    if (caja) mover(sec, clave, q(sec, f.sel), caja, tl, at, .8, f.alInstante.includes(e.en));
  }));
});
/* D11, paso 4: cuando entra el recuadro, las viñetas bajan al 60 % (el diagrama baja con su estado) */
con('4.5', (sec, tl, at) => {
  const lista = q(sec, '#senderos-d11 .lista');
  if (lista) tl.fromTo(lista, { filter: 'opacity(1)' }, { filter: 'opacity(0.6)', duration: .45, immediateRender: false }, at);
});
/* D11 (23 dic): la nota del residuo, a 34 px, no cabe centrada bajo su celda; se corre hacia adentro */
con('4.3', (sec, tl, at) => tl.call(() => sec.querySelectorAll('.v-nota text').forEach(t => {
  if (t.textContent.includes(M.t('el residuo'))) t.style.translate = '-94px 0';
}), null, at));
/* D13: el RMSR cambia con cada paso */
const RMSR = { '6.1': 0, '6.2': 1, '6.3': 2, '6.4': 1 };
Object.keys(RMSR).forEach(k => con(k, (sec, tl, at) => {
  const e = q(sec, '#senderos-rmsr-v');
  if (e) tl.call(() => { e.textContent = M.fmt(D.nueve.factores[RMSR[k]].rmsr, 3); }, null, at);
}));
/* D14: el triángulo va al lado de la lista, se despliega en la base y, en 8.3, se condensa hacia las elipses */
con('7.0', (sec, tl, at) => {
  const de = estadoDe(sec).cajas.m9;
  if (de) mover(sec, 'm9', q(sec, '#senderos-marco9'), Object.assign({}, de, { left: r1(1640 - de.width), top: 40 }), tl, at);
});
con('7.3', (sec, tl, at) => {
  tl.fromTo(q(sec, '#senderos-marco9'), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: .5, transformOrigin: '10% 50%', duration: .7, ease: EASE, immediateRender: false }, at);
});
M.secuencia('senderos', {
  preparar(sec) {
    estadoDe(sec);
    notas(sec);
    oirPerilla(sec);
    clicSimbolos(sec);
  },
  momentos,
  reiniciar(sec) {
    const st = estadoDe(sec);
    const cm = cajasMatrices(sec) || INICIO_M;
    st.cajas = { m5: cm.m5, m9: cm.m9 };
    st.senal = 0;
    Object.keys(FIGS).forEach(k => { st.cajas[k] = FIGS[k].inicio; const el = q(sec, FIGS[k].sel); if (el) gsap.set(el, FIGS[k].inicio); });
    gsap.set(q(sec, '#senderos-marco5'), cm.m5);
    gsap.set(q(sec, '#senderos-marco9'), Object.assign({ autoAlpha: 1, scale: 1 }, cm.m9));
    const rmsr = q(sec, '#senderos-rmsr-v');
    if (rmsr) rmsr.textContent = M.fmt(D.nueve.factores[0].rmsr, 3);
    const lista = q(sec, '#senderos-d11 .lista');
    if (lista) gsap.set(lista, { clearProps: 'filter' });
    guiasD7(sec); guiasTriangulos(sec); notaAmbigua(sec); guiasBloques(sec); guiasD14(sec);
  }
});
})();
