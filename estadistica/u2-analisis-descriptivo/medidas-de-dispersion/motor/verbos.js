/* verbos.js: los 15 verbos del léxico (STYLE.md §5, SISTEMA.md §3) hechos animación.
   Se carga después de objetos.js:  gsap → motor.js → objetos.js → verbos.js → (la clase)

   Cada verbo es   Motor.verbos.<nombre>(nodo, tl, at = 0, op)
   - nodo  el elemento que declara el verbo. Con data-de="selector", los actores son esos elementos (se buscan en el
           .escenario, la .diapositiva y la .secuencia más cercanos, en ese orden) y el nodo es solo la marca del paso;
           sin data-de, el actor es el propio nodo. op.actores (un arreglo, lo pasa el enganche de motor.js) manda sobre data-de.
   - tl,at la línea de tiempo del paso y el momento (en s) dentro de ella. El verbo solo agrega tweens ahí (sin timelines
           propios ni setTimeout), con valores absolutos, y deja el estado final: progress(1) reconstruye.
   - op    las opciones: los data-* del nodo; un objeto en op manda sobre ellos (en JavaScript, { de: '.x', hacia: '#y' }).
   Las medidas salen de la figura en el momento en que se arma el paso (las de los pasos anteriores ya están hechas).

   Motor.verbos.reiniciar(raiz)  devuelve a su estado original todo lo que un verbo tocó dentro de raiz (posición,
           tamaño, forma, color, nivel, trazo, texto, visibilidad), borra lo que los verbos crearon (cruces, flechas,
           recintos, notas, tramos) y deja ocultos los actores que entran con un verbo declarado (data-verbo) en raiz.
           motor.js lo llama antes de cada entrada y de cada reconstrucción (con la diapositiva o la section.secuencia).
   Motor.verbos.pasos(nodo)       cuántos clics ocupa el verbo del nodo (MULTIPLICAR con varios lotes: uno por lote).

   Canales (para no chocar con el motor): las entradas del motor usan opacity; los verbos atenúan y desaparecen con las
   clases v-atenuado y v-fuera (filter: opacity(), como el escenario), cambian el color con las clases v-principal,
   v-secundario, v-tinta y v-tenue, y mueven con x/y de GSAP. Todo con la paleta en CSS (verbos.css): sirve en modo oscuro.
   Lo que entra con un verbo empieza oculto (visibility): con data-verbo lo hace reiniciar(); en JavaScript, la clase
   «entra» en el actor. En la lectura (PDF y celular) nada queda atenuado.

   Opciones comunes:  data-de (actores) · data-dur (s; por defecto la del léxico, de 0,6 a 1,0) ·
                      data-color="principal|secundario|tinta|tenue" (lo que el verbo dibuja; o la clase del nodo)

   APARECER     los actores se dibujan (trazos) o suben y aparecen (texto, HTML), en cascada. Entran ocultos.
                data-cascada (s entre actores).      <g data-paso data-verbo="aparecer">…</g>
   SEÑALAR      los actores toman el principal (data-color) y lo demás baja al 60 %; nota señalada opcional (recinto +
                conector + texto); las notas anteriores de la figura se apagan. Lo demás: data-entre="selector" o, si no,
                los hermanos de los actores (sin títulos ni bajadas). data-nota="texto", data-lado="arriba|abajo|izquierda|
                derecha", data-recinto="circulo", data-atenuar="no", data-como="soltar" (devuelve todo: color, nivel, notas).
                <i data-paso data-verbo="señalar" data-de="#c-070" data-entre=".celda" data-nota="la más alta" data-lado="derecha"></i>
   NEGAR        una cruz o un tachado recto, de 6 px, que se dibuja en el principal sobre cada actor, y el actor baja al
                60 %. data-como="tachar|cruz" (por defecto tachar en texto, cruz en lo demás; un renglón tachado por línea),
                data-atenuar="no".      <i data-paso data-verbo="negar" data-de="#frase" data-como="tachar"></i>
   UNIR         los actores se desplazan hasta tocarse y comparten borde. Con data-hacia="#b", van hasta b (que no se
                mueve), cada uno por su lado; sin él, se juntan en el centro. data-eje="x|y" (por defecto el de mayor
                distancia), data-hueco (0), data-alinear="no" (por defecto centran el otro eje).
                <i data-paso data-verbo="unir" data-de="#grupo-a, #grupo-b"></i>
   SEPARAR      las partes (data-de con dos o más, o un grupo con dos o más hijos) se alejan desde su centro y entre
                ellas se dibuja una línea. data-eje="x|y", data-distancia (80, lo que se abre cada hueco), data-linea="no".
                <i data-paso data-verbo="separar" data-de="#comun, #unica"></i>
   CONVERGER    los actores viajan a un punto, desaparecen al llegar y ahí aparece el resultado. data-hacia="#id" (su
                centro) o "x y" (coordenadas de la figura); data-resultado="#id" (lo que aparece; por defecto, el de
                data-hacia; "ninguno" para nada); data-quedan="si" (quedan al 60 % en vez de desaparecer). El resultado entra oculto.
                <i data-paso data-verbo="converger" data-de=".puntaje" data-hacia="#media"></i>
   CONECTAR     una flecha que se dibuja de A a B, con rótulo. Con data-desde="#a" y data-hacia="#b" la crea el verbo,
                del borde de A al de B (rectángulo o elipse); el nodo, si es un <path> vacío, le da su estilo (principal,
                grueso; sin la clase flecha). data-rotulo, data-lado (del rótulo), data-curva (0,2 = curva hacia arriba),
                data-puntas="2". Sin desde ni hacia, dibuja las flechas que ya están (el nodo o data-de), que entran ocultas.
                <path data-paso data-verbo="conectar" data-desde="#F" data-hacia="#x1" data-rotulo="0,72"/>
   CONTENER     un recinto que se dibuja alrededor de los actores, con rótulo. data-rotulo, data-como="rect|elipse",
                data-margen (24), data-relleno (tinte detrás, solo en SVG). Sin data-de, el nodo es el recinto y se dibuja.
                <i data-paso data-verbo="contener" data-de=".verbal" data-rotulo="Verbal"></i>
   COMPARAR     dos actores con escala común y la diferencia rotulada: una guía punteada al nivel del menor y un tramo
                de 6 px con topes hasta el mayor. data-eje="y|x" (alturas o largos; por defecto el de mayor diferencia),
                data-como="alinear|superponer|quietos" (alinear lleva las bases a la misma línea; superponer pone el
                segundo sobre el primero), data-rotulo="1,7 puntos".
                <i data-paso data-verbo="comparar" data-de="#barra-t, #barra-c" data-rotulo="1,7"></i>
   ESCALAR      una magnitud crece o se encoge a data-a. Un texto con número cuenta hasta él; un rect cambia su largo
                (data-eje, data-ancla="inicio|fin|centro": inicio es abajo o a la izquierda); una línea, su largo desde
                (x1, y1); un círculo, su radio; lo demás se escala por el factor data-a. Varios actores: "320; 0,8", uno por actor.
                <i data-paso data-verbo="escalar" data-de="#tramo, #cifra-r" data-a="1120; 0,80"></i>
   ORDENAR      los actores se reubican en fila por su data-valor (o el número de su texto, o su posición). Con
                data-hacia="#fila" se reparten a lo largo de esa caja (un rect.molde sirve de guía); con "x y" la fila
                empieza ahí; sin él, se apilan en fila en su centro. data-eje="x|y", data-orden="desc", data-hueco (16).
                <i data-paso data-verbo="ordenar" data-de=".ficha" data-hacia="#fila"></i>
   TRANSFORMAR  el mismo objeto cambia de forma o de papel. data-hacia=".molde": cada actor toma la forma de su molde
                (path → path interpolando el trazo; rect, circle, ellipse o line → sus atributos; si no, su caja) y su
                papel (la clase principal o secundario del molde). data-a="M…" (un trazo nuevo) o "cx=300 r=40"
                (atributos). data-papel="principal|secundario|tinta|tenue". data-puntas="2" (la flecha toma dos puntas).
                <i data-paso data-verbo="transformar" data-de=".punto" data-hacia=".barra-molde"></i>
   MULTIPLICAR  las copias (data-de, en orden) entran por lotes acumulados: data-lote="1 10 100 1000". Un lote por clic:
                el enganche llama una vez por lote con op.clic = 1, 2, …, o se escribe un marcador por lote con un solo
                número (data-lote="100": hasta 100). Sin clic y con varios lotes, todos en el mismo paso. data-cifra="#n"
                cuenta las copias. Las copias entran ocultas.
                <i data-paso data-verbo="multiplicar" data-de=".muestra" data-lote="10" data-cifra="#n"></i>
   SOPORTAR     bloques que se apilan: los actores, de la base a la cima, caen en su lugar uno sobre otro y el último (lo
                soportado) llega desde más arriba. Entran ocultos. data-como="apilar": los bloques ya visibles se mueven a
                apilarse sobre el primero (el que no se mueve), centrados; data-hueco (0).
                <i data-paso data-verbo="soportar" data-de="#base, #conf, #validez"></i>
   SOSTENER     no anima: el paso existe para hablar sobre lo que está.      <i data-paso data-verbo="sostener"></i>
*/
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap || !M.anim) return;
const A = M.anim, MOV = M.mov;
const V = M.verbos = M.verbos || {};

/* ======================= utilidades ======================= */
const HOJAS = 'rect, path, line, circle, ellipse, polyline, polygon, text';
const PAPELES = ['principal', 'secundario', 'tinta', 'tenue'];
/* duraciones del léxico (lexico_visual.json), dentro de 0,6 a 1,0 s */
const DUR = { aparecer: .8, 'señalar': .6, negar: .6, unir: .8, separar: .8, converger: 1, conectar: .8, contener: .8,
  comparar: .8, escalar: .6, ordenar: 1, transformar: .8, multiplicar: 1, soportar: 1 };
const PH = 24, PW = 11;            // la punta de flecha de Motor.flecha: largo y media base
const num = (v, def) => {
  if (v == null || v === '') return def;
  const n = M.numero(String(v).trim());
  return Number.isFinite(n) ? n : def;
};
const esSVG = e => e instanceof SVGElement && !!e.ownerSVGElement;      // dentro de un <svg> (no el <svg> mismo)
const esCoord = s => typeof s === 'string' && /^\s*[−-]?\d+(?:[.,]\d+)?\s+[−-]?\d+(?:[.,]\d+)?\s*$/.test(s);
const coord = s => { const [x, y] = s.trim().split(/\s+/).map(M.numero); return { x, y }; };
const dur = (o, v) => { const d = num(o.dur, 0); return d > 0 ? d : DUR[v]; };
const colorDe = (n, o, def) => {
  const c = o.color || (n && n.classList && PAPELES.find(p => n.classList.contains(p)));
  return PAPELES.includes(c) ? c : def;
};
const describir = n => n && n.tagName ? `<${n.tagName.toLowerCase()}${n.id ? '#' + n.id : ''}>` : '(sin nodo)';
const NUMERO = () => M.idioma === 'en' ? /[−-]?\d+(?:\.\d+)?/g : /[−-]?\d+(?:,\d+)?/g;
const numeroDe = t => { const m = String(t || '').match(NUMERO()); return m ? M.numero(m[0]) : null; };

/* avisos de autoría: una vez cada uno. Van por console.error para que ?prueba (clase.py revisar) los muestre */
const avisados = new Set();
function avisar(s) { if (avisados.has(s)) return; avisados.add(s); console.error('Motor.verbos: ' + s); }

/* ---------- opciones y actores ---------- */
const DEL_MOTOR = new Set(['paso', 'verbo', 'en', 'sale', 'saleEn', 'focoEn', 'claseEn', 'pasosEn', 'mPasos', 'mInterno', 'mHoja', 'mSolo', 'vCreado']);
function opciones(nodo, op) {
  const o = {};
  if (nodo && nodo.dataset) for (const k in nodo.dataset) if (!DEL_MOTOR.has(k)) o[k] = nodo.dataset[k];
  if (op && typeof op === 'object') Object.assign(o, op);
  return o;
}
function buscar(nodo, sel) {
  if (!sel) return [];
  if (sel instanceof Element) return [sel];
  if (typeof sel !== 'string') return [...sel].filter(e => e instanceof Element);
  const c = s => nodo && nodo.closest ? nodo.closest(s) : null;
  for (const z of [c('.escenario'), c('.diapositiva'), c('.secuencia'), document]) {
    if (!z) continue;
    let r;
    try { r = [...z.querySelectorAll(sel)]; } catch (e) { avisar(`selector inválido «${sel}» (${describir(nodo)})`); return []; }
    if (r.length) return r;
  }
  return [];
}
function actores(nodo, o) {
  if (Array.isArray(o.actores)) return o.actores.filter(Boolean);
  if (o.de) {
    const r = buscar(nodo, o.de);
    if (!r.length) avisar(`data-de="${o.de}" no encuentra actores (${describir(nodo)})`);
    return r;
  }
  return nodo ? [nodo] : [];
}
/* el elemento y la punta (o las dos puntas) de su flecha, si la tiene */
const conPuntas = e => [e, e && e._m && e._m.punta, e && e._v2].filter(Boolean);

/* ---------- registro: lo que los verbos tocan, para volver al estado original ---------- */
const registro = new Map();      // elemento → { estilo, attr, clases, tf, textos, … }
const creados = new Set();       // lo que los verbos crearon (se borra al reiniciar)
function reg(e) {
  let r = registro.get(e);
  if (!r) registro.set(e, r = { estilo: {}, attr: {}, clases: new Set(), tf: null, textos: new Map() });
  return r;
}
function guardarEstilo(e, ...ps) { const r = reg(e); ps.forEach(p => { if (!(p in r.estilo)) r.estilo[p] = e.style.getPropertyValue(p); }); }
function guardarAttr(e, ...ns) { const r = reg(e); ns.forEach(n => { if (!(n in r.attr)) r.attr[n] = e.getAttribute(n); }); }
function guardarTf(e) {
  const r = reg(e);
  if (r.tf) return;
  const g = p => gsap.getProperty(e, p);
  r.tf = { x: g('x'), y: g('y'), rotation: g('rotation'), scaleX: g('scaleX'), scaleY: g('scaleY'), skewX: g('skewX') };
  if (e instanceof SVGElement) guardarAttr(e, 'transform', 'data-svg-origin');
  else guardarEstilo(e, 'transform', 'transform-origin', 'translate', 'rotate', 'scale');
}
function agregarClase(e, c) { if (!e.classList.contains(c)) { reg(e).clases.add(c); e.classList.add(c); } }
function quitarClase(e, c) { const r = registro.get(e); if (r && r.clases.has(c)) e.classList.remove(c); }
function restaurar(e, r) {
  if (r.tf) gsap.set(e, r.tf);
  r.clases.forEach(c => e.classList.remove(c));
  for (const n in r.attr) { if (r.attr[n] == null) e.removeAttribute(n); else e.setAttribute(n, r.attr[n]); }
  for (const p in r.estilo) { if (r.estilo[p]) e.style.setProperty(p, r.estilo[p]); else e.style.removeProperty(p); }
  r.textos.forEach((t, nodo) => { nodo.textContent = t; });
  if (r.largo != null && e._m) e._m.largo = r.largo;
  if (r.v2) delete e._v2;
}
/* lo creado se escribe con una décima: la misma figura da el mismo DOM al ir y al volver */
const decima = v => typeof v === 'number' ? +v.toFixed(1) : typeof v === 'string' && /\d\.\d{2}/.test(v) ? v.replace(/-?\d+\.\d+/g, m => String(+(+m).toFixed(1))) : v;
function crear(padre, tag, attrs, antes) {
  const a = {};
  for (const k in (attrs || {})) a[k] = decima(attrs[k]);
  const e = M.svg(tag, a);
  e.setAttribute('data-v-creado', '');
  if (antes) padre.insertBefore(e, antes); else padre.appendChild(e);
  creados.add(e);
  return e;
}

/* ---------- reiniciar ---------- */
function reiniciar(raiz) {
  raiz = raiz || document;
  const dentro = e => !e.isConnected || raiz === document || raiz.contains(e);
  creados.forEach(e => { if (dentro(e)) { e.remove(); creados.delete(e); } });
  registro.forEach((r, e) => {
    if (!e.isConnected) { registro.delete(e); return; }
    if (dentro(e)) { restaurar(e, r); registro.delete(e); }
  });
  /* lo que entra con un verbo declarado empieza oculto (los actores de data-de; el nodo lo oculta también el motor) */
  const marcas = raiz.querySelectorAll ? [...raiz.querySelectorAll('[data-verbo]')] : [];
  if (raiz.matches && raiz.matches('[data-verbo]')) marcas.unshift(raiz);
  marcas.forEach(n => {
    const def = DEF[nombre(n.dataset.verbo)];
    if (!def || !def.entrantes) return;
    let es = [];
    try { es = def.entrantes(n, opciones(n)); } catch (e) { es = []; }
    es.forEach(ocultarEntrante);
  });
}
function ocultarEntrante(e) { conPuntas(e).forEach(x => { x.style.visibility = 'hidden'; }); }

/* ======================= geometría: el marco de cada verbo =======================
   Las cajas se miden en el marco común de los actores: las unidades del <svg> si todos están en el mismo; si no, los px
   de la diapositiva (o del escenario), con una capa SVG sin tamaño para dibujar encima de lo HTML. */
const contenedor = e => (e && e.closest && e.closest('.escenario, .diapositiva')) || document.getElementById('lienzo') || document.body;
const escalaDe = r => { const w = r.offsetWidth; return w ? r.getBoundingClientRect().width / w : 1; };
const matriz = m => new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f]);
const caja = (x, y, x2, y2) => ({ x, y, x2, y2, w: x2 - x, h: y2 - y, cx: (x + x2) / 2, cy: (y + y2) / 2 });
const union = cs => caja(Math.min(...cs.map(c => c.x)), Math.min(...cs.map(c => c.y)), Math.max(...cs.map(c => c.x2)), Math.max(...cs.map(c => c.y2)));
const corrida = (c, dx, dy) => caja(c.x + dx, c.y + dy, c.x2 + dx, c.y2 + dy);
const rango = (cs, k) => cs.length ? Math.max(...cs.map(c => c[k])) - Math.min(...cs.map(c => c[k])) : 0;
function rect4(m, x, y, w, h) {
  const ps = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => new DOMPoint(a, b).matrixTransform(m));
  const xs = ps.map(p => p.x), ys = ps.map(p => p.y);
  return caja(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
}
function cajaEn(e, Finv) {
  if (esSVG(e) && e.getBBox) {
    let b = null;
    try { b = e.getBBox(); } catch (_) { b = null; }
    const ctm = e.getScreenCTM();
    if (b && ctm) return rect4(Finv.multiply(matriz(ctm)), b.x, b.y, b.width, b.height);
  }
  const r = e.getBoundingClientRect();
  return rect4(Finv, r.left, r.top, r.width, r.height);
}
function capaHTML(ref) {
  let c = [...ref.children].find(x => x.matches('svg.v-capa'));
  if (!c) {
    c = M.svg('svg', { class: 'v-capa', 'aria-hidden': 'true', 'data-v-creado': '' });
    ref.appendChild(c);
    creados.add(c);
  }
  return c;
}
function marco(els, nodo) {
  els = els.filter(Boolean);
  const svgs = new Set(els.map(e => esSVG(e) ? e.ownerSVGElement : null));
  const svg = svgs.size === 1 ? [...svgs][0] : null;
  const f = {};
  if (svg) {
    f.capa = f.hay = () => svg;
    f.F = () => matriz(svg.getScreenCTM());
    /* en un SVG, lo que dibujan los verbos va en unidades de la figura (como sus trazos y textos): no depende de la
       escala en pantalla, que la cámara del escenario cambia; así ir y volver dan lo mismo */
    f.k = () => 1;
  } else {
    const ref = contenedor(els[0] || nodo);
    let capa = null;
    f.capa = () => capa || (capa = capaHTML(ref));
    f.hay = () => capa || [...ref.children].find(x => x.matches('svg.v-capa')) || null;
    f.F = () => { const o = (capa || ref).getBoundingClientRect(), s = escalaDe(ref); return new DOMMatrix([s, 0, 0, s, o.left, o.top]); };
    f.k = () => 1;
  }
  f.caja = e => cajaEn(e, f.F().inverse());
  return f;
}
/* x, y de GSAP (absolutos) para llevar e (dx, dy) en unidades del marco: del marco a la pantalla y de ahí al espacio
   de su padre, que es donde viven las x, y de GSAP */
function destino(e, dx, dy, F) {
  const x0 = gsap.getProperty(e, 'x'), y0 = gsap.getProperty(e, 'y');
  const sx = F.a * dx + F.c * dy, sy = F.b * dx + F.d * dy;
  let P;
  if (esSVG(e)) P = matriz(e.parentNode.getScreenCTM()).inverse();
  else { const s = escalaDe(contenedor(e)); P = new DOMMatrix([1 / s, 0, 0, 1 / s, 0, 0]); }
  return { x: x0 + P.a * sx + P.c * sy, y: y0 + P.b * sx + P.d * sy };
}
function mover(e, dx, dy, f, tl, at, d, ease) {
  if (Math.abs(dx) < .01 && Math.abs(dy) < .01) return;
  const F = f.F();
  conPuntas(e).forEach(x => {
    guardarTf(x);
    const p = destino(x, dx, dy, F);
    tl.to(x, { x: p.x, y: p.y, duration: d, ease: ease || MOV.cambio }, at);
  });
}

/* ======================= piezas que comparten los verbos ======================= */
/* nivel: normal, atenuado (60 %) o fuera (0), con clases (filter: opacity(), transición en verbos.css) */
function nivel(e, v, tl, at) {
  conPuntas(e).forEach(x => {
    agregarClase(x, 'v-n');
    tl.call(() => {
      quitarClase(x, 'v-atenuado'); quitarClase(x, 'v-fuera');
      if (v !== 'normal') agregarClase(x, 'v-' + v);
    }, null, at);
  });
}
/* papel: el color de las hojas (trazo, relleno o texto), con clases v-principal… y transición en verbos.css */
function hojasColor(e) {
  if (!(e instanceof SVGElement)) return [e];
  const hs = e.matches(HOJAS) ? [e] : [...e.querySelectorAll(HOJAS)];
  return [...new Set(hs.flatMap(conPuntas))].filter(h => !creados.has(h));
}
function prepararColor(h) {
  const r = reg(h);
  if (r.color) return;
  r.color = true;
  if (!(h instanceof SVGElement)) return agregarClase(h, 'v-tx');
  if (h.tagName === 'text' || h.classList.contains('punta')) return agregarClase(h, 'v-fi');
  const s = getComputedStyle(h);
  if (s.stroke && s.stroke !== 'none') agregarClase(h, 'v-st');
  if (s.fill && s.fill !== 'none') agregarClase(h, 'v-fi');
}
/* el color cambia con una tween en línea (sin transición CSS, que chocaría con ella) y, al terminar, queda la clase
   (que sigue a la paleta, también en modo oscuro) y se borra lo puesto en línea: ir y volver dejan el mismo DOM */
const propsColor = h => !(h instanceof SVGElement) ? ['color']
  : ['stroke', 'fill'].filter(p => h.classList.contains(p === 'stroke' ? 'v-st' : 'v-fi'));
const papelActual = h => PAPELES.find(p => h.classList.contains('v-' + p)) || null;
function colorCon(h, papel, props) {
  const antes = papelActual(h);
  if (antes) h.classList.remove('v-' + antes);
  if (papel) h.classList.add('v-' + papel);
  const s = getComputedStyle(h), out = {};
  props.forEach(p => { out[p] = s.getPropertyValue(p); });
  if (papel) h.classList.remove('v-' + papel);
  if (antes) h.classList.add('v-' + antes);
  return out;
}
function cambiarPapel(e, papel, tl, at, d) {
  if (papel && !PAPELES.includes(papel)) return avisar(`papel desconocido «${papel}» (principal, secundario, tinta o tenue)`);
  d = d == null ? .5 : d;
  hojasColor(e).forEach(h => {
    if (!papel && !papelActual(h)) return;          // ya tiene su color original
    prepararColor(h);
    const props = propsColor(h);
    if (!props.length) return;
    guardarEstilo(h, ...props);
    const r = reg(h), desde = {}, s = getComputedStyle(h);
    props.forEach(p => { desde[p] = s.getPropertyValue(p); });
    const hasta = colorCon(h, papel, props);
    if (props.some(p => desde[p] !== hasta[p])) tl.fromTo(h, desde, Object.assign({}, hasta, { duration: d, ease: MOV.cambio, immediateRender: false }), at);
    tl.call(() => {
      props.forEach(p => { if (r.estilo[p]) h.style.setProperty(p, r.estilo[p]); else h.style.removeProperty(p); });
      PAPELES.forEach(p => quitarClase(h, 'v-' + p));
      if (papel) agregarClase(h, 'v-' + papel);
    }, null, at + d);
  });
}
const ponerPapel = (e, papel, tl, at) => cambiarPapel(e, papel, tl, at);
const quitarPapel = (e, tl, at) => cambiarPapel(e, null, tl, at);
/* entrar: visible en «at»; los trazos se dibujan y lo demás aparece (SVG), o sube 20 px y aparece (HTML) */
function mostrarEl(e, tl, at) { conPuntas(e).forEach(x => { guardarEstilo(x, 'visibility'); tl.set(x, { visibility: 'visible' }, at); }); }
/* 3 dic: las tweens de este clic que mueven a los actores (o a algo dentro de ellos) y que siguen después de at: dónde
   terminan y cómo medir a los actores ya en su final (se llevan esas tweens a su fin, se mide y se devuelven). */
function alTerminar(tl, els, at) {
  const nada = { fin: at, medir: f => f() };
  if (!tl || typeof tl.getTweensOf !== 'function') return nada;
  const objetivos = [...new Set(els.flatMap(e => [e, ...e.querySelectorAll('*')]))];
  const tws = tl.getTweensOf(objetivos).filter(t => t.parent === tl && t.startTime() + t.duration() > at + 1e-6)
    .sort((p, q) => p.startTime() - q.startTime());
  if (!tws.length) return nada;
  const fin = Math.max(...tws.map(t => t.startTime() + t.duration()));
  return { fin, medir: f => {
    const antes = tws.map(t => t.progress());
    tws.forEach(t => t.progress(1, true));
    try { return f(); } finally { for (let i = tws.length - 1; i >= 0; i--) tws[i].progress(antes[i], true); }
  } };
}
function aparecerEl(e, tl, at, d) {
  d = d || .8;
  mostrarEl(e, tl, at);
  if (e instanceof SVGElement) {
    const hs = A.hojas(e);
    if (!hs.length) { guardarEstilo(e, 'opacity'); tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.out' }, at); return; }
    const c = hs.length > 1 ? Math.min(.1, Math.max(0, d - .6) / (hs.length - 1)) : 0;
    /* el enganche deja el nodo visible en «at»: cada hoja vuelve a su estado de partida ahí, y entra en su turno */
    hs.forEach((h, k) => {
      const t = at + k * c;
      if (A.esTrazo(h)) {
        guardarEstilo(h, 'stroke-dasharray', 'stroke-dashoffset');
        conPuntas(h).slice(1).forEach(p => { guardarEstilo(p, 'opacity'); tl.set(p, { opacity: 0 }, at); });
        tl.set(h, { strokeDashoffset: A.largo(h) }, at);           // antes que la tween: con progress(1) gana la última
        dibujar(h, tl, t, Math.min(.7, d));
      } else {
        guardarEstilo(h, 'opacity');
        tl.set(h, { opacity: 0 }, at);
        tl.fromTo(h, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.out' }, t + .15);
      }
    });
  } else {
    guardarEstilo(e, 'opacity'); guardarTf(e);
    const y = gsap.getProperty(e, 'y');
    tl.fromTo(e, { y: y + 20, opacity: 0 }, { y, opacity: 1, duration: Math.min(MOV.duracion, d), ease: MOV.entrada }, at);
  }
}
/* un trazo que se dibuja; con dos puntas (e._v2), el trazo crece entre las dos */
function dibujar(p, tl, at, d) {
  if (!p._v2) return A.dibujar(p, tl, at, d);
  const T = p.getTotalLength(), g = PH - 2, L = Math.max(0, T - 2 * g);
  tl.fromTo(p, { strokeDasharray: `0 ${g} 0 ${T + 1}`, strokeDashoffset: 0 }, { strokeDasharray: `0 ${g} ${L} ${T + 1}`, duration: d, ease: MOV.cambio }, at);
  tl.fromTo(p._v2, { opacity: 0 }, { opacity: 1, duration: .2 }, at);
  tl.fromTo(p._m.punta, { opacity: 0 }, { opacity: 1, duration: .2 }, at + d - .1);
  return tl;
}
const desvanecer = (e, tl, at, d) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: d || .35, ease: 'power1.out' }, at);
function trazo(padre, d, clases) { return crear(padre, 'path', { d, class: ('v-dib ' + (clases || '')).trim() }); }
function rotulo(padre, x, y, texto, clases, k) {
  const t = crear(padre, 'text', { x: +x.toFixed(1), y: +y.toFixed(1), class: ('v-txt ' + (clases || '')).trim() });
  t.style.fontSize = (28 / (k || 1)).toFixed(2) + 'px';
  t.textContent = M.t(String(texto));
  return t;
}
/* flechas: la punta como la de Motor.flecha (al final o al comienzo) y el trazo recortado bajo ellas */
function puntaD(p, alFinal) {
  const T = p.getTotalLength();
  const fin = p.getPointAtLength(alFinal ? T : 0), antes = p.getPointAtLength(alFinal ? Math.max(0, T - 2) : Math.min(T, 2));
  const a = Math.atan2(fin.y - antes.y, fin.x - antes.x);
  const bx = fin.x - PH * Math.cos(a), by = fin.y - PH * Math.sin(a);
  const r = v => +v.toFixed(1);
  return `M${r(fin.x)} ${r(fin.y)} L${r(bx - PW * Math.sin(a))} ${r(by + PW * Math.cos(a))} L${r(bx + PW * Math.sin(a))} ${r(by - PW * Math.cos(a))} Z`;
}
function segundaPunta(p) {
  const q = crear(p.parentNode, 'path', { d: puntaD(p, false), class: p._m.punta.getAttribute('class') }, p._m.punta);
  p._v2 = q;
  return q;
}
function ajustarFlecha(p) {
  if (!p._m) return;
  const T = p.getTotalLength(), g = PH - 2;
  p._m.punta.setAttribute('d', puntaD(p, true));
  if (p._v2) { p._v2.setAttribute('d', puntaD(p, false)); p.style.strokeDasharray = `0 ${g} ${Math.max(0, T - 2 * g)} ${T + 1}`; }
  else p.style.strokeDasharray = `${Math.max(0, T - g)} ${T + 1}`;
  p.style.strokeDashoffset = '0';
  p._m.largo = Math.max(0, T - g);
}
/* trazos: muestras de un path (para interpolar dos formas cualquiera) */
let lab = null;
function muestrear(d, n, cerrado) {
  if (!lab) {
    const s = M.svg('svg', { 'aria-hidden': 'true', style: 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none' });
    document.body.appendChild(s);
    lab = M.svg('path', {}, s);
  }
  lab.setAttribute('d', d);
  const T = lab.getTotalLength(), out = [];
  const k = cerrado ? n : n + 1;
  for (let i = 0; i < k; i++) { const p = lab.getPointAtLength(T * i / n); out.push([p.x, p.y]); }
  return out;
}
/* en dos formas cerradas, el comienzo de la segunda se alinea con el de la primera (y su sentido) */
function alinear(pa, pb) {
  const n = pa.length;
  let mejor = { c: Infinity, s: 0, inv: false };
  [false, true].forEach(inv => {
    const q = inv ? [...pb].reverse() : pb;
    for (let s = 0; s < n; s++) {
      let c = 0;
      for (let i = 0; i < n; i += 4) { const b = q[(i + s) % n]; c += (pa[i][0] - b[0]) ** 2 + (pa[i][1] - b[1]) ** 2; }
      if (c < mejor.c) mejor = { c, s, inv };
    }
  });
  const q = mejor.inv ? [...pb].reverse() : pb;
  return q.map((_, i) => q[(i + mejor.s) % n]);
}
function morfo(e, dB, tl, at, d) {
  if (!esSVG(e) || e.tagName !== 'path') return avisar(`TRANSFORMAR con un trazo (data-a="M…") necesita un <path> (${describir(e)})`);
  guardarAttr(e, 'd');
  const dA = e.getAttribute('d') || '';
  if (e._m) {
    const r = reg(e);
    if (r.largo == null) r.largo = e._m.largo;
    guardarEstilo(e, 'stroke-dasharray', 'stroke-dashoffset');
    guardarAttr(e._m.punta, 'd');
  } else liberarTrazo(e, tl, at);
  const cerrada =/z\s*$/i.test(dA.trim()) && /z\s*$/i.test(dB.trim());
  const N = 96, pa = muestrear(dA, N, cerrada);
  let pb = muestrear(dB, N, cerrada);
  if (cerrada) pb = alinear(pa, pb);
  const o = { t: 0 };
  const pinta = () => {
    const t = o.t;
    if (t <= 0) e.setAttribute('d', dA);
    else if (t >= 1) e.setAttribute('d', dB);
    else e.setAttribute('d', 'M' + pa.map((p, i) => `${(p[0] + (pb[i][0] - p[0]) * t).toFixed(2)} ${(p[1] + (pb[i][1] - p[1]) * t).toFixed(2)}`).join(' L') + (cerrada ? ' Z' : ''));
    if (e._m) ajustarFlecha(e);
  };
  tl.fromTo(o, { t: 0 }, { t: 1, duration: d, ease: MOV.cambio, immediateRender: false, onUpdate: pinta }, at);
}
function atributos(e, pares, tl, at, d) {
  const ks = Object.keys(pares);
  if (!ks.length) return;
  guardarAttr(e, ...ks);
  liberarTrazo(e, tl, at);
  tl.to(e, { attr: pares, duration: d, ease: MOV.cambio }, at);
}
/* un trazo ya dibujado conserva el stroke-dasharray de su entrada (el largo de antes): si cambia de largo, se suelta */
function liberarTrazo(e, tl, at) {
  if (e._m || !(e instanceof SVGElement) || !e.style.strokeDasharray) return;
  guardarEstilo(e, 'stroke-dasharray', 'stroke-dashoffset');
  tl.set(e, { strokeDasharray: 'none', strokeDashoffset: 0 }, at);
}
const pares = s => {
  const o = {};
  String(s).trim().split(/\s+/).forEach(p => { const m = p.match(/^([\w-]+)=(.+)$/); if (m) o[m[1]] = num(m[2], 0); });
  return o;
};
/* cuenta el último número del texto de e hasta v (con los decimales de v) */
function contarA(e, v, tl, at, d) {
  const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let nodo = null;
  while (w.nextNode()) if (NUMERO().test(w.currentNode.textContent)) nodo = w.currentNode;
  if (!nodo) return avisar(`ESCALAR: ${describir(e)} no tiene un número que contar`);
  const r = reg(e);
  if (!r.textos.has(nodo)) r.textos.set(nodo, nodo.textContent);
  const txt = nodo.textContent, m = [...txt.matchAll(NUMERO())].pop();
  const desde = M.numero(m[0]), hasta = M.numero(String(v)), dec = M.decimales(String(v).trim());
  const antes = txt.slice(0, m.index), despues = txt.slice(m.index + m[0].length);
  const o = { v: desde };
  tl.fromTo(o, { v: desde }, { v: hasta, duration: d, ease: MOV.cambio, immediateRender: false,
    onUpdate: () => { nodo.textContent = antes + M.fmt(o.v, dec) + despues; } }, at);
}
const conNumero = e => (e.tagName === 'text' || !(e instanceof SVGElement)) && NUMERO().test(e.textContent || '');
/* las notas de SEÑALAR que siguen a la vista en la figura se apagan */
function apagarNotas(raiz, tl, at) {
  if (!raiz) return;
  [...raiz.querySelectorAll(':scope > g.v-nota')].forEach(g => { if (g.style.opacity !== '0') tl.to(g, { opacity: 0, duration: .3 }, at); });
}
/* «lo demás» de SEÑALAR: data-entre, o los hermanos de los actores (sin títulos, capas, moldes ni lo creado) */
const NO_DEMAS = 'h1, h2, .bajada, script, style, template, defs, title, desc, svg.v-capa, .molde, [data-v-creado]';
function demas(n, o, els) {
  const fuera = new Set(els.flatMap(conPuntas));
  const vale = h => !fuera.has(h) && h !== n && !els.some(a => h.contains(a) || a.contains(h)) && !h.matches(NO_DEMAS);
  if (o.entre) return buscar(n, o.entre).filter(vale);
  const s = new Set();
  els.forEach(a => a.parentNode && [...a.parentNode.children].forEach(h => { if (vale(h)) s.add(h); }));
  return [...s];
}
/* nota señalada: recinto + conector + texto corto */
function nota(n, els, o, tl, at, col) {
  const f = marco(els, n), raiz = f.capa(), k = f.k(), u = 1 / k;
  const b = union(els.map(f.caja)), pad = 12 * u, L = 40 * u, cls = 'v-c-' + col;
  const g = crear(raiz, 'g', { class: 'v-nota' });
  let R, rec;
  if (o.recinto === 'circulo') {
    const rx = b.w / 2 * 1.2 + pad, ry = b.h / 2 * 1.2 + pad;
    R = caja(b.cx - rx, b.cy - ry, b.cx + rx, b.cy + ry);
    rec = crear(g, 'ellipse', { cx: b.cx, cy: b.cy, rx, ry, class: 'v-dib ' + cls });
  } else {
    R = caja(b.x - pad, b.y - pad, b.x2 + pad, b.y2 + pad);
    rec = crear(g, 'rect', { x: R.x, y: R.y, width: R.w, height: R.h, rx: 10 * u, class: 'v-dib ' + cls });
  }
  const lado = o.lado || 'arriba';
  const [x0, y0, x1, y1] = lado === 'abajo' ? [R.cx, R.y2, R.cx, R.y2 + L] : lado === 'derecha' ? [R.x2, R.cy, R.x2 + L, R.cy]
    : lado === 'izquierda' ? [R.x, R.cy, R.x - L, R.cy] : [R.cx, R.y, R.cx, R.y - L];
  const con = crear(g, 'path', { d: `M${x0} ${y0} L${x1} ${y1}`, class: 'v-dib ' + cls });
  const [tx, ty, anc] = lado === 'abajo' ? [x1, y1 + 22 * u, ''] : lado === 'derecha' ? [x1 + 12 * u, y1, 'inicio']
    : lado === 'izquierda' ? [x1 - 12 * u, y1, 'fin'] : [x1, y1 - 22 * u, ''];
  const t = rotulo(g, tx, ty, o.nota, `${cls} v-fuerte ${anc}`, k);
  A.dibujar(rec, tl, at, .45);
  A.dibujar(con, tl, at + .35, .25);
  desvanecer(t, tl, at + .5, .3);
}
/* los renglones de un texto (para tachar cada uno) */
function renglones(e, f) {
  if (esSVG(e)) return [f.caja(e)];
  const rg = document.createRange();
  rg.selectNodeContents(e);
  const Finv = f.F().inverse(), filas = [];
  [...rg.getClientRects()].filter(x => x.width > 1 && x.height > 1).forEach(x => {
    const b = rect4(Finv, x.left, x.top, x.width, x.height);
    const i = filas.findIndex(q => Math.abs(q.cy - b.cy) < Math.min(q.h, b.h) * .4);
    if (i >= 0) filas[i] = union([filas[i], b]); else filas.push(b);
  });
  return filas.length ? filas : [f.caja(e)];
}
const esTexto = e => e.tagName === 'text' || (!(e instanceof SVGElement) && !!(e.textContent || '').trim() && !e.querySelector('svg, img, canvas, video, iframe'));
/* la distancia del centro de una caja a su borde en la dirección (ux, uy): rectángulo o elipse */
function borde(c, forma, ux, uy) {
  const rx = c.w / 2, ry = c.h / 2;
  if (forma === 'elipse') return 1 / Math.sqrt((ux / rx) ** 2 + (uy / ry) ** 2);
  const tx = Math.abs(ux) > 1e-9 ? rx / Math.abs(ux) : Infinity, ty = Math.abs(uy) > 1e-9 ? ry / Math.abs(uy) : Infinity;
  return Math.min(tx, ty);
}
const formaDe = e => {
  const s = e.matches && e.matches('ellipse, circle') ? e : e.querySelector && e.querySelector('rect, ellipse, circle, path, polygon');
  return s && s.matches('ellipse, circle') ? 'elipse' : 'caja';
};
const lotes = o => String(o.lote == null ? '' : o.lote).trim().split(/[\s;]+/).filter(Boolean)
  .map(s => num(/^\d{1,3}(\.\d{3})+$/.test(s) ? s.replace(/\./g, '') : s, NaN)).filter(Number.isFinite);
function resultadoDe(n, o) {
  if (o.resultado === 'ninguno') return null;
  if (o.resultado) return buscar(n, o.resultado)[0] || null;
  if (o.hacia && !esCoord(o.hacia)) return buscar(n, o.hacia)[0] || null;
  return null;
}

/* ======================= los 15 verbos ======================= */
const DEF = {
  aparecer: {
    entrantes: (n, o) => actores(n, o),
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'aparecer');
      const c = num(o.cascada, Math.min(MOV.cascada, els.length > 1 ? .5 / (els.length - 1) : 0));
      els.forEach((e, i) => aparecerEl(e, tl, at + i * c, d));
    }
  },

  'señalar': {
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'señalar');
      if (!els.length) return;
      const raiz = marco(els, n).hay();
      if (o.como === 'soltar') {
        [...els, ...demas(n, o, els)].forEach(e => { quitarPapel(e, tl, at); nivel(e, 'normal', tl, at); });
        apagarNotas(raiz, tl, at);
        return;
      }
      const col = colorDe(null, o, 'principal');
      demas(n, o, els).forEach(e => { quitarPapel(e, tl, at); nivel(e, o.atenuar === 'no' ? 'normal' : 'atenuado', tl, at); });
      els.forEach(e => { nivel(e, 'normal', tl, at); ponerPapel(e, col, tl, at); });
      apagarNotas(raiz, tl, at);
      if (o.nota) nota(n, els, o, tl, at + d * .3, col);
    }
  },

  negar: {
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'negar');
      if (!els.length) return;
      const f = marco(els, n), raiz = f.capa(), cls = 'v-grueso v-c-' + colorDe(null, o, 'principal');
      els.forEach((e, i) => {
        const t = at + i * MOV.cascada;
        if (o.atenuar !== 'no') nivel(e, 'atenuado', tl, t);
        const como = o.como || (esTexto(e) ? 'tachar' : 'cruz');
        if (como === 'tachar') {
          renglones(e, f).forEach((b, j) => {
            const y = b.y + b.h * .55, ext = 8 / f.k();
            A.dibujar(trazo(raiz, `M${b.x - ext} ${y} L${b.x2 + ext} ${y}`, cls), tl, t + j * .12, d * .75);
          });
        } else {
          const b = f.caja(e), m = 10 / f.k();
          let x0 = b.x - m, y0 = b.y - m, x1 = b.x2 + m, y1 = b.y2 + m;
          /* en algo muy alargado, la cruz es un cuadrado centrado */
          if (b.w > b.h * 2.5 || b.h > b.w * 2.5) { const s = Math.max(Math.min(b.w, b.h), 70 / f.k()) / 2 + m; [x0, y0, x1, y1] = [b.cx - s, b.cy - s, b.cx + s, b.cy + s]; }
          A.dibujar(trazo(raiz, `M${x0} ${y0} L${x1} ${y1}`, cls), tl, t, d * .5);
          A.dibujar(trazo(raiz, `M${x1} ${y0} L${x0} ${y1}`, cls), tl, t + d * .45, d * .5);
        }
      });
    }
  },

  unir: {
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'unir');
      const fijo = o.hacia ? buscar(n, o.hacia)[0] : null;
      if (!els.length || (!fijo && els.length < 2)) return avisar(`UNIR necesita dos actores o data-hacia (${describir(n)})`);
      const f = marco(fijo ? [...els, fijo] : els, n), cs = els.map(f.caja);
      const ref = fijo ? f.caja(fijo) : union(cs);
      const cen = { x: cs.reduce((s, c) => s + c.cx, 0) / cs.length, y: cs.reduce((s, c) => s + c.cy, 0) / cs.length };
      const eje = o.eje || (fijo ? (Math.abs(cen.x - ref.cx) >= Math.abs(cen.y - ref.cy) ? 'x' : 'y') : (rango(cs, 'cx') >= rango(cs, 'cy') ? 'x' : 'y'));
      const X = eje !== 'y', h = num(o.hueco, 0);
      const ini = c => X ? c.x : c.y, tam = c => X ? c.w : c.h, med = c => X ? c.cx : c.cy, otro = c => X ? c.cy : c.cx;
      const orden = cs.map((_, i) => i).sort((a, b) => med(cs[a]) - med(cs[b]));
      const nuevo = [];
      if (fijo) {
        let p = ini(ref) - h;
        orden.filter(i => med(cs[i]) < med(ref)).reverse().forEach(i => { p -= tam(cs[i]); nuevo[i] = p; p -= h; });
        p = ini(ref) + tam(ref) + h;
        orden.filter(i => med(cs[i]) >= med(ref)).forEach(i => { nuevo[i] = p; p += tam(cs[i]) + h; });
      } else {
        let p = med(ref) - (cs.reduce((s, c) => s + tam(c), 0) + h * (els.length - 1)) / 2;
        orden.forEach(i => { nuevo[i] = p; p += tam(cs[i]) + h; });
      }
      const linea = fijo ? otro(ref) : (X ? cen.y : cen.x);
      els.forEach((e, i) => {
        const da = nuevo[i] - ini(cs[i]), dc = o.alinear === 'no' ? 0 : linea - otro(cs[i]);
        mover(e, X ? da : dc, X ? dc : da, f, tl, at, d);
      });
    }
  },

  separar: {
    hacer(n, tl, at, o) {
      let partes = actores(n, o);
      if (partes.length === 1) {
        const hijos = [...partes[0].children].filter(x => !x.matches('title, desc, defs, script, [data-v-creado]'));
        if (hijos.length >= 2) partes = hijos;
      }
      if (partes.length < 2) return avisar(`SEPARAR necesita dos partes (data-de con dos o más, o un grupo con dos hijos) (${describir(n)})`);
      const d = dur(o, 'separar'), f = marco(partes, n);
      if (o.linea !== 'no') f.capa();
      const cs = partes.map(f.caja);
      const X = (o.eje || (rango(cs, 'cx') >= rango(cs, 'cy') ? 'x' : 'y')) !== 'y';
      const dist = num(o.distancia, 80), k = partes.length;
      const orden = cs.map((_, i) => i).sort((a, b) => (X ? cs[a].cx - cs[b].cx : cs[a].cy - cs[b].cy));
      orden.forEach((i, j) => { const s = (j - (k - 1) / 2) * dist; mover(partes[i], X ? s : 0, X ? 0 : s, f, tl, at, d); });
      if (o.linea === 'no') return;
      const raiz = f.capa(), cls = 'v-c-' + colorDe(null, o, 'tenue'), ext = 14 / f.k();
      for (let j = 0; j < k - 1; j++) {
        const a = cs[orden[j]], b = cs[orden[j + 1]];
        const m = ((X ? a.x2 : a.y2) + (X ? b.x : b.y)) / 2 + ((j + .5) - (k - 1) / 2) * dist;
        const c0 = Math.min(X ? a.y : a.x, X ? b.y : b.x) - ext, c1 = Math.max(X ? a.y2 : a.x2, X ? b.y2 : b.x2) + ext;
        A.dibujar(trazo(raiz, X ? `M${m} ${c0} L${m} ${c1}` : `M${c0} ${m} L${c1} ${m}`, cls), tl, at + d * .45, d * .55);
      }
    }
  },

  converger: {
    entrantes: (n, o) => { const r = resultadoDe(n, o); return r ? [r] : []; },
    hacer(n, tl, at, o) {
      const res = resultadoDe(n, o);
      const els = actores(n, o).filter(e => e !== res && !(res && res.contains(e)));
      if (!els.length) return;
      const hEl = o.hacia && !esCoord(o.hacia) ? buscar(n, o.hacia)[0] : null;
      const f = marco(hEl ? [...els, hEl] : els, n);
      const P = hEl ? f.caja(hEl) : esCoord(o.hacia) ? (c => ({ cx: c.x, cy: c.y }))(coord(o.hacia)) : union(els.map(f.caja));
      const d = dur(o, 'converger'), viaje = d * .7;
      const c = els.length > 1 ? Math.min(.06, d * .3 / (els.length - 1)) : 0;
      els.forEach((e, i) => {
        const b = f.caja(e), t = at + i * c;
        mover(e, P.cx - b.cx, P.cy - b.cy, f, tl, t, viaje, 'power2.inOut');
        nivel(e, o.quedan === 'si' ? 'atenuado' : 'fuera', tl, t + viaje * .7);
      });
      if (res) aparecerEl(res, tl, at + (els.length - 1) * c + viaje * .85, .6);
    }
  },

  conectar: {
    entrantes: (n, o) => (o.desde && o.hacia) ? [] : actores(n, o),
    hacer(n, tl, at, o) {
      const d = dur(o, 'conectar');
      if (!(o.desde && o.hacia)) { actores(n, o).forEach((e, i) => aparecerEl(e, tl, at + i * MOV.cascada, d)); return; }
      const a = buscar(n, o.desde)[0], b = buscar(n, o.hacia)[0];
      if (!a || !b) return avisar(`CONECTAR no encuentra ${a ? '' : 'data-desde="' + o.desde + '" '}${b ? '' : 'data-hacia="' + o.hacia + '"'} (${describir(n)})`);
      const f = marco([a, b], n), raiz = f.capa(), k = f.k();
      const ca = f.caja(a), cb = f.caja(b), fa = formaDe(a), fb = formaDe(b), hueco = 8 / k;
      const dist = Math.hypot(cb.cx - ca.cx, cb.cy - ca.cy) || 1;
      let nx = -(cb.cy - ca.cy) / dist, ny = (cb.cx - ca.cx) / dist;              // normal, hacia arriba (o a la izquierda)
      if (ny > 1e-6 || (Math.abs(ny) <= 1e-6 && nx > 0)) { nx = -nx; ny = -ny; }
      const curva = num(o.curva, 0);
      const C = { x: (ca.cx + cb.cx) / 2 + nx * curva * dist, y: (ca.cy + cb.cy) / 2 + ny * curva * dist };
      const dir = (p, q) => { const L = Math.hypot(q.x - p.x, q.y - p.y) || 1; return [(q.x - p.x) / L, (q.y - p.y) / L]; };
      const [ux, uy] = curva ? dir({ x: ca.cx, y: ca.cy }, C) : dir({ x: ca.cx, y: ca.cy }, { x: cb.cx, y: cb.cy });
      const [vx, vy] = curva ? dir(C, { x: cb.cx, y: cb.cy }) : [ux, uy];
      const ra = borde(ca, fa, ux, uy) + hueco, rb = borde(cb, fb, vx, vy) + hueco;
      const s = { x: ca.cx + ux * ra, y: ca.cy + uy * ra }, e = { x: cb.cx - vx * rb, y: cb.cy - vy * rb };
      const r = v => +v.toFixed(1);
      const dP = curva ? `M${r(s.x)} ${r(s.y)} Q${r(C.x)} ${r(C.y)} ${r(e.x)} ${r(e.y)}` : `M${r(s.x)} ${r(s.y)} L${r(e.x)} ${r(e.y)}`;
      const grueso = o.grueso != null || (n && n.classList && n.classList.contains('grueso'));
      const p = trazo(raiz, dP, `v-flecha v-c-${colorDe(n, o, 'tinta')}${grueso ? ' v-grueso' : ''}`);
      M.flecha(p);
      p._m.punta.setAttribute('data-v-creado', ''); creados.add(p._m.punta);
      if (num(o.puntas, 1) === 2) segundaPunta(p);
      dibujar(p, tl, at, d * .75);
      if (o.rotulo != null && o.rotulo !== '') {
        const m = curva ? { x: .25 * s.x + .5 * C.x + .25 * e.x, y: .25 * s.y + .5 * C.y + .25 * e.y } : { x: (s.x + e.x) / 2, y: (s.y + e.y) / 2 };
        let sx = nx, sy = ny;
        const lado = o.lado;
        if ((lado === 'abajo' && sy < 0) || (lado === 'arriba' && sy > 0) || (lado === 'derecha' && sx < 0) || (lado === 'izquierda' && sx > 0)) { sx = -sx; sy = -sy; }
        const vertical = Math.abs(sx) > .7, off = (vertical ? 14 : 26) / k;
        const t = rotulo(raiz, m.x + sx * off, m.y + sy * off, o.rotulo, `v-c-${colorDe(n, o, 'tinta')}${vertical ? (sx > 0 ? ' inicio' : ' fin') : ''}`, k);
        desvanecer(t, tl, at + d * .6, .35);
      }
    }
  },

  contener: {
    entrantes: (n, o) => (o.de || Array.isArray(o.actores) && o.actores[0] !== n) ? [] : [n],
    hacer(n, tl, at, o) {
      const d = dur(o, 'contener');
      const els = actores(n, o);
      if (els.length === 1 && els[0] === n) return aparecerEl(n, tl, at, d);
      if (!els.length) return;
      /* 3 dic: si los actores se mueven en este mismo clic (UNIR, ORDENAR…), el recinto espera a que terminen y los mide
         ya en su lugar (antes medía al armar el paso, con los actores todavía en el comienzo) */
      const T = alTerminar(tl, els, at);
      at = T.fin;
      const f = marco(els, n), raiz = f.capa(), k = f.k();
      const b = T.medir(() => union(els.map(f.caja))), m = num(o.margen, 24), col = colorDe(n, o, 'principal');
      const cls = `v-dib v-c-${col}`;
      let fig, lx, ly, anc;
      if (o.como === 'elipse') {
        const rx = (b.w / 2 + m) * 1.3, ry = (b.h / 2 + m) * 1.3;
        fig = crear(raiz, 'ellipse', { cx: b.cx, cy: b.cy, rx, ry, class: cls });
        [lx, ly, anc] = [b.cx, b.cy - ry - 22 / k, ''];
      } else {
        fig = crear(raiz, 'rect', { x: b.x - m, y: b.y - m, width: b.w + 2 * m, height: b.h + 2 * m, rx: 14 / k, class: cls });
        [lx, ly, anc] = [b.x - m, b.y - m - 22 / k, 'inicio'];
      }
      if (o.relleno != null && raiz.tagName === 'svg' && !raiz.classList.contains('v-capa')) {
        fig.classList.add('v-relleno');
        let primero = els[0];
        while (primero.parentNode && primero.parentNode !== raiz) primero = primero.parentNode;
        if (primero.parentNode === raiz) raiz.insertBefore(fig, primero);
        tl.fromTo(fig, { fillOpacity: 0 }, { fillOpacity: 1, duration: d * .6, ease: 'power1.out' }, at + d * .3);
      }
      A.dibujar(fig, tl, at, d * .75);
      if (o.rotulo != null && o.rotulo !== '') desvanecer(rotulo(raiz, lx, ly, o.rotulo, `v-c-${col} v-fuerte ${anc}`, k), tl, at + d * .55, .35);
    }
  },

  comparar: {
    hacer(n, tl, at, o) {
      const els = actores(n, o);
      if (els.length < 2) return avisar(`COMPARAR necesita dos actores (${describir(n)})`);
      const [ea, eb] = els, d = dur(o, 'comparar'), f = marco([ea, eb], n), raiz = f.capa(), k = f.k();
      let a = f.caja(ea), b = f.caja(eb);
      const Y = (o.eje || (Math.abs(a.h - b.h) >= Math.abs(a.w - b.w) ? 'y' : 'x')) !== 'x';
      const como = o.como || 'alinear', tm = d * .5;
      const lleva = (e, c, dx, dy) => { if (Math.abs(dx) + Math.abs(dy) < .5) return c; mover(e, dx, dy, f, tl, at, tm); return corrida(c, dx, dy); };
      if (como === 'superponer') b = lleva(eb, b, Y ? a.cx - b.cx : a.x - b.x, Y ? a.y2 - b.y2 : a.cy - b.cy);
      else if (como === 'alinear') {
        if (Y) { const base = Math.max(a.y2, b.y2); a = lleva(ea, a, 0, base - a.y2); b = lleva(eb, b, 0, base - b.y2); }
        else { const base = Math.min(a.x, b.x); a = lleva(ea, a, base - a.x, 0); b = lleva(eb, b, base - b.x, 0); }
      }
      const mayor = Y ? (a.y <= b.y ? a : b) : (a.x2 >= b.x2 ? a : b), menor = mayor === a ? b : a;
      const col = colorDe(n, o, 'principal'), t0 = at + (como === 'quietos' ? 0 : tm * .8), u = 1 / k;
      const tope = 10 * u, sep = 24 * u;
      let guia, tramo, lx, ly, anc;
      if (Y) {
        const lado = Math.abs(mayor.cx - menor.cx) < 1 || mayor.cx > menor.cx ? 1 : -1;
        const sx = lado > 0 ? mayor.x2 + sep : mayor.x - sep;
        const g0 = Math.min(menor.x, mayor.x, sx), g1 = Math.max(menor.x2, mayor.x2, sx);
        guia = `M${g0} ${menor.y} L${g1} ${menor.y}`;
        tramo = `M${sx - tope} ${menor.y} L${sx + tope} ${menor.y} M${sx} ${menor.y} L${sx} ${mayor.y} M${sx - tope} ${mayor.y} L${sx + tope} ${mayor.y}`;
        [lx, ly, anc] = [sx + lado * 16 * u, (menor.y + mayor.y) / 2, lado > 0 ? 'inicio' : 'fin'];
      } else {
        const lado = Math.abs(mayor.cy - menor.cy) < 1 || mayor.cy > menor.cy ? 1 : -1;
        const sy = lado > 0 ? mayor.y2 + sep : mayor.y - sep;
        const g0 = Math.min(menor.y, mayor.y, sy), g1 = Math.max(menor.y2, mayor.y2, sy);
        guia = `M${menor.x2} ${g0} L${menor.x2} ${g1}`;
        tramo = `M${menor.x2} ${sy - tope} L${menor.x2} ${sy + tope} M${menor.x2} ${sy} L${mayor.x2} ${sy} M${mayor.x2} ${sy - tope} L${mayor.x2} ${sy + tope}`;
        [lx, ly, anc] = [(menor.x2 + mayor.x2) / 2, sy + lado * 26 * u, ''];
      }
      desvanecer(trazo(raiz, guia, 'v-guia'), tl, t0, .3);
      A.dibujar(trazo(raiz, tramo, `v-grueso v-c-${col}`), tl, t0 + .1, .45);
      if (o.rotulo != null && o.rotulo !== '') desvanecer(rotulo(raiz, lx, ly, o.rotulo, `v-c-${col} v-fuerte ${anc}`, k), tl, t0 + .45, .3);
    }
  },

  escalar: {
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'escalar');
      const vals = String(o.a == null ? '' : o.a).split(';').map(s => s.trim()).filter(Boolean);
      if (!vals.length) return avisar(`ESCALAR necesita data-a (${describir(n)})`);
      els.forEach((e, i) => {
        const v = vals[Math.min(i, vals.length - 1)], L = num(v, NaN);
        if (conNumero(e)) return contarA(e, v, tl, at, d);
        if (!Number.isFinite(L)) return avisar(`ESCALAR: data-a="${v}" no es un número (${describir(e)})`);
        const tag = esSVG(e) ? e.tagName : '', ancla = o.ancla || 'inicio';
        const at_ = k => +e.getAttribute(k) || 0;
        if (tag === 'rect') {
          const x = at_('x'), y = at_('y'), w = at_('width'), h = at_('height');
          const vert = (o.eje || (h >= w ? 'y' : 'x')) === 'y';
          if (vert) atributos(e, { y: ancla === 'fin' ? y : ancla === 'centro' ? y + (h - L) / 2 : y + h - L, height: Math.max(0, L) }, tl, at, d);
          else atributos(e, { x: ancla === 'fin' ? x + w - L : ancla === 'centro' ? x + (w - L) / 2 : x, width: Math.max(0, L) }, tl, at, d);
        } else if (tag === 'line') {
          const x1 = at_('x1'), y1 = at_('y1'), x2 = at_('x2'), y2 = at_('y2'), len = Math.hypot(x2 - x1, y2 - y1);
          const ux = len ? (x2 - x1) / len : 1, uy = len ? (y2 - y1) / len : 0;
          if (ancla === 'fin') atributos(e, { x1: x2 - ux * L, y1: y2 - uy * L }, tl, at, d);
          else atributos(e, { x2: x1 + ux * L, y2: y1 + uy * L }, tl, at, d);
        } else if (tag === 'circle') atributos(e, { r: Math.max(0, L) }, tl, at, d);
        else if (tag === 'ellipse') { const rx = at_('rx') || 1; atributos(e, { rx: L, ry: at_('ry') * L / rx }, tl, at, d); }
        else {
          guardarTf(e);
          const vert = o.eje === 'y';
          const origen = ancla === 'centro' || !o.eje ? '50% 50%' : ancla === 'fin' ? (vert ? '50% 0%' : '100% 50%') : (vert ? '50% 100%' : '0% 50%');
          const vars = { duration: d, ease: MOV.cambio, transformOrigin: origen, smoothOrigin: false };
          if (o.eje === 'x') vars.scaleX = L; else if (vert) vars.scaleY = L; else vars.scale = L;
          tl.to(e, vars, at);
        }
      });
    }
  },

  ordenar: {
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'ordenar');
      if (els.length < 2) return;
      const fila = o.hacia && !esCoord(o.hacia) ? buscar(n, o.hacia)[0] : null;
      const f = marco(fila ? [...els, fila] : els, n), cs = els.map(f.caja);
      const X = (o.eje || 'x') !== 'y';
      const clave = (e, c) => {
        if ((o.por || 'valor') === 'valor') {
          const v = e.getAttribute('data-valor');
          if (v != null) return num(v, 0);
          const t = numeroDe(e.textContent);
          if (t != null) return t;
        }
        return X ? c.cx : c.cy;
      };
      const ks = els.map((e, i) => clave(e, cs[i]));
      const orden = els.map((_, i) => i).sort((a, b) => (ks[a] - ks[b]) || ((X ? cs[a].cx - cs[b].cx : cs[a].cy - cs[b].cy)));
      if (o.orden === 'desc') orden.reverse();
      const centros = [];
      if (fila) {
        const r = f.caja(fila);
        orden.forEach((i, j) => { centros[i] = X ? { x: r.x + (j + .5) * r.w / els.length, y: r.cy } : { x: r.cx, y: r.y + (j + .5) * r.h / els.length }; });
      } else {
        const h = num(o.hueco, 16), u = union(cs), tam = c => X ? c.w : c.h;
        const total = cs.reduce((s, c) => s + tam(c), 0) + h * (els.length - 1);
        const c0 = esCoord(o.hacia) ? coord(o.hacia) : null;
        let p = c0 ? (X ? c0.x : c0.y) : (X ? u.cx : u.cy) - total / 2;
        const linea = c0 ? (X ? c0.y : c0.x) : (X ? u.cy : u.cx);
        orden.forEach(i => { const m = p + tam(cs[i]) / 2; centros[i] = X ? { x: m, y: linea } : { x: linea, y: m }; p += tam(cs[i]) + h; });
      }
      const viaje = Math.min(.7, d), c = els.length > 1 ? Math.min(.06, Math.max(0, d - viaje) / (els.length - 1)) : 0;
      orden.forEach((i, j) => mover(els[i], centros[i].x - cs[i].cx, centros[i].y - cs[i].cy, f, tl, at + j * c, viaje));
    }
  },

  transformar: {
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'transformar');
      const moldes = o.hacia ? buscar(n, o.hacia) : [];
      if (o.hacia && moldes.length < els.length) avisar(`TRANSFORMAR: ${els.length} actores y ${moldes.length} moldes (${describir(n)})`);
      els.forEach((e, i) => {
        const m = moldes[i];
        if (num(o.puntas, 0) === 2 && e._m && !e._v2) {
          const q = segundaPunta(e);
          reg(e).v2 = true;
          tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: .3 }, at + d * .5);
        }
        if (m) haciaMolde(n, e, m, tl, at, d);
        else if (o.a) { if (/^\s*[Mm]/.test(o.a)) morfo(e, o.a, tl, at, d); else atributos(e, pares(o.a), tl, at, d); }
        else if (e._v2 && e._m) { guardarEstilo(e, 'stroke-dasharray', 'stroke-dashoffset'); guardarAttr(e._m.punta, 'd'); const r = reg(e); if (r.largo == null) r.largo = e._m.largo; tl.call(() => ajustarFlecha(e), null, at); }
        const papel = o.papel || (m && PAPELES.find(p => m.classList.contains(p)));
        if (papel) ponerPapel(e, papel, tl, at + d * .25);
      });
    }
  },

  multiplicar: {
    entrantes: (n, o) => actores(n, o),
    pasos: (n, o) => Math.max(1, lotes(o).length),
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'multiplicar');
      if (!els.length) return;
      const l = lotes(o);
      if (!l.length) l.push(els.length);
      const clic = num(o.clic, 0);
      let tramos;
      if (clic >= 1) { const k = Math.min(Math.round(clic), l.length); tramos = [[k > 1 ? l[k - 2] : 0, l[k - 1]]]; }
      else if (l.length === 1) tramos = [[els.filter(e => registro.get(e) && registro.get(e).visto).length, l[0]]];
      else tramos = l.map((v, j) => [j ? l[j - 1] : 0, v]);
      let t = at;
      tramos.forEach(([a, b]) => {
        a = Math.max(0, Math.min(a, els.length)); b = Math.max(a, Math.min(b, els.length));
        lote(els.slice(a, b), tl, t, d);
        t += d + .15;
      });
      const cifra = o.cifra ? buscar(n, o.cifra)[0] : null;
      if (cifra) contarA(cifra, String(Math.min(tramos[tramos.length - 1][1], els.length)), tl, at, t - at - .15);
    }
  },

  soportar: {
    entrantes: (n, o) => o.como === 'apilar' ? [] : actores(n, o),
    hacer(n, tl, at, o) {
      const els = actores(n, o), d = dur(o, 'soportar');
      if (!els.length) return;
      const f = marco(els, n), u = 1 / f.k();
      if (o.como === 'apilar') {
        const h = num(o.hueco, 0), base = f.caja(els[0]);
        let arriba = base.y;
        els.slice(1).forEach((e, i) => {
          const c = f.caja(e);
          mover(e, base.cx - c.cx, (arriba - h) - c.y2, f, tl, at + i * .25, .7);
          arriba = arriba - h - c.h;
        });
        return;
      }
      const k = els.length, c = k > 1 ? Math.min(.25, (d - .55) / (k - 1)) : 0, F = f.F();
      els.forEach((e, i) => {
        const t = at + i * c, ultimo = k > 1 && i === k - 1;
        conPuntas(e).forEach(x => {
          guardarTf(x); guardarEstilo(x, 'visibility', 'opacity');
          const x0 = gsap.getProperty(x, 'x'), y0 = gsap.getProperty(x, 'y'), p = destino(x, 0, -(ultimo ? 70 : 34) * u, F);
          tl.set(x, { visibility: 'visible' }, t);
          tl.fromTo(x, { x: p.x, y: p.y, opacity: 0 }, { x: x0, y: y0, opacity: 1, duration: ultimo ? .6 : .45, ease: 'power3.out' }, t);
        });
      });
    }
  },

  sostener: { hacer() {} }
};

/* un lote de MULTIPLICAR: los círculos crecen desde el centro y lo demás aparece, en cascada dentro del lote */
function lote(list, tl, at, d) {
  if (!list.length) return;
  const c = list.length > 1 ? Math.min(.25, Math.max(0, d - .35) / (list.length - 1)) : 0;
  list.forEach((e, i) => {
    const t = at + i * c;
    reg(e).visto = true;
    mostrarEl(e, tl, t);
    if (esSVG(e) && e.tagName === 'circle') {
      guardarAttr(e, 'r');
      const r0 = num(reg(e).attr.r, 0);
      tl.fromTo(e, { attr: { r: 0 } }, { attr: { r: r0 }, duration: .35, ease: 'power2.out' }, t);
    } else {
      guardarEstilo(e, 'opacity');
      tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: .35, ease: 'power1.out' }, t);
    }
  });
}
/* TRANSFORMAR hacia un molde: el mismo trazo, los mismos atributos o la misma caja */
const ATRS = { rect: ['x', 'y', 'width', 'height', 'rx'], circle: ['cx', 'cy', 'r'], ellipse: ['cx', 'cy', 'rx', 'ry'], line: ['x1', 'y1', 'x2', 'y2'] };
function haciaMolde(n, e, m, tl, at, d) {
  const te = esSVG(e) ? e.tagName : null, tm = esSVG(m) ? m.tagName : null;
  if (te === 'path' && tm === 'path') return morfo(e, m.getAttribute('d') || '', tl, at, d);
  if (te && te === tm && ATRS[te]) {
    const p = {};
    ATRS[te].forEach(a => { if (m.hasAttribute(a)) p[a] = +m.getAttribute(a); });
    return atributos(e, p, tl, at, d);
  }
  const f = marco([e, m], n), a = f.caja(e), b = f.caja(m);
  guardarTf(e);
  const sx = a.w ? b.w / a.w : 1, sy = a.h ? b.h / a.h : 1;
  const p = destino(e, b.x - a.x, b.y - a.y, f.F());
  tl.to(e, { x: p.x, y: p.y, scaleX: gsap.getProperty(e, 'scaleX') * sx, scaleY: gsap.getProperty(e, 'scaleY') * sy,
    transformOrigin: '0% 0%', smoothOrigin: false, duration: d, ease: MOV.cambio }, at);
}

/* ======================= la interfaz ======================= */
const nombre = s => { const k = String(s || '').trim().toLowerCase(); return k === 'senalar' ? 'señalar' : k; };
Object.keys(DEF).forEach(k => {
  const def = DEF[k];
  const f = (nodo, tl, at, op) => {
    if (!tl) { avisar(`${k}: falta la línea de tiempo`); return tl; }
    try { def.hacer(nodo, tl, Number(at) || 0, opciones(nodo, op)); }
    catch (e) { avisar(`${k.toUpperCase()}: ${e && e.message || e} (${describir(nodo)})`); }
    return tl;
  };
  f.entrantes = (nodo, op) => def.entrantes ? def.entrantes(nodo, opciones(nodo, op)) : [];
  f.pasos = (nodo, op) => def.pasos ? def.pasos(nodo, opciones(nodo, op)) : 1;
  V[k] = f;
});
V.senalar = V['señalar'];
V.reiniciar = reiniciar;
V.pasos = (nodo, op) => { const f = V[nombre(nodo && nodo.dataset && nodo.dataset.verbo)]; return f && f.pasos ? f.pasos(nodo, op) : 1; };
V.nombres = Object.keys(DEF);
})();
