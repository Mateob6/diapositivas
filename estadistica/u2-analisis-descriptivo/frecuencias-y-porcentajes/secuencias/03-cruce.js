/* 03-cruce.js: datos derivados de DATOS.miedos (S4-cruce): la tabla de la D13 y la D14 (aquí) y las barras apiladas de la
   D19 (04-graficar). Ese archivo carga después, por el orden del prefijo.
   Todo sale de datos/miedos.js (cuentas, % de fila y % de columna); nada se escribe a mano salvo los nombres. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M) return;
  const D = (window.DATOS && window.DATOS.miedos) || null;
  if (!D) return;

  const CLAVES = ['animales', 'alturas', 'volar', 'cerrados', 'sangre'];
  const GRUPOS = [['mujeres', 'Mujeres'], ['hombres', 'Hombres']];
  const suma = l => l.reduce((a, b) => a + b, 0);

  /* ---------- la tabla de contingencia (figure.tabla-esquema): nombres, cuentas, % de fila y % de columna ---------- */
  const nombres = { mujeres: { sexo: M.t('Mujeres') }, hombres: { sexo: M.t('Hombres') }, ambos: { sexo: M.t('Total') } };
  const fila = (vals, total) => { const o = {}; CLAVES.forEach((k, i) => { o[k] = String(vals[i]); }); o.total = total; return o; };
  const cuentas = {
    mujeres: fila(D.cuentas.Mujeres, String(suma(D.cuentas.Mujeres))),
    hombres: fila(D.cuentas.Hombres, String(suma(D.cuentas.Hombres))),
    ambos: fila(D.cuentas.Total, String(D.n))
  };
  const pctFila = {
    mujeres: fila(D.fila.Mujeres, '100 %'),
    hombres: fila(D.fila.Hombres, '100 %'),
    ambos: fila(D.totalPct, '100 %')
  };
  const pctColumna = {
    mujeres: fila(D.columna.Mujeres, '—'),
    hombres: fila(D.columna.Hombres, '—'),
    ambos: fila(CLAVES.map(() => '100 %'), '—')
  };
  const junto = (a, b) => { const o = {}; Object.keys(a).forEach(k => { o[k] = Object.assign({}, a[k], b[k]); }); return o; };

  /* ---------- barras apiladas al 100 % (figure.barras): por fila, una barra por sexo; por columna, una por miedo ---------- */
  /* las barras por sexo (D19, Fila) llevan sus nombres para la leyenda del motor (data-leyenda="si", 18 dic): con ella, los
     nombres no van sobre las barras ni ocupan ancho a la izquierda (antes, ronda 2, iban sin nombre y la leyenda era HTML). */
  const barrasSexo = {};
  GRUPOS.forEach(([k, nom]) => {
    barrasSexo[k] = D.orden.map((n, i) => ({ clave: CLAVES[i], nombre: n, valor: D.cuentas[nom][i] }));
  });
  const barrasMiedo = {};
  CLAVES.forEach((k, i) => {
    barrasMiedo[k] = GRUPOS.map(([g, nom]) => ({ clave: g, nombre: M.t(nom), valor: D.cuentas[nom][i] }));
  });

  /* El párrafo de la D21 (05-reporte) ya no sale de aquí: desde la ronda 2 (E2) es HTML, una variante por estilo de reporte. */
  window.DATOS.cruce4 = {
    nombres, cuentas,
    fila: pctFila, columna: pctColumna,
    filaCompleta: junto(nombres, pctFila), columnaCompleta: junto(nombres, pctColumna),
    barrasSexo, barrasMiedo
  };
})();
