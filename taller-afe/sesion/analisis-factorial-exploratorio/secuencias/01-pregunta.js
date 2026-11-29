/* 01-pregunta.js: lo propio de la D3 (#pregunta-hitos): el glifo, un diagrama de senderos pequeño (motor/senderos.js)
   que se dibuja una vez y cambia con cada hito. Sin nombres técnicos: solo «r», «g» y «0».
     1 · APARECER     dos rectángulos y la flecha de dos puntas entre ellos, con «r»
     2 · CONVERGER    los rectángulos pasan a cuatro; sus flechas de dos puntas viajan a un punto y ahí aparece «g»,
                      con una flecha hacia cada rectángulo
     3 · SEPARAR      la elipse se parte en dos, cada una con sus rectángulos; una flecha cruzada delgada por factor
     4 · NEGAR        las flechas cruzadas se tachan (la cruz es declarativa, en el HTML)
     5 · TRANSFORMAR  entre las dos elipses, la flecha de dos puntas pierde una
   Los pasos 2 y 5 tienen dos tiempos en un mismo clic; por eso los estados van aquí y no en los datos del diagrama.
   Sin variables globales. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !M.senderos) return;
const ID = 'pregunta-glifo', EM = ' ';
const ARCOS = ['x1-x2', 'x2-x3', 'x3-x4'], PROPIAS = ['F1-x1', 'F1-x2', 'F2-x3', 'F2-x4'], CRUZADAS = ['F1-x3', 'F2-x2'];

M.senderos.datos(ID, {
  latentes: [{ id: 'F1', nombre: 'g', papel: 'principal' }, { id: 'F2', nombre: EM, papel: 'principal' }],
  indicadores: ['x1', 'x2', 'x3', 'x4'].map(id => ({ id, nombre: EM })),
  cargas: [
    ...PROPIAS.map(k => ({ de: k.slice(0, 2), a: k.slice(3) })),
    ...CRUZADAS.map(k => ({ de: k.slice(0, 2), a: k.slice(3), papel: 'tenue' }))
  ],
  relaciones: [
    { a: 'F1', b: 'F2', puntas: 2, forma: 'recta' },
    { a: 'x2', b: 'x3', puntas: 2, valor: 'r' },
    { a: 'x1', b: 'x2', puntas: 2 },
    { a: 'x3', b: 'x4', puntas: 2 }
  ],
  inicio: 'vacio',
  medidas: { alto: 480, ancho: 550, diagonal: 100, tramo: 84 }
});

M.diapositiva('pregunta-hitos', {
  pasos: {
    1: (el, tl) => {
      const sd = M.senderos('#' + ID);
      sd.estado({ entran: ['x2', 'x3', 'x2-x3', 'x2-x3-v'] }, tl, 0);
    },
    2: (el, tl) => {
      const sd = M.senderos('#' + ID);
      sd.estado({ entran: ['x1', 'x4', 'x1-x2', 'x3-x4'] }, tl, 0);
      M.verbos.converger(el, tl, .9, { actores: ARCOS.concat('x2-x3-v').map(k => sd.parte(k)).filter(Boolean), hacia: '#' + ID + '-x1', resultado: 'ninguno' });
      sd.estado({ salen: ARCOS, unir: { latentes: ['F1', 'F2'], queda: 'F1', nombre: 'g' }, entran: PROPIAS }, tl, 1.6);
    },
    3: (el, tl) => {
      const sd = M.senderos('#' + ID);
      sd.estado({ separar: ['F1', 'F2'], nombres: { F1: EM, F2: EM }, papeles: { F2: 'secundario', 'F2-x3': 'secundario', 'F2-x4': 'secundario' },
        entran: CRUZADAS }, tl, 0);
    },
    5: (el, tl) => {
      const sd = M.senderos('#' + ID);
      sd.estado({ entran: ['F1-F2'], puntas: { 'F1-F2': 2 } }, tl, 0);
      sd.estado({ puntas: { 'F1-F2': 1 } }, tl, 1.2);
    }
  }
});
})();
