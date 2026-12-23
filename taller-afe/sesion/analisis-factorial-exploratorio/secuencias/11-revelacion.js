/* 11-revelacion.js: lo propio de S11-revelacion (D36 a D39). Nada es global.
   Cuatro diagramas de senderos (motor/senderos.js), uno por base simulada, armados con DATOS.bases:
     #revelacion-len  Lenguaje infantil (D36) · #revelacion-fun  Funciones ejecutivas (D37)
     #revelacion-soc  Desarrollo socioemocional (D38) · #revelacion-raz  Razonamiento científico (D39)
   Cada uno entra en el paso 1 de su diapositiva con lo simulado (la cifra con relleno, sobre su flecha), recibe en el
   paso 2 lo estimado (la columna con contorno, a la derecha de las pruebas) y se va al entrar la diapositiva siguiente.
   Las cargas cruzadas que la simulación dejó en cero no se dibujan. Aquí van también la caja de cada diagrama
   (23 dic: cada uno a la mayor escala que cabe, de 1,04 a 1,35) y las guías de mirada (recinto, conector y nota), en px del escenario (1640 × 790). */
(() => {
'use strict';
const M = window.Motor, B = (window.DATOS || {}).bases;
if (!M || !M.senderos || !B) return;

const PAPEL = ['principal', 'secundario', 'tinta'];
const F = j => 'F' + (j + 1), X = i => 'x' + (i + 1);
const f2 = n => M.fmt(n, 2);
const r1 = n => Math.round(n * 10) / 10;

/* ---------- los datos de cada diagrama, desde DATOS.bases ---------- */
function datos(b, k, alto, extra) {
  const nombres = [].concat(b.factores);
  const cargas = [];
  b.verdadera.forEach((fila, i) => fila.forEach((v, j) => {
    if (!v) return;
    const c = { de: F(j), a: X(i), valor: v, est: b.estimada[i][j] };
    if (Math.abs(v) < .3) c.papel = 'tenue';
    cargas.push(c);
  }));
  const todo = ['todo'], est = ['estimados'];
  return {
    latentes: nombres.map((n, j) => ({ id: F(j), nombre: n, papel: PAPEL[j] })),
    indicadores: b.nombres.map((n, i) => ({ id: X(i), nombre: n })),
    cargas,
    relaciones: b.phi.map(p => ({ a: F(p.a), b: F(p.b), puntas: 2, valor: p.verdadera, est: p.estimada })),
    inicio: 'vacio',
    medidas: { diagonal: 60, alto, ancho: 1640, lineas: 1 },
    estados: [
      { en: k + '.1', entran: todo },
      { en: k + '.2', entran: est },
      ...(extra || []),
      ...(k < 4 ? [{ en: (k + 1) + '.0', salen: todo.concat(est), dur: .5 }] : [])
    ]
  };
}
/* D38: el ítem de las reglas (carga en los dos) y el del sueño (en ninguno), con todo lo suyo */
const SOC = B.socio, iReglas = SOC.claves.indexOf('respeta_reglas_juego'), iSueno = SOC.claves.indexOf('duerme_bien');
const conLoSuyo = i => [X(i)].concat(...[0, 1].map(j => [F(j) + '-' + X(i), F(j) + '-' + X(i) + '-v', F(j) + '-' + X(i) + '-e']));
const FIGS = {
  len: { sel: '#revelacion-len', d: datos(B.lenguaje, 1, 430), arriba: 24, nota: 300, s: 1.35 },
  fun: { sel: '#revelacion-fun', d: datos(B.funciones, 2, 630), arriba: -18, nota: 282, s: 1.07 },
  soc: { sel: '#revelacion-soc', d: datos(SOC, 3, 754, [{ en: '3.3', foco: conLoSuyo(iReglas) }, { en: '3.4', foco: conLoSuyo(iSueno) }]), arriba: -22, izquierda: true, s: 1.04 },
  raz: { sel: '#revelacion-raz', d: datos(B.razonamiento, 4, 630), arriba: -22, nota: 0, s: 1.08 }
};
Object.keys(FIGS).forEach(k => M.senderos.datos('revelacion-' + k, FIGS[k].d));

/* ---------- la caja de cada diagrama y sus guías ---------- */
const q = (sec, s) => sec.querySelector(s);
const ctl = (sec, s) => { const e = q(sec, s); return e && M.controlador ? M.controlador(e) : null; };
const estadoDe = sec => (sec._rev = sec._rev || {});
/* el plano del diagrama completo (después del paso 2), sin animar */
function plano(sec, f) {
  const c = ctl(sec, f.sel);
  if (!c || !c.plan || !c.reset) return null;
  c.reset();
  c.estado(f.d.estados[0], null, 0, 0);
  c.estado(f.d.estados[1], null, 0, 1);
  const r = { p: c.plan(), m: c.medidas() };
  c.reset();
  return r;
}
const attrs = (el, o) => { if (el) for (const k in o) el.setAttribute(k, typeof o[k] === 'number' ? r1(o[k]) : o[k]); };
const marco = (x0, y0, x1, y1, r = 10) => `M${r1(x0 + r)} ${r1(y0)} H${r1(x1 - r)} Q${r1(x1)} ${r1(y0)} ${r1(x1)} ${r1(y0 + r)} V${r1(y1 - r)} Q${r1(x1)} ${r1(y1)} ${r1(x1 - r)} ${r1(y1)} H${r1(x0 + r)} Q${r1(x0)} ${r1(y1)} ${r1(x0)} ${r1(y1 - r)} V${r1(y0 + r)} Q${r1(x0)} ${r1(y0)} ${r1(x0 + r)} ${r1(y0)}`;
/* un recinto, su conector hacia la derecha y la nota */
function guia(sec, n, R, texto) {
  const cy = (R[1] + R[3]) / 2;
  attrs(q(sec, '#revelacion-g' + n), { d: marco(...R) });
  attrs(q(sec, '#revelacion-g' + n + 'c'), { d: `M${r1(R[2])} ${r1(cy)} L${r1(R[2] + 26)} ${r1(cy)}` });
  const t = q(sec, '#revelacion-g' + n + 't');
  if (t) { attrs(t, { x: R[2] + 36, y: cy }); if (texto) t.textContent = texto; }
}
// En inglés va «0.30 to 0.25», sin «from»: con él, el rótulo de la D33 pisaba una carga (23 dic 2026)
const deA = (a, b) => `${M.t('de') === 'from' ? '' : 'de '}${f2(a)} ${M.t('a')} ${f2(b)}`;

function colocar(sec) {
  const st = estadoDe(sec);
  st.geo = st.geo || {};
  const G = {};
  for (const k in FIGS) {
    const f = FIGS[k], g = st.geo[k] || (st.geo[k] = plano(sec, f));
    if (!g) return;
    const s = f.s || 1, w = g.p._.w * s, alto = g.m.alto * s;
    const left = f.izquierda ? 0 : Math.max(0, Math.min((1640 - w) / 2, 1640 - w - f.nota));
    const caja = { left: r1(left), top: f.arriba, width: r1(w), height: alto };
    gsap.set(q(sec, f.sel), caja);
    const etiq = g.m.der - 14 - g.m.xEst, PX = a => left + (a - g.p._.x0) * s, PY = b => f.arriba + b * s;
    G[k] = {
      p: g.p, m: g.m, s, X: PX, Y: PY, etiq,
      /* la cifra estimada de la prueba i (todas sus ranuras): de su borde izquierdo al derecho */
      est: (i, pad = 8) => {
        const e = g.p[X(i)], x0 = g.m.xInd + g.p._.wI + g.m.xEst;
        return [PX(x0) - pad, PY(e.y - 18) - pad, PX(x0 + etiq) + pad, PY(e.y + 18) + pad];
      },
      /* la prueba i con su columna de lo estimado */
      fila: (i, pad = 8) => {
        const e = g.p[X(i)], h = e.h / 2;
        return [PX(g.m.xInd) - pad, PY(e.y - h) - pad, PX(g.m.xInd + g.p._.wI + g.m.xEst + etiq) + pad, PY(e.y + h) + pad];
      }
    };
  }
  /* D36: la diferencia mayor entre lo simulado y lo estimado · D37: la carga estimada más baja */
  const mayor = b => { let m = 0; b.verdadera.forEach((f, i) => { if (Math.abs(f[0] - b.estimada[i][0]) > Math.abs(b.verdadera[m][0] - b.estimada[m][0])) m = i; }); return m; };
  const i1 = mayor(B.lenguaje);
  guia(sec, 1, G.len.est(i1), deA(B.lenguaje.verdadera[i1][0], B.lenguaje.estimada[i1][0]));
  const propia = (b, i) => { const j = b.verdadera[i].findIndex(v => v); return [b.verdadera[i][j], b.estimada[i][j]]; };
  let i2 = 0;
  B.funciones.nombres.forEach((_, i) => { if (propia(B.funciones, i)[1] < propia(B.funciones, i2)[1]) i2 = i; });
  guia(sec, 2, G.fun.est(i2), deA(...propia(B.funciones, i2)));
  /* D38: el ítem de las reglas y el del sueño */
  guia(sec, 3, G.soc.fila(iReglas));
  guia(sec, 4, G.soc.fila(iSueno));
  /* D39: la correlación más baja (las dos cifras, una sobre otra, junto a su curva) */
  const phi = B.razonamiento.phi, bajo = phi.reduce((m, p) => (p.estimada < m.estimada ? p : m), phi[0]);
  const z = G.raz, a = z.p[F(bajo.a)], b = z.p[F(bajo.b)];
  const xm = -(z.p._.rx + 6) * Math.cos(34 * Math.PI / 180), x0 = z.X(xm - 44 + 12), ym = z.Y((a.y + b.y) / 2);
  guia(sec, 5, [x0 - 3, ym - 37 * z.s - 3, x0 + z.etiq * z.s + 5, ym + 37 * z.s + 3], deA(bajo.verdadera, bajo.estimada));
}

M.secuencia('revelacion', {
  preparar(sec) { colocar(sec); },
  reiniciar(sec) { colocar(sec); }
});
})();
