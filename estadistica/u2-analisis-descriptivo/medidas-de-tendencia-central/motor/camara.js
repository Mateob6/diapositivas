/* motor/camara.js — cámara que se acerca a una región y vuelve (A), imagen que cambia de estado (B), mapa de la secuencia (C).
   Módulo del motor (27 nov 2026; GAP del taller de AFE). Contrato: SISTEMA.md. Uso: MOTOR.md («Cámara, pantallas y mapa»).
   Va después de verbos.js:  gsap → motor.js → objetos.js → verbos.js → … → camara.js → (la clase).

   MOMENTOS. Se escriben como data-en: «d.k» en el escenario de una secuencia y el número del paso en una diapositiva
   suelta (o en la capa de una secuencia). «0» es el estado de partida, sin animar. Cada lista es «momento:valor»
   separados por espacios. STYLE.md §5: la cámara se mueve solo con un clic (nunca mientras se lee) y un cambio de
   escala se anuncia antes en el texto (rótulo de cambio).

   A · CÁMARA, en cualquier <svg> con viewBox (un svg.diagrama del escenario, por ejemplo) o en una figure.pantalla
     data-camara-en="1.2:cola 1.3:#media 2.0:300,200,400,240 3.0:-"   a dónde mira en cada momento: una región con nombre
         (data-regiones), un #id del SVG (su caja en ese momento), «x,y,ancho,alto» en unidades de la figura; varias con
         «+» (la caja que las contiene); «-» vuelve a la vista completa.
     data-camara="cola"                el encuadre de partida (por defecto, la vista completa).
     data-regiones="cola 820 300 380 260; media 560 120 80 500"   o la ruta de un objeto {nombre: {x, y, w, h}}:
                                       data-regiones="DATOS.practica.capturas.p18_base"
     data-margen (en unidades de la figura; por defecto 4 % del lado mayor de la región + 1 % del ancho) ·
     data-zoom-max: lo más que se acerca respecto a la vista completa (2,5 en un svg, porque todo escala con la cámara,
     también los trazos y los rótulos; 4 en una pantalla).
     Cómo: el contenido del SVG se envuelve (en su primera entrada) en un <svg class="m-camara"> del tamaño del viewBox,
     que recorta a ese marco, y lo que se anima es su viewBox (0,9 s; el acercamiento, en escala logarítmica). Se escala
     el SVG, no se rasteriza: el texto y las capturas no se pixelan. El encuadre conserva la proporción del marco, cabe la
     región con su margen y no se sale de la figura.
   B · PANTALLA: una captura que pasa a otra alineada, con regiones que se agrandan y un recuadro que señala
     <figure class="pantalla" aria-label="La ventana de jamovi" data-camara-en="…" data-recuadro-en="…" data-rotulos="…">
       <img src="medios/p18.png" width="2940" height="1660" alt="…" data-regiones="…">
       <img src="medios/p19.png" alt="…" data-desde="2.0" data-regiones="…">
     </figure>
     data-desde (en cada img; admite varios momentos): desde ahí se ve esa captura, con un fundido cruzado de 0,6 s y sin
         moverse. Todas miden lo mismo: width y height de la primera (o data-tam="2940 1660" en la figure).
     Las regiones van en píxeles de la captura original y se buscan primero en la captura que se ve en ese momento
         (dos capturas pueden tener regiones con el mismo nombre y otra caja), después en la figure.
     data-recuadro-en="1.2:tabla 1.3:filas+celda 2.0:-"   el recuadro (principal, que se dibuja en 0,6 s; después de la
         cámara si ella se mueve) sobre cada región. Si cambia la captura y el momento no dice nada, los recuadros se van.
     data-rotulos="celda=0.87 en jamovi, 0,87 aquí; filas=301 estudiantes"   una nota corta junto al recuadro de esa
         región (debajo, o encima si la región está abajo). Se traduce sola (como data-rotulos de la recta).
     El recuadro y su nota tienen el mismo tamaño en pantalla con cualquier acercamiento (--u, en camara.css).
     data-recuadro-en y data-rotulos sirven también en cualquier svg con cámara.
     data-lados="celda=derecha; filas=arriba" (28 nov): de qué lado del recuadro va su nota (arriba, abajo, derecha o
         izquierda), para que no tape lo que se lee en la captura (STYLE.md, «nada se monta»). Sin él, debajo (encima si
         la región está abajo).
     data-velo (28 nov, GAP J; en la figure o el svg): mientras hay recuadros, lo demás de la figura baja al 60 % (la guía
         de mirada de STYLE.md §3 sobre una captura, que es una sola imagen y no se puede atenuar por partes). Sin
         recuadros, el velo se va. En el PDF y el celular no se pone.
   C · MAPA DE LA SECUENCIA (STYLE.md §3): dónde se va en una serie de pasos; es posición, no tiempo
     <ol class="mapa-pasos" id="afe" hidden data-rotular><li>Descriptivos</li> … <li>Ajuste</li></ol>   una vez, en #lienzo
     data-mapa="afe 3" (o data-mapa="3" si la clase tiene un solo mapa) en cada diapositiva (section suelta o capa de una
         secuencia): arriba a la derecha, los pasos numerados y el actual en el principal; los hechos, rellenos en línea.
         «afe 0» lo muestra sin paso actual. Sin data-mapa, el mapa se va.
     Al presentar hay un solo mapa para toda la clase (no parpadea entre diapositivas): el resalte se desplaza (0,5 s) y al
     retroceder salta. En el PDF y el celular cada diapositiva lleva su copia fija. data-rotular muestra el nombre del
     paso actual a la izquierda.

   JavaScript (momentos propios):  Motor.camara.de(nodo) → { ir(tl, at, destino), vista(), encuadre(destino) }
     destino: lo mismo que un valor de data-camara-en, o una caja {x, y, w, h} en unidades de la figura. Con valores
     absolutos, como los momentos declarativos: retroceder lo reconstruye.
*/
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap || !M.anim || !M.momentosDe) return;
const $$ = M.$$, MOV = M.mov;
const lienzo = document.getElementById('lienzo');

/* avisos de autoría: una vez cada uno; van por console.error para que ?prueba (clase.py revisar) los muestre */
const avisados = new Set();
function avisar(s) { if (avisados.has(s)) return; avisados.add(s); console.error('Motor.camara: ' + s); }
const describir = n => `<${n.tagName.toLowerCase()}${n.id ? '#' + n.id : ''}${n.getAttribute('class') ? '.' + n.getAttribute('class').trim().split(/\s+/).join('.') : ''}>`;

/* lo que se escribe en el DOM va con una décima: ida y vuelta dan el mismo texto */
const dec = v => Math.round(v * 10) / 10;
const caja = (x, y, w, h) => ({ x, y, w, h });
const union = cs => {
  const x = Math.min(...cs.map(c => c.x)), y = Math.min(...cs.map(c => c.y));
  return caja(x, y, Math.max(...cs.map(c => c.x + c.w)) - x, Math.max(...cs.map(c => c.y + c.h)) - y);
};
const texto = v => [v.x, v.y, v.w, v.h].map(dec).join(' ');

/* ======================= momentos ======================= */
const enEscenario = n => !!n.closest('.escenario');
/* «2» es «2.0» en el escenario; «0» es la partida */
function clave(m, esc) {
  const t = String(m).trim();
  if (/^0(\.0)?$/.test(t)) return '0';
  return esc && /^\d+$/.test(t) ? t + '.0' : t;
}
const orden = k => k === '0' ? [0, 0] : k.includes('.') ? k.split('.').map(Number) : [1, +k];
const comparar = (a, b) => { const x = orden(a), y = orden(b); return x[0] - y[0] || x[1] - y[1]; };
const antesOIgual = (a, b) => comparar(a, b) <= 0;
/* «1.2:tabla 2.0:-» → Map(clave → valor), en el orden escrito */
function pares(txt, esc, nodo, attr) {
  const out = new Map();
  String(txt || '').trim().split(/\s+/).filter(Boolean).forEach(t => {
    const i = t.indexOf(':');
    if (i <= 0 || i === t.length - 1) return avisar(`${attr}: «${t}» no válido en ${describir(nodo)} (se escribe momento:región, como 1.2:tabla o 3.0:-)`);
    out.set(clave(t.slice(0, i), esc), t.slice(i + 1));
  });
  return out;
}

/* ======================= regiones ======================= */
/* «tabla 0 332 941 398; filas …» o la ruta de un objeto en window («DATOS.practica.capturas.p18_base») */
function regionesDe(el) {
  const out = {}, t = ((el && el.dataset && el.dataset.regiones) || '').trim();
  if (!t) return out;
  if (/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(t)) {
    let o = window;
    for (const k of t.split('.')) o = o == null ? o : o[k];
    if (!o || typeof o !== 'object') { avisar(`data-regiones="${t}" no encuentra ese objeto (${describir(el)})`); return out; }
    for (const k in o) {
      const v = o[k];
      if (v && ['x', 'y', 'w', 'h'].every(z => Number.isFinite(+v[z]))) out[k] = caja(+v.x, +v.y, +v.w, +v.h);
    }
    return out;
  }
  t.split(';').map(s => s.trim()).filter(Boolean).forEach(s => {
    const p = s.split(/\s+/), n = p.slice(1).map(Number);
    if (p.length !== 5 || !n.every(Number.isFinite)) return avisar(`data-regiones: «${s}» no válido en ${describir(el)} (se escribe nombre x y ancho alto)`);
    out[p[0]] = caja(...n);
  });
  return out;
}
/* «celda=0.87 en jamovi; filas=301» → { celda: '0.87 en jamovi', … } */
function rotulosDe(el, campo = 'rotulos') {
  const out = {};
  String(el.dataset[campo] || '').split(';').forEach(s => {
    const i = s.indexOf('=');
    if (i > 0) out[s.slice(0, i).trim()] = s.slice(i + 1).trim();
  });
  return out;
}

/* ======================= A · la cámara de un SVG ======================= */
/* svg: el <svg class="m-camara"> cuyo viewBox se anima; base: la vista completa {x, y, w, h} */
function camara(svg, base, op = {}) {
  const asp = base.w / base.h, zmax = op.zmax > 1 ? op.zmax : 4;
  const ref = svg.querySelector(':scope > g.m-ref') || M.svg('g', { class: 'm-ref' }, svg);   // el espacio de la cámara, para medir
  /* --u: las unidades de la figura que hay en una milésima del ancho visible (el recuadro y su nota usan calc(N * var(--u))) */
  /* 3 dic: fuera del escenario, la nota nunca baja de 26 px en el lienzo de 1920 (28 × --u en pantalla): en una figura
     angosta --u crece. En el escenario no (su caja se anima entre composiciones y la medida no sería la misma al ir y al
     volver). La medida se toma al poner cada vista y se guarda la última buena. */
  const enEsc = !!svg.closest('.escenario');
  let factor = 1;
  const minimo = () => {
    if (enEsc) return 1;
    const o = svg.ownerSVGElement || svg, lz = document.getElementById('lienzo');
    const w = o.getBoundingClientRect().width, e = lz ? lz.getBoundingClientRect().width / 1920 : 1;
    if (w > 0 && e > 0) factor = Math.max(1, Math.round(928.6 / (w / e) * 100) / 100);
    return factor;
  };
  const poner = v => {
    svg.setAttribute('viewBox', texto(v));
    svg.style.setProperty('--u', (dec(v.w) / 1000 * minimo()).toFixed(4) + 'px');
  };
  const vista = () => { const b = svg.viewBox.baseVal; return caja(b.x, b.y, b.width, b.height); };
  /* la caja de un elemento en las unidades de la cámara (con sus transformaciones), sin depender del tamaño en pantalla */
  function cajaDe(el) {
    let b;
    try { b = el.getBBox(); } catch (e) { return null; }
    const m1 = ref.getCTM(), m2 = el.getCTM();
    if (!m1 || !m2) return caja(b.x, b.y, b.width, b.height);
    const m = m1.inverse().multiply(m2);
    const ps = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]
      .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
    const xs = ps.map(p => p.x), ys = ps.map(p => p.y);
    return caja(Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  }
  /* «tabla», «#id», «x,y,w,h», «a+b» o «-» → la caja (null = la vista completa) */
  function resolver(v, k = '0') {
    if (v && typeof v === 'object') return v;
    const t = String(v || '').trim();
    if (!t || t === '-') return null;
    const cs = t.split('+').map(p => {
      if (p.startsWith('#')) {
        let e = null;
        try { e = svg.querySelector(p); } catch (_) { e = null; }
        if (!e) { avisar(`la cámara no encuentra «${p}» dentro de su figura`); return null; }
        return cajaDe(e);
      }
      if (/^[−-]?\d/.test(p)) {
        const n = p.split(',').map(s => M.numero(s));
        if (n.length === 4 && n.every(Number.isFinite)) return caja(...n);
        avisar(`región «${p}» no válida (se escribe x,y,ancho,alto)`);
        return null;
      }
      const r = op.region ? op.region(p, k) : null;
      if (!r) avisar(`región «${p}» no encontrada (data-regiones)`);
      return r;
    }).filter(Boolean);
    return cs.length ? union(cs) : null;
  }
  /* el encuadre: la región con su margen, en la proporción del marco, sin pasar de zoom-max ni salirse de la figura */
  function encuadre(r) {
    if (!r) return Object.assign({}, base);
    const mg = Number.isFinite(op.margen) ? op.margen : .04 * Math.max(r.w, r.h) + .01 * base.w;
    let w = r.w + 2 * mg, h = r.h + 2 * mg;
    if (w / h > asp) h = w / asp; else w = h * asp;
    if (w < base.w / zmax) { w = base.w / zmax; h = w / asp; }
    if (w >= base.w - .5 || h >= base.h - .5) return Object.assign({}, base);
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    const x = Math.min(Math.max(cx - w / 2, base.x), base.x + base.w - w);
    const y = Math.min(Math.max(cy - h / 2, base.y), base.y + base.h - h);
    return caja(dec(x), dec(y), dec(w), dec(h));
  }
  /* mover la cámara a una vista ya encuadrada: el centro en línea recta y el ancho en escala logarítmica (el acercamiento
     se siente parejo). Valores absolutos: al final queda justo la vista b, sea que se anime o que se reconstruya. */
  function irVista(tl, at, b) {
    const a = vista();
    if (texto(a) === texto(b)) return false;
    const o = { cx: a.x + a.w / 2, cy: a.y + a.h / 2, lw: Math.log(a.w) };
    tl.to(o, {
      cx: b.x + b.w / 2, cy: b.y + b.h / 2, lw: Math.log(b.w), duration: .9, ease: MOV.cambio,
      onUpdate() {
        if (this.progress() >= 1) return poner(b);
        const w = Math.exp(o.lw), h = w / asp;
        poner(caja(o.cx - w / 2, o.cy - h / 2, w, h));
      }
    }, at);
    return true;
  }
  /* destino: lo mismo que un valor de data-camara-en, o una caja {x, y, w, h} */
  const ir = (tl, at, destino, k) => irVista(tl, at, encuadre(resolver(destino, k)));
  return { base, svg, poner, vista, resolver, encuadre, ir, irVista };
}

/* ======================= recuadros (B, y cualquier svg con cámara) ======================= */
function crearNota(capa, r, base, rotulo, pedido) {
  const pad = .005 * base.w, borde = .003 * base.w;          // el recuadro, un poco afuera de la región y dentro de la figura
  const x1 = Math.max(r.x - pad, base.x + borde), y1 = Math.max(r.y - pad, base.y + borde);
  const x2 = Math.min(r.x + r.w + pad, base.x + base.w - borde), y2 = Math.min(r.y + r.h + pad, base.y + base.h - borde);
  const g = M.svg('g', { class: 'm-nota' }, capa);
  const rect = M.svg('rect', { class: 'm-recuadro', x: dec(x1), y: dec(y1), width: dec(x2 - x1), height: dec(y2 - y1), pathLength: 1 }, g);
  let txt = null;
  if (rotulo) {
    /* el lado: el de data-lados («región=derecha»), o debajo (encima si la región está abajo) */
    const lado = /^(arriba|abajo|derecha|izquierda)$/.test(pedido || '') ? pedido
      : r.y + r.h < base.y + base.h * .82 ? 'abajo' : 'arriba';
    const abajo = lado === 'abajo', costado = lado === 'derecha' || lado === 'izquierda';
    const rel = (r.x + r.w / 2 - base.x) / base.w;
    const ancla = lado === 'derecha' ? 'inicio' : lado === 'izquierda' ? 'fin' : rel < .22 ? 'inicio' : rel > .78 ? 'fin' : 'medio';
    const x = lado === 'derecha' ? x2 : lado === 'izquierda' ? x1 : ancla === 'inicio' ? x1 : ancla === 'fin' ? x2 : (x1 + x2) / 2;
    const X = dec(x), Y = dec(costado ? (y1 + y2) / 2 : abajo ? y2 : y1);
    const nota = M.svg('g', { class: 'm-rotulo-g' }, g);       // la pastilla y su texto aparecen juntos
    const fondo = M.svg('rect', { class: `m-rotulo-fondo ${lado}` }, nota);
    const t = M.svg('text', { class: `m-rotulo ${lado} ${ancla}`, x: X, y: Y }, nota);
    t.textContent = rotulo;
    txt = nota;
    /* la pastilla: se mide con --u = 1px (la cámara todavía no lo puso) y en el CSS se escala con --u, como la letra */
    let b = null;
    try { b = t.getBBox(); } catch (e) { b = null; }
    if (!b || !b.width) {
      const w = rotulo.length * 15;
      b = { x: ancla === 'inicio' ? X : ancla === 'fin' ? X - w : X - w / 2, y: costado ? Y - 17 : abajo ? Y : Y - 30, width: w, height: 34 };
    }
    const u = n => `var(--u, 1px) * ${dec(n)}`;
    fondo.style.cssText = `x: calc(${X}px + ${u(b.x - X - 14)}); y: calc(${Y}px + ${u(b.y - Y - 6)}); ` +
      `width: calc(${u(b.width + 28)}); height: calc(${u(b.height + 12)});`;
  }
  return { g, rect, txt };
}
/* objetos nuevos cada vez: GSAP escribe en el objeto de opciones que recibe (parent, duration…) */
const trazoOculto = () => ({ strokeDasharray: '1 1', strokeDashoffset: 1 });
const trazoVisible = () => ({ strokeDasharray: 'none', strokeDashoffset: 0 });
function ponerNota(n, on) {
  gsap.set(n.g, { opacity: on ? 1 : 0 });
  gsap.set(n.rect, on ? trazoVisible() : trazoOculto());
  if (n.txt) gsap.set(n.txt, { opacity: on ? 1 : 0 });
}
/* deja a la vista justo las notas «quiero»: las que se van se apagan en «at»; las que llegan se dibujan en «llega» */
function notasA(notas, quiero, tl, at, llega) {
  notas.forEach((n, key) => {
    const visible = +gsap.getProperty(n.g, 'opacity') > .5, on = quiero.includes(key);
    if (on && !visible) {
      tl.set(n.g, { opacity: 1 }, llega);
      tl.set(n.rect, { strokeDasharray: '1 1' }, llega);
      tl.fromTo(n.rect, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .6, ease: MOV.cambio }, llega);
      tl.set(n.rect, { strokeDasharray: 'none' }, llega + .6);
      if (n.txt) tl.fromTo(n.txt, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'power1.out' }, llega + .3);
    } else if (!on && visible) {
      tl.to(n.g, { opacity: 0, duration: .3, ease: 'power1.out' }, at);
      tl.set(n.rect, trazoOculto(), at + .3);
      if (n.txt) tl.set(n.txt, { opacity: 0 }, at + .3);
    }
  });
}

/* ======================= B · capturas que cambian ======================= */
/* la captura que se ve es la última (en orden de documento) con opacidad 1 */
const actual = capas => { let i = 0; capas.forEach((c, k) => { if (+gsap.getProperty(c, 'opacity') > .5) i = k; }); return i; };
function cambiarCaptura(capas, j, tl, at) {
  const i = actual(capas);
  if (i === j) return false;
  if (j > i) {                               // la nueva va encima: aparece y después se apaga la de abajo
    tl.fromTo(capas[j], { autoAlpha: 0 }, { autoAlpha: 1, duration: .6, ease: 'power1.inOut' }, at);
    tl.set(capas[i], { autoAlpha: 0 }, at + .6);
  } else {                                   // la nueva está debajo: se enciende y la de encima se apaga
    tl.set(capas[j], { autoAlpha: 1 }, at);
    tl.to(capas[i], { autoAlpha: 0, duration: .6, ease: 'power1.inOut' }, at);
  }
  return true;
}

/* ======================= lo común: momentos de cámara, capturas y recuadros de una figura ======================= */
const controles = new WeakMap();
/* nodo: donde están los atributos; dameCam(): el <svg class="m-camara"> (se arma la primera vez); op: { region, capas,
   inicial, cambios (Map clave → captura) } */
function armar(nodo, dameCam, base, op = {}) {
  const esc = enEscenario(nodo), d = nodo.dataset;
  const camEn = pares(d.camaraEn, esc, nodo, 'data-camara-en');
  const recEn = pares(d.recuadroEn, esc, nodo, 'data-recuadro-en');
  const cambios = op.cambios || new Map();
  const camIni = d.camara || camEn.get('0') || '';
  const rotulos = rotulosDe(nodo), lados = rotulosDe(nodo, 'lados');
  const claves = [...new Set([...camEn.keys(), ...recEn.keys(), ...cambios.keys()])].filter(k => k !== '0')
    .sort(comparar);
  const margen = d.margen != null && d.margen !== '' ? M.numero(d.margen) : NaN;
  let cam = null, notas = null, porMomento = null, velo = null;
  /* data-velo (28 nov, GAP J): mientras hay recuadros, lo demás de la figura baja al 60 % (un velo del fondo con huecos) */
  const agujeros = ks => `M${base.x} ${base.y}h${base.w}v${base.h}h${-base.w}Z` + ks.map(key => {
    const r = notas.get(key).rect, [x, y, w, h] = ['x', 'y', 'width', 'height'].map(a => +r.getAttribute(a));
    return `M${x} ${y}h${w}v${h}h${-w}Z`;
  }).join('');
  function preparar() {
    if (cam) return;
    const svg = dameCam();
    cam = camara(svg, base, { region: op.region, margen, zmax: d.zoomMax ? M.numero(d.zoomMax) : op.zmax });
    notas = new Map(); porMomento = new Map();
    if (nodo.hasAttribute('data-velo')) velo = M.svg('path', { class: 'm-velo', 'fill-rule': 'evenodd', 'aria-hidden': 'true' }, svg);
    const capa = M.svg('g', { class: 'm-recuadros', 'aria-hidden': 'true' }, svg);
    /* 22 dic (estilo «a los lados», fase 2): la nota de una pantalla llega a 34 px en el lienzo (--nf agranda solo la letra y su
       pastilla). En un escenario cuenta la caja más angosta por la que pasa, así no cambia al ir ni al volver */
    if (document.documentElement.dataset.estilo === 'lados' && nodo.matches('figure.pantalla')) {
      const e = nodo.closest('.escenario'), dia = nodo.closest('.diapositiva, .secuencia'), lz = (dia ? dia.getBoundingClientRect().width / 1920 : 1) || 1;
      const cj = e && M.datos && M.datos.cajasEsc ? M.datos.cajasEsc(nodo, e) : [];
      const w = cj.length ? Math.min(...cj.map(([a, b]) => Math.min(a, b * base.w / base.h))) : nodo.getBoundingClientRect().width / lz;
      if (w > 0) capa.style.setProperty('--nf', (Math.ceil(Math.max(1, 34 / Math.max(e ? 0 : 26, .028 * w)) * 1000) / 1000).toFixed(3));
    }
    recEn.forEach((v, k) => {
      const ks = [];
      (v === '-' ? [] : v.split('+')).forEach(tok => {
        const r = cam.resolver(tok, k);
        if (!r) return;
        const key = texto(r);
        if (!notas.has(key)) notas.set(key, crearNota(capa, r, base, rotulos[tok], lados[tok]));
        ks.push(key);
      });
      porMomento.set(k, ks);
    });
  }
  function reset() {
    preparar();
    if (op.capas) op.capas.forEach((c, i) => gsap.set(c, { autoAlpha: i === op.inicial ? 1 : 0 }));
    cam.poner(cam.encuadre(cam.resolver(camIni, '0')));
    const ini = porMomento.get('0') || [];
    notas.forEach((n, key) => ponerNota(n, ini.includes(key)));
    if (velo) {
      if (ini.length) velo.setAttribute('d', agujeros(ini)); else velo.removeAttribute('d');   // sin el hueco viejo: ida = vuelta
      gsap.set(velo, { opacity: ini.length ? 1 : 0 });
    }
  }
  const entrar = k => (tl, at) => {
    preparar();
    const cambio = op.capas && cambios.has(k) ? cambiarCaptura(op.capas, cambios.get(k), tl, at) : false;
    const movio = camEn.has(k) ? cam.ir(tl, at, camEn.get(k), k) : false;
    const quiero = porMomento.has(k) ? porMomento.get(k) : cambio ? [] : null;
    if (quiero) notasA(notas, quiero, tl, at, movio ? at + .45 : at);
    if (quiero && velo) {
      const visible = +gsap.getProperty(velo, 'opacity') > .5, llega = movio ? at + .45 : at;
      if (quiero.length) {
        tl.set(velo, { attr: { d: agujeros(quiero) } }, visible ? llega : at);
        if (!visible) tl.fromTo(velo, { opacity: 0 }, { opacity: 1, duration: .6, ease: 'power1.inOut' }, llega);
      } else if (visible) tl.to(velo, { opacity: 0, duration: .4, ease: 'power1.out' }, at);
    }
  };
  const c = {
    reset,
    momentos: () => claves.map(k => ({ en: k, entrar: entrar(k) })),
    camara: () => { preparar(); return cam; }
  };
  controles.set(nodo, c);
  return c;
}

/* ---------- B: figure.pantalla ---------- */
M.momentosDe('figure.pantalla', fig => {
  const imgs = $$(':scope > img', fig);
  if (!imgs.length) { avisar(`${describir(fig)} no tiene ninguna <img>`); return null; }
  const tam = String(fig.dataset.tam || '').trim().split(/[\s,x×]+/).map(Number);
  let W = tam[0], H = tam[1];
  if (!(W > 0 && H > 0)) { W = +imgs[0].getAttribute('width') || imgs[0].naturalWidth; H = +imgs[0].getAttribute('height') || imgs[0].naturalHeight; }
  if (!(W > 0 && H > 0)) { avisar(`${describir(fig)}: falta el tamaño de las capturas (width y height en la primera <img>, o data-tam="ancho alto")`); return null; }
  const esc = enEscenario(fig);
  /* 3 dic: data-recorte="x y ancho alto" (en píxeles de la captura): la figura muestra solo ese recorte, con la proporción
     que tenga; las regiones siguen en píxeles de la captura y la cámara se mueve dentro del recorte */
  const rc = String(fig.dataset.recorte || '').trim().split(/[\s,]+/).filter(Boolean).map(Number);
  let B = caja(0, 0, W, H);
  if (rc.length) {
    if (rc.length === 4 && rc.every(Number.isFinite) && rc[2] > 0 && rc[3] > 0 && rc[0] >= 0 && rc[1] >= 0 && rc[0] + rc[2] <= W + .5 && rc[1] + rc[3] <= H + .5) B = caja(rc[0], rc[1], rc[2], rc[3]);
    else avisar(`${describir(fig)}: data-recorte="${fig.dataset.recorte}" debe ser «x y ancho alto» dentro de la captura (${W} × ${H})`);
  }
  const vb = `${B.x} ${B.y} ${B.w} ${B.h}`;
  const marco = M.svg('svg', { class: 'm-pantalla', viewBox: vb, role: 'img', 'aria-label': fig.getAttribute('aria-label') || imgs[0].getAttribute('alt') || '' });
  const cam = M.svg('svg', { class: 'm-camara', x: B.x, y: B.y, width: B.w, height: B.h, viewBox: vb }, marco);
  const regs = [], cambios = new Map();
  let inicial = -1;
  const capas = imgs.map((img, i) => {
    regs.push(regionesDe(img));
    const desde = String(img.dataset.desde || '').trim().split(/\s+/).filter(Boolean).map(m => clave(m, esc));
    if (!desde.length || desde.includes('0')) { if (inicial < 0) inicial = i; }
    desde.filter(m => m !== '0').forEach(m => cambios.set(m, i));
    return M.svg('image', { class: 'm-captura', href: img.getAttribute('src'), x: 0, y: 0, width: W, height: H, preserveAspectRatio: 'none' }, cam);
  });
  if (inicial < 0) inicial = 0;
  M.svg('rect', { class: 'm-marco', x: B.x, y: B.y, width: B.w, height: B.h }, marco);
  const regFig = regionesDe(fig);
  const cambiosOrden = [...cambios].sort((a, b) => comparar(a[0], b[0]));
  /* la captura que se ve en el momento k */
  const capturaEn = k => { let i = inicial; cambiosOrden.forEach(([m, j]) => { if (antesOIgual(m, k)) i = j; }); return i; };
  const region = (nombre, k) => regs[capturaEn(k)][nombre] || regFig[nombre] || (regs.find(r => r[nombre]) || {})[nombre] || null;
  imgs.forEach(img => img.remove());
  fig.append(marco);
  return armar(fig, () => cam, B, { region, capas, inicial, cambios, zmax: 4 });
});

/* ---------- A: cualquier svg con cámara (un svg.diagrama, una figura de la clase) ---------- */
M.momentosDe('svg[data-camara-en], svg[data-camara], svg[data-recuadro-en]', s => {
  if (s.closest('figure.pantalla') || s.classList.contains('m-camara')) return null;
  const vb = s.viewBox && s.viewBox.baseVal;
  if (!vb || !vb.width || !vb.height) { avisar(`${describir(s)} necesita viewBox para la cámara`); return null; }
  const base = caja(vb.x, vb.y, vb.width, vb.height);
  /* el contenido se envuelve en la primera entrada, para que entre también lo que el JavaScript de la clase dibuje al preparar */
  let cam = null;
  const dameCam = () => {
    if (cam) return cam;
    cam = M.svg('svg', { class: 'm-camara', x: base.x, y: base.y, width: base.w, height: base.h, viewBox: texto(base) });
    [...s.childNodes].forEach(n => { if (!(n.nodeType === 1 && /^(title|desc|defs|style)$/i.test(n.tagName))) cam.appendChild(n); });
    s.appendChild(cam);
    return cam;
  };
  const regs = regionesDe(s);
  return armar(s, dameCam, base, { region: n => regs[n] || null, zmax: 2.5 });
});

/* JavaScript: Motor.camara.de(nodo) → { ir(tl, at, destino), vista(), encuadre(region) } */
M.camara = {
  de(nodo) {
    const c = controles.get(nodo);
    if (!c) { avisar(`Motor.camara.de: ${nodo && nodo.tagName ? describir(nodo) : nodo} no tiene cámara (data-camara-en, data-camara o figure.pantalla)`); return null; }
    const cam = c.camara();
    return { ir: (tl, at, destino) => cam.ir(tl, at, destino), vista: cam.vista, encuadre: r => cam.encuadre(cam.resolver(r)) };
  }
};

/* ======================= C · mapa de la secuencia ======================= */
(function mapas() {
  if (!lienzo) return;
  const decl = $$('ol.mapa-pasos', lienzo);
  const usos = $$('[data-mapa]', lienzo).filter(e => e.matches('.diapositiva'));
  if (!decl.length) { if (usos.length) avisar('data-mapa sin <ol class="mapa-pasos"> que lo declare'); return; }
  const porId = new Map();
  decl.forEach((ol, i) => porId.set(ol.id || 'mapa' + (i + 1), ol));
  const unico = porId.size === 1 ? [...porId.keys()][0] : null;
  const leer = el => {
    const v = ((el && el.dataset && el.dataset.mapa) || '').trim();
    if (!v || v === 'no') return null;
    const p = v.split(/\s+/), id = p.length > 1 ? p[0] : unico, k = Number(p[p.length - 1]);
    if (!id || !porId.has(id) || !Number.isInteger(k) || k < 0) { avisar(`data-mapa="${v}" no válido en ${describir(el)} (se escribe «id paso», como «afe 3»)`); return null; }
    return { id, k };
  };
  const R = 22, PASO = 56, ROT = 460;          // radio, separación entre centros y lugar del rótulo
  const centro = (m, i) => m.izq + R + i * PASO;
  function dibujar(ol, clase) {
    const nombres = $$(':scope > li', ol);
    const n = nombres.length, rotular = ol.hasAttribute('data-rotular'), izq = rotular ? ROT : 0;
    const W = izq + 2 * R + (n - 1) * PASO;
    const s = M.svg('svg', { class: 'mapa-secuencia ' + clase, viewBox: `0 0 ${W} ${2 * R}`, width: W, height: 2 * R, role: 'img', 'data-mapa-de': ol.id || '' });
    const titulo = M.svg('title', {}, s);
    const m = { s, n, izq, titulo, nombres, aros: M.svg('g', { class: 'm-mapa-aros' }, s) };
    m.marca = M.svg('circle', { class: 'm-mapa-marca', cx: centro(m, 0), cy: R, r: R }, s);
    m.cifras = M.svg('g', { class: 'm-mapa-cifras' }, s);
    for (let i = 0; i < n; i++) {
      M.svg('circle', { cx: centro(m, i), cy: R, r: R - 1.5 }, m.aros);
      M.svg('text', { x: centro(m, i), y: R }, m.cifras).textContent = i + 1;
    }
    m.rot = rotular ? M.svg('text', { class: 'm-mapa-rotulo', x: izq - 20, y: R }, s) : null;
    return m;
  }
  /* el estado del paso k: hechos, actual y la marca; el nombre del paso sale del <li> (ya traducido) */
  function clases(m, k) {
    [...m.aros.children].forEach((c, i) => c.classList.toggle('hecho', i + 1 < k));
    [...m.cifras.children].forEach((c, i) => { c.classList.toggle('actual', i + 1 === k); c.classList.toggle('hecho', i + 1 < k); });
    const nombre = k >= 1 && k <= m.n ? m.nombres[k - 1].textContent.trim() : '';
    m.titulo.textContent = nombre ? `${k} / ${m.n} · ${nombre}` : `${m.n}`;
    if (m.rot) m.rot.textContent = nombre;
    m.s.setAttribute('aria-label', m.titulo.textContent);
  }
  function fijo(m, k) {
    clases(m, k);
    gsap.set(m.marca, { attr: { cx: centro(m, Math.max(0, Math.min(m.n, k) - 1)) }, autoAlpha: k >= 1 && k <= m.n ? 1 : 0 });
  }

  /* lectura (PDF y celular): una copia fija en cada diapositiva con mapa */
  if (M.leyendo) {
    usos.forEach(el => {
      const q = leer(el);
      if (!q) return;
      const m = dibujar(porId.get(q.id), 'm-copia');
      fijo(m, q.k);
      el.append(m.s);
    });
    return;
  }
  /* al presentar: un mapa vivo por declaración, encima de las diapositivas; motor.js avisa cada cambio (motor:cambio) */
  const vivos = new Map();
  porId.forEach((ol, id) => {
    const m = dibujar(ol, 'm-vivo');
    m.k = null; m.on = false;
    lienzo.append(m.s);
    gsap.set(m.s, { autoAlpha: 0 });
    vivos.set(id, m);
  });
  document.addEventListener('motor:cambio', e => {
    const { el, instantaneo } = e.detail || {};
    const q = leer(el);
    vivos.forEach((m, id) => {
      const on = !!q && q.id === id;
      if (m.tl) { m.tl.progress(1); m.tl = null; }
      if (on && q.k !== m.k) {
        if (instantaneo || !m.on || m.k == null) fijo(m, q.k);
        else {
          /* el resalte se desplaza al paso nuevo y la cifra cambia de color al llegar */
          const tl = gsap.timeline(), vis = q.k >= 1 && q.k <= m.n, antes = m.k >= 1 && m.k <= m.n;
          if (vis && antes) tl.to(m.marca, { attr: { cx: centro(m, q.k - 1) }, duration: .5, ease: MOV.cambio }, 0);
          else if (vis) tl.set(m.marca, { attr: { cx: centro(m, q.k - 1) } }, 0).fromTo(m.marca, { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, 0);
          else tl.to(m.marca, { autoAlpha: 0, duration: .3 }, 0);
          tl.call(clases, [m, q.k], vis && antes ? .35 : 0);
          m.tl = tl;
        }
        m.k = q.k;
      }
      if (on !== m.on) {
        gsap.to(m.s, { autoAlpha: on ? 1 : 0, duration: instantaneo ? 0 : MOV.fundido, ease: 'power1.out', overwrite: true });
        m.on = on;
      }
    });
  });
})();
})();
