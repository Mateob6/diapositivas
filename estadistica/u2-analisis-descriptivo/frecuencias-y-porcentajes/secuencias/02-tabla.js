/* 02-tabla.js: D7 a D12 (S2-tabla). Pasa las filas de DATOS (mascotas, bienestar, bebida y cronotipo) a la forma que piden
   figure.tabla-esquema (un objeto por fila, con su clave), figure.barras y el registro que comprueba. No inventa cifras:
   todo sale de datos/*.js; lo único derivado es el resto de cada barra del todo (1 − f/N). */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS || {};
  if (!M || !D.mascotas || !D.bienestar || !D.bebida || !D.cronotipo) return;

  /* «Perro y gato» → perroygato; «Pequeña» → pequena; «Café» → cafe */
  const clave = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  /* las filas de una tabla: { clave: { columna: texto } }, solo con las columnas pedidas */
  const tabla = (filas, cols) => Object.fromEntries(filas.map(f => [clave(f.categoria), Object.fromEntries(cols.map(c => [c, String(f[c])]))]));
  const total = (o, fila) => Object.assign(o, { total: fila });

  const masc = D.mascotas, bien = D.bienestar, beb = D.bebida, cro = D.cronotipo;
  D.t2 = {
    mascotas: {
      categorias: total(tabla(masc.filas, ['categoria']), { categoria: M.t('Total') }),
      f: tabla(masc.filas, ['f']),
      n: String(masc.n)
    },
    bienestar: {
      inicial: tabla(bien.filas, ['categoria', 'f']),
      fr: tabla(bien.filas, ['fr']),
      /* la barra del todo de cada universidad, de 0 a 1: su parte de bienestar bajo y el resto */
      grande: [{ clave: 'bajo', nombre: M.t('Bienestar bajo'), valor: bien.filas[0].fr_num }, { clave: 'resto', nombre: M.t('Resto'), valor: +(1 - bien.filas[0].fr_num).toFixed(2) }],
      pequena: [{ clave: 'bajo', nombre: M.t('Bienestar bajo'), valor: bien.filas[1].fr_num }, { clave: 'resto', nombre: M.t('Resto'), valor: +(1 - bien.filas[1].fr_num).toFixed(2) }]
    },
    bebida: {
      inicial: total(tabla(beb.filas, ['categoria', 'f']), { categoria: M.t('Total'), f: String(beb.n) }),
      fr: total(tabla(beb.filas, ['fr']), { fr: '1,00' }),
      pct: total(tabla(beb.filas, ['pct']), { pct: '100 %' }),
      barras: beb.filas.map(f => ({ clave: clave(f.categoria), nombre: f.categoria, valor: f.pct_num }))
    },
    /* el registro que comprueba: f es fija (muestra su correcto); f / N y % se escriben */
    cronotipo: Object.fromEntries(cro.filas.map(f => [f.categoria, { f: String(f.f), fr: f.fr, pct: f.pct }]))
  };

  /* D12: la fila Total del registro (solo lectura): N, 1,00 y 100 % */
  M.registro.calcular('#t2-d12-registro', 'total', () => [String(cro.n), '1,00', '100 %']);
})();
