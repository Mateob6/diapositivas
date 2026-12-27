/* motor/senderos.js — diagrama de senderos desde datos (H).
   Módulo del motor (27 nov 2026; GAP del taller de AFE). Contrato: SISTEMA.md. Uso: MOTOR.md («Diagrama de senderos»).
   Se carga después de verbos.js:  gsap → motor.js → objetos.js → verbos.js → senderos.js → (la clase)

   Un solo objeto que se dibuja una vez y cambia de estado (STYLE.md §0, principio 1). Gramática de §2: latente = elipse,
   observada = rectángulo, relación = flecha. La geometría no cambia entre estados:
     · latentes en una columna a la izquierda (cada una a la altura de sus indicadores);
     · indicadores en una columna a la derecha;
     · cada carga llega a su indicador por un tramo horizontal, y su valor va ENCIMA de ese tramo, en una columna propia
       junto a la punta: ninguna otra flecha pasa por ahí (lección de la D13 y la D39 del taller);
     · la parte única (ε), a la derecha de cada indicador; lo estimado, en una columna a la derecha, con contorno;
     · las relaciones entre latentes, por fuera a la izquierda; las que saltan una latente van más afuera, sin cruzar.
   Lo que sí cambia con los estados: qué se ve, los nombres, los valores, el ancho de los rectángulos (según sus nombres)
   y el encuadre (el viewBox se ajusta a lo que hay, siempre a escala 1 si cabe en la caja del escenario).

   HTML (en el escenario de una secuencia, o en una diapositiva con una altura dada):
     <figure class="senderos" id="sd" aria-label="Diagrama de senderos">
       <script type="application/json">{ "latentes": […], "indicadores": […], "cargas": […], "estados": […] }</script>
     </figure>
   Los datos también pueden venir de un objeto global (data-datos="DATOS.senderos", desde datos/*.js) o de JavaScript,
   antes del arranque: Motor.senderos.datos('sd', {…}).

   DATOS
     latentes      [{ id, nombre, papel: "principal|secundario|tinta", fila?, oculto? }]   (papel: el color de la latente,
                   de sus flechas y de sus cifras; fila: su altura en filas de indicadores, si no se calcula sola)
     indicadores   [{ id, nombre, papel?, fila?, oculto? }]          (fila: su lugar en la columna; por defecto, el orden)
     cargas        [{ de, a, valor?, est?, papel?, oculto? }]        (de una latente a un indicador; est = lo estimado)
     relaciones    [{ a, b, puntas: 2|1, valor?, est?, forma: "arco|recta", oculto? }]  (entre latentes o entre
                   indicadores; con una punta, va de a hacia b)
     unicas        true | ["x1", …] | { de?: [...], simbolo: "ε", numerar: true }       (la flecha corta de cada indicador)
     perturbaciones ["F1"] | [{ de, simbolo: "ζ" }]
     inicio        lo que se ve al entrar: "todo" (por defecto: todo menos lo estimado y lo «oculto»), "vacio" o una
                   lista de selectores
     estados       [{ en: "2.1" | paso: 3, …operaciones }]           (uno por clic; ver abajo)
     medidas       { alto: 750, ancho: 940, lineas: 1|2, decimales: 2, tramo, diagonal }
   Los ids no llevan guion: el guion une las partes (F1-x1 es la carga de F1 a x1).

   SELECTORES (en las operaciones): un id de parte («F1», «x1», «F1-x1», «F1-F2», «x1-u», «F1-z», «F1-x1-v»,
   «F1-x1-e»), un grupo («latentes», «indicadores», «cargas», «valores», «estimados», «unicas», «relaciones»,
   «perturbaciones», «todo») o un comodín («F1-*»: las cargas de F1; «*-x3»: las que llegan a x3).

   OPERACIONES de un estado (todas a la vez, en un clic; valores absolutos):
     entran: [sel]          aparecen (los trazos se dibujan; las cifras cuentan desde 0)                  APARECER
     salen: [sel]           se van; lo que cuelga de una latente o un indicador se va con él
     atenuar / avivar: [sel] bajan al 60 % / vuelven
     foco: [sel]            toman el foco y lo demás baja al 60 %; dura ese estado (el siguiente lo suelta)  SEÑALAR
     nombres: { id: "…" }   renombrar latentes e indicadores (y el símbolo de «x1-u» o «F1-z»)        TRANSFORMAR
     valores: { "F1-x1": 0.84, "F1-F2": 0.36 }   la cifra cuenta hasta su valor (o cambia a un símbolo: "λ<sub>1</sub>") ESCALAR
     estimados: { "F1-x1": 0.81 }                lo estimado (entra con «entran: ["estimados"]»)
     papeles: { sel: "principal|secundario|tinta|tenue" }
     unir: ["F1","F2"] | { latentes, queda, nombre }   las latentes se juntan en una, con sus flechas         UNIR
     separar: ["F1","F2"] | { de: "F1", sale: "F3" }   se parten otra vez (o sale una nueva de F1)            SEPARAR
     comunalidad: { x1: 0.79 }   el rectángulo se parte en comunalidad (relleno) y unicidad (vacío)          SEPARAR
     formativo: "F1" / reflectivo: "F1"   las flechas cambian de sentido; con formativo se van las ε, entra ζ y
                            aparecen arcos de dos puntas entre sus indicadores                             TRANSFORMAR
     puntas: { "F1-F2": 1 } la relación pasa a una punta, de F1 hacia F2 (2: interdependencia)          TRANSFORMAR
     generico: { latente, indicadores, nombre: "η", prefijo: "Y", carga: "λ", unica: "ε" }  la versión genérica
     orden: [ids]           los indicadores se reubican en la columna en ese orden                          ORDENAR
     filas: { x7: 3.5 } · compactar: true (los visibles, seguidos y centrados) · mover: { F1: { fila: 2 } | "auto" }
     fichas: true | false | [ids] | { x1: "F1", x7: "F2 F1" }   los indicadores se vuelven fichas (para arrastrar con
                            interaccion.js); con un objeto, cada una dice a qué latente va en la propuesta (dos: la
                            ambigua). Sin destino, va a las latentes de sus cargas declaradas. Con fichas en algún estado,
                            el diagrama declara solo (ocultas) las cargas que faltan, para lo que se suelta a mano
     propuesta: true        cada ficha va junto a su latente (se reparten las filas que ocupaban; la ambigua queda entre
                            sus dos latentes) y entran las flechas de sus cargas, sin cifra (las cifras, en el estado
                            siguiente: entran: ["valores"])                                        ORDENAR y CONECTAR
     dur: 0.8               la duración del movimiento
   Un estado se ubica con "en" (diapositiva.paso de la secuencia; el objeto escribe data-pasos-en) o "paso" (en una
   diapositiva suelta). Sin ninguno, van en los pasos de la primera diapositiva.

   PARTES: <g class="sd-parte TIPO" id="<id de la figura>-<clave>" data-parte="<clave>">, todas hermanas en
   <g class="sd-partes">, con clases estables: .latente (ellipse.fondo, ellipse.borde, text.nombre), .indicador
   (rect.fondo, rect.comun, line.division, rect.borde, text.nombre), .carga[data-de][data-a] (path.trazo, path.punta.fin,
   path.punta.inicio), .relacion (.correlacion o .dependencia), .unica, .perturbacion (path.trazo, path.punta,
   text.simbolo), .valor y .estimado (rect.marca, text.cifra). El papel va como clase (.principal, .secundario, .tenue).
   Sirven de actores para los momentos (data-foco-en, data-clase-en en los datos de la parte: { "data-foco-en": "2.1" })
   y para los verbos que no mueven la geometría: SEÑALAR, NEGAR, CONTENER, COMPARAR, ESCALAR. Lo que mueve la geometría
   (unir, separar, ordenar, invertir) lo hace el objeto, para que las flechas sigan a sus extremos.

   JAVASCRIPT
     const sd = Motor.senderos('#sd')    (o un elemento; en un momento propio: Motor.senderos(sec.querySelector('.senderos')))
     sd.estado({ …operaciones }, tl, at) una transición en la línea de tiempo (Motor.secuencia → momentos)
     sd.parte('F1-x1')                   el <g> de una parte
     sd.plan()                           una copia del estado lógico (para depurar)
     Fichas (las usa interaccion.js: <i class="arrastre" data-fichas="#sd">): sd.esFicha('x1') · sd.punto(clientX,
       clientY) → {x, y} del SVG · sd.centro('x1') → {x, y} · sd.arrastrar('x1', x, y) pone el centro de la ficha ahí
       (sus flechas la siguen) · sd.latenteEn(x, y) → id o null · sd.soltar('x1', 'F1' | null) la devuelve a su fila
       conectada a esa latente (flecha sin cifra; las latentes no se mueven) · sd.propuesta() · sd.volverMano() vuelve
       al estado programado · sd.enlazar('F1','x1'), sd.desenlazar('F1','x1'), sd.devolver('x1'). Todo en vivo, fuera
       de la línea de tiempo: el estado siguiente parte de lo que se ve y se aplica sobre el programado, y reconstruir
       (retroceder) lo borra.

   Reconstruible: reset() vuelve al estado de antes de entrar; cada transición va de una instantánea a otra (valores
   absolutos) y deja la vista igual al plan, así ir y volver dan el mismo DOM (?prueba). Colores solo por clases de la
   paleta (modo oscuro), cifras con Motor.fmt, textos con Motor.t. En la lectura (PDF y celular) nada queda atenuado. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap || !M.anim) return;
const MOV = M.mov;
const NS = 'http://www.w3.org/2000/svg';

/* ---------- medidas (unidades del SVG = px del lienzo a escala 1) ---------- */
const K = {
  alto: 750, ancho: 940, margen: 14,
  punta: 24, media: 11, hueco: 6,       // la punta como Motor.flecha; hueco entre la punta y la forma
  esquina: 18,                          // radio del codo de la carga
  diagonal: 200,                        // de la latente más ancha a la columna de las cargas
  ranura: 40,
  filaHueco: 16, padInd: 18, minInd: 96,
  lineaInd: 31, lineaLat: 34, unaLinea: 300, unaLineaLat: 190,
  unica: 58, perturb: 60,
  arco0: 44, sep: 40
};
const FUENTE = {
  lat: '600 30px "Source Serif 4"',
  ind: '400 26px "IBM Plex Sans"',
  cifra: '500 26px "IBM Plex Mono"',
  sim: 'italic 400 28px "Source Serif 4"'
};
const PAPELES = ['principal', 'secundario', 'tenue', 'tinta'];
const ORDEN_Z = ['rel', 'car', 'uni', 'per', 'lat', 'ind', 'val', 'est'];
const GRUPOS = { latentes: 'lat', indicadores: 'ind', cargas: 'car', valores: 'val', estimados: 'est', unicas: 'uni',
  relaciones: 'rel', perturbaciones: 'per' };
const NUM = ['x', 'y', 'h', 'fila', 'dx', 'dy', 'h2', 'hFin', 'hIni', 'slot', 'rx', 'ry', 'wI', 'hI', 'paso', 'x0', 'w'];
const MITAD = ['papel', 'tono', 'lin'];

const avisados = new Set();
function avisar(s) { if (avisados.has(s)) return; avisados.add(s); console.error('Motor.senderos: ' + s); }
const T = s => (s == null ? s : M.t ? M.t(String(s)) : String(s));
const lista = v => v == null || v === false ? [] : Array.isArray(v) ? v : [v];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const f1 = v => String(Math.round(v * 10) / 10);
const copia = o => JSON.parse(JSON.stringify(o));

/* ---------- texto: medir y partir ---------- */
let ctx = null;
const plano = s => String(s).replace(/<[^>]*>/g, '');
function ancho(txt, fuente) {
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx.font = fuente;
  return ctx.measureText(plano(txt)).width;
}
/* en dos líneas, la división más pareja; con marcado (<sub>) o una sola palabra no se parte */
const partidas = new Map();
function partir(txt, fuente) {
  const k = fuente + '|' + txt;
  if (partidas.has(k)) return partidas.get(k);
  const s = String(txt).trim();
  let r = [s];
  if (!/<[^>]+>/.test(s) && /\s/.test(s)) {
    const pal = s.split(/\s+/);
    let mejor = null;
    for (let i = 1; i < pal.length; i++) {
      const l = [pal.slice(0, i).join(' '), pal.slice(i).join(' ')];
      const w = Math.max(ancho(l[0], fuente), ancho(l[1], fuente));
      if (!mejor || w < mejor.w) mejor = { w, l };
    }
    r = mejor.l;
  }
  partidas.set(k, r);
  return r;
}
const anchoLineas = (ls, f) => Math.max(0, ...ls.map(l => ancho(l, f)));
const lineasLat = n => ancho(n, FUENTE.lat) > K.unaLineaLat ? partir(n, FUENTE.lat) : [String(n)];

/* ---------- SVG ---------- */
function el(tag, attrs, padre) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
  if (padre) padre.appendChild(e);
  return e;
}
const set = (e, k, v) => { v = String(v); if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
function opacidad(e, v) {
  if (v >= .999) { if (e.style.opacity) e.style.removeProperty('opacity'); return; }
  const s = String(Math.round(Math.max(0, v) * 1000) / 1000);
  if (e.style.opacity !== s) e.style.opacity = s;
}
/* un trazo que se dibuja: dib de 0 a 1 (con 1 queda sin guiones) */
function trazar(e, dib) {
  if (dib >= .999) { if (e.style.strokeDasharray) { e.style.removeProperty('stroke-dasharray'); e.style.removeProperty('stroke-dashoffset'); } return; }
  let L = 0;
  try { L = e.getTotalLength(); } catch (_) { L = 0; }
  e.style.strokeDasharray = `${f1(L * Math.max(0, dib))} ${f1(L + 1)}`;
  e.style.strokeDashoffset = '0';
}
const aparece = dib => clamp((dib - .25) / .6, 0, 1);      // rellenos y textos, mientras el trazo se dibuja
const puntaVis = dib => clamp((dib - .85) / .15, 0, 1);   // la punta, al final del trazo
function papel(g, p) { PAPELES.forEach(c => { if (c !== 'tinta') g.classList.toggle(c, c === p); }); }
/* escribe un texto en líneas (tspan con su y) y el marcado <sub>…</sub> como tspan.sub; solo reescribe si cambió */
function escribir(t, txt, lineas, cx, cy, alto) {
  const clave = lineas.join('\n');
  if (t._clave !== clave) {
    t._clave = clave;
    t.replaceChildren();
    lineas.forEach(l => {
      const ts = el('tspan', {}, t);
      String(l).split(/(<sub>.*?<\/sub>)/).filter(Boolean).forEach(seg => {
        const m = seg.match(/^<sub>(.*)<\/sub>$/);
        if (m) el('tspan', { class: 'sub' }, ts).textContent = m[1];
        else ts.appendChild(document.createTextNode(seg));
      });
    });
  }
  const n = lineas.length;
  [...t.children].forEach((ts, i) => { set(ts, 'x', f1(cx)); set(ts, 'y', f1(cy + (i - (n - 1) / 2) * alto)); });
}
function punta(tip, dx, dy) {           // (dx, dy): la dirección hacia la que apunta
  const bx = tip.x - dx * K.punta, by = tip.y - dy * K.punta, r = f1;
  return `M${r(tip.x)} ${r(tip.y)} L${r(bx - dy * K.media)} ${r(by + dx * K.media)} L${r(bx + dy * K.media)} ${r(by - dx * K.media)} Z`;
}
/* la distancia del centro de una elipse a su borde en la dirección (ux, uy) */
const bordeElipse = (rx, ry, ux, uy) => 1 / Math.sqrt((ux / rx) ** 2 + (uy / ry) ** 2);

/* ---------- facilidades de GSAP ---------- */
const E_MOV = gsap.parseEase(MOV.cambio), E_SAL = gsap.parseEase('power1.out');
const prog = (s, a, d) => d <= 0 ? (s >= a ? 1 : 0) : clamp((s - a) / d, 0, 1);

/* =====================================================================================================
   el objeto
   ===================================================================================================== */
const DATOS = {};
let contador = 0;

function leer(fig) {
  if (fig.id && DATOS[fig.id]) return DATOS[fig.id];
  const s = fig.querySelector(':scope > script[type="application/json"]');
  if (s) {
    try { return JSON.parse(s.textContent); } catch (e) { avisar(`los datos de #${fig.id || '?'} no son JSON válido: ${e.message}`); return null; }
  }
  if (fig.dataset.datos) {
    const v = fig.dataset.datos.split('.').reduce((o, k) => (o == null ? o : o[k]), window);
    if (v) return v;
    avisar(`data-datos="${fig.dataset.datos}" no existe (¿se cargó el archivo de datos antes que el motor arranque?)`);
  }
  return null;
}

function crear(fig) {
  const crudo = leer(fig);
  if (!crudo) return null;
  if (!fig.id) fig.id = 'senderos' + (++contador);
  const fid = fig.id;
  const med = Object.assign({}, crudo.medidas || {});
  const ALTO = +(fig.dataset.alto || med.alto || K.alto), ANCHO = +(fig.dataset.ancho || med.ancho || K.ancho);
  const DEC = med.decimales ?? crudo.decimales ?? 2;

  /* ---------- 1. los datos, normalizados (con los nombres ya traducidos) ---------- */
  const conId = (x, i, pre) => typeof x === 'string' ? { id: x, nombre: x } : Object.assign({ id: pre + (i + 1) }, x);
  const lats = (crudo.latentes || []).map((x, i) => conId(x, i, 'F'));
  const inds = (crudo.indicadores || []).map((x, i) => conId(x, i, 'x'));
  [...lats, ...inds].forEach(x => {
    if (/-/.test(x.id)) avisar(`el id «${x.id}» lleva guion: el guion une las partes (F1-x1); usar otro id`);
    x.nombre = T(x.nombre ?? x.id);
  });
  const esLat = id => lats.some(l => l.id === id), esInd = id => inds.some(d => d.id === id);
  const estados = (crudo.estados || []).map(e => Object.assign({}, e));
  const cargas = (crudo.cargas || []).map(c => Object.assign({}, c)).filter(c => {
    if (!esLat(c.de) || !esInd(c.a)) { avisar(`la carga ${c.de}-${c.a} no une una latente con un indicador declarados`); return false; }
    return true;
  });
  const rels = (crudo.relaciones || []).map(r => Object.assign({ puntas: 2 }, r)).filter(r => {
    const ok = (esLat(r.a) && esLat(r.b)) || (esInd(r.a) && esInd(r.b));
    if (!ok) avisar(`la relación ${r.a}-${r.b} no une dos latentes o dos indicadores`);
    return ok;
  });
  /* las partes únicas */
  let uSpec = crudo.unicas, uIds = [], uSim = '', uNum = false;
  if (uSpec === true) uIds = inds.map(d => d.id);
  else if (Array.isArray(uSpec)) uIds = uSpec;
  else if (uSpec && typeof uSpec === 'object') { uIds = uSpec.de ? lista(uSpec.de) : inds.map(d => d.id); uSim = uSpec.simbolo || ''; uNum = !!uSpec.numerar; }
  const unicas = uIds.filter(esInd).map((id, i) => ({ ind: id, sim: uSim ? (uNum ? `${uSim}<sub>${i + 1}</sub>` : uSim) : '' }));
  const pers = lista(crudo.perturbaciones).map(p => typeof p === 'string' ? { lat: p, sim: 'ζ' } : { lat: p.de || p.lat, sim: p.simbolo ?? 'ζ', oculto: p.oculto });
  /* las cargas «de mano»: si algún estado vuelve fichas a los indicadores, el docente puede soltar cualquiera en
     cualquier latente y se dibuja esa flecha, sin cifra. Las que no están declaradas se agregan ocultas; no entran por
     grupos ni comodines («cargas», «F1-*»), solo nombradas, a mano o con la propuesta. Un estado puede darles cifra
     con «valores» (una ficha que en otra diapositiva va a otra latente) */
  if (estados.some(e => e.fichas != null && e.fichas !== false))
    lats.forEach(l => inds.forEach(d => { if (!cargas.some(c => c.de === l.id && c.a === d.id)) cargas.push({ de: l.id, a: d.id, mano: true, oculto: true }); }));
  /* lo que piden los estados y no está declarado: ζ y arcos entre indicadores (formativo), ε y valores (generico) */
  const indsDe = L => cargas.filter(c => c.de === L && !c.mano).map(c => c.a);
  const filaBase = id => { const d = inds.find(x => x.id === id); return d.fila ?? inds.indexOf(d); };
  estados.forEach(e => {
    lista(e.formativo).forEach(L => {
      if (!pers.some(p => p.lat === L)) pers.push({ lat: L, sim: 'ζ', oculto: true, auto: true });
      const xs = indsDe(L).sort((a, b) => filaBase(a) - filaBase(b));
      for (let i = 0; i + 1 < xs.length; i++)
        if (!rels.some(r => (r.a === xs[i] && r.b === xs[i + 1]) || (r.a === xs[i + 1] && r.b === xs[i])))
          rels.push({ a: xs[i], b: xs[i + 1], puntas: 2, oculto: true, auto: L });
    });
    if (e.generico) {
      const g = e.generico;
      lista(g.indicadores).forEach(id => {
        if (!unicas.some(u => u.ind === id) && esInd(id)) unicas.push({ ind: id, sim: '', auto: true });
        const c = cargas.find(x => x.de === g.latente && x.a === id);
        if (c && c.valor == null) c.conValor = true;
      });
    }
    Object.keys(e.valores || {}).forEach(k => { const c = cargas.find(x => `${x.de}-${x.a}` === k.replace(/-v$/, '')); if (c) c.conValor = true;
      const r = rels.find(x => `${x.a}-${x.b}` === k.replace(/-v$/, '') || `${x.b}-${x.a}` === k.replace(/-v$/, '')); if (r) r.conValor = true; });
    Object.keys(e.estimados || {}).forEach(k => { const c = cargas.find(x => `${x.de}-${x.a}` === k.replace(/-e$/, '')); if (c) c.conEst = true;
      const r = rels.find(x => `${x.a}-${x.b}` === k.replace(/-e$/, '') || `${x.b}-${x.a}` === k.replace(/-e$/, '')); if (r) r.conEst = true; });
  });
  const hayEst = cargas.some(c => c.est != null || c.conEst) || rels.some(r => r.est != null || r.conEst);
  const tradV = v => typeof v === 'string' ? T(v) : v;

  /* ---------- 2. las partes ---------- */
  const P = new Map();
  const agregar = (key, tipo, s) => { if (P.has(key)) return avisar(`parte repetida «${key}»`); P.set(key, { key, tipo, s }); };
  lats.forEach(l => agregar(l.id, 'lat', l));
  inds.forEach(d => agregar(d.id, 'ind', d));
  cargas.forEach(c => {
    const k = `${c.de}-${c.a}`;
    agregar(k, 'car', c);
    if (c.valor != null || c.conValor) agregar(k + '-v', 'val', { de: k, papa: 'car' });
    if (c.est != null || c.conEst) agregar(k + '-e', 'est', { de: k, papa: 'car' });
  });
  /* niveles de los arcos: los que saltan otra latente (o indicador) van más afuera */
  const ordenLat = id => { const l = lats.find(x => x.id === id); return l.fila ?? lats.indexOf(l); };
  rels.forEach(r => {
    r.entre = esLat(r.a) ? 'lat' : 'ind';
    const pos = r.entre === 'lat' ? ordenLat : filaBase;
    r.lo = Math.min(pos(r.a), pos(r.b)); r.hi = Math.max(pos(r.a), pos(r.b));
  });
  ['lat', 'ind'].forEach(tipo => {
    const rs = rels.filter(r => r.entre === tipo && r.forma !== 'recta').sort((a, b) => (a.hi - a.lo) - (b.hi - b.lo));
    rs.forEach((r, i) => {
      r.nivel = 0;
      rs.slice(0, i).forEach(q => { if (q.lo < r.hi && q.hi > r.lo && (q.lo >= r.lo && q.hi <= r.hi || q.lo < r.lo || q.hi > r.hi)) r.nivel = Math.max(r.nivel, q.nivel + 1); });
    });
  });
  rels.forEach(r => {
    const k = `${r.a}-${r.b}`;
    agregar(k, 'rel', r);
    if (r.valor != null || r.conValor) agregar(k + '-v', 'val', { de: k, papa: 'rel' });
    if (r.est != null || r.conEst) agregar(k + '-e', 'est', { de: k, papa: 'rel' });
  });
  unicas.forEach(u => agregar(u.ind + '-u', 'uni', u));
  pers.forEach(p => { if (esLat(p.lat)) agregar(p.lat + '-z', 'per', p); else avisar(`perturbación de «${p.lat}», que no es una latente`); });
  const claves = [...P.keys()];
  const papelLat = id => (lats.find(l => l.id === id) || {}).papel || 'tinta';

  /* ---------- 3. medidas horizontales (fijas): columnas de latentes, de cargas y de indicadores ---------- */
  const valores = [];
  const fmtV = v => typeof v === 'number' ? M.fmt(v, DEC) : String(v);
  cargas.forEach(c => { if (c.valor != null) valores.push(fmtV(c.valor)); if (c.est != null) valores.push(fmtV(c.est)); });
  rels.forEach(r => { if (r.valor != null) valores.push(fmtV(r.valor)); if (r.est != null) valores.push(fmtV(r.est)); });
  estados.forEach(e => { [e.valores, e.estimados].forEach(m => Object.values(m || {}).forEach(v => valores.push(fmtV(tradV(v))))); });
  if (estados.some(e => e.generico)) valores.push('λ<sub>9</sub>');
  const valW = Math.max(ancho('0,00', FUENTE.cifra), ...valores.map(v => ancho(v, FUENTE.cifra)));
  const pill = hayEst ? 9 : 0;
  const RANURA = pill ? 50 : 40, CIFRA_ALTO = (pill ? 36 : 28) + 6;      // entre dos flechas a un indicador; una cifra y su aire
  /* todos los nombres de latente que pueden aparecer: el ancho máximo fija la columna */
  const nombresLat = [...lats.map(l => l.nombre)];
  estados.forEach(e => {
    Object.entries(e.nombres || {}).forEach(([k, v]) => { if (esLat(k)) nombresLat.push(T(v)); });
    if (e.unir && e.unir.nombre) nombresLat.push(T(e.unir.nombre));
    if (e.generico) nombresLat.push(T(e.generico.nombre || 'η'));
  });
  const rxDe = ns => clamp(Math.max(...ns.map(n => anchoLineas(lineasLat(n), FUENTE.lat))) / 2 + 34, 64, 210);
  const rxMax = rxDe(nombresLat);
  const L = {
    tramo: med.tramo || Math.round(valW + 2 * pill + 12 + K.punta + K.esquina + 8),
    diagonal: med.diagonal || K.diagonal
  };
  L.xLat = 0;
  L.ranura = RANURA; L.cifraAlto = CIFRA_ALTO;
  L.xc = L.xLat + rxMax + L.diagonal;                     // donde empieza el tramo horizontal de cada carga
  L.xInd = L.xc + L.tramo + K.hueco;                      // el borde izquierdo de los indicadores
  const simW = Math.max(0, ...unicas.map(u => ancho(u.sim || '', FUENTE.sim)), ...(estados.some(e => e.generico) ? [ancho('ε9', FUENTE.sim)] : []));
  const nivMax = t => Math.max(-1, ...rels.filter(r => r.entre === t && r.forma !== 'recta').map(r => r.nivel));
  const conValor = t => rels.some(r => r.entre === t && (r.valor != null || r.conValor));
  const etiq = valW + 2 * pill;
  L.pasoLat = (conValor('lat') ? etiq + 30 : 0) + 64;
  L.izq = nivMax('lat') < 0 ? K.margen
    : K.hueco + K.arco0 + nivMax('lat') * L.pasoLat + (nivMax('lat') > 0 && conValor('lat') ? 12 + etiq : 0) + K.margen;
  L.uniW = unicas.length ? K.hueco + K.unica + (simW ? 8 + simW : 0) : 0;
  L.d0Ind = (unicas.length ? L.uniW + 24 : 30);
  L.pasoInd = (conValor('ind') ? etiq + 30 : 0) + 56;
  L.arcInd = nivMax('ind') < 0 ? 0 : L.d0Ind + nivMax('ind') * L.pasoInd + (conValor('ind') ? 12 + etiq : 0);
  L.xEst = Math.max(L.uniW, L.arcInd) + 18;               // desde el borde derecho del indicador
  L.der = Math.max(L.uniW, L.arcInd, hayEst ? L.xEst + etiq : 0) + K.margen;
  const nInd = inds.length;

  /* ---------- 4. el estado lógico: base, cálculo y operaciones ---------- */
  const dueñoFijo = {};
  inds.forEach(d => {
    const cs = cargas.filter(c => c.a === d.id && !c.mano);
    if (!cs.length) return;
    dueñoFijo[d.id] = cs.reduce((m, c) => Math.abs(+c.valor || 0) > Math.abs(+m.valor || 0) ? c : m, cs[0]).de;
  });
  function base() {
    const E = { _: { rx: rxMax, ry: 42, wI: K.minInd, hI: 52, paso: 68, lin: 1, x0: 0, w: ANCHO } };
    lats.forEach(l => { E[l.id] = { op: 0, dib: 0, x: L.xLat, y: ALTO / 2, fijo: l.fila ?? null, union: null, nombre: l.nombre, nOp: 1, papel: l.papel || 'tinta', foco: false, aten: false }; });
    inds.forEach((d, i) => { E[d.id] = { op: 0, dib: 0, fila: d.fila ?? i, rango: d.fila ?? i, y: 0, h: 50, dx: 0, dy: 0, nombre: d.nombre, nOp: 1, papel: d.papel || 'tinta', tono: 'tinta', h2: 0, ficha: false, va: null, foco: false, aten: false }; });
    P.forEach(p => {
      const s = p.s, b = { op: 0, dib: 0, foco: false, aten: false };
      if (p.tipo === 'car') E[p.key] = Object.assign(b, { hFin: 1, hIni: 0, slot: 0, papel: s.papel || papelLat(s.de) });
      else if (p.tipo === 'rel') E[p.key] = Object.assign(b, { hFin: 1, hIni: s.puntas === 2 || s.puntas === '2' ? 1 : 0, papel: s.papel || 'tinta' });
      else if (p.tipo === 'uni' || p.tipo === 'per') E[p.key] = Object.assign(b, { sim: T(s.sim || ''), sOp: 1 });
      else if (p.tipo === 'val' || p.tipo === 'est') {
        const papa = P.get(s.de).s, v = p.tipo === 'val' ? papa.valor : papa.est;
        E[p.key] = Object.assign(b, { v: v == null ? 0 : tradV(v), vOp: 1, papel: papa.papel || (papa.de ? papelLat(papa.de) : 'tinta') });
      }
    });
    /* lo que se ve al entrar */
    const ini = crudo.inicio;
    let vis;
    if (ini == null || ini === 'todo') vis = claves.filter(k => P.get(k).tipo !== 'est' && !P.get(k).s.oculto && !(P.get(k).tipo === 'val' && P.get(P.get(k).s.de).s.oculto));
    else if (ini === 'vacio') vis = [];
    else vis = resolver(ini);
    vis.forEach(k => { E[k].op = 1; E[k].dib = 1; });
    calcular(E, -1);
    return E;
  }

  /* devuelve las claves; con explicitas, separa las que se nombraron una por una (las de un grupo o un comodín se
     filtran en «entran» si lo que las sostiene no está a la vista) */
  function resolver(sel, explicitas, conMano) {
    const out = [], deMano = k => !conMano && P.get(k).s.mano;
    lista(sel).forEach(x => {
      const s = String(x).trim();
      if (s === 'todo') return out.push(...claves.filter(k => P.get(k).tipo !== 'est' && !deMano(k)));
      if (GRUPOS[s]) return out.push(...claves.filter(k => P.get(k).tipo === GRUPOS[s] && !deMano(k)));
      if (P.has(s)) { if (explicitas) explicitas.add(s); return out.push(s); }
      if (s.includes('*')) {
        /* «F1-*» y «*-x3»: cargas; «F1-*-v»: sus cifras */
        const re = new RegExp('^' + s.split('*').map(t => t.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^-]+') + '$');
        const tipos = s.split('-').length === 2 ? ['car'] : ['val', 'est', 'uni', 'per'];
        const r = claves.filter(k => re.test(k) && tipos.includes(P.get(k).tipo) && !deMano(k));
        if (!r.length) avisar(`«${s}» no encuentra partes`);
        return out.push(...r);
      }
      avisar(`«${s}» no es una parte del diagrama #${fid}`);
    });
    return [...new Set(out)];
  }
  /* ¿está a la vista lo que sostiene a una parte? (la carga, su indicador y su latente o la unión; la cifra, su carga) */
  const visible = (E, id) => E[id].op > .5 || (E[id].union && lats.some(l => E[l.id].union === E[id].union && E[l.id].op > .5));
  function sostenida(E, k) {
    const p = P.get(k), s = p.s;
    if (p.tipo === 'car') return visible(E, s.a) && visible(E, s.de);
    if (p.tipo === 'rel') return visible(E, s.a) && visible(E, s.b);
    if (p.tipo === 'uni') return visible(E, s.ind);
    if (p.tipo === 'per') return visible(E, s.lat);
    if (p.tipo === 'val' || p.tipo === 'est') return E[s.de].op > .5;
    return true;
  }
  /* lo que cuelga de una parte: se va con ella (y el foco de una carga incluye su cifra) */
  function colgantes(key) {
    const p = P.get(key), out = [];
    if (p.tipo === 'lat' || p.tipo === 'ind') P.forEach(q => {
      const s = q.s;
      if ((q.tipo === 'car' && (s.de === key || s.a === key)) || (q.tipo === 'rel' && (s.a === key || s.b === key))
        || (q.tipo === 'uni' && s.ind === key) || (q.tipo === 'per' && s.lat === key)) out.push(q.key, ...colgantes(q.key));
    });
    if (p.tipo === 'car' || p.tipo === 'rel') ['-v', '-e'].forEach(x => { if (P.has(key + x)) out.push(key + x); });
    return out;
  }
  const ver = (E, k, v) => { E[k].op = v ? 1 : 0; if (v) E[k].dib = 1; };

  /* el cálculo de lo derivado: medidas del estado (por los nombres a la vista), alturas de las latentes, ranuras de las
     flechas que llegan a un mismo indicador, tono de cada indicador (el color de su latente) y encuadre */
  let ANT = null;            // por estado: el dueño que tendrá cada indicador sin cargas a la vista (lo llena el ensayo)
  const dueñoVisible = (E, id) => {
    const cs = cargas.filter(c => c.a === id && E[`${c.de}-${c.a}`].op > .5);
    if (!cs.length) return null;
    const num = k => { const v = E[k + '-v']; return v && typeof v.v === 'number' ? Math.abs(v.v) : Math.abs(+(P.get(k).s.valor) || 0); };
    return cs.reduce((m, c) => num(`${c.de}-${c.a}`) > num(`${m.de}-${m.a}`) ? c : m, cs[0]).de;
  };
  function calcular(E, idx) {
    const G = E._, ant = ANT && idx != null ? ANT[idx + 1] : null;
    const visL = lats.filter(l => E[l.id].op > .5), visI = inds.filter(d => E[d.id].op > .5);
    const ls = (visL.length ? visL : lats).map(l => E[l.id].nombre);
    G.rx = rxDe(ls);
    G.ry = ls.some(n => lineasLat(n).length > 1) ? 56 : 42;
    /* indicadores: una línea si los nombres caben (hasta 300 px) y la columna cabe; si no, dos */
    const ns = (visI.length ? visI : inds).map(d => E[d.id].nombre);
    const w1 = Math.max(...ns.map(n => ancho(n, FUENTE.ind))), w2 = Math.max(...ns.map(n => anchoLineas(partir(n, FUENTE.ind), FUENTE.ind)));
    /* filas con altura propia: un indicador al que llegan k flechas mide (k − 1) ranuras más, y la distancia entre dos
       vecinos deja libre la cifra de arriba de cada tramo (ninguna cifra queda sobre el tramo de otra flecha) */
    const llegan = id => Math.max(1, cargas.filter(c => c.a === id && E[`${c.de}-${c.a}`].op > .5).length);
    const orden = (visI.length ? visI : inds).slice().sort((a, b) => E[a.id].fila - E[b.id].fila);
    const columna = hBase => {
      const alto = d => Math.max(hBase, (llegan(d.id) - 1) * L.ranura + 30);
      const p = [0];
      for (let i = 1; i < orden.length; i++) {
        const a = orden[i - 1], b = orden[i], ka = llegan(a.id), kb = llegan(b.id);
        const base = alto(a) / 2 + alto(b) / 2 + K.filaHueco;
        const cifras = (ka - 1) / 2 * L.ranura + 6 + (kb - 1) / 2 * L.ranura + L.cifraAlto;
        const saltadas = Math.max(0, E[b.id].fila - E[a.id].fila - 1) * (hBase + K.filaHueco);
        p.push(p[i - 1] + Math.max(base, cifras) + saltadas);
      }
      const arriba = Math.max(alto(orden[0]) / 2, (llegan(orden[0].id) - 1) / 2 * L.ranura + L.cifraAlto), abajo = alto(orden[orden.length - 1]) / 2;
      return { alto, p, arriba, abajo, total: p[p.length - 1] + arriba + abajo };
    };
    const disp = ALTO - 2 * K.margen;
    let lin = med.lineas || (w1 + 2 * K.padInd <= K.unaLinea && columna(50).total <= disp ? 1 : columna(84).total <= disp ? 2 : 1);
    if (!ns.some(n => partir(n, FUENTE.ind).length > 1)) lin = 1;
    G.lin = lin;
    G.hI = lin === 2 ? 84 : 50;
    G.wI = Math.max(K.minInd, (lin === 2 ? w2 : w1) + 2 * K.padInd);
    const col = columna(G.hI);
    let esc = 1;
    if (col.total > disp + .5 && col.p[col.p.length - 1] > 0) {
      esc = Math.max(.5, (disp - col.arriba - col.abajo) / col.p[col.p.length - 1]);
      avisar(`#${fid}: ${orden.length} indicadores no caben a lo alto en ${ALTO} px (necesitan ${Math.round(col.total)}); se aprietan y las cifras pueden tocarse: dar más alto (data-alto) o usar nombres de una línea`);
    }
    const arriba0 = ALTO / 2 - (col.p[col.p.length - 1] * esc + col.arriba + col.abajo) / 2 + col.arriba;
    const anclas = orden.map((d, i) => [E[d.id].fila, arriba0 + col.p[i] * esc]);
    const pasoBase = (G.hI + K.filaHueco) * esc;
    G.paso = pasoBase;
    /* la altura de cualquier fila (también de las que no se ven): entre las anclas, o siguiendo el paso base */
    const filaY = f => {
      if (anclas.length === 1) return anclas[0][1] + (f - anclas[0][0]) * pasoBase;
      if (f <= anclas[0][0]) return anclas[0][1] + (f - anclas[0][0]) * pasoBase;
      const u = anclas[anclas.length - 1];
      if (f >= u[0]) return u[1] + (f - u[0]) * pasoBase;
      for (let i = 1; i < anclas.length; i++) if (f <= anclas[i][0]) {
        const [fa, ya] = anclas[i - 1], [fb, yb] = anclas[i];
        return fb === fa ? ya : ya + (yb - ya) * (f - fa) / (fb - fa);
      }
      return u[1];
    };
    inds.forEach(d => { E[d.id].y = filaY(E[d.id].fila); E[d.id].h = col.alto(d); });
    /* de quién es cada indicador: la carga visible más alta; sin cargas visibles, la que tendrá en el estado siguiente
       que las muestre (así una latente aparece donde va a conectarse), y si no, la declarada más alta */
    const dueño = {};
    inds.forEach(d => { dueño[d.id] = dueñoVisible(E, d.id) || (ant && ant[d.id]) || dueñoFijo[d.id]; });
    const media = a => a.reduce((s, v) => s + v, 0) / a.length;
    const filasDe = ids => { const vs = inds.filter(d => ids.includes(dueño[d.id]) && E[d.id].op > .5); return (vs.length ? vs : inds.filter(d => ids.includes(dueñoFijo[d.id]))).map(d => E[d.id].y); };
    lats.forEach((l, i) => {
      const e = E[l.id];
      if (e.union) { const g = lats.filter(x => E[x.id].union === e.union).map(x => x.id), ys = filasDe(g); e.y = ys.length ? media(ys) : filaY(i); }
      else if (e.fijo != null) e.y = filaY(e.fijo);
      else { const ys = filasDe([l.id]); e.y = ys.length ? media(ys) : filaY((nInd - 1) * (i + .5) / lats.length); }
    });
    /* las latentes a la vista no se tocan: se separan lo necesario, sin salirse del alto */
    const top = G.ry + K.margen + (pers.length ? K.perturb + 46 : 0), bot = ALTO - G.ry - K.margen;
    const grupos = [];
    visL.forEach(l => { const e = E[l.id]; const g = e.union && grupos.find(x => x.union === e.union); if (g) g.ids.push(l.id); else grupos.push({ union: e.union, ids: [l.id], y: e.y }); });
    grupos.sort((a, b) => a.y - b.y);
    const gap = 2 * G.ry + K.sep;
    for (let i = 1; i < grupos.length; i++) grupos[i].y = Math.max(grupos[i].y, grupos[i - 1].y + gap);
    if (grupos.length) {
      const exceso = grupos[grupos.length - 1].y - bot;
      if (exceso > 0) for (let i = grupos.length - 1; i >= 0; i--) grupos[i].y = i === grupos.length - 1 ? bot : Math.min(grupos[i].y, grupos[i + 1].y - gap);
      if (grupos[0].y < top) { grupos[0].y = top; for (let i = 1; i < grupos.length; i++) grupos[i].y = Math.max(grupos[i].y, grupos[i - 1].y + gap); }
      if (grupos[grupos.length - 1].y > bot + .5) avisar(`#${fid}: las latentes no caben a lo alto (${grupos.length} en ${ALTO} px)`);
    }
    grupos.forEach(g => g.ids.forEach(id => { E[id].y = g.y; }));
    lats.forEach(l => { const e = E[l.id]; if (e.union && !visL.includes(l)) { const g = grupos.find(x => x.union === e.union); if (g) e.y = g.y; } });
    /* ranuras: las flechas visibles que llegan a un indicador, ordenadas por la altura de su latente */
    inds.forEach(d => {
      const cs = cargas.filter(c => c.a === d.id && E[`${c.de}-${c.a}`].op > .5).sort((a, b) => E[a.de].y - E[b.de].y || lats.findIndex(l => l.id === a.de) - lats.findIndex(l => l.id === b.de));
      cs.forEach((c, j) => { E[`${c.de}-${c.a}`].slot = (j - (cs.length - 1) / 2) * L.ranura; });
      E[d.id].tono = cs.length ? papelLat(dueño[d.id]) : 'tinta';
    });
    /* encuadre: de lo más a la izquierda (arcos) a lo más a la derecha (ε, arcos, estimados) */
    G.x0 = L.xLat - G.rx - L.izq;
    G.w = (L.xInd + G.wI + L.der) - G.x0;
    E._.hay = claves.some(k => E[k].foco);
  }

  /* las operaciones de un estado; aj recoge los ajustes del punto de partida (lo que sale de otra latente) */
  function aplicar(E, o, aj, idx) {
    claves.forEach(k => { E[k].foco = false; });
    if (o.generico) {
      const g = o.generico, Lid = g.latente, ids = lista(g.indicadores);
      if (!esLat(Lid)) avisar(`generico: «${Lid}» no es una latente`);
      lats.forEach(l => { if (l.id !== Lid) { ver(E, l.id, false); colgantes(l.id).forEach(k => ver(E, k, false)); } });
      inds.forEach(d => { if (!ids.includes(d.id)) { ver(E, d.id, false); colgantes(d.id).forEach(k => ver(E, k, false)); } });
      ver(E, Lid, true); Object.assign(E[Lid], { nombre: T(g.nombre || 'η'), union: null, fijo: null });
      ids.forEach((id, i) => {
        if (!esInd(id)) return avisar(`generico: «${id}» no es un indicador`);
        ver(E, id, true); E[id].nombre = T(`${g.prefijo || 'Y'}<sub>${i + 1}</sub>`); E[id].rango = -nInd + i; E[id].h2 = 0;
        const ck = `${Lid}-${id}`;
        if (E[ck]) { ver(E, ck, true); E[ck].hFin = 1; E[ck].hIni = 0; if (E[ck + '-v']) { ver(E, ck + '-v', true); E[ck + '-v'].v = `${g.carga || 'λ'}<sub>${i + 1}</sub>`; } }
        else avisar(`generico: falta la carga ${ck}`);
        if (E[id + '-u']) { ver(E, id + '-u', true); E[id + '-u'].sim = `${g.unica || 'ε'}<sub>${i + 1}</sub>`; }
      });
      compactar(E);
    }
    resolver(o.salen, null, true).forEach(k => { ver(E, k, false); colgantes(k).forEach(x => ver(E, x, false)); });
    const nombradas = new Set(), entran = resolver(o.entran, nombradas);
    entran.forEach(k => ver(E, k, true));
    if (o.unir) {
      const u = Array.isArray(o.unir) ? { latentes: o.unir } : o.unir, ids = lista(u.latentes).filter(esLat), queda = u.queda || ids[0];
      ids.forEach(id => { E[id].union = queda; E[id].fijo = null; if (id !== queda) E[id].op = 0; });
      if (queda) { ver(E, queda, true); if (u.nombre) E[queda].nombre = T(u.nombre); }
      rels.forEach(r => { if (ids.includes(r.a) && ids.includes(r.b)) [`${r.a}-${r.b}`, ...colgantes(`${r.a}-${r.b}`)].forEach(k => ver(E, k, false)); });
    }
    if (o.separar) {
      const s = o.separar;
      if (s.de) {
        lista(s.sale).forEach(id => {
          if (!esLat(id)) return avisar(`separar: «${id}» no es una latente`);
          Object.assign(E[id], { union: null, fijo: null }); ver(E, id, true);
          aj.push(D => { D[id] = Object.assign({}, D[id], { x: D[s.de].x, y: D[s.de].y, op: 0, dib: 1, nOp: 0, emerge: true }); });
        });
      } else {
        lista(Array.isArray(s) ? s : s.latentes).filter(esLat).forEach(id => {
          if (E[id].op < .5) aj.push(D => { D[id] = Object.assign({}, D[id], { op: 0, dib: 1, nOp: 0, emerge: true }); });
          Object.assign(E[id], { union: null }); ver(E, id, true);
        });
      }
      Object.entries(s.nombres || {}).forEach(([id, n]) => { if (E[id]) E[id].nombre = T(n); });
    }
    const invertir = (Lid, formativo) => {
      cargas.filter(c => c.de === Lid).forEach(c => { const e = E[`${c.de}-${c.a}`]; e.hFin = formativo ? 0 : 1; e.hIni = formativo ? 1 : 0;
        if (e.op > .5 && P.has(c.a + '-u')) ver(E, c.a + '-u', !formativo); });
      if (P.has(Lid + '-z')) ver(E, Lid + '-z', formativo);
      rels.filter(r => r.auto === Lid).forEach(r => ver(E, `${r.a}-${r.b}`, formativo));
    };
    lista(o.formativo).forEach(L => invertir(L, true));
    lista(o.reflectivo).forEach(L => invertir(L, false));
    Object.entries(o.puntas || {}).forEach(([k, n]) => {
      const [a, b] = k.split('-'), r = rels.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a));
      if (!r) return avisar(`puntas: no hay relación ${k}`);
      const e = E[`${r.a}-${r.b}`];
      if (+n === 2) { e.hFin = 1; e.hIni = 1; } else if (r.a === a) { e.hFin = 1; e.hIni = 0; } else { e.hFin = 0; e.hIni = 1; }
    });
    Object.entries(o.nombres || {}).forEach(([k, v]) => {
      if (!E[k]) return avisar(`nombres: «${k}» no es una parte`);
      if ('nombre' in E[k]) E[k].nombre = T(v); else if ('sim' in E[k]) E[k].sim = T(v);
    });
    const ponerV = (m, suf) => Object.entries(m || {}).forEach(([k, v]) => {
      const key = k.endsWith(suf) ? k : k + suf;
      let e = E[key];
      if (!e) { const [a, b] = k.replace(suf, '').split('-'); e = E[`${b}-${a}${suf}`]; }
      if (!e) return avisar(`${suf === '-v' ? 'valores' : 'estimados'}: «${k}» no tiene cifra`);
      e.v = tradV(v);
    });
    ponerV(o.valores, '-v');
    ponerV(o.estimados, '-e');
    Object.entries(o.papeles || {}).forEach(([sel, p]) => {
      if (!PAPELES.includes(p)) return avisar(`papel desconocido «${p}» (principal, secundario, tinta o tenue)`);
      resolver(sel, null, true).forEach(k => {
        if ('papel' in E[k]) E[k].papel = p;
        if (/^(car|rel)$/.test(P.get(k).tipo)) colgantes(k).forEach(x => { E[x].papel = p; });
      });
    });
    Object.entries(o.comunalidad || o.comunalidades || {}).forEach(([id, v]) => { if (E[id] && 'h2' in E[id]) E[id].h2 = clamp(+v, 0, 1); else avisar(`comunalidad: «${id}» no es un indicador`); });
    if (o.orden) {
      const ids = lista(o.orden).filter(esInd), lugares = ids.map(id => E[id].fila).sort((a, b) => a - b);
      const rangos = ids.map(id => E[id].rango).sort((a, b) => a - b);
      ids.forEach((id, i) => { E[id].fila = lugares[i]; E[id].rango = rangos[i]; });
    }
    Object.entries(o.filas || {}).forEach(([id, f]) => { if (E[id] && 'fila' in E[id]) { E[id].fila = +f; E[id].rango = +f; } });
    if (o.compactar) compactar(E);
    Object.entries(o.mover || {}).forEach(([id, v]) => {
      if (!E[id]) return avisar(`mover: «${id}» no es una parte`);
      if (esLat(id)) E[id].fijo = v === 'auto' ? null : +(v.fila ?? v);
      else if (esInd(id) && v !== 'auto') E[id].fila = +(v.fila ?? v);
    });
    if (o.fichas != null) {
      const f = o.fichas;
      if (f === true || f === false) inds.forEach(d => { E[d.id].ficha = f; });
      else if (Array.isArray(f)) inds.forEach(d => { E[d.id].ficha = f.includes(d.id); });
      else Object.entries(f).forEach(([id, v]) => {
        if (!esInd(id)) return avisar(`fichas: «${id}» no es un indicador`);
        E[id].ficha = !!v;
        /* «x7: "F2 F1"» o ["F2", "F1"]: la latente (o las latentes: la ambigua) a la que va en la propuesta */
        if (typeof v === 'string' || Array.isArray(v)) {
          const va = (Array.isArray(v) ? v : v.split(/[\s,]+/)).map(String).filter(Boolean);
          va.filter(l => !esLat(l)).forEach(l => avisar(`fichas: «${l}» (de ${id}) no es una latente`));
          E[id].va = va.filter(esLat);
        }
      });
    }
    if (o.propuesta) colocarPropuesta(E);
    const conCifras = k => [k, ...colgantes(k).filter(x => /-[ve]$/.test(x) && !P.get(k).tipo.match(/lat|ind/))];
    resolver(o.atenuar, null, true).forEach(k => conCifras(k).forEach(x => { E[x].aten = true; }));
    resolver(o.avivar, null, true).forEach(k => conCifras(k).forEach(x => { E[x].aten = false; }));
    resolver(o.foco, null, true).forEach(k => conCifras(k).forEach(x => { E[x].foco = true; }));
    /* lo que entró por un grupo o un comodín y no tiene a la vista lo que lo sostiene, no entra */
    entran.filter(k => !nombradas.has(k) && !sostenida(E, k)).forEach(k => ver(E, k, false));
    calcular(E, idx);
  }
  /* la propuesta (fichas): cada ficha a la vista va junto a su latente (la de «fichas: {x1: "F1"}» o, si no se dijo,
     las de sus cargas declaradas) y la que va a dos queda entre ellas, en el medio. Las fichas se reparten las filas que
     ya ocupaban (ORDENAR), sin moverse a mano, y entran las flechas de sus cargas, sin cifra (CONECTAR); las cifras
     entran en un estado siguiente (entran: ["valores"]) */
  const vaDe = (E, id) => E[id].va || cargas.filter(c => c.a === id && !c.mano)
    .sort((a, b) => Math.abs(+b.valor || 0) - Math.abs(+a.valor || 0)).map(c => c.de);
  function colocarPropuesta(E) {
    const fs = inds.filter(d => E[d.id].ficha && E[d.id].op > .5);
    if (!fs.length) return avisar(`propuesta: #${fid} no tiene fichas a la vista (fichas: {…} en este estado o en uno anterior)`);
    const vl = lats.filter(l => E[l.id].op > .5).sort((a, b) => E[a.id].y - E[b.id].y || lats.indexOf(a) - lats.indexOf(b));
    const rango = id => vl.findIndex(l => l.id === id);
    const clave = d => { const r = vaDe(E, d.id).map(rango).filter(i => i >= 0); return r.length ? Math.min(...r) * 2 + (r.length > 1 ? 1 : 0) : 1e6; };
    const lugares = fs.map(d => E[d.id].fila).sort((a, b) => a - b), rangos = fs.map(d => E[d.id].rango).sort((a, b) => a - b);
    fs.slice().sort((a, b) => clave(a) - clave(b) || E[a.id].fila - E[b.id].fila).forEach((d, i) => { E[d.id].fila = lugares[i]; E[d.id].rango = rangos[i]; });
    fs.forEach(d => {
      const va = vaDe(E, d.id);
      E[d.id].dx = 0; E[d.id].dy = 0;
      va.forEach(l => { if (!P.has(`${l}-${d.id}`)) avisar(`propuesta: falta la carga ${l}-${d.id}`); });
      lats.forEach(l => {
        const k = `${l.id}-${d.id}`;
        if (!P.has(k)) return;
        if (va.includes(l.id)) ver(E, k, true); else [k, ...colgantes(k)].forEach(x => ver(E, x, false));
      });
    });
  }
  /* los indicadores a la vista, seguidos y centrados en la columna */
  function compactar(E) {
    const vs = inds.filter(d => E[d.id].op > .5).sort((a, b) => E[a.id].rango - E[b.id].rango);
    const a = (nInd - vs.length) / 2;
    vs.forEach((d, i) => { E[d.id].fila = a + i; });
  }

  /* ---------- 5. el DOM: todas las partes, una vez ---------- */
  fig.classList.add('senderos');
  const svg = el('svg', { class: 'sd', viewBox: `0 0 ${ANCHO} ${ALTO}`, role: 'img', 'aria-label': fig.getAttribute('aria-label') || T('Diagrama de senderos') });
  const capa = el('g', { class: 'sd-partes' }, svg);
  const porTipo = t => [...P.values()].filter(p => p.tipo === t);
  ORDEN_Z.forEach(t => porTipo(t).forEach(p => {
    const s = p.s, cls = { lat: 'latente', ind: 'indicador', car: 'carga', rel: 'relacion', uni: 'unica', per: 'perturbacion', val: 'valor', est: 'estimado' }[t];
    const g = el('g', { class: `sd-parte ${cls}`, id: `${fid}-${p.key}`, 'data-parte': p.key }, capa);
    for (const a in s) if (/^data-/.test(a)) g.setAttribute(a, s[a]);
    const h = p.h = {};
    if (t === 'lat') { h.fondo = el('ellipse', { class: 'fondo relleno' }, g); h.borde = el('ellipse', { class: 'borde' }, g); h.nombre = el('text', { class: 'nombre' }, g); }
    else if (t === 'ind') {
      h.fondo = el('rect', { class: 'fondo relleno', rx: 6 }, g); h.comun = el('rect', { class: 'comun relleno', rx: 6 }, g);
      h.division = el('path', { class: 'division' }, g); h.borde = el('rect', { class: 'borde', rx: 6 }, g); h.nombre = el('text', { class: 'nombre' }, g);
    } else if (t === 'car' || t === 'rel') {
      if (t === 'car') { g.setAttribute('data-de', s.de); g.setAttribute('data-a', s.a); }
      else { g.setAttribute('data-de', s.a); g.setAttribute('data-a', s.b); g.classList.add(s.entre === 'lat' ? 'entre-latentes' : 'entre-indicadores'); }
      h.trazo = el('path', { class: 'trazo' }, g); h.fin = el('path', { class: 'punta fin' }, g); h.ini = el('path', { class: 'punta inicio' }, g);
    } else if (t === 'uni' || t === 'per') { h.trazo = el('path', { class: 'trazo' }, g); h.punta = el('path', { class: 'punta' }, g); h.sim = el('text', { class: 'simbolo' }, g); }
    else { if (pill) h.marca = el('rect', { class: t === 'val' ? 'marca relleno' : 'marca contorno', rx: 8 }, g); h.cifra = el('text', { class: 'cifra' }, g); }
    p.g = g;
  }));
  fig.appendChild(svg);
  const TIPOS = {};
  ORDEN_Z.forEach(t => { TIPOS[t] = porTipo(t); });
  const delTipo = t => TIPOS[t];

  /* ---------- 6. pintar: la vista → el DOM ---------- */
  let vista = null, plan = null;
  function pintar() {
    const V = vista, G = V._;
    set(svg, 'viewBox', `${f1(G.x0)} 0 ${f1(G.w)} ${ALTO}`);
    svg.classList.toggle('sd-hay-foco', !!G.hay);
    const caja = id => { const v = V[id], cy = v.y + v.dy, x = L.xInd + v.dx; return { x, cy, x2: x + G.wI, y: cy - v.h / 2, h: v.h }; };
    const geo = {};
    const estado = (p, v) => {
      opacidad(p.g, v.op);
      p.g.classList.toggle('sd-foco', !!v.foco);
      p.g.classList.toggle('sd-aten', !!v.aten);
      if ('papel' in v) papel(p.g, v.papel);
    };
    /* las cargas primero: las cifras van en su tramo */
    delTipo('car').forEach(p => {
      const v = V[p.key], l = V[p.s.de], I = caja(p.s.a);
      const E = { x: I.x - K.hueco, y: I.cy + v.slot }, C = { x: E.x - L.tramo, y: E.y };
      let ux = C.x - l.x, uy = C.y - l.y;
      const dl = Math.hypot(ux, uy) || 1; ux /= dl; uy /= dl;
      const rb = bordeElipse(G.rx + K.hueco, G.ry + K.hueco, ux, uy);
      const S = { x: l.x + ux * rb, y: l.y + uy * rb };
      geo[p.key] = { E, C, S };
      estado(p, v);
      const h = p.h, hf = v.hFin, hi = v.hIni;
      const s0 = { x: S.x + ux * hi * K.punta, y: S.y + uy * hi * K.punta }, e0 = { x: E.x - hf * K.punta, y: E.y };
      const diag = Math.hypot(C.x - S.x, C.y - S.y), r = Math.min(K.esquina, diag / 3, L.tramo / 3);
      let d;
      if (C.x - S.x < 12) d = `M${f1(s0.x)} ${f1(s0.y)} L${f1(e0.x)} ${f1(e0.y)}`;
      else if (Math.abs(uy) < .01) d = `M${f1(s0.x)} ${f1(s0.y)} L${f1(e0.x)} ${f1(e0.y)}`;
      else d = `M${f1(s0.x)} ${f1(s0.y)} L${f1(C.x - ux * r)} ${f1(C.y - uy * r)} Q${f1(C.x)} ${f1(C.y)} ${f1(C.x + r)} ${f1(C.y)} L${f1(e0.x)} ${f1(e0.y)}`;
      set(h.trazo, 'd', d);
      trazar(h.trazo, v.dib);
      set(h.fin, 'd', punta(E, 1, 0)); opacidad(h.fin, hf * puntaVis(v.dib));
      set(h.ini, 'd', punta(S, -ux, -uy)); opacidad(h.ini, hi * puntaVis(v.dib));
    });
    delTipo('rel').forEach(p => {
      const v = V[p.key], s = p.s, h = p.h;
      estado(p, v);
      let A, B, d, lab, ancla;
      const hi = v.hIni, hf = v.hFin;
      if (s.entre === 'lat') {
        const a = V[s.a], b = V[s.b], arriba = a.y <= b.y;
        if (s.forma === 'recta') {
          const sg = arriba ? 1 : -1;
          A = { x: a.x, y: a.y + sg * (G.ry + K.hueco) }; B = { x: b.x, y: b.y - sg * (G.ry + K.hueco) };
          d = `M${f1(A.x)} ${f1(A.y + sg * hi * K.punta)} L${f1(B.x)} ${f1(B.y - sg * hf * K.punta)}`;
          set(h.fin, 'd', punta(B, 0, sg)); set(h.ini, 'd', punta(A, 0, -sg));
          lab = { x: A.x - 14, y: (A.y + B.y) / 2 }; ancla = 'fin';
        } else {
          const th = Math.max(8, 34 - 16 * s.nivel) * Math.PI / 180, rx = G.rx + K.hueco, ry = G.ry + K.hueco;
          const pa = { x: a.x - rx * Math.cos(th), y: a.y + (arriba ? 1 : -1) * ry * Math.sin(th) };
          const pb = { x: b.x - rx * Math.cos(th), y: b.y + (arriba ? -1 : 1) * ry * Math.sin(th) };
          A = pa; B = pb;
          const prof = K.arco0 + s.nivel * L.pasoLat, D = prof / .75, xm = Math.min(A.x, B.x);
          d = `M${f1(A.x - hi * K.punta)} ${f1(A.y)} C${f1(xm - D)} ${f1(A.y)} ${f1(xm - D)} ${f1(B.y)} ${f1(B.x - hf * K.punta)} ${f1(B.y)}`;
          set(h.fin, 'd', punta(B, 1, 0)); set(h.ini, 'd', punta(A, 1, 0));
          const ax = xm - prof;
          if (s.nivel === 0) { lab = { x: ax + 12, y: (A.y + B.y) / 2 }; ancla = 'inicio'; } else { lab = { x: ax - 12, y: (A.y + B.y) / 2 }; ancla = 'fin'; }
          if (Math.abs(A.y - B.y) < 20) opacidad(p.g, 0);       // dos latentes juntas: el arco no se ve
        }
      } else {
        const Ia = caja(s.a), Ib = caja(s.b), arriba = Ia.cy <= Ib.cy, off = unicas.length ? Math.min(Math.min(Ia.h, Ib.h) / 2 - 7, 20) : 0;
        A = { x: Ia.x2 + K.hueco, y: Ia.cy + (arriba ? off : -off) }; B = { x: Ib.x2 + K.hueco, y: Ib.cy + (arriba ? -off : off) };
        const prof = L.d0Ind + s.nivel * L.pasoInd, D = prof / .75, xm = Math.max(A.x, B.x);
        d = `M${f1(A.x + hi * K.punta)} ${f1(A.y)} C${f1(xm + D)} ${f1(A.y)} ${f1(xm + D)} ${f1(B.y)} ${f1(B.x + hf * K.punta)} ${f1(B.y)}`;
        set(h.fin, 'd', punta(B, -1, 0)); set(h.ini, 'd', punta(A, -1, 0));
        lab = { x: xm + prof + 12, y: (A.y + B.y) / 2 }; ancla = 'inicio';
      }
      geo[p.key] = { lab, ancla };
      set(h.trazo, 'd', d);
      trazar(h.trazo, v.dib);
      opacidad(h.fin, hf * puntaVis(v.dib)); opacidad(h.ini, hi * puntaVis(v.dib));
      p.g.classList.toggle('correlacion', hi > .5 && hf > .5);
      p.g.classList.toggle('dependencia', !(hi > .5 && hf > .5));
    });
    delTipo('uni').forEach(p => {
      const v = V[p.key], I = caja(p.s.ind), h = p.h;
      estado(p, v);
      const E = { x: I.x2 + K.hueco, y: I.cy }, Tl = { x: E.x + K.unica, y: I.cy };
      set(h.trazo, 'd', `M${f1(Tl.x)} ${f1(Tl.y)} L${f1(E.x + K.punta)} ${f1(E.y)}`);
      trazar(h.trazo, v.dib);
      set(h.punta, 'd', punta(E, -1, 0)); opacidad(h.punta, puntaVis(v.dib));
      escribir(h.sim, v.sim, [v.sim], Tl.x + 8, Tl.y, 30); opacidad(h.sim, aparece(v.dib) * v.sOp);
    });
    delTipo('per').forEach(p => {
      const v = V[p.key], l = V[p.s.lat], h = p.h;
      estado(p, v);
      const E = { x: l.x, y: l.y - G.ry - K.hueco }, Tl = { x: l.x, y: E.y - K.perturb };
      set(h.trazo, 'd', `M${f1(Tl.x)} ${f1(Tl.y)} L${f1(E.x)} ${f1(E.y - K.punta)}`);
      trazar(h.trazo, v.dib);
      set(h.punta, 'd', punta(E, 0, 1)); opacidad(h.punta, puntaVis(v.dib));
      escribir(h.sim, v.sim, [v.sim], Tl.x, Tl.y - 22, 30); opacidad(h.sim, aparece(v.dib) * v.sOp);
    });
    delTipo('lat').forEach(p => {
      const v = V[p.key], h = p.h;
      estado(p, v);
      [h.fondo, h.borde].forEach(e => { set(e, 'cx', f1(v.x)); set(e, 'cy', f1(v.y)); set(e, 'rx', f1(G.rx)); set(e, 'ry', f1(G.ry)); });
      trazar(h.borde, v.dib);
      opacidad(h.fondo, aparece(v.dib));
      escribir(h.nombre, v.nombre, lineasLat(v.nombre), v.x, v.y, K.lineaLat);
      opacidad(h.nombre, aparece(v.dib) * v.nOp);
    });
    delTipo('ind').forEach(p => {
      const v = V[p.key], h = p.h, I = caja(p.key);
      estado(p, v);
      p.g.classList.toggle('ficha', !!v.ficha);
      if (v.ficha !== p.g.hasAttribute('data-interactivo')) { if (v.ficha) p.g.setAttribute('data-interactivo', ''); else p.g.removeAttribute('data-interactivo'); }
      PAPELES.forEach(c => p.g.classList.toggle('tono-' + c, c === v.tono && c !== 'tinta'));
      [h.fondo, h.borde].forEach(e => { set(e, 'x', f1(I.x)); set(e, 'y', f1(I.y)); set(e, 'width', f1(G.wI)); set(e, 'height', f1(I.h)); });
      const wc = G.wI * v.h2;
      set(h.comun, 'x', f1(I.x)); set(h.comun, 'y', f1(I.y)); set(h.comun, 'width', f1(Math.max(0, wc))); set(h.comun, 'height', f1(I.h));
      const xd = f1(I.x + wc), tick = Math.min(14, I.h / 4);
      set(h.division, 'd', `M${xd} ${f1(I.y)} V${f1(I.y + tick)} M${xd} ${f1(I.y + I.h - tick)} V${f1(I.y + I.h)}`);
      trazar(h.borde, v.dib);
      opacidad(h.fondo, aparece(v.dib));
      opacidad(h.comun, aparece(v.dib) * (v.h2 > .001 ? 1 : 0));
      opacidad(h.division, aparece(v.dib) * (v.h2 > .001 && v.h2 < .999 ? 1 : 0));
      const ls = G.lin === 2 ? partir(v.nombre, FUENTE.ind) : [String(v.nombre)];
      escribir(h.nombre, v.nombre, ls, I.x + G.wI / 2, I.cy, K.lineaInd);
      opacidad(h.nombre, aparece(v.dib) * v.nOp);
    });
    /* las cifras: la verdadera sobre el tramo de su carga (columna), la estimada a la derecha del indicador */
    [...delTipo('val'), ...delTipo('est')].forEach(p => {
      const v = V[p.key], h = p.h, papa = P.get(p.s.de), gp = geo[p.s.de];
      estado(p, v);
      let x, y, ancla;
      if (papa.tipo === 'car') {
        if (p.tipo === 'val') { x = gp.E.x - K.punta - 10 - pill; y = gp.E.y - 21 - (pill ? 3 : 0); ancla = 'fin'; }
        else { const I = caja(papa.s.a); x = I.x2 + L.xEst + pill + valW; y = gp.E.y; ancla = 'fin'; }
      } else {
        const est = p.tipo === 'est', hayE = P.has(papa.key + '-e');
        x = gp.lab.x + (gp.ancla === 'fin' ? -pill : pill) + (gp.ancla === 'fin' ? 0 : valW);
        y = gp.lab.y + (hayE ? (est ? 19 : -19) : 0);
        ancla = 'fin';
        if (gp.ancla === 'fin') x = gp.lab.x - pill;
      }
      const txt = typeof v.v === 'number' ? M.fmt(v.v, DEC) : String(v.v);
      escribir(h.cifra, txt, [txt], x, y, 30);
      h.cifra.classList.toggle('inicio', ancla === 'inicio');
      const ver = clamp(v.dib * 1.6, 0, 1);
      opacidad(h.cifra, v.vOp * ver);
      if (h.marca) {
        opacidad(h.marca, ver);
        const w = valW + 2 * pill;
        set(h.marca, 'x', f1(x - valW - pill)); set(h.marca, 'y', f1(y - 18)); set(h.marca, 'width', f1(w)); set(h.marca, 'height', 36);
      }
    });
  }

  /* ---------- 7. transiciones: de una instantánea a otra, con un solo tween ---------- */
  let ultimo = null;          // la última transición puesta en una línea de tiempo (para no encimar dos en la misma)
  function mezclar(a, b, w, s, Dm) {
    if (a === b) return b;
    const o = Object.assign({}, b);
    const emerge = !!a.emerge, entra = !emerge && a.op != null && a.op < .5 && b.op > .5, sale = a.op != null && a.op > .5 && b.op < .5;
    const km = E_MOV(prog(s, 0, Dm));
    if (!entra) NUM.forEach(k => { if (typeof a[k] === 'number' && typeof b[k] === 'number' && a[k] !== b[k]) o[k] = a[k] + (b[k] - a[k]) * km; });
    MITAD.forEach(k => { if (k in b && a[k] !== b[k] && km < .5) o[k] = a[k]; });
    if (emerge) { o.op = E_SAL(prog(s, Dm * .1, Dm * .6)); o.dib = 1; }
    else if (entra) { const k = prog(s, w.a, w.d); o.op = k > 0 ? 1 : 0; o.dib = E_MOV(k); }
    else if (sale) { const k = prog(s, w.a, w.d); o.op = 1 - E_SAL(k); o.dib = a.dib; }
    else if (a.op != null) { o.op = b.op; o.dib = b.dib; }
    const fundir = (ka, kb, kOp) => {
      if (!(ka in b)) return;
      if (a[ka] !== b[ka]) {
        const k = prog(s, 0, .6);
        if (k < .5) { o[ka] = a[ka]; o[kOp] = (a[kOp] ?? 1) * (1 - 2 * k); } else o[kOp] = (b[kOp] ?? 1) * (2 * k - 1);
      } else if (a[kOp] !== b[kOp]) o[kOp] = a[kOp] + (b[kOp] - a[kOp]) * prog(s, Dm * .45, Dm * .55);
    };
    fundir('nombre', 'nombre', 'nOp');
    fundir('sim', 'sim', 'sOp');
    if ('v' in b) {
      const va = entra ? (typeof b.v === 'number' ? 0 : b.v) : a.v;
      if (typeof va === 'number' && typeof b.v === 'number') { if (va !== b.v) o.v = va + (b.v - va) * E_MOV(prog(s, w.c ?? 0, w.cd ?? Dm)); }
      else if (va !== b.v) {
        const k = prog(s, 0, .6);
        if (k < .5) { o.v = va; o.vOp = 1 - 2 * k; } else o.vOp = 2 * k - 1;
      }
    }
    return o;
  }
  const ORDEN_E = { lat: 0, ind: 1, car: 2, rel: 3, uni: 4, per: 5, val: 6, est: 7 };
  function transicion(desde, hasta, tl, at, durM) {
    const Dm = durM || .8;
    const vent = {}, entran = [], salen = [];
    let mueve = false;
    claves.forEach(k => {
      const a = desde[k], b = hasta[k];
      if (a.op < .5 && b.op > .5) entran.push(k);
      else if (a.op > .5 && b.op < .5) salen.push(k);
      if (!mueve && a.op > .5 && NUM.some(p => typeof a[p] === 'number' && a[p] !== b[p])) mueve = true;
    });
    const G0 = desde._, G1 = hasta._;
    if (NUM.some(p => G0[p] !== G1[p])) mueve = true;
    const y = k => { const v = hasta[k]; return v.y ?? v.fila ?? 0; };
    entran.sort((a, b) => ORDEN_E[P.get(a).tipo] - ORDEN_E[P.get(b).tipo] || y(a) - y(b));
    const base = salen.length || mueve ? .3 : 0;
    const sinCifras = entran.filter(k => !/^(val|est)$/.test(P.get(k).tipo));
    const c = sinCifras.length > 1 ? Math.min(MOV.cascada, .6 / (sinCifras.length - 1)) : 0;
    sinCifras.forEach((k, i) => { vent[k] = { a: base + i * c, d: .7 }; });
    let fin = 0;
    entran.filter(k => /^(val|est)$/.test(P.get(k).tipo)).forEach((k, i) => {
      const papa = P.get(k).s.de, va = vent[papa];
      const a0 = va ? va.a + .55 : base + i * Math.min(MOV.cascada, .4 / Math.max(1, entran.length - 1));
      vent[k] = { a: a0, d: .25, c: a0, cd: 1 };
    });
    salen.forEach(k => { const mov = NUM.some(p => typeof desde[k][p] === 'number' && desde[k][p] !== hasta[k][p]); vent[k] = { a: mov ? .3 : 0, d: .45 }; });
    claves.forEach(k => { const w = vent[k]; if (w) fin = Math.max(fin, w.a + w.d, (w.c ?? 0) + (w.cd ?? 0)); });
    const total = Math.max(fin, mueve || claves.some(k => desde[k] !== hasta[k]) ? Dm : .01, .6);
    if (ultimo && ultimo.tl === tl && at < ultimo.fin) at = ultimo.fin;
    ultimo = { tl, fin: at + total };
    const px = { s: 0 };
    const cuadro = () => {
      const s = px.s;
      if (s >= total - 1e-6) vista = copia(hasta);
      else {
        const V = { _: mezclar(G0, G1, {}, s, Dm) };
        V._.hay = G1.hay;
        claves.forEach(k => { V[k] = mezclar(desde[k], hasta[k], vent[k] || { a: 0, d: 0 }, s, Dm); });
        vista = V;
      }
      pintar();
    };
    tl.fromTo(px, { s: 0 }, { s: total, duration: total, ease: 'none', immediateRender: false, onUpdate: cuadro, onComplete: cuadro }, at);
    return tl;
  }

  /* ---------- 8. ensayo: los estados uno tras otro (avisos y medidas, sin animar) ---------- */
  let E0 = base();
  (() => {
    /* primera pasada: quién tiene cargas a la vista en cada estado; con eso, la anticipación */
    const vis = [], anotar = E => vis.push(Object.fromEntries(inds.map(d => [d.id, dueñoVisible(E, d.id)])));
    let E = copia(E0);
    anotar(E);
    estados.forEach((e, i) => { aplicar(E, e, [], i); anotar(E); });
    ANT = vis.map((_, i) => Object.fromEntries(inds.map(d => {
      for (let j = i + 1; j < vis.length; j++) if (vis[j][d.id]) return [d.id, vis[j][d.id]];
      for (let j = i - 1; j >= 0; j--) if (vis[j][d.id]) return [d.id, vis[j][d.id]];
      return [d.id, null];
    })));
    E0 = base();
    /* segunda pasada: los avisos de medidas */
    E = copia(E0);
    estados.forEach((e, i) => { aplicar(E, e, [], i); if (E._.w > ANCHO + .5) avisar(`#${fid}, estado ${i + 1}${e.en ? ' (' + e.en + ')' : ''}: ${Math.round(E._.w)} px de ancho, más que los ${ANCHO} de data-ancho; acortar los nombres o dar más ancho`); });
    if (E0._.w > ANCHO + .5) avisar(`#${fid}: al entrar mide ${Math.round(E0._.w)} px de ancho, más que los ${ANCHO} de data-ancho`);
  })();
  /* los momentos de los estados: data-pasos-en (lo lee motor.js al planear la secuencia) */
  if (!fig.hasAttribute('data-pasos-en') && estados.length && estados.every(e => e.en != null)) fig.setAttribute('data-pasos-en', estados.map(e => e.en).join(' '));

  /* ---------- 9. en vivo (fichas): lo hecho a mano, fuera de la línea de tiempo ----------
     Lo que se hace a mano cambia el plan, pero antes guarda el plan programado. El estado siguiente (un paso)
     parte de lo que se ve y aplica sus operaciones sobre el programado; volverMano() vuelve animado al programado
     (interaccion.js lo llama al cambiar de paso); reset() (reconstruir) lo borra. */
  const vivos = [];
  let planIdx = -1;          // el último estado aplicado (para la anticipación de lo que se hace en vivo)
  let programado = null;           // el plan programado, mientras haya algo hecho a mano
  const pararVivos = (terminar = false) => vivos.splice(0).forEach(t => { if (terminar) t.progress(1); t.kill(); });
  const tocar = () => { if (!programado) programado = copia(plan); };
  /* de lo que se ve al plan cambiado, animado (o al instante, si la figura no está a la vista) */
  function animarPlan(cambio, dur, animar) {
    pararVivos();
    const desde = copia(vista);
    if (cambio) cambio(plan);
    const hasta = copia(plan);
    if (!animar || M.instantaneo || M.lectura) { vista = hasta; pintar(); return; }
    const tl = gsap.timeline();
    transicion(desde, hasta, tl, 0, dur);
    vivos.push(tl);
  }
  /* las cargas que llegan a un indicador: solo la de la latente «lat» (o ninguna), sin cifra */
  function conectarA(E, id, lat) {
    lats.forEach(l => {
      const k = `${l.id}-${id}`;
      if (!P.has(k)) return;
      if (l.id === lat) { ver(E, k, true); colgantes(k).forEach(x => ver(E, x, false)); }
      else [k, ...colgantes(k)].forEach(x => ver(E, x, false));
    });
  }
  /* a mano, las latentes no se mueven al ganar o perder flechas */
  const calcularQuietas = E => { const ys = lats.map(l => E[l.id].y); calcular(E, planIdx); lats.forEach((l, i) => { E[l.id].y = ys[i]; }); };

  /* ---------- 10. el controlador (Motor.componente) ---------- */
  const c = {
    reset() {
      pararVivos();
      programado = null;
      ultimo = null;
      planIdx = -1;
      plan = copia(E0);
      vista = copia(E0);
      claves.forEach(k => { vista[k].op = 0; vista[k].dib = 0; });
      pintar();
    },
    entrada(tl, at) {
      const desde = copia(vista);
      transicion(desde, copia(plan), tl, at, .8);
    },
    pasos: () => estados.map((e, i) => ({
      paso: e.paso != null && /^\d+$/.test(String(e.paso)) ? +e.paso : null,
      entrar: (tl, at) => c.estado(e, tl, at, i)
    })),
    /* API */
    estado(o, tl, at = 0, idx) {
      let desde = copia(plan);
      const aj = [];
      /* lo hecho a mano se descarta: el estado parte de lo que se ve y se aplica sobre el plan programado */
      if (programado || vivos.length) { pararVivos(); desde = copia(vista); if (programado) { plan = programado; programado = null; } }
      aplicar(plan, o || {}, aj, idx);
      if (idx != null) planIdx = idx;
      aj.forEach(f => f(desde));
      if (!tl) { vista = copia(plan); pintar(); return; }
      transicion(desde, copia(plan), tl, at, o && o.dur);
      return tl;
    },
    parte: k => (P.get(k) || {}).g || null,
    plan: () => copia(plan),
    punto(cx, cy) { const p = new DOMPoint(cx, cy).matrixTransform(svg.getScreenCTM().inverse()); return { x: p.x, y: p.y }; },
    latenteEn(x, y) {
      const G = plan._;
      const l = lats.find(l => plan[l.id].op > .5 && ((x - plan[l.id].x) / (G.rx + 20)) ** 2 + ((y - plan[l.id].y) / (G.ry + 20)) ** 2 <= 1);
      return l ? l.id : null;
    },
    esFicha: id => !!(esInd(id) && plan[id].ficha && plan[id].op > .5),
    /* el centro de un indicador en el SVG, donde se ve ahora */
    centro(id) { const v = vista[id], G = vista._; return { x: L.xInd + v.dx + G.wI / 2, y: v.y + v.dy }; },
    arrastrar(id, x, y) {
      if (!esInd(id)) return avisar(`arrastrar: «${id}» no es un indicador`);
      pararVivos(true);
      tocar();
      plan[id].dx = x - (L.xInd + plan._.wI / 2); plan[id].dy = y - plan[id].y;
      vista = copia(plan); pintar();
    },
    /* soltar una ficha: vuelve a su fila y queda conectada a «lat» (sin cifra) o, con null, a ninguna */
    soltar(id, lat, animar = true) {
      if (!esInd(id)) return avisar(`soltar: «${id}» no es un indicador`);
      if (lat != null && !esLat(lat)) return avisar(`soltar: «${lat}» no es una latente`);
      tocar();
      animarPlan(E => { E[id].dx = 0; E[id].dy = 0; conectarA(E, id, lat || null); calcularQuietas(E); }, .6, animar);
    },
    /* «Ver propuesta» a mano: lo mismo que el estado { propuesta: true } */
    propuesta(animar = true) { tocar(); animarPlan(E => { colocarPropuesta(E); calcular(E, planIdx); }, .9, animar); },
    /* deshacer lo hecho a mano: de vuelta al plan programado (devuelve false si no había nada) */
    volverMano(animar = true) {
      if (!programado) return false;
      pararVivos();
      const desde = copia(vista);
      plan = programado; programado = null;
      if (!animar || M.instantaneo || M.lectura) { vista = copia(plan); pintar(); return true; }
      const tl = gsap.timeline();
      transicion(desde, copia(plan), tl, 0, .6);
      vivos.push(tl);
      return true;
    },
    aMano: () => !!programado,
    devolver(id, animar = true) { if (!esInd(id)) return; tocar(); animarPlan(E => { E[id].dx = 0; E[id].dy = 0; }, .45, animar); },
    enlazar(l, id, animar = true) {
      const k = `${l}-${id}`;
      if (!P.has(k)) return avisar(`enlazar: no hay carga ${k}`);
      tocar(); animarPlan(E => { ver(E, k, true); calcularQuietas(E); }, .6, animar);
    },
    desenlazar(l, id, animar = true) {
      const k = `${l}-${id}`;
      if (!P.has(k)) return;
      tocar(); animarPlan(E => { [k, ...colgantes(k)].forEach(x => ver(E, x, false)); calcularQuietas(E); }, .45, animar);
    },
    medidas: () => Object.assign({}, L, { alto: ALTO, ancho: ANCHO, rxMax })
  };
  c.reset();
  return c;
}

M.componente('.senderos', fig => (fig instanceof SVGElement ? null : crear(fig)));
/* Motor.senderos('#sd') o Motor.senderos(elemento): el controlador del diagrama */
M.senderos = x => {
  const e = typeof x === 'string' ? document.querySelector(x) : x;
  return e && M.controlador ? M.controlador(e) || null : null;
};
/* datos desde JavaScript, antes del arranque: Motor.senderos.datos('sd', { latentes, … }) */
M.senderos.datos = (id, spec) => { DATOS[id] = spec; };
})();
