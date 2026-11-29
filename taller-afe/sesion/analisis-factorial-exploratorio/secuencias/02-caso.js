/* 02-caso.js: lo propio de S2-caso (D4 a D6).
   P26, las 26 pruebas del estudio original, es un solo objeto que cambia de estado:
     1.3 · APARECER     la fila de 26 casillas sobre el campo, con «26 pruebas»
     1.4 · SEÑALAR      9 casillas toman color (5 verbales en el principal y 4 espaciales en el secundario); las otras 17, al 60 %
     2.0 · TRANSFORMAR  la fila se abre en cinco columnas y cada casilla toma el nombre de su prueba
     2.1 · SEÑALAR      las 9 del taller; las otras 17, al 60 %
     3.0 · TRANSFORMAR  solo «Significado de palabras» se queda y pasa a la figura reducida de la D6
   Además: los recintos de los dos colegios (1.2, CONTENER), que se miden sobre las marcas ya separadas del campo, y la
   lámina de la D4, que deja de ocupar la página cuando se va.
   Todo con valores absolutos (fromTo): retroceder y saltar reconstruyen el mismo estado. Sin variables globales. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap) return;
const D = window.DATOS || {};
const nom = k => (D.nombres && D.nombres[k]) || k;

/* los cinco grupos del Word (D5); los nombres de las 9 del taller salen de DATOS.nombres */
const GRUPOS = [
  { g: 'verbal', nombre: 'Verbales', usadas: ['info', 'parr', 'orac', 'clas', 'signif'], otras: [] },
  { g: 'espacial', nombre: 'Espaciales', usadas: ['percep', 'cubos', 'tablero', 'rombos'], otras: ['Tablero de formas, versión revisada†', 'Banderas†'] },
  { g: 'velocidad', nombre: 'Velocidad', usadas: [], otras: ['Suma rápida', 'Código', 'Conteo de puntos', 'Letras rectas y curvas'] },
  { g: 'memoria', nombre: 'Memoria', usadas: [], otras: ['Reconocimiento de palabras', 'Reconocimiento de números', 'Reconocimiento de figuras', 'Asociación objeto–número', 'Asociación número–figura', 'Asociación figura–palabra'] },
  { g: 'razonamiento', nombre: 'Razonamiento', usadas: [], otras: ['Deducción', 'Acertijos numéricos', 'Problemas de razonamiento', 'Completar series', 'Aritmética'] }
];

/* D5: qué mide cada prueba y cómo (burbuja al pasar el puntero; pedido del docente, 29 nov). Fuente: las descripciones
   de Thompson (1998) en psychTools::holzinger.swineford. Las nueve del taller van por su clave; las demás, por su nombre. */
const QUE_MIDE = {
  info: 'Mide conocimientos generales. Cómo: preguntas de información general.',
  parr: 'Mide comprensión lectora. Cómo: leer párrafos breves y responder preguntas sobre ellos.',
  orac: 'Mide comprensión verbal. Cómo: elegir la palabra que completa cada oración.',
  clas: 'Mide razonamiento verbal. Cómo: señalar la palabra que no pertenece al conjunto.',
  signif: 'Mide vocabulario. Cómo: reconocer el significado de cada palabra.',
  percep: 'Mide percepción visual. Cómo: parte I de la prueba de percepción visual de Spearman, con figuras.',
  cubos: 'Mide relaciones espaciales. Cómo: versión simplificada de la prueba de Brigham, con cubos dibujados en distintas posiciones.',
  tablero: 'Mide visualización espacial. Cómo: elegir las piezas que, combinadas, forman una figura dada.',
  rombos: 'Mide visualización espacial. Cómo: imaginar una figura volteada e identificarla (prueba de Thorndike).',
  'Tablero de formas, versión revisada†': 'Versión revisada del tablero de formas: elegir las piezas que forman una figura. Solo en un colegio.',
  'Banderas†': 'Mide visualización espacial; sustituto posible de Rombos. Cómo: comparar banderas giradas. Solo en un colegio.',
  'Suma rápida': 'Mide rapidez de cálculo. Cómo: sumas sencillas con tiempo limitado.',
  'Código': 'Mide rapidez perceptiva. Cómo: pasar figuras a letras con un código, con tiempo limitado.',
  'Conteo de puntos': 'Mide rapidez perceptiva. Cómo: contar los puntos de cada figura, con tiempo limitado.',
  'Letras rectas y curvas': 'Mide rapidez para discriminar. Cómo: distinguir mayúsculas de trazos rectos y curvos, con tiempo limitado.',
  'Reconocimiento de palabras': 'Mide memoria. Cómo: estudiar unas palabras y después reconocerlas entre otras.',
  'Reconocimiento de números': 'Mide memoria. Cómo: estudiar unos números y después reconocerlos entre otros.',
  'Reconocimiento de figuras': 'Mide memoria. Cómo: estudiar unas figuras y después reconocerlas entre otras.',
  'Asociación objeto–número': 'Mide memoria asociativa. Cómo: aprender pares objeto–número y recordar el número de cada objeto.',
  'Asociación número–figura': 'Mide memoria asociativa. Cómo: aprender pares número–figura y recordar la figura de cada número.',
  'Asociación figura–palabra': 'Mide memoria asociativa. Cómo: aprender pares figura–palabra y recordar la palabra de cada figura.',
  'Deducción': 'Mide razonamiento deductivo. Cómo: problemas de deducción matemática.',
  'Acertijos numéricos': 'Mide razonamiento matemático. Cómo: resolver acertijos con números.',
  'Problemas de razonamiento': 'Mide razonamiento matemático. Cómo: resolver problemas verbales de matemáticas.',
  'Completar series': 'Mide razonamiento inductivo. Cómo: completar series de números.',
  'Aritmética': 'Mide cálculo aritmético. Cómo: prueba Woody-McCall de operaciones mixtas.'
};

/* medidas, en px del escenario (1640 × 750) */
const FILA = { x0: 16, paso: 36, lado: 30, y: 40, yRot: 16 };                 // D4: la fila sobre el campo
const COL = { ancho: 312, alto: 92, pasoX: 332, pasoY: 106, y0: 50, yCab: 22, yPie: 716 };   // D5: cinco columnas
const D6 = { x: 270, y: 310, width: 250, height: 92 };                         // D6: «Significado de palabras»
const LINEA = 34, MAX = 17;                                                    // renglón de los nombres y letras por renglón

/* un nombre largo va en dos renglones parejos */
function renglones(t) {
  if (t.length <= MAX || !t.includes(' ')) return [t];
  let mejor = null;
  for (let i = t.indexOf(' '); i >= 0; i = t.indexOf(' ', i + 1)) {
    const a = t.slice(0, i), b = t.slice(i + 1), c = Math.max(a.length, b.length);
    if (!mejor || c < mejor.c) mejor = { c, l: [a, b] };
  }
  return mejor.l;
}

const estados = new WeakMap();        // section.secuencia (o su copia de lectura) → sus piezas
const at60 = () => M.lectura || M.leyendo ? 1 : (parseFloat(M.color('atenuado')) || .6);

function construir(sec) {
  const svg = sec.querySelector('.caso-pruebas');
  if (!svg) return null;
  const txt = (x, y, t, cls, padre) => { const e = M.svg('text', { x, y, class: cls }, padre || svg); e.textContent = t; return e; };
  const E = { svg, cas: [], cabezas: [], rec: null };
  let i = 0;
  GRUPOS.forEach((G, c) => {
    E.cabezas.push({ el: txt(c * COL.pasoX, COL.yCab, M.t(G.nombre), 'cabeza inicio ' + G.g), usado: G.usadas.length > 0 });
    [...G.usadas.map(k => ({ k, n: nom(k), usada: true })), ...G.otras.map(n => ({ n, usada: false }))].forEach((p, r) => {
      const fila = { x: FILA.x0 + i * FILA.paso, y: FILA.y, width: FILA.lado, height: FILA.lado };
      const col = { x: c * COL.pasoX, y: COL.y0 + r * COL.pasoY, width: COL.ancho, height: COL.alto };
      const g = M.svg('g', { class: `casilla ${G.g}${p.usada ? ' usada' : ''}${p.k === 'signif' ? ' signif' : ''}` }, svg);
      const que = QUE_MIDE[p.k || p.n];
      if (que) g.setAttribute('data-explica', M.t(que));
      const rect = M.svg('rect', fila, g), tg = M.svg('g', { class: 'nombre' }, g);
      const ls = renglones(M.t(p.n)), cx = col.x + col.width / 2, cy = col.y + col.height / 2;
      ls.forEach((l, j) => txt(cx, cy + (j - (ls.length - 1) / 2) * LINEA, l, '', tg));
      E.cas.push({ g, rect, tg, fila, col, usada: p.usada, signif: p.k === 'signif' });
      i++;
    });
  });
  E.pie = txt(0, COL.yPie, M.t('† Solo se aplicaron en uno de los dos colegios.'), 'pie inicio');
  /* los rótulos de la fila (D4): el total, a la derecha; los dos grupos del taller, sobre sus casillas */
  E.r26 = txt(FILA.x0 + 26 * FILA.paso, FILA.yRot, M.t('26 pruebas'), 'rotulo fin');
  E.r5 = txt(FILA.x0, FILA.yRot, M.t('5 verbales'), 'rotulo inicio verbal');
  E.r4 = txt(FILA.x0 + 5 * FILA.paso, FILA.yRot, M.t('4 espaciales'), 'rotulo inicio espacial');
  E.otras = E.cas.filter(c => !c.usada);
  E.signif = E.cas.find(c => c.signif);
  estados.set(sec, E);
  return E;
}

/* el color de las 9 del taller y de los encabezados de sus grupos (clases: la paleta va en el CSS) */
function color(E, si) {
  E.cas.forEach(c => c.g.classList.toggle('color', si && c.usada));
  E.cabezas.forEach(c => c.el.classList.toggle('color', si && c.usado));
}
const nombres = (E, si) => E.svg.classList.toggle('nombres', si);

/* los recintos de los colegios viven en el SVG del campo, en sus unidades; se miden cuando las marcas ya se separaron */
const SIN_MEDIR = { x: 0, y: 0, width: 1, height: 1 };
function recintos(sec, E) {
  if (E.rec) return E.rec;
  const raiz = sec.querySelector('.caso-campo svg .d-raiz') || sec.querySelector('.caso-campo svg');
  if (!raiz) return [];
  E.rec = ['p', 'g'].map(g => {
    const r = M.svg('rect', { class: 'recinto-colegio', 'data-g': g, pathLength: 1, rx: 14, x: 0, y: 0, width: 1, height: 1 }, raiz);
    gsap.set(r, { opacity: 0 });
    return r;
  });
  return E.rec;
}
function medirRecintos(sec, E) {
  (E.rec || []).forEach(r => {
    const ms = [...sec.querySelectorAll('.caso-campo circle.marca.g-' + r.dataset.g)];
    if (!ms.length) return;
    const xs = ms.map(m => +m.getAttribute('cx')), ys = ms.map(m => +m.getAttribute('cy'));
    const rad = +ms[0].getAttribute('r') || 12, mg = rad + 10;
    const x = Math.min(...xs) - mg, y = Math.min(...ys) - mg;
    r.setAttribute('x', x); r.setAttribute('y', y);
    r.setAttribute('width', Math.max(...xs) + mg - x); r.setAttribute('height', Math.max(...ys) + mg - y);
  });
}

const ft = (tl, el, de, a, at, d = .4, ease = 'power1.out') =>
  tl.fromTo(el, de, Object.assign({}, a, { duration: d, ease, immediateRender: false }), at);

M.secuencia('caso', {
  preparar(sec) {
    construir(sec);
    /* el valor de «Grado escolar»: el grado del primer estudiante de la base */
    const v = sec.querySelector('.caso-grado-valor'), g = D.estudiantes && D.estudiantes.grado && D.estudiantes.grado[0];
    if (v && g != null) v.textContent = M.t(g + '.º');
  },

  reiniciar(sec) {
    const E = estados.get(sec);
    if (!E) return;
    color(E, false); nombres(E, false);
    E.cas.forEach(c => {
      gsap.set(c.g, { opacity: 0 });
      gsap.set(c.rect, { attr: c.fila });
      gsap.set(c.tg, { opacity: 0, x: 0, y: 0 });
    });
    gsap.set([...E.cabezas.map(c => c.el), E.pie, E.r26, E.r5, E.r4], { opacity: 0 });
    /* los recintos se crean aquí (el campo ya existe) y vuelven a quedar sin medir */
    recintos(sec, E).forEach(r => { gsap.set(r, { opacity: 0, strokeDashoffset: 1 }); for (const k in SIN_MEDIR) r.setAttribute(k, SIN_MEDIR[k]); });
  },

  momentos: {
    /* D4.2 · CONTENER: un recinto por colegio, cuando las marcas ya llegaron a su bloque */
    '1.2': (sec, tl, at) => {
      const E = estados.get(sec), R = E && recintos(sec, E);
      if (!R || !R.length) return;
      tl.call(medirRecintos, [sec, E], at + 1.25);
      R.forEach((r, k) => {
        tl.set(r, { opacity: 1 }, at + 1.3);
        ft(tl, r, { strokeDashoffset: 1 }, { strokeDashoffset: 0 }, at + 1.3 + k * .15, .7, M.mov.cambio);
      });
    },
    /* D4.3 · APARECER: la fila de 26 casillas; los colegios bajan al 60 % */
    '1.3': (sec, tl, at) => {
      const E = estados.get(sec);
      if (!E) return;
      if (E.rec) ft(tl, E.rec, { opacity: 1 }, { opacity: at60() }, at);
      E.cas.forEach((c, i) => ft(tl, c.g, { opacity: 0 }, { opacity: 1 }, at + .1 + i * .025, .3));
      ft(tl, E.r26, { opacity: 0 }, { opacity: 1 }, at + .7);
    },
    /* D4.4 · SEÑALAR: las 9 del taller toman su color; las otras 17 bajan al 60 % */
    '1.4': (sec, tl, at) => {
      const E = estados.get(sec);
      if (!E) return;
      tl.call(color, [E, true], at);
      ft(tl, E.otras.map(c => c.g), { opacity: 1 }, { opacity: at60() }, at);
      ft(tl, E.r26, { opacity: 1 }, { opacity: at60() }, at);
      ft(tl, [E.r5, E.r4], { opacity: 0 }, { opacity: 1 }, at + .3);
    },
    /* D5.0 · TRANSFORMAR: la fila se abre en cinco columnas y cada casilla toma su nombre */
    '2.0': (sec, tl, at) => {
      const E = estados.get(sec);
      if (!E) return;
      ft(tl, E.r26, { opacity: at60() }, { opacity: 0 }, at, .3);
      ft(tl, [E.r5, E.r4], { opacity: 1 }, { opacity: 0 }, at, .3);
      tl.call(color, [E, false], at);
      tl.call(nombres, [E, true], at);
      ft(tl, E.otras.map(c => c.g), { opacity: at60() }, { opacity: 1 }, at);
      E.cas.forEach((c, i) => {
        ft(tl, c.rect, { attr: c.fila }, { attr: c.col }, at + .3 + i * .012, .9, M.mov.cambio);
        ft(tl, c.tg, { opacity: 0 }, { opacity: 1 }, at + 1.1 + i * .012, .35);
      });
      E.cabezas.forEach((c, k) => ft(tl, c.el, { opacity: 0 }, { opacity: 1 }, at + 1 + k * .08));
      ft(tl, E.pie, { opacity: 0 }, { opacity: 1 }, at + 1.5);
    },
    /* D5.1 · SEÑALAR: las 5 verbales y las 4 espaciales; lo demás, al 60 % */
    '2.1': (sec, tl, at) => {
      const E = estados.get(sec);
      if (!E) return;
      tl.call(color, [E, true], at);
      ft(tl, [...E.otras.map(c => c.g), ...E.cabezas.filter(c => !c.usado).map(c => c.el)], { opacity: 1 }, { opacity: at60() }, at);
    },
    /* D6.0 · TRANSFORMAR: de las 26, solo «Significado de palabras» se queda y va a la figura reducida */
    '3.0': (sec, tl, at) => {
      const E = estados.get(sec);
      if (!E) return;
      ft(tl, [...E.otras.map(c => c.g), ...E.cabezas.filter(c => !c.usado).map(c => c.el)], { opacity: at60() }, { opacity: 0 }, at, .35);
      ft(tl, [...E.cas.filter(c => c.usada && !c.signif).map(c => c.g), ...E.cabezas.filter(c => c.usado).map(c => c.el), E.pie], { opacity: 1 }, { opacity: 0 }, at, .35);
      const s = E.signif;
      ft(tl, s.rect, { attr: s.col }, { attr: D6 }, at + .3, .9, M.mov.cambio);
      ft(tl, s.tg, { x: 0, y: 0 }, { x: D6.x + D6.width / 2 - (s.col.x + s.col.width / 2), y: D6.y + D6.height / 2 - (s.col.y + s.col.height / 2) }, at + .3, .9, M.mov.cambio);
    }
  }
});

/* D4 · la lámina a página completa: cuando se va (paso 1) deja de ocupar la página */
M.diapositiva('caso-d4', {
  entrada(el, tl) {
    const f = el.querySelector('.lamina');
    if (f) tl.set(f, { display: 'block' }, 0);
    /* el número de cada caja vuelve a su estado de antes de entrar (el bloque no lo devuelve al reconstruir) */
    gsap.set(el.querySelectorAll('.panel .marca'), { clearProps: 'all' });
  },
  pasos: { 1: (el, tl) => { const f = el.querySelector('.lamina'); if (f) tl.set(f, { display: 'none' }, .35); } }
});
})();
