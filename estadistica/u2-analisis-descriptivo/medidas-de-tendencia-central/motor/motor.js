/* motor.js: el núcleo del sistema de diapositivas web.
   Escenario de 1920 × 1080, navegación, pasos declarativos (data-paso, data-foco, data-sale)
   y utilidades de animación. Los objetos (bloque con pieles, recta, diagrama, cita,
   temporizador, tabla) se registran en objetos.js. Referencia de uso: MOTOR.md.
   Secuencias (SISTEMA.md §2): varias diapositivas seguidas (div.diapositiva dentro de una
   section.secuencia) comparten un .escenario que no se redibuja; sus elementos cambian de estado
   en momentos «diapositiva.paso» (data-en, data-sale-en, data-foco-en, data-clase-en).
   Verbos (SISTEMA.md §3): un elemento con data-verbo entra llamando a Motor.verbos[nombre].

   Orden en la clase:  vendor/gsap.min.js → motor.js → objetos.js → verbos.js → (script propio de la clase) */
(() => {
'use strict';

const M = window.Motor = window.Motor || {};
const lienzo = document.getElementById('lienzo');
if (!window.gsap) {
  document.body.innerHTML = '<p style="font:20px sans-serif;padding:40px">No se encontró GSAP. La clase debe enlazar <code>motor/vendor/gsap.min.js</code> antes de <code>motor/motor.js</code>.</p>';
  return;
}
if (!lienzo) { console.error('Motor: falta <main id="lienzo">.'); return; }

const NS = 'http://www.w3.org/2000/svg';
const params = new URLSearchParams(location.search);
/* ?prueba: la herramienta de revisión recorre la clase; se guardan los errores desde el primer momento */
const errores = [];
if (params.has('prueba')) {
  addEventListener('error', e => errores.push(`${e.message} (${(e.filename || '').split('/').pop()}:${e.lineno})`));
  addEventListener('unhandledrejection', e => errores.push(String(e.reason)));
  const ce = console.error.bind(console);
  console.error = (...a) => { errores.push(a.map(String).join(' ')); ce(...a); };
}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
M.$ = $; M.$$ = $$;

/* ---------- idioma (regla del 22 nov): las clases se escriben en español. Con el botón de la portada (o ?en)
   se ven en inglés, con la traducción guardada en i18n/en.js (window.TRADUCCION_EN: texto en español → inglés).
   M.t(texto) traduce lo que escribe el JavaScript (figuras de clase.js); traducirDOM() traduce el HTML antes de armar
   las diapositivas. En ?prueba se recogen todos los textos (clase.py traducir los guarda en i18n/en.js). ---------- */
const EN = params.has('en');
M.idioma = EN ? 'en' : 'es';
const norm = s => String(s).replace(/\s+/g, ' ').trim();
const conLetras = k => /\p{L}/u.test(k.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, ''));
/* en inglés, los números van con punto decimal y coma de miles */
const numerosEn = s => String(s).replace(/(\d),(\d)/g, '$1§$2').replace(/(\d)\.(\d{3})(?!\d)/g, '$1,$2').replace(/§/g, '.');
const MOTOR_EN = {
  'Modo oscuro': 'Dark mode', 'Modo claro': 'Light mode',
  'Flechas, espacio o clic para avanzar · F pantalla completa': 'Arrows, space or click to advance · F full screen',
  /* el menú «Apariencia» (apariencia.js) */
  'Apariencia': 'Appearance', 'Idioma': 'Language', 'Color': 'Color', 'Fondo': 'Background', 'Personalizar': 'Customize',
  'Personalizado': 'Custom', 'Foco y X': 'Focus and X', 'Restablecer': 'Reset',
  'Con daltonismo, X e Y se parecen. Prueba tonos más distintos.': 'With color blindness, X and Y look alike. Try more distinct hues.',
  'Terracota y azul': 'Terracotta and blue', 'Ámbar e índigo': 'Amber and indigo', 'Azul y naranja': 'Blue and orange',
  'Bosque y violeta': 'Forest and violet', 'Crema': 'Cream', 'Blanco': 'White', 'Marfil': 'Ivory', 'Gris cálido': 'Warm gray',
  'Gris azulado': 'Bluish gray', 'Arena': 'Sand', 'Carbón': 'Charcoal', 'Azul noche': 'Night blue', 'Pizarra': 'Slate',
  'Bermellón y azul': 'Vermilion and blue', 'Ámbar y azul marino': 'Amber and navy', 'Rosa e índigo': 'Rose and indigo',
  'Azul pálido': 'Pale blue', 'Magenta y azul': 'Magenta and blue', 'Naranja y violeta': 'Orange and violet',
  'Esmeralda y fucsia': 'Emerald and fuchsia', 'Rojo y celeste': 'Red and sky blue', 'Índigo y ámbar': 'Indigo and amber',
  'Frambuesa y turquesa': 'Raspberry and teal', 'Para daltonismo': 'For color blindness',
  'Preguntas del quiz': 'Quiz questions',   /* el contador de .quiz (24 dic) */
  'Programa': 'Software',   /* la fila de la preferencia «programa» (variantes con botón, 17 dic) */
  /* el registro en vivo (interaccion.js) */
  'Borrar': 'Clear', '¿Borrar todo?': 'Clear all?', 'Datos de ejemplo': 'Example data',
  /* los botones de figure.categorias (datos.js) */
  'Barajar': 'Shuffle', 'Cambiar los códigos': 'Change the codes',
  /* el botón .copiar (interaccion.js, 24 dic) */
  'Copiado': 'Copied', 'Cerrar': 'Close', 'No se pudo copiar solo. Presione ⌘C o Ctrl+C.': 'Could not copy automatically. Press ⌘C or Ctrl+C.'
};
/* los rótulos propios del motor: se traducen sin pasar a i18n/en.js de la clase */
const tm = s => EN ? (MOTOR_EN[s] || s) : s;
const pedidos = new Set();
M.t = s => {
  const k = norm(s);
  if (!k) return s;
  if (conLetras(k)) pedidos.add(k);
  if (!EN) return s;
  const d = window.TRADUCCION_EN || {};
  return d[k] || MOTOR_EN[k] || (conLetras(k) ? s : numerosEn(s));
};
const BLOQUES = 'h1,h2,h3,h4,h5,h6,p,li,td,th,figcaption,caption,dt,dd,.cifra,.rotulo-control,text';
const ATRIBUTOS = ['data-explica', 'aria-label', 'alt', 'title', 'data-rotulos', 'data-rotulo', 'data-centro', 'data-titulo', 'placeholder'];
/* 17 dic: el código y su salida (pre.codigo, pre.salida o lo marcado translate="no") no se traducen, salvo sus
   comentarios (<span class="comentario">, o translate="yes") */
const NO_TRADUCIR = 'pre.codigo, pre.salida, [translate="no"]';
const sinTraducir = n => { const no = n.closest(NO_TRADUCIR); if (!no) return false; const si = n.closest('.comentario, [translate="yes"]'); return !(si && no.contains(si)); };
function traducirDOM() {
  const d = window.TRADUCCION_EN || {};
  const hojas = new Set([...lienzo.querySelectorAll(BLOQUES)].filter(e => !e.querySelector(BLOQUES) && !sinTraducir(e)));
  /* el texto que no está dentro de un bloque (por ejemplo, un span suelto en un control) se traduce aparte */
  const sueltos = [];
  const w = document.createTreeWalker(lienzo, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode;
    if (!norm(n.textContent) || n.parentElement.closest('script,style') || sinTraducir(n.parentElement)) continue;
    if (!hojas.has(n.parentElement.closest(BLOQUES))) sueltos.push(n);
  }
  hojas.forEach(e => {
    const k = norm(e.innerHTML);
    if (!k) return;
    if (conLetras(k)) pedidos.add(k);
    if (!EN) return;
    if (d[k]) e.innerHTML = d[k];
    else if (!conLetras(k)) e.innerHTML = numerosEn(e.innerHTML);
  });
  sueltos.forEach(n => { const t = M.t(n.textContent); if (EN) n.textContent = t; });
  ATRIBUTOS.forEach(a => [lienzo, ...lienzo.querySelectorAll(`[${a}]`)].forEach(e => {
    if (!e.hasAttribute(a)) return;
    const t = M.t(e.getAttribute(a));
    if (EN) e.setAttribute(a, t);
  }));
  const t = M.t(document.title);
  if (EN) { document.title = t; document.documentElement.lang = 'en'; }
}

/* ---------- apariencia (30 nov): color, fondo e idioma en un menú de la portada (apariencia.js).
   Si la copia del motor es anterior (sin apariencia.js), queda el botón de modo claro u oscuro de antes. ---------- */
const CLAVE_TEMA = 'motor-tema';
const AP = window.Apariencia;
if (!AP) {
  const temaGuardado = (() => { try { return localStorage.getItem(CLAVE_TEMA); } catch (e) { return null; } })();
  document.documentElement.dataset.tema = params.has('oscuro') ? 'oscuro' : params.has('claro') ? 'claro' : (temaGuardado || 'claro');
}
M.tema = t => {
  if (AP) { AP.elegir({ fondo: t === 'oscuro' ? 'carbon' : 'crema' }); return; }
  document.documentElement.dataset.tema = t;
  try { localStorage.setItem(CLAVE_TEMA, t); } catch (e) { /* sin almacenamiento: vale solo para esta vez */ }
  rotularTema();
};
function rotularTema() {
  const oscuro = document.documentElement.dataset.tema === 'oscuro';
  $$('.boton-tema').forEach(b => { b.setAttribute('aria-pressed', oscuro); b.lastChild.textContent = M.t(oscuro ? 'Modo claro' : 'Modo oscuro'); });
}
/* idioma: recarga la clase en el otro idioma, en la misma diapositiva y paso */
function cambiarIdioma() {
  const q = new URLSearchParams(location.search);
  if (EN) q.delete('en'); else q.set('en', '');
  q.delete('apariencia');
  const busca = q.toString().replace(/=(&|$)/g, '$1');
  location.replace(location.pathname + (busca ? '?' + busca : '') + location.hash);
}
function botonTema() {
  const portada = $('.diapositiva.portada', lienzo);
  if (!portada || $('.botones-portada', portada)) return;
  const caja = Object.assign(document.createElement('div'), { className: 'botones-portada' });
  if (AP) { AP.menu(caja, { en: EN, t: tm, idioma: cambiarIdioma }); portada.append(caja); return; }
  const i = Object.assign(document.createElement('button'), { type: 'button', className: 'boton-portada boton-idioma', lang: EN ? 'es' : 'en' });
  i.innerHTML = `<span class="icono-idioma" aria-hidden="true">${EN ? 'ES' : 'EN'}</span><span>${EN ? 'Español' : 'English'}</span>`;
  i.addEventListener('click', e => { e.stopPropagation(); cambiarIdioma(); });
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'boton-portada boton-tema' });
  b.innerHTML = '<span class="icono-tema" aria-hidden="true"></span><span></span>';
  b.addEventListener('click', e => { e.stopPropagation(); M.tema(document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro'); b.blur(); });
  caja.append(i, b);
  portada.append(caja);
  rotularTema();
}

/* ---------- paleta: se lee de paleta.css; aquí no se escribe ningún color ---------- */
M.color = nombre => getComputedStyle(document.documentElement).getPropertyValue('--' + nombre).trim();
const atenuado = () => parseFloat(M.color('atenuado')) || .6;

/* ---------- movimiento (DESIGN-v2: la entrada de Gamma, más corta; el texto nunca rebota) ---------- */
const MOV = M.mov = { entrada: 'power4.out', cambio: 'power2.inOut', duracion: .7, cascada: .12, fundido: .3 };

/* ---------- números en español: coma decimal y signo menos tipográfico ---------- */
const NUM = EN ? /[−-]?\d+(?:\.\d+)?/ : /[−-]?\d+(?:,\d+)?/;
M.numero = s => parseFloat(String(s).replace('−', '-').replace(',', '.'));
M.fmt = (v, dec = 2) => {
  const t = EN ? Math.abs(v).toFixed(dec) : Math.abs(v).toFixed(dec).replace('.', ',');
  return (v < 0 && /[1-9]/.test(t) ? '−' : '') + t;
};
M.decimales = s => ((String(s).split(/[.,]/)[1]) || '').length;

/* ---------- SVG ---------- */
M.svg = (tag, attrs = {}, padre) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (padre) padre.appendChild(e);
  return e;
};
/* Convierte un path (o line) de clase «flecha» en trazo + punta triangular llena. */
M.flecha = p => {
  if (p._m) return p;
  if (p.tagName === 'line') {
    const q = M.svg('path', { d: `M${p.getAttribute('x1')} ${p.getAttribute('y1')} L${p.getAttribute('x2')} ${p.getAttribute('y2')}` });
    for (const a of p.attributes) if (!/^(x1|y1|x2|y2)$/.test(a.name)) q.setAttribute(a.name, a.value);
    p.replaceWith(q); p = q;
  }
  const T = p.getTotalLength(), H = 24, W = 11;
  const fin = p.getPointAtLength(T), antes = p.getPointAtLength(Math.max(0, T - 2));
  const a = Math.atan2(fin.y - antes.y, fin.x - antes.x);
  const bx = fin.x - H * Math.cos(a), by = fin.y - H * Math.sin(a);
  const punta = M.svg('path', {
    d: `M${fin.x} ${fin.y} L${bx - W * Math.sin(a)} ${by + W * Math.cos(a)} L${bx + W * Math.sin(a)} ${by - W * Math.cos(a)} Z`,
    class: ['punta', ...[...p.classList].filter(c => c !== 'flecha')].join(' ')
  });
  p.after(punta);
  p._m = { largo: Math.max(0, T - H + 2), punta };
  p.style.strokeDasharray = `${p._m.largo} ${T + 1}`;
  return p;
};

/* ---------- utilidades de animación ---------- */
const HOJAS = 'rect, path, line, circle, ellipse, polyline, polygon, text';
const A = M.anim = {
  /* entrada base: sube 20 px y aparece */
  sube(el, tl, at = 0, d = MOV.duracion) {
    return tl.fromTo(el, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: d, ease: MOV.entrada }, at);
  },
  aparece(el, tl, at = 0, d = .5) {
    return tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d, ease: 'power1.out' }, at);
  },
  /* títulos: el texto sube desde abajo dentro de su máscara */
  mascara(h, tl, at = 0) {
    const s = h.querySelector(':scope > .m');
    if (!s) return A.sube(h, tl, at);
    tl.set(h, { opacity: 1 }, at);
    return tl.fromTo(s, { yPercent: 115 }, { yPercent: 0, duration: .9, ease: 'expo.out' }, at);
  },
  /* pregunta grande: palabra por palabra */
  palabras(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodos = [];
    while (w.nextNode()) nodos.push(w.currentNode);
    nodos.forEach(t => {
      const frag = document.createDocumentFragment();
      t.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
        const o = document.createElement('span'); o.className = 'w';
        const i = document.createElement('span'); i.textContent = p;
        o.appendChild(i); frag.appendChild(o);
      });
      t.replaceWith(frag);
    });
  },
  palabrasEntran(el, tl, at = 0) {
    tl.set(el, { opacity: 1 }, at);
    return tl.fromTo($$('.w > span', el), { yPercent: 110 }, { yPercent: 0, duration: .8, ease: 'expo.out', stagger: .045 }, at);
  },
  /* foco por pasos: lo anterior baja a --atenuado (60 %) y se sigue leyendo; en la lectura del celular no se atenúa nada */
  atenuar(el, tl, at = 0) { return M.lectura ? tl : tl.to(el, { opacity: atenuado(), duration: .45 }, at); },
  ocultar(el, tl, at = 0) { return tl.to(el, { opacity: 0, duration: .3 }, at); },
  /* trazos que se dibujan */
  largo(el) { return el._m ? el._m.largo : el.getTotalLength(); },
  ocultarTrazo(el) {
    const L = A.largo(el);
    el.style.strokeDasharray = `${L} ${el.getTotalLength() + 1}`;
    el.style.strokeDashoffset = L;
    if (el._m) gsap.set(el._m.punta, { opacity: 0 });
  },
  dibujar(el, tl, at = 0, d = .9) {
    const L = A.largo(el);
    el.style.strokeDasharray = `${L} ${el.getTotalLength() + 1}`;
    tl.fromTo(el, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: d, ease: MOV.cambio }, at);
    if (el._m) tl.fromTo(el._m.punta, { opacity: 0 }, { opacity: 1, duration: .2 }, at + d - .1);
    return tl;
  },
  /* grupos SVG: los trazos se dibujan y los textos y rellenos aparecen, en orden */
  hojas(nodo) { return (nodo.matches(HOJAS) ? [nodo] : $$(HOJAS, nodo)).filter(h => !h.classList.contains('punta')); },
  esTrazo(h) { if (h.tagName === 'text') return false; const s = getComputedStyle(h); return s.stroke !== 'none' && s.fill === 'none'; },
  ocultarGrupo(hojas) { hojas.forEach(h => A.esTrazo(h) ? A.ocultarTrazo(h) : gsap.set(h, { opacity: 0 })); },
  dibujarGrupo(hojas, tl, at = 0) {
    hojas.forEach((h, k) => {
      const t = at + k * .1;
      if (A.esTrazo(h)) A.dibujar(h, tl, t, .7); else A.aparece(h, tl, t + .15);
    });
    return tl;
  },
  /* contador: busca el último número del texto y cuenta hasta él */
  contar(el, tl, at = 0, d = 1.2, desde = 0) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let nodo = null;
    while (w.nextNode()) if (NUM.test(w.currentNode._orig ?? w.currentNode.textContent)) nodo = w.currentNode;
    if (!nodo) return tl;
    const orig = nodo._orig ??= nodo.textContent;
    /* el último número del texto: en «P(cara) = 1/2 = 0,50» cuenta el 0,50 */
    const m = [...orig.matchAll(new RegExp(NUM.source, 'g'))].pop();
    const fin = M.numero(m[0]), dec = (m[0].split(/[.,]/)[1] || '').length;
    const antes = orig.slice(0, m.index), despues = orig.slice(m.index + m[0].length);
    const pinta = v => { nodo.textContent = antes + M.fmt(v, dec) + despues; };
    const o = { v: desde };
    pinta(desde);
    return tl.fromTo(o, { v: desde }, { v: fin, duration: d, ease: MOV.cambio, onUpdate: () => pinta(o.v), onComplete: () => pinta(fin) }, at);
  }
};

/* ---------- registro: diapositivas con JavaScript propio y objetos ---------- */
const defs = {};
/* Motor.diapositiva('id', { preparar(el), entrada(el, tl), pasos: [fn, …] o {1: fn, …}, detener(el), automatico: true }) */
M.diapositiva = (id, def) => { defs[id] = Object.assign(defs[id] || {}, def); };
const componentes = [];
/* Motor.componente(selector, el => ({ reset(), entrada(tl, at), pasos?() → [{paso, entrar(tl, at)}], detener?() })).
   Un componente dentro de otro (un svg.matriz en un svg.diagrama, un svg.diagrama en un .arrastre) entra con su
   contenedor: el motor llama su entrada() después de la del contenedor (entradaUnidad), salvo que tenga su propio paso
   o momento (data-paso, data-en). Sus hojas no las dibuja ni las oculta el contenedor (Motor.hojasPropias). */
M.componente = (selector, construir) => { componentes.push({ selector, construir }); };
const ctl = new WeakMap();
M.controlador = el => ctl.get(el);
/* ¿el elemento es (o será) un componente registrado? (para que un contenedor no tome como suyas las hojas de otro) */
M.esComponente = n => !!n && n.nodeType === 1 && (ctl.has(n) || componentes.some(c => { try { return n.matches(c.selector); } catch (e) { return false; } }));
/* las hojas de un nodo SVG que son suyas: sin las de un componente anidado (esas las maneja ese componente) */
const anidadoEn = (h, raiz) => { for (let p = h.parentElement; p && p !== raiz; p = p.parentElement) if (M.esComponente(p)) return true; return false; };
M.hojasPropias = nodo => A.hojas(nodo).filter(h => !anidadoEn(h, nodo));
/* Motor.secuencia('id-de-la-section', { preparar(sec), momentos: {'2.1': (sec, tl, at) => …}, detener(sec) }) (SISTEMA.md §2) */
const defsSec = {};
M.secuencia = (id, def) => { defsSec[id] = Object.assign(defsSec[id] || {}, def); };
/* Motor.momentosDe(selector, nodo => ({ reset(), momentos: () => [{ en, entrar(tl, at) }], detener?() })): un módulo
   (camara.js) lee sus propios atributos de momentos en un elemento sin ocuparlo como componente (así un svg.diagrama
   puede llevar cámara). «en» es «d.k» en el escenario de una secuencia y el número del paso en una diapositiva. */
const lectores = [], lec = new WeakMap();
M.momentosDe = (selector, construir) => { lectores.push({ selector, construir, hechos: new WeakSet() }); };
/* 24 dic 2026 (quiz, interaccion.js): dos enganches para los módulos. Motor.armar(fn): fn() corre una vez, con la página ya traducida
   y antes de que las secuencias se copien y las piezas se construyan (para escribir HTML a partir de los datos).
   Motor.alLeer(fn): en el PDF y el celular, fn() corre con todo en su estado final y antes de los pies (para repartir en hojas). */
const armadores = [], lectoresFinales = [];
M.armar = fn => { armadores.push(fn); };
M.alLeer = fn => { lectoresFinales.push(fn); };

/* ---------- preparación y plan de cada diapositiva ---------- */
let slides = [];
const planes = new Map();
const CONTENEDORES = '.columnas, .pila, .relevo, .grupo';
const INTERACTIVO = 'input, button, a, select, textarea, video, iframe, .temporizador, [data-interactivo], [data-explica], .m-simbolo';
const esPaso = n => n.hasAttribute('data-paso') && n.dataset.paso !== '0';
const pasoDe = n => { const v = n.dataset.paso; return v && /^\d+$/.test(v) ? +v : null; };
/* ¿el nodo entra con su contenedor, o tiene un paso (o un momento del escenario, data-en) propio en el camino? */
const libre = (n, raiz) => { const p = n.closest('[data-paso]:not([data-paso="0"]), [data-en]'); return !p || p === raiz || !raiz.contains(p); };

/* las diapositivas son las section.diapositiva sueltas y las capas (div.diapositiva) de cada section.secuencia, en orden */
const DIAPOSITIVAS = ':scope > .diapositiva, :scope > section.secuencia > .diapositiva';
const secuencias = [];
const secDe = new Map();          // capa → su secuencia

/* avisos de autoría (verbo desconocido, momento mal escrito…): una vez cada uno, en la consola y en ?prueba (revisar) */
const avisados = new Set();
function avisar(s) { if (avisados.has(s)) return; avisados.add(s); errores.push(s); console.warn('Motor: ' + s); }
const describir = n => `<${n.tagName.toLowerCase()}${n.id ? '#' + n.id : ''}${n.getAttribute('class') ? '.' + n.getAttribute('class').trim().split(/\s+/).join('.') : ''}>`;
function lugar(n) {
  const i = slides.indexOf(n.closest('.diapositiva'));
  if (i >= 0) return 'D' + (i + 1);
  const s = n.closest('section.secuencia');
  return s ? `escenario de «${s.id}», ${describir(n)}` : describir(n);
}

/* los ids automáticos (d1, d2…) siguen el orden de las diapositivas; se ponen antes de desdoblar las secuencias */
function numerar() {
  $$(DIAPOSITIVAS, lienzo).forEach((el, i) => { if (!el.id) el.id = 'd' + (i + 1); });
  $$(':scope > section.secuencia', lienzo).forEach((s, i) => { if (!s.id) s.id = 'secuencia' + (i + 1); });
}

/* lectura (PDF y celular): cada diapositiva de una secuencia lleva su propio escenario. La secuencia se copia entera
   una vez por diapositiva (antes de preparar nada) y en la copia j solo se ve la capa j; las demás capas siguen ahí,
   ocultas, para reconstruir el escenario hasta ese estado igual que en la navegación. */
function desdoblar() {
  $$(':scope > section.secuencia', lienzo).forEach(sec => {
    const n = $$(':scope > .diapositiva', sec).length;
    let previa = sec;
    for (let j = 0; j < n; j++) {
      const s = j === 0 ? sec : sec.cloneNode(true);
      s.dataset.mSolo = j;
      $$(':scope > .diapositiva', s).forEach((c, k) => c.classList.toggle('m-oculta', k !== j));
      if (j) { previa.after(s); previa = s; }
    }
  });
}

/* lo que el motor arma en una diapositiva o en un escenario: preguntas, subrayados, etiquetas y objetos */
function piezas(raiz, contexto) {
  $$('.pregunta', raiz).forEach(A.palabras);
  $$('.subraya', raiz).forEach(s => { if (!s.querySelector(':scope > .trazo-sub')) s.append(Object.assign(document.createElement('i'), { className: 'trazo-sub' })); });
  $$('.etiqueta[data-letra]', raiz).forEach(e => { if (!e.querySelector(':scope > i')) e.prepend(Object.assign(document.createElement('i'), { textContent: e.dataset.letra })); });
  const propios = [];
  componentes.forEach(({ selector, construir }) => $$(selector, raiz).forEach(n => {
    if (ctl.has(n)) return;
    const c = construir(n, contexto);
    if (!c) return;
    ctl.set(n, c); propios.push(c);
    if (c.pasos) n.setAttribute('data-m-pasos', '');
  }));
  lectores.forEach(L => $$(L.selector, raiz).forEach(n => {
    if (L.hechos.has(n)) return;
    L.hechos.add(n);
    const c = L.construir(n, contexto);
    if (!c) return;
    lec.set(n, [...(lec.get(n) || []), c]); propios.push(c);
    n.setAttribute('data-m-momentos', '');
  }));
  return propios;
}
/* los momentos que los lectores (Motor.momentosDe) leyeron en un nodo */
const momentosLeidos = nodo => (lec.get(nodo) || []).flatMap(c => c.momentos?.() || []);

function preparar() {
  slides = $$(DIAPOSITIVAS, lienzo).filter(el => !el.classList.contains('m-oculta'));
  /* estilo «a los lados»: un título que no cabe en un renglón a 96 px (más de 31 letras) va a 84, y el de más de 40, a 72 (estilo-lados.css) */
  if (document.documentElement.dataset.estilo) slides.forEach(el => $$('h2', el).forEach(h => {
    if (h.parentElement !== el) return;
    const n = h.textContent.trim().length;
    h.classList.toggle('titulo-medio', n > 31 && n <= 40); h.classList.toggle('titulo-largo', n > 40);
  }));
  /* secuencias: primero su preparar() (puede construir el SVG del escenario) y después los objetos del escenario */
  $$(':scope > section.secuencia', lienzo).forEach(sec => {
    const S = { el: sec, id: sec.id, esc: $(':scope > .escenario', sec), capas: $$(':scope > .diapositiva', sec),
      def: defsSec[sec.id] || {}, ctls: [], base: [], marcados: [], focos: [], momentos: new Map(), propios: new Map(), eventosFoco: new Map() };
    secuencias.push(S);
    S.capas.forEach(c => secDe.set(c, S));
    S.def.preparar?.(sec);
    if (S.esc) S.ctls = piezas(S.esc, sec);
  });
  $$(DIAPOSITIVAS, lienzo).forEach(el => {
    $$(':scope > h1, :scope > h2', el).forEach(h => {
      if (!h.querySelector(':scope > .m')) h.innerHTML = `<span class="m">${h.innerHTML}</span>`;
      h.classList.add('mascara');
    });
    const propios = piezas(el, el);
    defs[el.id]?.preparar?.(el);
    planes.set(el, planear(el, propios));
  });
  secuencias.forEach(planearSecuencia);
}

function normalizarPasos(p) {
  const out = {};
  if (Array.isArray(p)) p.forEach((f, i) => { if (f) out[i + 1] = f; });
  else if (p) for (const k in p) out[+k] = p[k];
  return out;
}

function planear(el, ctls) {
  const def = defs[el.id] || {};
  const auto = def.automatico !== false;
  const unidades = [], items = [];
  /* dónde buscan sus actores los verbos (data-de): la diapositiva y, en una secuencia, también su escenario */
  const S = secDe.get(el), raices = S && S.esc ? [el, S.esc] : [el];
  if (auto) {
    const recorrer = padre => [...padre.children].forEach(h => {
      if (h.matches('script, template')) return;
      if (esPaso(h)) return;
      if (h.matches(CONTENEDORES)) return recorrer(h);
      unidades.push(h);
    });
    recorrer(el);
    let n = 0;
    $$('[data-paso], [data-m-pasos]', el).forEach(nodo => {
      if (nodo.hasAttribute('data-m-interno')) return;
      if (nodo.dataset.paso === '0') {
        if (nodo.dataset.sale) items.push(itemInicial(nodo));
      } else if (nodo.hasAttribute('data-paso')) {
        const k = pasoDe(nodo) ?? n + 1; n = Math.max(n, k);
        items.push(itemDe(nodo, k, raices));
      }
      if (nodo.hasAttribute('data-m-pasos')) ctl.get(nodo).pasos().forEach(p => {
        const k = p.paso ?? n + 1; n = Math.max(n, k);
        items.push(Object.assign({}, p, { paso: k }));
      });
    });
    /* los momentos de los lectores (Motor.momentosDe): en una diapositiva, «en» es el número del paso */
    $$('[data-m-momentos]', el).forEach(nodo => momentosLeidos(nodo).forEach(m => {
      const t = String(m.en ?? '').trim();
      if (!/^\d+$/.test(t) || +t < 1) return avisar(`momento «${t}» no válido en ${describir(nodo)} (en una diapositiva se escribe el número del paso: 1, 2…)`);
      items.push({ paso: +t, entrar: m.entrar });
    }));
  }
  const propios = normalizarPasos(def.pasos);
  const total = Math.max(0, ...items.map(i => i.paso), ...Object.keys(propios).map(Number));
  return { def, auto, unidades, items, propios, total, ctls };
}

/* un elemento con data-paso: entra en su paso y, si tiene data-sale, se atenúa u oculta en el siguiente.
   Con data-verbo="sostener" no cambia nada: ni se oculta antes ni entra (el paso existe para hablar). */
function itemDe(nodo, k, raices) {
  const quieto = verboDe(nodo) === 'sostener';
  return {
    paso: k, sale: nodo.dataset.sale,
    reset: () => { if (!quieto) resetNodo(nodo); },
    entrar: (tl, at) => entrarNodo(nodo, tl, at, raices),
    salir: (tl, at) => nodo.dataset.sale === 'ocultar' ? A.ocultar(nodo, tl, at) : A.atenuar(nodo, tl, at)
  };
}
/* data-paso="0" con data-sale: entra con la diapositiva y sale en el paso 1 */
function itemInicial(nodo) {
  return { paso: 0, sale: nodo.dataset.sale, reset: () => gsap.set(nodo, { opacity: 1 }), entrar() {}, salir: itemDe(nodo, 0).salir };
}

function resetNodo(nodo) {
  ctl.get(nodo)?.reset?.();
  if (nodo.matches('.subraya')) return gsap.set(nodo.querySelector(':scope > .trazo-sub'), { scaleX: 0 });
  if (nodo instanceof SVGElement && !nodo.matches('svg')) { gsap.set(nodo, { opacity: 1 }); return A.ocultarGrupo(M.hojasPropias(nodo)); }
  gsap.set(nodo, { opacity: 0 });
}

function entrarNodo(nodo, tl, at, raices) {
  if (nodo.dataset.verbo && conVerbo(nodo, tl, at, raices)) return;
  if (nodo.matches('.subraya')) return tl.to(nodo.querySelector(':scope > .trazo-sub'), { scaleX: 1, duration: .7, ease: 'expo.inOut' }, at);
  if (nodo instanceof SVGElement && !nodo.matches('svg')) { A.dibujarGrupo(M.hojasPropias(nodo), tl, at); return anidados(nodo, tl, at + .1); }
  const padre = nodo.parentElement;
  if (padre && padre.matches('.relevo')) {
    [...padre.children].forEach(h => { if (h !== nodo) A.ocultar(h, tl, at); });
    return entradaUnidad(nodo, tl, at + .3);
  }
  entradaUnidad(nodo, tl, at);
}

/* los componentes anidados en u (sin paso ni momento propio) entran con u, una vez cada uno */
function anidados(u, tl, at) { $$('*', u).forEach(n => { const k = ctl.get(n); if (k && k.entrada && libre(n, u)) k.entrada(tl, at); }); }
/* cómo entra cada pieza según lo que es */
function entradaUnidad(u, tl, at) {
  const c = ctl.get(u);
  if (c) { tl.set(u, { opacity: 1 }, at); c.entrada(tl, at); anidados(u, tl, at + .1); return; }
  if (u.matches('h1, h2')) return A.mascara(u, tl, at);
  if (u.matches('.pregunta')) {
    A.palabrasEntran(u, tl, at);
    $$('.subraya', u).forEach(s => { if (libre(s, u)) tl.to(s.querySelector('.trazo-sub'), { scaleX: 1, duration: .7, ease: 'expo.inOut' }, at + .9); });
    return;
  }
  if (u.matches('hr.regla')) return tl.fromTo(u, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'expo.inOut' }, at);
  A.sube(u, tl, at);
  if (u.matches('[data-contar]')) A.contar(u, tl, at + .1);
  $$('[data-contar]', u).forEach(n => { if (libre(n, u)) A.contar(n, tl, at + .1); });
  $$('.subraya', u).forEach(s => { if (libre(s, u)) tl.to(s.querySelector('.trazo-sub'), { scaleX: 1, duration: .7, ease: 'expo.inOut' }, at + .5); });
  anidados(u, tl, at + .1);
}

/* ---------- verbos (SISTEMA.md §3): el enganche ----------
   Un elemento con data-verbo que entra (data-paso en una diapositiva, data-en en un escenario) llama a
   Motor.verbos[nombre](nodo, tl, at, op). op lleva sus data-* (como texto) más op.actores, los elementos que
   dice data-de (buscados en la diapositiva y en el escenario de su secuencia) o [nodo] si no hay data-de, y op.raiz.
   Antes, el motor deja el nodo visible en «at» (estaba oculto hasta su paso); el verbo pone su estado de partida con
   fromTo o set. Si el verbo no existe, entra con la entrada por defecto y queda un aviso «Verbo desconocido».
   SOSTENER no anima. */
const verboDe = n => (n.dataset.verbo || '').trim().toLowerCase();
function conVerbo(nodo, tl, at, raices = []) {
  const nombre = verboDe(nodo);
  if (nombre === 'sostener') return true;
  const f = M.verbos && M.verbos[nombre];
  if (typeof f !== 'function') {
    avisar(`Verbo desconocido: «${nombre}» (${lugar(nodo)}); entra con la entrada por defecto`);
    return false;
  }
  let actores = [nodo];
  if (nodo.dataset.de) {
    try { actores = [...new Set(raices.filter(Boolean).flatMap(r => $$(nodo.dataset.de, r)))]; } catch (e) { actores = []; }
    if (!actores.length) avisar(`Verbo «${nombre}»: data-de="${nodo.dataset.de}" no encuentra actores (${lugar(nodo)})`);
  }
  /* 17 dic (variantes con botón, interaccion.js): lo que está en una variante oculta no se mide ni se dibuja. Si todos los
     actores están ahí, el verbo no hace nada; al elegir esa variante, la diapositiva se reconstruye y el verbo corre */
  const oculto = a => !!(a && a.closest && a.closest('[data-variante][hidden]'));
  if (actores.some(oculto)) {
    const vis = actores.filter(a => !oculto(a));
    if (!vis.length) { mostrarNodo(nodo, tl, at); return true; }
    actores = vis;
  }
  const op = Object.assign({}, nodo.dataset, { actores, raiz: raices[0] || nodo.parentElement });
  mostrarNodo(nodo, tl, at);
  f(nodo, tl, at, op);
  return true;
}
/* deja visible lo que resetNodo ocultó: el grupo SVG con sus trazos dibujados, o el elemento */
function mostrarNodo(nodo, tl, at) {
  tl.set(nodo, { opacity: 1 }, at);
  if (!(nodo instanceof SVGElement) || nodo.matches('svg')) return;
  M.hojasPropias(nodo).forEach(h => {
    if (!A.esTrazo(h)) return tl.set(h, { opacity: 1 }, at);
    tl.set(h, { strokeDashoffset: 0 }, at);
    if (h._m) tl.set(h._m.punta, { opacity: 1 }, at);
  });
}

/* ---------- secuencias (SISTEMA.md §2): el plan del escenario ----------
   Cada momento «d.k» (diapositiva d de la secuencia, paso k; k = 0 es la entrada de esa diapositiva) junta lo que
   pasa en el escenario: lo que entra (data-en), lo que sale (data-sale-en + data-sale), el foco (data-foco-en),
   las clases (data-clase-en), los pasos de un objeto del escenario (data-pasos-en) y los momentos propios (JS).
   Los pasos de cada diapositiva de la secuencia son los de su capa más los de sus momentos. */
const AT_ESC = .25;                          // el escenario entra después del título
const HOJAS_FOCO = 'rect, path, line, circle, ellipse, polyline, polygon, text, image, use';
function momento(txt, S, nodo) {
  const m = String(txt ?? '').trim().match(/^(\d+)(?:\.(\d+))?$/);
  if (!m || +m[1] < 1 || +m[1] > S.capas.length) {
    avisar(`Secuencia «${S.id}»: momento «${txt ?? ''}» no válido en ${describir(nodo)} (se escribe diapositiva.paso, de 1.0 a ${S.capas.length}.N)`);
    return null;
  }
  return [+m[1], +(m[2] || 0)];
}
function planearSecuencia(S) {
  const maximo = Array(S.capas.length + 1).fill(0), focoEn = new Map();
  const agregar = (m, item) => {
    if (!m) return;
    const key = m.join('.');
    if (!S.momentos.has(key)) S.momentos.set(key, []);
    S.momentos.get(key).push(item);
    maximo[m[0]] = Math.max(maximo[m[0]], m[1]);
  };
  const esc = S.esc;
  if (esc) {
    /* lo que no tiene momento entra con la primera diapositiva, en cascada */
    const recorrer = padre => [...padre.children].forEach(h => {
      if (h.matches('script, template, [data-en]')) return;
      if (h.matches(CONTENEDORES)) return recorrer(h);
      S.base.push(h);
    });
    recorrer(esc);
    $$('[data-paso]', esc).forEach(x => {
      if (!x.hasAttribute('data-m-interno')) avisar(`Secuencia «${S.id}»: data-paso no vale en el escenario (${describir(x)}); se escribe data-en="diapositiva.paso"`);
    });
    /* el atenuado del foco va por las hojas (no se anidan, así no se multiplica) */
    $$(HOJAS_FOCO, esc).forEach(h => h.setAttribute('data-m-hoja', ''));
    $$('.punta', esc).forEach(h => h.setAttribute('data-m-hoja', ''));
    const textos = $$(BLOQUES + ', img, canvas, video', esc).filter(e => !(e instanceof SVGElement));
    textos.filter(e => !e.querySelector(BLOQUES)).forEach(h => h.setAttribute('data-m-hoja', ''));

    S.marcados = $$('[data-en], [data-sale-en], [data-foco-en], [data-clase-en]', esc);
    S.marcados.forEach(x => {
      x._mClase = x.getAttribute('class');
      if (x._m) x._m.puntaClase = x._m.punta.getAttribute('class');
      if (x.hasAttribute('data-en')) {
        const m = momento(x.dataset.en, S, x);
        if (m) { const it = itemDe(x, m[1], [esc, S.capas[m[0] - 1]]); agregar(m, { reset: it.reset, entrar: it.entrar }); }
      }
      if (x.hasAttribute('data-sale-en')) agregar(momento(x.dataset.saleEn, S, x), { salir: (tl, at) => salirEscenario(x, tl, at) });
      (x.dataset.claseEn || '').trim().split(/\s+/).filter(Boolean).forEach(par => {
        const i = par.lastIndexOf(':'), c = i > 0 ? par.slice(i + 1) : '';
        if (!c || c === '-') return avisar(`Secuencia «${S.id}»: data-clase-en «${par}» no válido en ${describir(x)} (se escribe 2.1:clase o 3.0:-clase)`);
        const quitar = c.startsWith('-'), nombre = c.replace(/^[-+]/, '');
        agregar(momento(par.slice(0, i), S, x), { clase: (tl, at) => tl.call(marcarClase, [x, nombre, !quitar], at) });
      });
      if (x.hasAttribute('data-foco-en')) {
        S.focos.push(x);
        x.dataset.focoEn.trim().split(/\s+/).filter(Boolean).forEach(t => {
          const m = momento(t, S, x);
          if (!m) return;
          const key = m.join('.');
          if (!focoEn.has(key)) focoEn.set(key, []);
          focoEn.get(key).push(x);
          maximo[m[0]] = Math.max(maximo[m[0]], m[1]);
        });
      }
    });
    /* un objeto con pasos propios en el escenario (una recta, un bloque con foco, una figura 3D): cada paso va en el
       momento que diga data-pasos-en="1.1 1.2 2.1"; sin él, en los pasos de la primera diapositiva */
    $$('[data-m-pasos]', esc).forEach(nodo => {
      /* «3.1-16» vale por «3.1 3.2 … 3.16» (11 dic): las piezas de muchos pasos, como las tarjetas */
      const lista = (nodo.dataset.pasosEn || '').trim().split(/\s+/).filter(Boolean).flatMap(t => {
        const r = t.match(/^(\d+)\.(\d+)-(\d+)$/);
        return r && +r[3] >= +r[2] ? Array.from({ length: +r[3] - +r[2] + 1 }, (_, i) => r[1] + '.' + (+r[2] + i)) : [t];
      });
      let k = 0;
      ctl.get(nodo).pasos().forEach((p, i) => {
        k = p.paso ?? k + 1;
        agregar(lista.length ? momento(lista[i], S, nodo) : [1, k], { entrar: p.entrar });
      });
    });
    /* los momentos de los lectores (Motor.momentosDe), «d.k» */
    $$('[data-m-momentos]', esc).forEach(nodo => momentosLeidos(nodo).forEach(m => agregar(momento(m.en, S, nodo), { entrar: m.entrar })));
  }
  /* los momentos propios, escritos en JavaScript */
  for (const key in (S.def.momentos || {})) {
    const m = momento(key, S, S.el);
    if (!m) continue;
    S.propios.set(m.join('.'), S.def.momentos[key]);
    maximo[m[0]] = Math.max(maximo[m[0]], m[1]);
  }
  /* los pasos de cada diapositiva: los de su capa o los del escenario, los que sean más */
  S.capas.forEach((c, i) => { const p = planes.get(c); p.total = Math.max(p.total, maximo[i + 1]); });
  /* el foco se toma en su momento y se suelta en el siguiente (el siguiente paso, o la entrada de la diapositiva que sigue) */
  let antes = [];
  S.capas.forEach((c, i) => {
    for (let k = 0; k <= planes.get(c).total; k++) {
      const key = (i + 1) + '.' + k, f = focoEn.get(key) || [];
      if (f.length || antes.length) S.eventosFoco.set(key, f);
      antes = f;
    }
  });
  /* el texto de la capa deja libre el lado del escenario (C4, C5, C8) */
  S.capas.forEach(c => {
    const b = cajaDe(c);
    if (b && b.lado) { c.dataset.mLado = b.lado; c.style.setProperty('--capa', b.capa + 'px'); }
  });
}

/* lo que el escenario hace en el momento d.k: salidas, foco y clases al comienzo; entradas en cascada; lo propio al final */
function momentos(S, d, k, tl, at) {
  const key = d + '.' + k, lista = S.momentos.get(key) || [];
  lista.forEach(i => i.salir?.(tl, at));
  const f = S.eventosFoco.get(key);
  if (f) tl.call(ponerFoco, [S, f], at);
  lista.forEach(i => i.clase?.(tl, at));
  let n = 0;
  lista.forEach(i => { if (i.entrar) i.entrar(tl, at + .05 + n++ * MOV.cascada); });
  S.propios.get(key)?.(S.el, tl, at);
}
/* una clase en el elemento y en la punta de su flecha, si la tiene */
function marcarClase(x, nombre, poner) {
  x.classList.toggle(nombre, poner);
  x._m?.punta?.classList.toggle(nombre, poner);
}
/* un solo foco a la vez: el elegido toma el principal y lo demás del escenario baja a --atenuado (CSS, con filter) */
function ponerFoco(S, lista) {
  S.focos.forEach(x => marcarClase(x, 'es-foco', lista.includes(x)));
  S.esc.classList.toggle('hay-foco', lista.length > 0);
}
/* salir del escenario: atenuar es una clase (filter, otro canal que la opacidad de la entrada); ocultar baja la opacidad */
function salirEscenario(x, tl, at) {
  if (x.dataset.sale === 'ocultar') return tl.to([x, x._m?.punta].filter(Boolean), { opacity: 0, duration: .3 }, at);
  tl.call(marcarClase, [x, 'm-atenuado', true], at);
}
/* el escenario a su estado de antes de la primera diapositiva (reiniciar(sec) devuelve lo que movieron los momentos propios) */
function resetEscenario(S) {
  S.def.reiniciar?.(S.el);
  if (!S.esc) return;
  S.marcados.forEach(x => {
    if (x._mClase == null) x.removeAttribute('class'); else x.setAttribute('class', x._mClase);
    if (x._m && x._m.puntaClase != null) x._m.punta.setAttribute('class', x._m.puntaClase);
    if (x.hasAttribute('data-sale-en')) gsap.set([x, x._m?.punta].filter(Boolean), { opacity: 1 });
  });
  S.esc.classList.remove('hay-foco');
  S.ctls.forEach(c => c.reset?.());
  $$('.subraya > .trazo-sub', S.esc).forEach(t => gsap.set(t, { scaleX: 0 }));
  S.momentos.forEach(lista => lista.forEach(i => i.reset?.()));
}
function entradaEscenario(S, tl, at) {
  S.base.forEach((u, i) => entradaUnidad(u, tl, at + i * MOV.cascada));
}

/* ---------- la cámara: dónde va el escenario según la composición de la diapositiva ----------
   C3 y C6 a pantalla completa; C4 y C2 a un lado (el texto, al otro); C5 mitad y mitad; C7 y C8 reducido al lado;
   las demás (C1, C9 a C12, fija) lo ocultan. data-escenario="izquierda" lo pone a la izquierda, "oculto" lo oculta
   y "x y ancho alto" da la caja exacta. Las medidas salen del CSS (--esc-arriba, --esc-abajo, --esc-hueco, --capa-c4…). */
const CAJAS = { C3: 'completa', C6: 'completa', C2: 'c4', C4: 'c4', C5: 'c5', C7: 'c8', C8: 'c8' };
function cajaDe(el) {
  if (!el) return null;
  const v = (el.dataset.escenario || '').trim().toLowerCase();
  if (v === 'oculto') return null;
  const nums = v.split(/[\s,]+/).map(Number);
  if (nums.length === 4 && nums.every(Number.isFinite)) return { left: nums[0], top: nums[1], width: nums[2], height: nums[3] };
  const tipo = CAJAS[(el.dataset.composicion || 'C3').trim().toUpperCase()];
  if (!tipo) return null;
  const cs = getComputedStyle(el), px = (n, def) => { const x = parseFloat(cs.getPropertyValue(n)); return Number.isFinite(x) ? x : def; };
  const arriba = px('--esc-arriba', 230), alto = px('--esc-abajo', 980) - arriba;
  if (tipo === 'completa') return { left: 140, top: arriba, width: 1640, height: alto };
  const capa = px('--capa-' + tipo, { c4: 620, c5: 780, c8: 1000 }[tipo]), hueco = px('--esc-hueco', 80);
  const izquierda = v === 'izquierda';
  return { left: izquierda ? 140 : 140 + capa + hueco, top: arriba, width: 1640 - capa - hueco, height: alto, lado: izquierda ? 'izquierda' : 'derecha', capa };
}
const soloCaja = b => ({ left: b.left, top: b.top, width: b.width, height: b.height });
/* sin línea de tiempo, pone al instante el escenario de la diapositiva «a»: oculto, conserva la caja de la última
   diapositiva visible anterior (la misma que deja avanzar) o la del CSS si no hubo ninguna.
   Con línea de tiempo, mueve o cambia de tamaño el escenario desde la caja de «de» */
function camara(S, de, a, tl, at = 0) {
  if (!S.esc) return;
  const b1 = cajaDe(a);
  if (!tl) {
    let b = b1;
    for (let d = S.capas.indexOf(a) - 1; !b && d >= 0; d--) b = cajaDe(S.capas[d]);
    if (b) gsap.set(S.esc, soloCaja(b)); else gsap.set(S.esc, { clearProps: 'left,top,width,height' });
    gsap.set(S.esc, { autoAlpha: b1 ? 1 : 0 });
    return;
  }
  const b0 = cajaDe(de);
  if (b0 && b1) {
    const x = soloCaja(b0), y = soloCaja(b1);
    if (Object.keys(x).some(k => x[k] !== y[k])) tl.fromTo(S.esc, x, Object.assign(y, { duration: .8, ease: MOV.cambio }), at);
  } else if (b1) {
    tl.set(S.esc, soloCaja(b1), at);
    tl.fromTo(S.esc, { autoAlpha: 0 }, { autoAlpha: 1, duration: MOV.fundido, ease: 'power1.out' }, at);
  } else if (b0) tl.fromTo(S.esc, { autoAlpha: 1 }, { autoAlpha: 0, duration: MOV.fundido, ease: 'power1.out' }, at);
}

/* ---------- entrada y pasos ---------- */
function entrada(el) {
  const p = planes.get(el), tl = gsap.timeline();
  if (p.auto) {
    p.ctls.forEach(c => c.reset?.());
    $$('.subraya > .trazo-sub', el).forEach(t => gsap.set(t, { scaleX: 0 }));
    p.items.forEach(i => i.reset?.());
    let t = 0;
    p.unidades.forEach(u => { entradaUnidad(u, tl, t); t = u.matches('h1, h2') ? Math.max(t, .25) : t + MOV.cascada; });
  }
  /* en una secuencia: la primera diapositiva reinicia y dibuja el escenario; cada una suma sus momentos d.0 */
  const S = secDe.get(el);
  if (S) {
    const d = S.capas.indexOf(el) + 1;
    let at = AT_ESC;
    if (d === 1 && S.esc) { resetEscenario(S); entradaEscenario(S, tl, at); at += S.base.length * MOV.cascada; }
    momentos(S, d, 0, tl, at);
  }
  p.def.entrada?.(el, tl);
  /* las guías de mirada medidas (data-guia, interaccion.js, 13 dic): se ubican sobre su figura en cada entrada */
  M.guias?.(el);
  return tl;
}

function paso(el, k) {
  const p = planes.get(el), tl = gsap.timeline();
  p.items.filter(i => i.paso === k - 1 && i.sale).forEach(i => i.salir(tl, 0));
  p.items.filter(i => i.paso === k).forEach((i, n) => i.entrar(tl, .05 + n * MOV.cascada));
  const S = secDe.get(el);
  if (S) momentos(S, S.capas.indexOf(el) + 1, k, tl, 0);
  p.propios[k]?.(el, tl);
  return tl;
}

/* ---------- navegación ---------- */
const estatico = params.has('estatico') || params.has('prueba');
let cur = 0, step = 0, corriendo = [];
let pieIzq, pieDer, pieNum, pieCredito, progreso, titulo;
M.instantaneo = false;

/* al cambiar de diapositiva se paran temporizadores y animaciones que se repiten solas (detener de objetos y de diapositivas propias) */
function detenerTodo() {
  planes.forEach((p, el) => { p.ctls.forEach(c => c.detener?.()); p.def.detener?.(el); });
  secuencias.forEach(S => { S.ctls.forEach(c => c.detener?.()); S.def.detener?.(S.el); });
}
function detenerCapa(el) { const p = planes.get(el); p.ctls.forEach(c => c.detener?.()); p.def.detener?.(el); }
function terminar() { corriendo.forEach(t => t && t.progress(1)); corriendo = []; }
function sinTransicion() {
  lienzo.classList.add('sin-transicion');
  requestAnimationFrame(() => requestAnimationFrame(() => lienzo.classList.remove('sin-transicion')));
}

function mostrar(i, hasta = 0, instant = estatico) {
  corriendo.forEach(t => t && t.kill()); corriendo = [];
  detenerTodo();
  sinTransicion();
  const el = slides[i], S = secDe.get(el), p = planes.get(el);
  slides.forEach((s, k) => s.classList.toggle('on', k === i));
  secuencias.forEach(x => x.el.classList.toggle('on', x === S));
  cur = i; step = 0;
  const n = Math.min(hasta, p.total);
  if (S) mostrarEnSecuencia(S, el, n, instant || n > 0);
  else if (instant || n > 0) {
    M.verbos?.reiniciar?.(el);
    M.instantaneo = true;
    entrada(el).progress(1);
    for (let k = 1; k <= n; k++) paso(el, k).progress(1);
    M.instantaneo = false;
    step = n;
    gsap.set(el, { opacity: 1 });
  } else {
    M.verbos?.reiniciar?.(el);
    corriendo.push(entrada(el), gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: MOV.fundido, ease: 'power1.out' }));
  }
  marco(instant || n > 0);
}

/* ---------- secuencias: el estado es función de (diapositiva, paso) ----------
   Reconstruir lleva el escenario al estado de la diapositiva j (0 = la primera), paso «hasta», de una: reinicia lo que
   cambiaron los verbos y reproduce con progress(1), en orden, la entrada y los pasos de cada capa desde la primera
   (cada uno con sus momentos del escenario). Las capas anteriores quedan hechas pero ocultas: un verbo de su capa pudo
   mover actores del escenario. */
function reconstruirSecuencia(S, j, hasta) {
  M.verbos?.reiniciar?.(S.el);
  const antes = M.instantaneo;
  M.instantaneo = true;
  for (let d = 0; d <= j; d++) {
    const el = S.capas[d], total = planes.get(el).total, n = d < j ? total : Math.min(hasta, total);
    entrada(el).progress(1);
    for (let k = 1; k <= n; k++) paso(el, k).progress(1);
  }
  camara(S, null, S.capas[j]);
  M.instantaneo = antes;
}
function mostrarEnSecuencia(S, el, n, instant) {
  const j = S.capas.indexOf(el);
  if (instant) {
    reconstruirSecuencia(S, j, n);
    step = n;
    gsap.set([S.el, el], { opacity: 1 });
  } else {
    /* entrar animado: el escenario en el estado de la diapositiva anterior y, desde ahí, la entrada de esta */
    if (j > 0) reconstruirSecuencia(S, j - 1, Infinity); else M.verbos?.reiniciar?.(S.el);
    camara(S, null, el);
    gsap.set(el, { opacity: 1 });
    corriendo.push(entrada(el), gsap.fromTo(S.el, { opacity: 0 }, { opacity: 1, duration: MOV.fundido, ease: 'power1.out' }));
  }
  S.capas.forEach((c, d) => { if (d !== j) detenerCapa(c); });
}
/* avanzar a la diapositiva siguiente de la misma secuencia: el escenario sigue (no se reinicia), la capa cambia con un
   fundido de 0,3 s, el escenario se mueve si cambia la composición y corren los momentos d.0 */
function avanzarEnSecuencia(S, el) {
  terminar();
  const previa = slides[cur];
  detenerCapa(previa);
  cur = slides.indexOf(el); step = 0;
  el.classList.add('on');
  const tl = gsap.timeline();
  tl.fromTo(previa, { opacity: 1 }, { opacity: 0, duration: MOV.fundido, ease: 'power1.out' }, 0);
  tl.call(() => previa.classList.remove('on'), null, MOV.fundido);
  tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: MOV.fundido, ease: 'power1.out' }, .15);
  camara(S, previa, el, tl, 0);
  tl.add(entrada(el), .15);
  if (estatico) tl.progress(1); else corriendo.push(tl);
  marco();
}

function siguiente() {
  const el = slides[cur], p = planes.get(el);
  if (step < p.total) {
    terminar();
    step++;
    const t = paso(el, step);
    if (estatico) t.progress(1); else corriendo.push(t);
    marco();
  } else if (cur < slides.length - 1) {
    const S = secDe.get(el), sig = slides[cur + 1];
    if (S && secDe.get(sig) === S) avanzarEnSecuencia(S, sig); else mostrar(cur + 1);
  }
}
function anterior() {
  if (step > 0) mostrar(cur, step - 1, true);
  else if (cur > 0) mostrar(cur - 1, Infinity, true);
}
M.siguiente = siguiente;
M.anterior = anterior;
M.ir = (n, k = 0) => mostrar(Math.max(0, Math.min(slides.length - 1, n - 1)), k, k > 0 || estatico);
M.estado = () => ({ diapositiva: cur + 1, paso: step, pasos: planes.get(slides[cur]).total, total: slides.length,
  secuencia: secDe.get(slides[cur])?.id ?? null });

function marco(instantaneo = estatico) {
  const total = planes.get(slides[cur]).total;
  pieNum.textContent = `${cur + 1} / ${slides.length}`;
  pieIzq.textContent = cur === 0 ? M.t('Flechas, espacio o clic para avanzar · F pantalla completa') : titulo;
  if (pieCredito) pieCredito.hidden = slides[cur].classList.contains('portada');
  gsap.to(progreso, { width: (cur + (total ? step / total : 1)) / slides.length * 1920, duration: estatico ? 0 : .4, ease: 'power2.out' });
  history.replaceState(null, '', location.pathname + location.search + '#' + (cur + 1) + (step ? '.' + step : ''));
  /* para lo que sigue a la clase entera (el mapa de la secuencia de camara.js) */
  const detail = { diapositiva: cur + 1, paso: step, el: slides[cur], instantaneo };
  document.dispatchEvent(new CustomEvent('motor:cambio', { detail }));
  anunciarMostrado(detail);
}
/* 'motor:mostrado': la diapositiva quedó en su estado, después de la cámara y de todo lo que anima el cambio (entrada,
   paso, momentos del escenario). Al instante (reconstruir, ?estatico) sale enseguida; si se cambia antes de que
   termine, no sale el del estado que no llegó. Mismo detail que 'motor:cambio'. */
let mostradoT = null;
function anunciarMostrado(detail) {
  if (mostradoT) { mostradoT.kill(); mostradoT = null; }
  const emitir = () => { mostradoT = null; document.dispatchEvent(new CustomEvent('motor:mostrado', { detail })); };
  const resta = Math.max(0, ...corriendo.filter(Boolean).map(t => t.totalDuration() - t.totalTime()));
  if (resta < .01) emitir(); else mostradoT = gsap.delayedCall(resta + .02, emitir);
}

function leerHash() {
  const [s, k] = location.hash.slice(1).split('.').map(v => parseInt(v, 10));
  return [s >= 1 && s <= slides.length ? s - 1 : 0, k > 0 ? k : 0];
}

/* ---------- escenario ---------- */
const movilMQ = matchMedia('(orientation: portrait) and (max-width: 760px)');
const esMovil = () => movilMQ.matches || params.has('movil');
function ajustar() {
  if (esMovil()) return;
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  lienzo.style.transform = `translate(-50%,-50%) scale(${s})`;
}

/* celular en vertical: todas las diapositivas completas, una debajo de otra */
/* ?imprimir: todas las diapositivas en su estado final, a tamaño real, una por página (clase.py pdf las imprime con Chrome) */
const imprimir = params.has('imprimir');
/* desde la carga se sabe si la clase se lee (PDF o celular) en vez de presentarse: lo usan los módulos (el mapa de camara.js) */
M.leyendo = imprimir || esMovil();
function modoImprimir() {
  document.documentElement.classList.add('imprimir'); document.body.classList.add('imprimir');
  document.documentElement.dataset.tema = 'claro';
  M.instantaneo = true; M.lectura = true;
  leerTodo();
  lectoresFinales.forEach(f => f());
  M.instantaneo = false;
  piesDePagina();
}

function modoDesplazar() {
  document.documentElement.classList.add('desplazar'); document.body.classList.add('desplazar');
  const s = innerWidth / 1920;
  M.instantaneo = true; M.lectura = true;
  /* se escala cada diapositiva suelta y cada copia de una secuencia (desdoblar) */
  $$(':scope > .diapositiva, :scope > section.secuencia', lienzo).forEach(el => {
    el.style.transform = `scale(${s})`;
    el.style.marginBottom = (1080 * s - 1080) + 'px';
  });
  leerTodo();
  lectoresFinales.forEach(f => f());
  M.instantaneo = false;
  piesDePagina();
}

/* lectura: cada diapositiva en su estado final; en una secuencia, la copia j con el escenario en el estado de la j */
function leerTodo() {
  slides.forEach(el => {
    const S = secDe.get(el);
    if (S) { reconstruirSecuencia(S, S.capas.indexOf(el), Infinity); gsap.set(el, { opacity: 1 }); return; }
    M.verbos?.reiniciar?.(el);
    entrada(el).progress(1);
    for (let k = 1; k <= planes.get(el).total; k++) paso(el, k).progress(1);
  });
}

/* ---------- crédito (8 dic): autor, licencia y página del curso en el pie de cada diapositiva, junto al número, y una
   diapositiva final con la cita. Los datos los escribe clase.py en el <head> (entre las marcas «credito» y «/credito»);
   una clase sin publicacion.json no los tiene y se ve como antes: sin crédito, sin cita y sin pie en el PDF.
   La portada no lleva crédito: ya tiene el nombre ---------- */
const metaDe = n => document.querySelector(`meta[name="${n}"]`)?.content || '';
function datosCredito() {
  const autor = metaDe('author'), curso = metaDe('materiales');
  if (!autor || !curso) return null;
  const url = `mateob6.github.io${EN ? '' : '/es'}/materials/${curso}`;
  const lic = document.querySelector('link[rel="license"]') ? 'CC BY 4.0' : '';
  const [ap, nom] = metaDe('citation_author').split(',').map(x => x.trim());
  return { url, texto: [autor, lic, url].filter(Boolean).join(' · '), apa: ap && nom ? `${ap}, ${nom[0]}.` : autor,
    titulo: metaDe('citation_title'), anio: metaDe('citation_publication_date'), doi: metaDe('citation_doi'),
    taller: metaDe('materiales-tipo') === 'taller' };
}
const CREDITO = datosCredito();
const escapar = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

/* la última diapositiva: cómo citar la presentación en APA 7, con su DOI concepto si ya está en Zenodo (si no, con la
   página del curso). El título es el del registro de Zenodo (zenodo_admin.titulo_registro), con mayúscula tras los dos
   puntos: la misma cita que muestra el perfil (deckCitation en Perfil/src/data/materials.ts) */
function agregarCita() {
  const c = CREDITO;
  if (!c?.titulo) return;
  const t = c.titulo.replace(/: (\p{L})/u, (_, l) => ': ' + l.toUpperCase());
  let tipo = EN ? (c.taller ? 'Workshop slides' : 'Lecture slides') : (c.taller ? 'Diapositivas de taller' : 'Diapositivas de clase');
  /* en inglés, APA 7: el título original y su traducción entre corchetes (8 dic). document.title ya está traducido (traducirDOM) */
  const traducido = EN ? document.title.split('·')[0].trim() : '';
  if (traducido && traducido !== c.titulo) tipo = `${traducido}; ${tipo}`;
  const fuente = c.doi ? `Zenodo. https://doi.org/${c.doi}` : `https://${c.url}`;
  const todas = EN ? `All the slides of the ${c.taller ? 'workshop' : 'course'}` : `Todas las presentaciones del ${c.taller ? 'taller' : 'curso'}`;
  const s = Object.assign(document.createElement('section'), { className: 'diapositiva arriba cita-final' });
  s.dataset.composicion = 'fija';
  s.innerHTML = `<h2>${EN ? 'How to cite these slides' : 'Cómo citar esta presentación'}</h2>
    <ul class="referencias"><li>${escapar(c.apa)} (${escapar(c.anio)}). <i>${escapar(t)}</i> [${escapar(tipo)}]. ${escapar(fuente)}</li></ul>
    <p class="nota">${EN ? 'License CC BY 4.0: you may copy, adapt and share this material, crediting the source.'
      : 'Licencia CC BY 4.0: puedes copiar, adaptar y compartir este material citando la fuente.'}</p>
    <p class="nota">${todas}: ${escapar(c.url)}</p>`;
  lienzo.append(s);
}

/* el pie: a la izquierda el título (en la portada, la ayuda); a la derecha el crédito y el número */
function piePartes() {
  const div = (k, txt = '') => Object.assign(document.createElement('div'), { className: k, textContent: txt });
  const der = div('pie-der'), num = div('pie-num');
  let cred = null;
  if (CREDITO) { cred = div('pie-credito', CREDITO.texto); der.append(cred); }
  der.append(num);
  return { izq: div('pie-izq'), der, num, cred };
}

function crearMarco() {
  const p = piePartes();
  pieIzq = p.izq; pieDer = p.der; pieNum = p.num; pieCredito = p.cred;
  pieIzq.id = 'pie-izq'; pieDer.id = 'pie-der';
  progreso = Object.assign(document.createElement('div'), { id: 'progreso' });
  lienzo.append(pieIzq, pieDer, progreso);
  titulo = lienzo.dataset.titulo || document.title.split('·')[0].trim();
}

/* PDF y celular: el marco de la pantalla es uno solo y se oculta, así que cada página lleva su propio pie (antes del 8 dic
   el PDF salía sin pie). Las páginas son las diapositivas sueltas y las copias de cada secuencia (desdoblar) */
function piesDePagina() {
  if (!CREDITO) return;   /* sin datos de crédito, el PDF y el celular quedan como antes del 8 dic */
  const paginas = $$(':scope > .diapositiva, :scope > section.secuencia', lienzo);
  paginas.forEach((pg, i) => {
    if (pg.classList.contains('portada')) return;
    const p = piePartes();
    p.izq.textContent = titulo;
    p.num.textContent = `${i + 1} / ${paginas.length}`;
    const pie = Object.assign(document.createElement('div'), { className: 'pie-pagina' });
    pie.append(p.izq, p.der);
    pg.append(pie);
  });
}

function escuchar() {
  addEventListener('resize', ajustar);
  movilMQ.addEventListener('change', () => location.reload());
  addEventListener('keydown', e => {
    const k = e.key, enCtl = e.target.closest && e.target.closest('input, button, select, textarea');
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { if (enCtl && k !== 'PageDown') return; e.preventDefault(); siguiente(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { if (enCtl && k !== 'PageUp') return; e.preventDefault(); anterior(); }
    else if (k === 'Home') mostrar(0);
    else if (k === 'End') mostrar(slides.length - 1, Infinity, true);
    else if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
  });
  lienzo.addEventListener('click', e => { if (!e.target.closest(INTERACTIVO)) siguiente(); });
  let tx = null;
  addEventListener('touchstart', e => { tx = e.target.closest(INTERACTIVO) ? null : e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) dx < 0 ? siguiente() : anterior();
  });
  addEventListener('hashchange', () => {
    const [s, k] = leerHash();
    if (s !== cur || k !== step) mostrar(s, k, k > 0 || estatico);
  });
}

/* ---------- arranque: cuando las fuentes estén (las medidas dependen de ellas) ---------- */
function arrancar() {
  traducirDOM();
  agregarCita();
  numerar();
  armadores.forEach(f => f());
  if (imprimir || esMovil()) desdoblar();
  preparar();
  botonTema();
  crearMarco();
  if (imprimir) { modoImprimir(); M.listo = true; document.dispatchEvent(new Event('motor:listo')); return; }
  if (esMovil()) { modoDesplazar(); M.listo = true; return; }
  ajustar();
  escuchar();
  if (params.has('prueba')) { prueba(); return; }
  const [s, k] = leerHash();
  mostrar(s, k, k > 0 || estatico);
  M.listo = true;
  document.dispatchEvent(new Event('motor:listo'));
}

/* ---------- ?prueba: revisión automática (la usa herramientas/clase.py revisar) ----------
   Recorre todos los estados hacia adelante y hacia atrás (en una secuencia, cada estado de ida
   debe quedar igual al de vuelta). Después muestra cada diapositiva en su último paso y mide si algo
   se sale del área útil (140 px a los lados, nada por debajo de 1000 px) y cuántas palabras tiene. Las láminas a
   sangre (figure.lamina con data-modo pagina o panel) no cuentan: van fuera del área útil a propósito (14 dic).
   El resultado queda en <pre id="motor-prueba"> como JSON. */
/* la firma de un estado de la secuencia (escenario y capa a la vista): clases, estilos y atributos de cada elemento,
   ordenados. Avanzar y reconstruir deben dar la misma (SISTEMA.md §2: estado = función de diapositiva y paso). */
/* las identidades que deja GSAP al volver un elemento a su lugar (matrix(1,0,0,1,0,0), translate: none…) cuentan como nada */
const IDENTIDAD = /^(none|matrix\(1,\s*0,\s*0,\s*1,\s*0,\s*0\)|translate(3d)?\(0(px)?(,\s*0(px|%)?)*\))$/;
function firma(S, capa) {
  const estilo = x => [...x.style].filter(p => p !== 'transform-origin' && !(/^(transform|rotate|scale|translate)$/.test(p) && IDENTIDAD.test(x.style.getPropertyValue(p).trim())))
    .map(p => p + ':' + x.style.getPropertyValue(p)).sort().join(';');
  const uno = x => [...x.attributes].filter(a => a.name !== 'data-svg-origin' && !(a.name === 'transform' && IDENTIDAD.test(a.value.trim()))).map(a => {
    if (a.name === 'class') return x.classList.length ? 'class=' + [...x.classList].sort().join(' ') : '';
    if (a.name === 'style') { const e = estilo(x); return e ? 'style=' + e : ''; }
    return a.name + '=' + a.value;
  }).filter(Boolean).sort().join(' ');
  /* lo de adentro de una figura 3D (.tres) se pinta en cada cuadro desde la cámara: no es estado de la secuencia */
  return [S.esc, capa].filter(Boolean).flatMap(r => [r, ...r.querySelectorAll('*')]).filter(x => !x.parentElement?.closest('.tres'))
    .map(x => describir(x) + ' ' + uno(x));
}
/* 18 dic: las cajas de lo que se ve de una diapositiva (su capa y, si está en una secuencia, el escenario), en px de la
   diapositiva: cada línea de texto visible (con su bloque, para no comparar un párrafo consigo mismo) y lo que tiene
   tinta propia (imágenes, svg, canvas y cajas con fondo o borde). Lo transparente (opacity 0, visibility hidden,
   display none, también por un padre) no cuenta; lo atenuado sí. Las láminas a sangre no cuentan. */
function tintaVisible(raices) {
  const L = lienzo.getBoundingClientRect(), e = L.width / 1920;
  const caja = r => ({ x: (r.left - L.left) / e, y: (r.top - L.top) / e, w: r.width / e, h: r.height / e });
  const ve = x => x.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const sangre = x => x.closest('figure.lamina[data-modo="pagina"], figure.lamina[data-modo="panel"]');
  const bloque = q => { const t = q.closest('svg') && q.closest('text'); if (t) return t;
    let b = q; while (b.parentElement && getComputedStyle(b).display.startsWith('inline')) b = b.parentElement; return b; };
  const textos = [], cosas = [], tapas = [], marcos = [];
  /* una caja sin borde y del color del fondo no se ve como caja: no es un marco que un texto pueda cruzar */
  const fondoPagina = getComputedStyle(document.body).backgroundColor;
  let marcoVisible = false;
  /* lo que un contenedor recorta (overflow hidden o clip; un svg anidado) no se ve: la caja se corta a la del contenedor
     (una tarjeta plegada esconde así su razón). Devuelve null si queda menos del 40 % a la vista. */
  const cortes = new Map();
  const corte = q => {
    if (cortes.has(q)) return cortes.get(q);
    let c = null;
    for (let x = q.parentElement; x && x !== document.body; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      const r = x.getBoundingClientRect();
      c = c ? { l: Math.max(c.l, r.left), t: Math.max(c.t, r.top), r: Math.min(c.r, r.right), b: Math.min(c.b, r.bottom) }
            : { l: r.left, t: r.top, r: r.right, b: r.bottom };
    }
    cortes.set(q, c);
    return c;
  };
  const recortar = (q, r) => {
    const c = corte(q);
    if (!c) return r;
    const l = Math.max(r.left, c.l), t = Math.max(r.top, c.t), w = Math.min(r.right, c.r) - l, h = Math.min(r.bottom, c.b) - t;
    if (w <= 0 || h <= 0 || w * h < .4 * r.width * r.height) return null;
    return { left: l, top: t, width: w, height: h };
  };
  for (const raiz of raices) {
    const tw = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode, q = n.parentElement;
      if (!q || !n.textContent.trim() || q.closest('script, style, .m-rotulo-fondo') || sangre(q) || !ve(q)) continue;
      /* la puntuación sola (una comilla grande de adorno) no es texto que se lea */
      if (!/[\p{L}\p{N}]/u.test(n.textContent)) continue;
      let rs;
      if (q.closest('svg')) {
        /* un rótulo girado: su caja derecha pisa a los vecinos aunque las letras no se toquen; no se compara */
        const m = q.getCTM?.();
        if (m && (Math.abs(m.b) > .01 || Math.abs(m.c) > .01)) continue;
        rs = [q.getBoundingClientRect()];
      }
      else { const rg = document.createRange(); rg.selectNodeContents(n); rs = [...rg.getClientRects()]; }
      for (const r0 of rs) { const r = r0.width > 2 && r0.height > 2 && recortar(q, r0); if (r) textos.push({ ...caja(r), q, b: bloque(q), t: n.textContent.trim() }); }
    }
    for (const x of raiz.querySelectorAll('img, svg, canvas, video, iframe, *')) {
      if (x.closest('svg') && x.tagName.toLowerCase() !== 'svg') continue;
      if (x.tagName.toLowerCase() === 'svg' && x.ownerSVGElement) continue;
      if (sangre(x) || !ve(x)) continue;
      const tag = x.tagName.toLowerCase();
      if (!/^(img|svg|canvas|video|iframe)$/.test(tag)) {
        const cs = getComputedStyle(x);
        const fondo = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
        const borde = ['Top', 'Right', 'Bottom', 'Left'].some(l => parseFloat(cs['border' + l + 'Width']) > 0 && cs['border' + l + 'Style'] !== 'none');
        if (!fondo && !borde && cs.backgroundImage === 'none') continue;
        marcoVisible = borde || (fondo && cs.backgroundColor !== fondoPagina);
        /* una caja de fondo opaco y posicionada tapa lo que va antes que ella en el documento (un panel que entra encima) */
        if (fondo && !/(rgba\([^)]*,\s*0?\.\d+\)|\/\s*0?\.\d+\s*\))/.test(cs.backgroundColor) && cs.position !== 'static') {
          const r = x.getBoundingClientRect();
          tapas.push({ ...caja(r), q: x });
        }
      }
      const r0 = x.getBoundingClientRect(), r = r0.width > 2 && r0.height > 2 && recortar(x, r0);
      if (r) {
        cosas.push({ ...caja(r), q: x });
        if (!/^(img|svg|canvas|video|iframe)$/.test(tag) && marcoVisible) marcos.push({ ...caja(r), q: x });
      }
    }
    /* las cajas dibujadas en SVG (rect, círculo, elipse, polígono) con trazo o relleno, para ver si un texto las cruza */
    for (const f of raiz.querySelectorAll('svg rect, svg circle, svg ellipse, svg polygon')) {
      if (f.closest('defs, clipPath, mask, pattern, marker') || sangre(f) || !ve(f)) continue;
      const cs = getComputedStyle(f);
      /* un color con alfa 0 es como «none» (las áreas de toque son transparentes); un relleno cuenta solo si es sólido
         (una barra), no una región translúcida (Venn, bandas), que lleva rótulos encima a propósito */
      const alfa = c => { const m = /rgba\([^)]*,\s*([\d.]+)\)/.exec(c) || /\/\s*([\d.]+)\s*\)/.exec(c); return m ? parseFloat(m[1]) : 1; };
      const op = parseFloat(cs.opacity);
      const trazo = cs.stroke !== 'none' && parseFloat(cs.strokeWidth) > 0 && parseFloat(cs.strokeOpacity) * alfa(cs.stroke) * op > .3;
      const relleno = cs.fill !== 'none' && parseFloat(cs.fillOpacity) * alfa(cs.fill) * op >= .9 && cs.fill !== fondoPagina;
      if (!trazo && !relleno) continue;
      const r0 = f.getBoundingClientRect(), r = r0.width > 8 && r0.height > 8 && recortar(f, r0);
      if (r) marcos.push({ ...caja(r), q: f });
    }
  }
  return { textos, cosas, tapas, marcos };
}
/* dos líneas de texto de bloques distintos que se pisan (más de 4 px de ancho y un tercio del alto de la más baja) */
function textosMontados(textos, tapas = [], marcos = []) {
  const dentro = t => t.x > -4 && t.y > -4 && t.x + t.w < 1924 && t.y + t.h < 1084;
  const cruce = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  /* lo que queda bajo una caja opaca que se pinta encima (va después en el documento y no lo contiene) no se ve */
  const tapado = t => tapas.some(c => !c.q.contains(t.q) && (t.q.compareDocumentPosition(c.q) & Node.DOCUMENT_POSITION_FOLLOWING)
    && cruce(t, c) > .9 * t.w * t.h);
  const ts = textos.filter(t => dentro(t) && !tapado(t)), pares = [];
  for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) {
    const a = ts[i], b = ts[j];
    if (a.b === b.b || a.b.contains(b.b) || b.b.contains(a.b)) continue;
    const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    if (w <= 4 || h <= Math.min(a.h, b.h) / 3) continue;
    if (a.t === b.t && w > .8 * Math.min(a.w, b.w)) continue;          /* el mismo texto dos veces (halo, sombra) */
    pares.push([a.t, b.t]);
  }
  /* un texto que cruza el borde de una caja que no es suya: entre el 15 y el 85 % de su línea cae dentro (entero dentro
     es su rótulo; entero fuera no la toca). Así se vio la nota de la D5 sobre la caja «Dos» (18 dic). */
  const ms = marcos.filter(m => dentro(m) && !tapado(m));
  /* un relleno dentro de la caja del rótulo (la comunalidad como barra de avance) es parte de esa caja: no se cruza */
  const contiene = (A, B) => A.x <= B.x + 2 && A.y <= B.y + 2 && A.x + A.w >= B.x + B.w - 2 && A.y + A.h >= B.y + B.h - 2;
  /* lo que va entre dos zonas a propósito (la ficha ambigua del arrastre, o lo marcado con data-cruza) no se avisa */
  const aProposito = q => q.closest('.m-ambigua, [data-cruza]');
  for (const t of ts) for (const m of ms) {
    if (m.q.contains(t.q) || t.q.contains(m.q) || aProposito(t.q) || aProposito(m.q)) continue;
    /* la nota de un verbo (SEÑALAR, CONTENER…) lleva un borde del color del fondo justo para poder cruzar líneas y cajas
       (verbos.css); contra otro texto sí cuenta */
    if (t.q.closest('.v-nota, .v-rotulo')) continue;
    if (ms.some(M => M !== m && contiene(M, t) && contiene(M, m))) continue;
    const i = cruce(t, m), area = t.w * t.h;
    const w = Math.min(t.x + t.w, m.x + m.w) - Math.max(t.x, m.x), h = Math.min(t.y + t.h, m.y + m.h) - Math.max(t.y, m.y);
    if (w > 4 && h > 4 && i > .15 * area && i < .85 * area) pares.push([t.t, '(borde de ' + describir(m.q) + ')']);
  }
  return pares;
}
function prueba() {
  const res = { diapositivas: slides.length, pasos: [], ida: 0, vuelta: 0, fuera: [], palabras: [], repetidas: [], montados: [], alto: [], errores };
  try {
    /* primero el recorrido, con la clase recién cargada: en cada estado de una secuencia, lo que deja avanzar (ida)
       debe ser lo mismo que reconstruirlo (vuelta). Así se nota también lo que un momento propio no devuelve al reiniciar. */
    mostrar(0, 0, true);
    let n = 0;
    const ida = new Map();
    /* 29 nov: lo de otra diapositiva o secuencia que se ve sobre la actual (un actor de un verbo con visibility:
       visible en línea se escapaba del padre oculto: la D6 del taller de AFE se veía sobre la D7) */
    let vista = -1;
    const fugas = () => {
      if (vista === cur) return;
      vista = cur;
      const S = secDe.get(slides[cur]), raiz = S ? S.el : slides[cur];
      for (const o of lienzo.children) {
        if (o === raiz || !o.matches('.diapositiva, .secuencia')) continue;
        const x = [...o.querySelectorAll('[style*="visibility"]')].find(y => getComputedStyle(y).visibility === 'visible'
          && getComputedStyle(y).opacity !== '0' && y.getBoundingClientRect().width > 0);
        if (x) { avisar(`D${cur + 1}: se ven elementos de otra diapositiva (${o.id || o.className} → <${x.tagName.toLowerCase()}${x.id ? '#' + x.id : ''}>)`); break; }
      }
    };
    /* 18 dic: textos que se pisan, en cada estado (la D5 de la Clase 6 de Estadística PUJ montaba una nota sobre una caja
       del árbol solo en un paso). Una vez por diapositiva y par de textos, con el primer paso donde pasa. */
    const vistos = new Set();
    const montados = () => {
      lienzo.classList.add('sin-transicion');            /* se mide donde queda cada cosa, no a mitad de una transición */
      const S = secDe.get(slides[cur]);
      const raices = [slides[cur], ...(S && S.esc && getComputedStyle(S.esc).visibility !== 'hidden' ? [S.esc] : [])];
      const tinta = tintaVisible(raices);
      for (const [a, b] of textosMontados(tinta.textos, tinta.tapas, tinta.marcos)) {
        const k = cur + '|' + [a, b].sort().join('|');
        if (vistos.has(k)) continue;
        vistos.add(k);
        res.montados.push({ diapositiva: cur + 1, paso: step, a: a.slice(0, 60), b: b.slice(0, 60) });
      }
    };
    const anotar = () => { fugas(); try { montados(); } catch (err) { errores.push('prueba (montados): ' + (err && err.stack || err)); }
      const S = secDe.get(slides[cur]); if (S) ida.set(cur + '.' + step, firma(S, slides[cur])); };
    const comparar = () => {
      const S = secDe.get(slides[cur]), a = ida.get(cur + '.' + step);
      if (!S || !a) return;
      const b = firma(S, slides[cur]), k = a.findIndex((x, i) => x !== b[i]);
      if (k >= 0 || a.length !== b.length)
        avisar(`Secuencia «${S.id}»: D${cur + 1}.${step} queda distinto al ir que al volver (${(a[k] || '—').slice(0, 160)} ≠ ${(b[k] || '—').slice(0, 160)})`);
    };
    anotar();
    while (!(cur === slides.length - 1 && step === planes.get(slides[cur]).total) && n < 5000) { siguiente(); n++; anotar(); }
    res.ida = n + 1;
    n = 0;
    comparar();
    while (!(cur === 0 && step === 0) && n < 5000) { anterior(); n++; comparar(); }
    res.vuelta = n + 1;
  } catch (err) { errores.push('prueba (recorrido): ' + (err && err.stack || err)); }
  try {
    /* después, cada diapositiva en su último paso: lo que se sale del área útil y las palabras */
    const L = lienzo.getBoundingClientRect(), e = L.width / 1920;
    slides.forEach((el, i) => {
      mostrar(i, Infinity, true);
      res.pasos.push(planes.get(el).total);
      let abajo = 0, derecha = 0, izquierda = 1920;
      /* en una secuencia se mide también el escenario (si está a la vista) */
      const S = secDe.get(el), esc = S && S.esc && getComputedStyle(S.esc).visibility !== 'hidden' ? S.esc : null;
      [...el.querySelectorAll('*'), ...(esc ? [esc, ...esc.querySelectorAll('*')] : [])].forEach(x => {
        /* de un SVG se mide solo el de afuera (su caja en la diapositiva); de un svg anidado, getBoundingClientRect
           da la caja de su contenido, no la de su marco (la cámara de camara.js es un svg anidado que recorta) */
        if (x.closest('svg') && (x.tagName.toLowerCase() !== 'svg' || x.ownerSVGElement)) return;
        if (getComputedStyle(x).position === 'absolute' && x.closest('.mascara')) return;
        /* 14 dic: las láminas a sangre (página completa o panel) se salen a propósito; la franja sí se mide */
        if (x.closest('figure.lamina[data-modo="pagina"], figure.lamina[data-modo="panel"]')) return;
        const r = x.getBoundingClientRect();
        if (!r.width || !r.height) return;
        abajo = Math.max(abajo, (r.bottom - L.top) / e);
        derecha = Math.max(derecha, (r.right - L.left) / e);
        izquierda = Math.min(izquierda, (r.left - L.left) / e);
      });
      if (abajo > 1000 || derecha > 1800 || izquierda < 120)
        res.fuera.push({ diapositiva: i + 1, abajo: Math.round(abajo), derecha: Math.round(derecha), izquierda: Math.round(izquierda) });
      /* 18 dic: dónde queda el contenido en el alto, en el último paso: el aire entre el título y el contenido (arriba) y entre
         el contenido y el borde útil de 980 px (abajo). Al centrar, el motor deja abajo a lo sumo unos 56 px más que arriba
         (motor.css, «centro óptico»); con .arriba o con posiciones fijas el contenido puede quedar pegado al título y
         la mitad de abajo vacía. Se mide la tinta visible (textos, imágenes, figuras y cajas con fondo o borde). */
      if (!el.matches('.portada, .titulo-seccion, .referencias, .cierre, .cita-final')) {
        lienzo.classList.add('sin-transicion');
        const { textos, cosas } = tintaVisible([el, ...(esc ? [esc] : [])]);
        const tit = [...el.querySelectorAll(':scope > h2, :scope > .titulos, :scope > .bajada')];
        let bajoTitulo = tit.length ? Math.max(...tit.map(t => { const r = t.getBoundingClientRect(); return (r.bottom - L.top) / e; })) : 96;
        /* lo que va pegado al título (a 24 px o menos) y es de una línea (64 px o menos), como un contador de pastillas o
           una bajada propia, es cabecera y no cuerpo */
        for (const x of el.children) {
          if (tit.includes(x) || !x.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
          const r = x.getBoundingClientRect(), y = (r.top - L.top) / e, h = r.height / e;
          if (h > 0 && h <= 64 && y >= bajoTitulo - 2 && y <= bajoTitulo + 24) { tit.push(x); bajoTitulo = y + h; }
        }
        const deTitulo = q => tit.some(t => t.contains(q)) || q.closest('.pie-izq, .pie-der, .mapa-secuencia');
        const cuerpo = [...textos, ...cosas].filter(c => !deTitulo(c.q) && c.y < 1000 && c.y + c.h > 0);
        if (cuerpo.length) {
          const sube = Math.min(...cuerpo.map(c => c.y)), baja = Math.max(...cuerpo.map(c => c.y + c.h));
          res.alto.push({ diapositiva: i + 1, arriba: Math.round(sube - bajoTitulo), abajo: Math.round(980 - baja) });
        }
      }
      const cuenta = t => (t || '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
      /* las palabras que se leen: sin el título (29 nov: el tope de STYLE.md regla 9 es del cuerpo) ni los rótulos y
         números de las figuras SVG */
      /* 17 dic: lo de una variante oculta no se cuenta (innerText ya no lo trae), y el código y su salida tampoco, salvo sus
         comentarios */
      const fuera = [...el.querySelectorAll('svg'), ...el.querySelectorAll(':scope > h2, :scope > .titulos')]
        .filter(s => !s.closest('[data-variante][hidden]'));
      const codigo = [...el.querySelectorAll('pre.codigo, pre.salida')].filter(s => !s.closest('[data-variante][hidden]'));
      const comentarios = codigo.flatMap(s => [...s.querySelectorAll('.comentario')]);
      res.palabras.push(cuenta(el.innerText) - fuera.reduce((n, s) => n + cuenta(s.textContent), 0)
        - codigo.reduce((n, s) => n + cuenta(s.textContent), 0) + comentarios.reduce((n, s) => n + cuenta(s.textContent), 0));
      /* 3 dic: las cifras repetidas (STYLE.md, «Cantidad de información», regla 6: cada cifra en un solo lugar). El mismo
         número con decimales o con % escrito dos veces o más en el texto que se ve de la capa, sin el título, las
         referencias ni las figuras SVG. Es un aviso: un umbral repetido («< 0,05» y «≥ 0,05») también sale. */
      const veces = new Map();
      const tapado = n => { for (let q = n.parentElement; q && q !== el.parentElement; q = q.parentElement) { const cs = getComputedStyle(q); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0' || /opacity\(0\)/.test(cs.filter)) return true; } return false; };
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) {
        const n = tw.currentNode, q = n.parentElement;
        if (!q || q.closest('svg, h1, h2, .titulos, .referencias, cite, script, style') || tapado(n)) continue;
        (n.textContent.match(/[−-]?\d+[,.]\d+(?:[\s\u00a0\u202f]?%)?|\d+[\s\u00a0\u202f]?%/g) || [])
          .forEach(c => { const k = c.replace(/[\s\u00a0\u202f]/g, '').replace('-', '−'); veces.set(k, (veces.get(k) || 0) + 1); });
      }
      res.repetidas.push([...veces].filter(([, n]) => n > 1).map(([c, n]) => `${c} (${n} veces)`));
    });
  } catch (err) { errores.push('prueba: ' + (err && err.stack || err)); }
  res.textos = [...pedidos];
  res.idioma = M.idioma;
  /* 17 dic: las variantes con botón (interaccion.js) que hay, con las diapositivas donde están, para que clase.py revisar
     haga una pasada por cada valor que no es el de defecto (?variante=<clave>:<valor>) */
  try {
    const nums = x => { const d = x.closest('.diapositiva'); if (d) return [slides.indexOf(d) + 1].filter(i => i > 0);
      const S = secuencias.find(s => s.el.contains(x)); return S ? S.capas.map(c => slides.indexOf(c) + 1).filter(i => i > 0) : []; };
    res.variantes = (M.variantes?.inventario?.() || []).map(v => ({ clave: v.clave, preferencia: v.preferencia, defecto: v.defecto,
      valores: v.valores, diapositivas: [...new Set(v.elementos.flatMap(nums))].sort((a, b) => a - b) }));
  } catch (err) { errores.push('prueba (variantes): ' + (err && err.stack || err)); }
  const pre = document.createElement('pre');
  pre.id = 'motor-prueba'; pre.hidden = true; pre.textContent = JSON.stringify(res);
  document.body.append(pre);
  console.log('MOTOR-PRUEBA ' + pre.textContent);
}
const FUENTES = [['400 36px "IBM Plex Sans"', 'aá'], ['700 36px "IBM Plex Sans"', 'aá'], ['italic 400 36px "IBM Plex Sans"', 'a'],
  ['600 72px "Source Serif 4"', 'aá'], ['400 92px "Source Serif 4"', 'a¿'], ['italic 400 40px "Source Serif 4"', 'rρ'], ['500 40px "IBM Plex Mono"', '0,−']];
const fuentes = () => Promise.all(FUENTES.map(([f, t]) => document.fonts.load(f, t))).then(() => document.fonts.ready);
const inicio = () => Promise.race([fuentes(), new Promise(r => setTimeout(r, 3000))]).catch(() => {}).then(arrancar);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicio); else inicio();
})();
