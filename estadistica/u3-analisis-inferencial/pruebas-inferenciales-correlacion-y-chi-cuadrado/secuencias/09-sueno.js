/* 09-sueno.js: lo propio de S9-sueno (D21 y D22; antes D22 y D23).
   GAP-local: la tabla de 2 × 2 que se vuelve barras agrupadas con un selector, y lo esperado como una línea en 25. Todo sale de DATOS.sueno. La figura se dibuja en función del selector (posición 0 = tabla, 1 = barras):
   cada celda es un rectángulo que crece hasta su barra y su cifra viaja con ella; los encabezados pasan a ser la leyenda
   y los nombres de los grupos; las reglas y los totales de la tabla se van y entra la línea de base.
   Momentos:
     1.0 · APARECER     la tabla con los totales y las celdas vacías
     1.1 · APARECER     las cuatro cifras
     1.2 · SEÑALAR      la celda de quienes hacen ejercicio y duermen bien (70 %); lo demás, al 60 %
     1.3 · SEÑALAR      la celda de quienes no hacen ejercicio y duermen bien (30 %)
     1.4 · TRANSFORMAR  el selector (motor) pasa a «Barras» y queda libre
     2.0 · TRANSFORMAR  las barras pasan a la izquierda (y vuelven a barras si el selector quedó en «Tabla»); se van las
                        de «duerme mal» y su leyenda, y las dos de «duerme bien» se centran en su grupo
     2.1 · APARECER     la línea de lo esperado en 25, con la nota «lo que tendría que pasar»
     2.2 · SEÑALAR      las cifras 35 y 15 toman el principal y la línea baja al 60 %; la cifra del χ² cuenta (en la capa)
   (Puerta 3, 30 nov: la D22 se simplificó; sin «duerme mal», sin tramos O − E, sin flechas y sin tabla.)
   Valores absolutos: retroceder y saltar reconstruyen el mismo estado. Sin variables globales. */
(() => {
'use strict';
const M = window.Motor, D = window.DATOS || {};
if (!M || !window.gsap || !D.sueno) return;
const S = D.sueno, r1 = n => Math.round(n * 10) / 10, mez = (a, b, t) => r1(a + (b - a) * t);
const CELDAS = [[0, 0], [0, 1], [1, 0], [1, 1]];              // [fila, columna]
const COL = ['bien', 'mal'];

/* ---------- medidas (viewBox 1000 × 600, a escala 1; 23 dic: letra a 34 px y barras más altas) ---------- */
const BASE = 510, PX = 9.6, ANCHO = 140;                            // la línea de base, px por persona y el ancho de barra
const alto = v => v * PX;
const barraX = (i, j, s = 0) => 76 + 520 * i + 188 * j + (j === 0 ? 94 * s : 0);   // s: 1 = solo «duerme bien», centrada
const T = {                                                       // la tabla
  caja: (i, j) => ({ x: 326 + 222 * j, y: 176 + 116 * i, w: 204, h: 104 }),
  dato: (i, j) => [428 + 222 * j, 228 + 116 * i],
  col: j => [428 + 222 * j, 116], fila: i => 228 + 116 * i, total: 880
};
const B = {                                                       // las barras
  caja: (i, j, s) => ({ x: barraX(i, j, s), y: BASE - alto(S.observados[i][j]), w: ANCHO, h: alto(S.observados[i][j]) }),
  dato: (i, j, s) => [barraX(i, j, s) + ANCHO / 2, BASE - alto(S.observados[i][j]) - 28],
  col: j => [370 + 320 * j, 56], fila: i => [240 + 520 * i, 562]
};
const X_FIGURA = [640, 0];                                        // la figura en el escenario: D22 (a la derecha del texto, 1 dic) y D23

const estados = new WeakMap();
function construir(sec) {
  const svg = sec.querySelector('#sueno-figura');
  if (!svg) return null;
  const el = (tag, at, padre) => M.svg(tag, at || {}, padre || svg);
  const txt = (x, y, t, cls, padre) => { const e = el('text', { x: r1(x), y: r1(y), class: cls }, padre); e.textContent = t; return e; };
  const E = { sec, svg, pos: 0, solo: 0 };

  /* lo que solo es de la tabla: las reglas y los totales */
  E.soloTabla = el('g');
  E.tabla = el('g', {}, E.soloTabla);
  [[72, ''], [160, ' fina'], [508, '']].forEach(([y, c]) => el('path', { class: 'regla' + c, d: `M0 ${y} H1000` }, E.tabla));
  txt(T.total, 116, M.t('Total'), 'cab', E.tabla);
  S.totales_fila.forEach((v, i) => txt(T.total, T.fila(i), M.fmt(v, 0), 'total', E.tabla));
  txt(8, 456, M.t('Total'), 'cab izq', E.tabla);
  S.totales_columna.forEach((v, j) => txt(T.col(j)[0], 456, M.fmt(v, 0), 'total', E.tabla));
  txt(T.total, 456, M.fmt(S.total, 0), 'total', E.tabla);

  /* lo que solo es de las barras: la línea de base y la muestra de color de la leyenda */
  E.soloBarras = el('g');
  el('path', { class: 'base', d: `M30 ${BASE} H970` }, E.soloBarras);
  E.muestras = COL.map((c, j) => el('rect', { class: 'muestra ' + c, x: B.col(j)[0] - 146, y: B.col(j)[1] - 15, width: 30, height: 30, rx: 3 }, E.soloBarras));

  /* los encabezados: de columna (después, la leyenda) y de fila (después, el nombre de cada grupo) */
  E.cabeceras = el('g');
  E.cols = S.columnas.map((n, j) => txt(0, 0, M.t(n), 'cab ' + COL[j], E.cabeceras));
  E.filas = S.filas.map(n => txt(0, 0, M.t(n), 'cab', E.cabeceras));
  E.anchoFila = [200, 250];

  /* las cuatro celdas: el rectángulo que crece hasta su barra y su cifra */
  E.celdas = CELDAS.map(([i, j]) => {
    const g = el('g', { class: 'celda' });
    const caja = el('rect', { class: 'caja ' + COL[j] }, g);
    const dato = el('text', { class: 'dato' }, g);
    el('tspan', {}, dato).textContent = M.fmt(S.observados[i][j], 0);
    el('tspan', { class: 'pct' }, dato).textContent = ' (' + M.fmt(S.porcentajes_fila[i][j], 0) + ' %)';
    return { i, j, g, caja, dato };
  });
  /* D22: el recinto de las dos celdas que se señalan (duerme bien, con y sin ejercicio) */
  E.recintos = [0, 1].map(i => { const c = T.caja(i, 0); return el('rect', { class: 'recinto', x: c.x - 5, y: c.y - 5, width: c.w + 10, height: c.h + 10, rx: 10 }); });

  /* D22: lo esperado, una línea punteada a la altura de 25 que cruza los dos grupos, con su cifra y su nota */
  const yEsp = BASE - alto(S.esperados[0][0]);
  E.linea = el('g');
  el('path', { class: 'esp-halo', d: `M30 ${yEsp} H970` }, E.linea);
  el('path', { class: 'esp', d: `M30 ${yEsp} H970` }, E.linea);
  txt(34, yEsp - 28, M.fmt(S.esperados[0][0], 0), 'esp-num', E.linea);
  txt(970, yEsp - 30, M.t('lo que tendría que pasar'), 'nota der', E.linea);
  /* lo que se va en la D22: las barras de «duerme mal» y su leyenda */
  E.mal = [...E.celdas.filter(c => c.j === 1).map(c => c.g), E.cols[1], E.muestras[1]];
  E.yEsp = yEsp;

  E.ocultos = [...E.recintos, E.linea];
  E.atenuables = [E.tabla, E.cabeceras, ...E.celdas.map(c => c.g)];
  estados.set(sec, E);
  return E;
}

/* ---------- pintar: la figura en función del selector (0 = tabla, 1 = barras) ---------- */
function pintar(E) {
  const t = Math.max(0, Math.min(1, E.pos));
  E.soloTabla.setAttribute('opacity', r1(Math.max(0, 1 - 2 * t) * 100) / 100);
  E.soloBarras.setAttribute('opacity', r1(Math.max(0, 2 * t - 1) * 100) / 100);
  E.cols.forEach((e, j) => { const a = T.col(j), b = B.col(j); e.setAttribute('x', mez(a[0], b[0], t)); e.setAttribute('y', mez(a[1], b[1], t)); });
  E.filas.forEach((e, i) => {
    const w = e.getComputedTextLength ? e.getComputedTextLength() : 0;
    if (w > 0) E.anchoFila[i] = w;
    const b = B.fila(i);
    e.setAttribute('x', mez(8 + E.anchoFila[i] / 2, b[0], t)); e.setAttribute('y', mez(T.fila(i), b[1], t));
  });
  E.celdas.forEach(c => {
    const a = T.caja(c.i, c.j), b = B.caja(c.i, c.j, E.solo), da = T.dato(c.i, c.j), db = B.dato(c.i, c.j, E.solo);
    c.caja.setAttribute('x', mez(a.x, b.x, t)); c.caja.setAttribute('y', mez(a.y, b.y, t));
    c.caja.setAttribute('width', mez(a.w, b.w, t)); c.caja.setAttribute('height', mez(a.h, b.h, t));
    c.caja.setAttribute('rx', mez(8, 2, t));
    c.caja.setAttribute('fill-opacity', r1(mez(.16, 1, t) * 100) / 100);
    c.dato.setAttribute('x', mez(da[0], db[0], t)); c.dato.setAttribute('y', mez(da[1], db[1], t));
  });
}

/* ---------- piezas de los momentos ---------- */
const ver = (tl, els, at, d = .45) => tl.fromTo(els, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'power1.out', immediateRender: false }, at);
const quitar = (tl, els, at, d = .3) => tl.to(els, { autoAlpha: 0, duration: d, ease: 'power1.out' }, at);
const nivel = (tl, els, v, at) => tl.to(els, { opacity: v, duration: .35, ease: 'power1.out' }, at);
const clase = (tl, els, c, on, at) => tl.call(() => els.forEach(e => e.classList.toggle(c, on)), null, at);
const con = fn => (sec, tl, at = 0) => { const E = estados.get(sec); if (E) fn(E, tl, at); };
/* SEÑALAR una celda de la tabla: su recinto y su cifra en el principal; lo demás, al 60 % */
function senalar(E, tl, at, k, junto = null) {   /* junto: la celda con la que se compara, que sigue encendida */
  const datos = E.celdas.map(c => c.dato), grupos = E.celdas.map(c => c.g);
  clase(tl, datos, 'foco', false, at);
  quitar(tl, E.recintos, at, .25);
  if (k == null) { nivel(tl, [E.tabla, E.cabeceras, ...grupos], 1, at); return; }
  nivel(tl, [E.tabla, E.cabeceras, ...grupos.filter((_, n) => n !== k && n !== junto)], .6, at);
  nivel(tl, grupos[k], 1, at);
  if (junto != null) nivel(tl, grupos[junto], 1, at);
  clase(tl, [datos[k]], 'foco', true, at + .15);
  ver(tl, E.recintos[E.celdas[k].i], at + .25);
}

M.secuencia('sueno', {
  preparar(sec) {
    const E = construir(sec);
    if (!E) return;
    /* el selector manda: en el tutorial, a mano, al volver y al reconstruir */
    sec.addEventListener('motor:perilla', e => {
      const d = e.detail || {};
      if (!d.perilla || d.perilla.id !== 'sueno-selector') return;
      E.pos = d.posicion;
      pintar(E);
    });
    pintar(E);
  },
  momentos: {
    '1.1': con((E, tl, at) => {
      E.celdas.forEach((c, k) => tl.fromTo(c.dato, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .5, ease: M.mov.entrada, immediateRender: false }, at + k * .12));
    }),
    '1.2': con((E, tl, at) => senalar(E, tl, at, 0)),
    '1.3': con((E, tl, at) => senalar(E, tl, at, 2, 0)),
    '1.4': con((E, tl, at) => senalar(E, tl, at, null)),
    '2.0': con((E, tl, at) => {
      /* por si el selector quedó en «Tabla»: la figura vuelve a barras (si ya lo está, no cambia) */
      tl.to(E, { pos: 1, duration: .5, ease: M.mov.cambio, onUpdate: () => pintar(E), onComplete: () => pintar(E) }, at);
      clase(tl, [E.svg], 'sin-pct', true, at);
      quitar(tl, E.mal, at + .3);
      tl.to(E, { solo: 1, duration: .6, ease: M.mov.cambio, onUpdate: () => pintar(E), onComplete: () => pintar(E) }, at + .5);
      tl.fromTo(E.svg, { left: X_FIGURA[0] }, { left: X_FIGURA[1], duration: .8, ease: M.mov.cambio, immediateRender: false }, at);
    }),
    '2.1': con((E, tl, at) => {
      ver(tl, E.linea, at, .6);
    }),
    '2.2': con((E, tl, at) => {
      nivel(tl, E.linea, .8, at);   /* 23 dic: el 25 es la cifra con la que el texto compara */
      clase(tl, E.celdas.filter(c => c.j === 0).map(c => c.dato), 'foco', true, at + .1);
    })
  },
  reiniciar(sec) {
    const E = estados.get(sec);
    if (!E) return;
    gsap.killTweensOf(E);
    E.pos = 0; E.solo = 0;
    E.svg.classList.remove('sin-pct');
    E.celdas.forEach(c => c.dato.classList.remove('foco'));
    gsap.set(E.atenuables, { opacity: 1 });
    gsap.set(E.linea, { opacity: 1 });
    gsap.set(E.mal, { autoAlpha: 1 });
    gsap.set(E.ocultos, { autoAlpha: 0 });
    gsap.set(E.celdas.map(c => c.dato), { autoAlpha: 0, y: 0 });
    gsap.set(E.svg, { left: X_FIGURA[0] });
    pintar(E);
  }
});
})();
