/* motor/interaccion.js — perilla con tutorial tácito y frase viva (D), arrastrar fichas (E).
   Módulo del motor (27 nov 2026; GAP del taller de AFE). Contrato: SISTEMA.md. Uso: MOTOR.md.
   Orden: gsap → motor.js → objetos.js → verbos.js → datos.js → senderos.js → camara.js → interaccion.js → (la clase).
   Sus componentes se construyen al final de cada raíz (diapositiva o escenario): encuentran ya hechas las figuras de los
   otros módulos (por ejemplo, los indicadores de senderos.js que se vuelven fichas).

   En el proyector no hay hover: todo es clic, arrastre o deslizador, y la clase sigue avanzando con el clicker. Un clic en
   la perilla, en una ficha o en un botón no avanza (llevan data-interactivo o son botones), soltar una ficha tampoco, y
   después de usar la perilla el teclado vuelve a la clase (el foco se suelta).

   ══════ D · PERILLA (STYLE.md, principio 7) ══════
   <div class="perilla" id="d" data-de="0" data-a="2" data-salto="0,05" data-valor="0,2" data-tutorial="0,5; 0,8">
     <span class="rotulo-control"><i class="sim">d</i> de Cohen</span>
   </div>
   - Deslizador. data-de, data-a, data-salto (o min, max y step de un <input type="range"> propio), data-valor (el de la
     entrada), data-decimales (por defecto, los de data-salto), data-unidad (" %" junto a la cifra), data-cifra="no".
     El motor pone el <input class="deslizador"> y la cifra (<output class="valor-perilla">) si no están.
   - Selector de pocos valores. <button data-valor="1">1 factor</button>… dentro de la perilla, o data-valores="1 2 3"
     con data-rotulos="1 factor; 2 factores; 3 factores". Los valores pueden ser palabras («sin-rotar varimax oblimin»).
   - Tutorial tácito. data-tutorial="0,5; 0,8" («2; 3» en un selector): un paso por valor; en cada uno el motor lleva la
     perilla a ese valor (0,9 s). Hasta el último está guiada (no se mueve a mano); después queda libre: toma el color
     principal y late una vez. Sin data-tutorial, está libre desde la entrada. Los pasos siguen el orden del documento,
     como todo; data-pasos="4 5" los fija en una diapositiva y, en un escenario, van en data-pasos-en="1.1 1.2".
   - Frase viva (STYLE.md §3). Todo elemento con data-vivo de la diapositiva o la secuencia de la perilla (o con
     data-perilla="#id" en él o en un antepasado) se reescribe cada vez que la perilla cambia:
       <p>Con <i class="sim">d</i> = <span data-vivo="v">0,20</span>, el <span data-vivo="100 * normal(v)"
          data-decimales="0">58</span> % del grupo tratado supera la media del control.</p>
     data-vivo es «v» (el valor, con los decimales de la perilla), una fórmula en v (JavaScript con punto decimal: abs,
     sqrt, exp, log, pow, min, max, round, floor, ceil, sin, cos, tan, atan, atan2, PI, E y normal(z), la normal
     acumulada; en un selector de palabras, v es el índice) o el nombre de una función registrada con
     Motor.vivo('nombre', (v, d) => número o texto). Los números van con Motor.fmt (data-decimales, 2 por defecto) en
     Plex Mono y el principal; los textos pasan por Motor.t (una función que devuelve palabras las pasa todas por Motor.t
     al registrarse, para que traducir las encuentre). Cada cifra reserva el ancho de la más larga, para que la frase no
     salte; una palabra no (la frase se reacomoda). El texto de partida del HTML es el del valor de entrada (es la clave
     de la traducción).
   - Contrato con las figuras (datos.js, senderos.js, clase.js). La figura no anima por su cuenta: se dibuja en función
     del valor y la perilla la lleva cuadro a cuadro (en el tutorial, a mano, al volver y al reconstruir). Así el estado
     sigue siendo función de (diapositiva, paso). Tres maneras de escucharla:
       Motor.perilla.escuchar(fig, (valor, d) => …)  en el construir de la figura; llama ya si la perilla está hecha y en
                                                     cada cambio; devuelve una función para dejar de escuchar
       el evento 'motor:perilla' en la figura        si la perilla la nombra en data-para="#fig" (no burbujea)
       el evento 'motor:perilla' que burbujea        desde la perilla (document.addEventListener)
     La perilla de una figura es la de data-perilla="#id" (en ella o en un antepasado) o, si no, la primera .perilla de
     su diapositiva o de su secuencia. d = { valor, indice, posicion, origen, final, instantaneo, perilla }:
       valor      el número (redondeado a sus decimales) o, en un selector, el valor elegido (número o palabra)
       indice     en un selector, el índice elegido; posicion: el continuo (el índice que viaja en un selector, el valor
                  sin redondear en un deslizador); úsese para transiciones suaves entre los valores de un selector
       origen     'inicio' | 'reinicio' | 'paso' (tutorial) | 'mano' | 'vuelta' (lo hecho a mano se deshace)
       final      true en el último cuadro de un movimiento (para lo que solo se calcula al llegar)
       instantaneo  Motor.instantaneo (se está reconstruyendo)
     Motor.perilla.de(nodo) da { el, valor, indice, posicion, poner(v, {animar}) } (poner cuenta como «a mano»).

   ══════ E · ARRASTRAR FICHAS ══════
   <div class="arrastre" data-propuesta>                         data-propuesta: «Ver propuesta» es un paso (ORDENAR)
     <ul class="bandeja">
       <li class="ficha" data-va="#ext">Hago amigos con facilidad.</li>
       <li class="ficha" data-va="#ext, #neu">Me siento triste a menudo.</li>    dos zonas: la ambigua
     </ul>
     <div class="zonas"><div class="zona principal" id="ext"><h3>Extraversión</h3></div> … </div>
   </div>
   - Fichas: los .ficha del contenedor y lo que diga data-fichas="selector" (en su diapositiva o secuencia). data-va, en
     cada ficha, es el selector de su zona (dos o más: la ambigua, que en la propuesta queda entre ellas, en el medio).
     Sin data-va, la ficha no va a ninguna zona. data-propuesta="#molde" en una ficha fija su lugar en la propuesta (el
     centro de ese elemento). Una ficha puede ser HTML o un elemento de un SVG (un <g> con rect y text).
   - Zonas: los .zona del contenedor, lo que diga data-zonas="selector" y las zonas que nombra data-va. Dos maneras de
     recibir (data-al-soltar en la zona o en el contenedor): «contener» (por defecto en HTML: las fichas se apilan dentro,
     bajo su h3) y «conectar» (por defecto en SVG, como una elipse latente: se apilan al lado, en data-lado =
     izquierda|derecha|arriba|abajo o del lado de la bandeja, a data-hueco px (40), y al soltar a mano se dibuja una
     flecha sin cifra de la zona a la ficha). El color de la zona (principal o secundario, también x o y) pasa a la ficha
     que entra; data-color-zona="no" en el contenedor lo apaga.
   - Imán: al soltar sobre una zona (o a menos de data-iman px, 40), la ficha va a su lugar en ella; fuera de toda zona,
     vuelve a la bandeja. Las fichas de la zona que deja se reacomodan.
   - Bandeja: el lugar de cada ficha en el HTML (su caja sin mover). Si las fichas viven en otro lado (en un diagrama),
     data-bandeja="#molde" las apila sueltas dentro de ese elemento, en su orden.
   - Botones «Ver propuesta» y «Empezar de nuevo»: en el .botones-arrastre del contenedor (o el primero libre de su
     diapositiva o secuencia) o, si no hay, al final del contenedor; data-botones="no" los quita. Un contenedor vacío
     (<i class="arrastre" data-fichas=".indicador" data-zonas="#F1, #F2"></i>) sirve de marcador junto a otra figura.
   - Paso: data-propuesta (sin valor, en orden; «2», en el paso 2; en un escenario, data-pasos-en="1.1").
   - Lectura: en el PDF, el celular y ?estatico, si no hay paso de propuesta, las fichas están en la propuesta; con paso,
     siguen los pasos. En el PDF y el celular no se arrastra y los botones no se ven.
   - Cómo se mueven: una ficha HTML con left/top (position: relative); una de SVG dentro de una envoltura
     <g class="m-ficha"> con su atributo transform. Así no chocan con las x/y de GSAP (entradas y verbos) ni con el
     transform propio de la ficha. Lo que dibuja otro objeto no saca la ficha de su envoltura.
   - Sobre un diagrama de senderos: <i class="arrastre" data-fichas="#sd" data-propuesta data-pasos-en="1.1"></i> junto
     al <figure class="senderos" id="sd">. Las fichas son los indicadores que el diagrama tiene como fichas (su estado
     «fichas», que dice también a qué latente va cada una) y las zonas, sus latentes; lo mueve el diagrama, así que las
     flechas siguen a la ficha. Al soltarla en una latente vuelve a su fila con la flecha de esa latente, sin cifra, y
     el color de la latente; fuera de toda latente, vuelve sin flecha. «Ver propuesta» (y data-propuesta como paso) es
     el estado { propuesta: true } del diagrama, que también puede ir en sus datos. Lo hecho a mano sigue la misma regla.
   - Para otras figuras: cada ficha que llega a un lugar despacha 'motor:ficha' (burbujea) con d = { ficha, zona, zonas,
     origen: 'mano'|'propuesta'|'sueltas'|'vuelta', instantaneo }. Motor.arrastre.de(nodo) da { ver(), reiniciar(),
     estado() }.

   ══════ LO HECHO A MANO (las dos piezas) ══════
   El estado es función de (diapositiva, paso). Lo que el docente hace a mano (mover la perilla, arrastrar una ficha,
   «Ver propuesta» o «Empezar de nuevo») vive hasta el próximo cambio de paso: al avanzar, la pieza vuelve animada al
   estado del paso nuevo (o hace el paso, si es el suyo, desde donde quedó); al retroceder o saltar, se reconstruye al
   instante. Se entera del cambio por el evento 'motor:cambio' de motor.js (y, por si falta, mirando Motor.estado()). */
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap || !M.anim) return;
const A = M.anim, MOV = M.mov, $$ = M.$$;
const lienzo = document.getElementById('lienzo');
const P = new URLSearchParams(location.search);
const ESTATICO = P.has('estatico') || P.has('prueba');
const leyendo = () => !!(M.leyendo || M.lectura);
const DUR = .9;                                    // un paso del tutorial o de la propuesta (STYLE.md §5: 0,6 a 1,0 s)

/* ======================= utilidades ======================= */
const avisados = new Set();
/* avisos de autoría: por console.error, para que ?prueba (clase.py revisar) los muestre */
function avisar(s) { if (avisados.has(s)) return; avisados.add(s); console.error('Motor.interaccion: ' + s); }
const describir = n => n && n.tagName ? `<${n.tagName.toLowerCase()}${n.id ? '#' + n.id : ''}>` : '(sin nodo)';
const partes = s => String(s ?? '').split(/[;\s]+/).map(x => x.trim()).filter(Boolean);
const esNumero = s => /^[−-]?\d+(?:[.,]\d+)?$/.test(String(s).trim());
const num = (s, def) => (s != null && esNumero(s) ? M.numero(String(s).trim()) : def);
const r1 = v => Math.round(v * 10) / 10;
const media = xs => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);
/* dónde se buscan los selectores de una pieza: su secuencia (en el PDF y el celular cada copia va aparte, con los mismos
   id), su diapositiva y, solo para un selector escrito, el documento */
const ambitos = el => [el.closest('section.secuencia'), el.closest('.diapositiva')].filter(Boolean);
function buscar(el, sel) {
  if (!sel) return [];
  for (const z of [...ambitos(el), document]) {
    let r;
    try { r = [...z.querySelectorAll(sel)]; } catch (e) { avisar(`selector inválido «${sel}» (${describir(el)})`); return []; }
    if (r.length) return r;
  }
  return [];
}
/* la pieza está a la vista: su diapositiva o su secuencia, encendida */
const aLaVista = el => !!el.closest('.diapositiva.on, section.secuencia.on');
/* ¿el motor la hace entrar sola (es una unidad de la diapositiva o del escenario, o tiene su propio paso)? Si no, entra
   con su contenedor, que ya sube */
function entraSola(el) {
  if (el.matches('[data-paso]:not([data-paso="0"]), [data-en]')) return true;
  let p = el.parentElement;
  while (p && p.matches('.columnas, .pila, .relevo, .grupo')) p = p.parentElement;
  return !!p && p.matches('.diapositiva, .escenario');
}
/* Φ(z), la normal acumulada (Abramowitz y Stegun 7.1.26; error menor que 1,5 · 10⁻⁷) */
function normal(z) {
  const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + .3275911 * x);
  const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
}

/* ======================= lo hecho a mano: dura hasta el próximo cambio de paso ======================= */
const sucias = new Map();          // pieza → el estado («diapositiva.paso») en que se tocó
let vigilando = false, hayCambio = false;
const clave = () => { try { const e = M.estado(); return e.diapositiva + '.' + e.paso; } catch (e) { return ''; } };
function ensuciar(p) {
  if (!sucias.has(p)) sucias.set(p, clave());
  /* respaldo si motor.js no despacha 'motor:cambio': mirar Motor.estado() en cada cuadro mientras haya algo hecho a mano */
  if (!hayCambio && !vigilando) { vigilando = true; requestAnimationFrame(vigilar); }
}
const limpiar = p => sucias.delete(p);
function revisarSucias() {
  const k = clave();
  [...sucias].forEach(([p, c]) => { if (c !== k) { sucias.delete(p); p.volver(); } });
}
function vigilar() { revisarSucias(); if (sucias.size && !hayCambio) requestAnimationFrame(vigilar); else vigilando = false; }
document.addEventListener('motor:cambio', () => { hayCambio = true; revisarSucias(); });

/* el clic que sigue a soltar una ficha no avanza la diapositiva */
let tragarHasta = 0;
addEventListener('click', e => { if (performance.now() < tragarHasta) { e.stopPropagation(); e.preventDefault(); } }, true);

/* ======================= D · la perilla ======================= */
const perillas = new Map();        // elemento .perilla → controlador
const oyentes = new Map();         // elemento .perilla → Set de funciones (Motor.perilla.escuchar)
const vivos = {};                  // Motor.vivo('nombre', fn)
const MATES = { abs: Math.abs, sqrt: Math.sqrt, exp: Math.exp, log: Math.log, pow: Math.pow, min: Math.min, max: Math.max,
  round: Math.round, floor: Math.floor, ceil: Math.ceil, sin: Math.sin, cos: Math.cos, tan: Math.tan, atan: Math.atan,
  atan2: Math.atan2, PI: Math.PI, E: Math.E, normal };
const formulas = new Map();
function formula(txt) {
  if (formulas.has(txt)) return formulas.get(txt);
  const t = txt.replace(/−/g, '-');
  const raros = (t.match(/[A-Za-z_]\w*/g) || []).filter(i => i !== 'v' && !(i in MATES));
  let g = null;
  if (/^[\w\s.+\-*/%(),<>=?:!&|]*$/.test(t) && !raros.length) {
    try { const f = new Function('v', 'M_', `const {${Object.keys(MATES).join(', ')}} = M_; return (${t});`); g = v => f(v, MATES); }
    catch (e) { g = null; }
  }
  formulas.set(txt, g);
  return g;
}
/* el elemento .perilla que sigue un nodo (una figura o una frase viva) */
function perillaDe(nodo) {
  const p = nodo.closest('[data-perilla]');
  if (p && p.dataset.perilla) return buscar(nodo, p.dataset.perilla).find(e => e.matches('.perilla')) || null;
  if (nodo.closest('.perilla')) return nodo.closest('.perilla');
  for (const z of ambitos(nodo)) { const e = z.querySelector('.perilla'); if (e) return e; }
  return null;
}

function perilla(el) {
  const sel = el.hasAttribute('data-valores') || !!el.querySelector('button[data-valor]');
  const pieza = { volver };
  el.setAttribute('data-interactivo', '');
  el.classList.add(sel ? 'selector' : 'deslizante');
  const nuevo = (tag, cls) => Object.assign(document.createElement(tag), cls ? { className: cls } : {});
  const rot = el.querySelector(':scope > .rotulo-control');
  const nombre = rot ? rot.textContent.replace(/\s+/g, ' ').trim() : (el.getAttribute('aria-label') || '');
  const unidad = el.dataset.unidad || '';
  let input = null, cifra = null, opciones = null, pastilla = null, botones = [], valores = [];
  let de = 0, a = 1, dec = 2;

  if (sel) {
    botones = [...el.querySelectorAll('button[data-valor]')];
    if (!botones.length) {
      const rs = (el.dataset.rotulos || '').split(';').map(s => s.trim());
      botones = partes(el.dataset.valores).map((v, i) => {
        const b = nuevo('button'); b.dataset.valor = v; b.textContent = M.t(rs[i] || v); return b;
      });
    }
    opciones = el.querySelector(':scope > .opciones') || nuevo('div', 'opciones');
    if (!opciones.parentNode) el.append(opciones);
    pastilla = nuevo('span', 'pastilla'); pastilla.setAttribute('aria-hidden', 'true');
    opciones.prepend(pastilla);
    botones.forEach(b => { b.type = 'button'; opciones.append(b); });
    opciones.setAttribute('role', 'group');
    if (nombre) opciones.setAttribute('aria-label', nombre);
    valores = botones.map(b => (esNumero(b.dataset.valor) ? M.numero(b.dataset.valor) : b.dataset.valor));
    botones.forEach((b, i) => b.addEventListener('click', e => {
      e.stopPropagation(); b.blur();
      if (!libre || leyendo()) return;
      elegir(i);
    }));
  } else {
    input = el.querySelector('input[type="range"]');
    if (!input) {
      input = nuevo('input', 'deslizador'); input.type = 'range';
      if (rot) rot.after(input); else el.prepend(input);
    }
    input.classList.add('deslizador');
    de = num(el.dataset.de, num(input.getAttribute('min'), 0));
    a = num(el.dataset.a, num(input.getAttribute('max'), 1));
    const salto = num(el.dataset.salto, num(input.getAttribute('step'), (a - de) / 100));
    dec = el.dataset.decimales != null ? +el.dataset.decimales : M.decimales(el.dataset.salto ?? input.getAttribute('step') ?? '0.01');
    Object.entries({ min: de, max: a, step: salto }).forEach(([k, v]) => input.setAttribute(k, String(v)));
    if (nombre) input.setAttribute('aria-label', nombre);
    if (el.dataset.cifra !== 'no') {
      cifra = el.querySelector('.valor-perilla');
      if (!cifra) { cifra = nuevo('output', 'valor-perilla'); el.append(cifra); }
    }
    input.addEventListener('input', () => {
      if (!libre) return;
      soltarTween();
      est.pos = +input.value;
      pintar(); emitir('mano', false); ensuciar(pieza);
    });
    input.addEventListener('change', () => { if (libre) emitir('mano', true); input.blur(); });
    input.addEventListener('pointerup', () => input.blur());
  }

  /* posición (continua) de un valor escrito: en un deslizador, el número; en un selector, su índice */
  const posDe = s => {
    if (!sel) return Math.max(de, Math.min(a, num(s, de)));
    const i = botones.findIndex(b => b.dataset.valor === String(s).trim() || (esNumero(s) && esNumero(b.dataset.valor) && M.numero(b.dataset.valor) === M.numero(s)));
    if (i < 0) avisar(`perilla ${describir(el)}: «${s}» no es uno de sus valores`);
    return Math.max(0, i);
  };
  const inicial = posDe(el.dataset.valor ?? (sel ? botones[0]?.dataset.valor : de));
  const tutorial = partes(el.dataset.tutorial).map(posDe);
  const fijos = partes(el.dataset.pasos).map(Number);
  const est = { pos: inicial };
  let destino = Math.round(inicial), programado = inicial, libre = !tutorial.length;
  let suelta = null;               // la tween de lo hecho a mano o de la vuelta (fuera de las líneas de tiempo del motor)
  const soltarTween = () => { if (suelta) { suelta.kill(); suelta = null; } };
  const viajar = (p, origen, dur = .6) => {
    soltarTween();
    suelta = gsap.to(est, { pos: p, duration: dur, ease: MOV.cambio, onUpdate: () => { pintar(); emitir(origen, false); },
      onComplete: () => { suelta = null; pintar(); emitir(origen, true); } });
  };

  const valor = () => (sel ? valores[destino] : +est.pos.toFixed(dec));
  const detalle = (origen, final) => ({ valor: valor(), indice: sel ? destino : null, posicion: est.pos, origen, final,
    instantaneo: !!M.instantaneo, perilla: el });

  /* las frases vivas de esta perilla */
  const raiz = ambitos(el)[0] || document;
  const vivas = $$('[data-vivo]', raiz).filter(s => perillaDe(s) === el).map(s => frase(s));
  function frase(span) {
    const f = (span.dataset.vivo || '').trim(), dv = span.dataset.decimales;
    const decs = dv != null && dv !== '' ? +dv : null;
    const calcular = d => {
      let x;
      if (f === 'v' || f === 'valor') { x = d.valor; if (typeof x === 'number') return [M.fmt(x, decs ?? dec), true]; }
      else if (typeof vivos[f] === 'function') x = vivos[f](d.valor, d);
      else {
        const g = formula(f);
        if (!g) { avisar(`data-vivo="${f}" no es «v», ni una función de Motor.vivo, ni una fórmula en v (${describir(span)})`); return [span.textContent, false]; }
        x = g(typeof d.valor === 'number' ? d.valor : d.indice);
      }
      if (typeof x === 'number') return [Number.isFinite(x) ? M.fmt(x, decs ?? 2) : '—', true];
      return [M.t(String(x ?? '')), false];
    };
    return {
      span,
      pintar(d) { const [t, n] = calcular(d); span.textContent = t; span.classList.toggle('m-cifra', n); },
      /* el ancho de la cifra más larga, para que la frase no salte (solo cifras y solo en HTML: una palabra que cambia
         deja que la frase se reacomode, y en un <text> de SVG no hace falta) */
      reservar(muestras) {
        if (span instanceof SVGElement) return;
        let w = 0, cifras = true;
        span.style.minWidth = '';
        muestras.forEach(d => { const [t, n] = calcular(d); cifras = cifras && n; span.textContent = t; w = Math.max(w, span.offsetWidth); });
        if (w && cifras) span.style.minWidth = w + 'px';
      }
    };
  }

  function pintar() {
    if (sel) {
      botones.forEach((b, i) => { b.classList.toggle('activo', i === destino); b.setAttribute('aria-pressed', i === destino); });
      const i0 = Math.max(0, Math.min(botones.length - 1, Math.floor(est.pos))), i1 = Math.min(botones.length - 1, i0 + 1);
      const t = Math.max(0, Math.min(1, est.pos - i0)), b0 = botones[i0], b1 = botones[i1];
      if (b0) {
        pastilla.style.left = r1(b0.offsetLeft + (b1.offsetLeft - b0.offsetLeft) * t) + 'px';
        pastilla.style.width = r1(b0.offsetWidth + (b1.offsetWidth - b0.offsetWidth) * t) + 'px';
      }
    } else {
      if (input.value !== String(est.pos)) input.value = String(est.pos);
      el.style.setProperty('--lleno', ((est.pos - de) / ((a - de) || 1) * 100).toFixed(2) + '%');
      if (cifra) cifra.textContent = M.fmt(valor(), dec) + unidad;
    }
  }
  function emitir(origen, final) {
    const d = detalle(origen, final);
    vivas.forEach(v => v.pintar(d));
    (oyentes.get(el) || []).forEach(fn => { try { fn(d.valor, d); } catch (err) { console.error(err); } });
    el.dispatchEvent(new CustomEvent('motor:perilla', { detail: d, bubbles: true }));
    if (el.dataset.para) buscar(el, el.dataset.para).forEach(t => t.dispatchEvent(new CustomEvent('motor:perilla', { detail: d })));
  }
  function ponerLibre(v, latir) {
    libre = v;
    el.classList.toggle('libre', v);
    el.classList.toggle('guiada', !v);
    if (input) input.disabled = !v;
    botones.forEach(b => { b.disabled = !v; });
    /* el latido es solo para la clase en vivo: nunca en ?estatico, ?prueba ni la lectura (no es estado) */
    if (v && latir && !M.instantaneo && !ESTATICO && !leyendo() && aLaVista(el)) {
      el.classList.add('recien');
      setTimeout(() => el.classList.remove('recien'), 700);
    }
  }
  /* a mano: el selector viaja al botón elegido (0,6 s) */
  function elegir(i, animar = true) {
    soltarTween();
    destino = i;
    ensuciar(pieza);
    if (!animar) { est.pos = i; pintar(); emitir('mano', true); return; }
    pintar();
    viajar(i, 'mano');
  }
  /* lo hecho a mano se deshace al cambiar de paso: animado si está a la vista */
  function volver() {
    soltarTween();
    destino = Math.round(programado);
    if (est.pos === programado) { pintar(); return; }
    if (!aLaVista(el)) { est.pos = programado; pintar(); emitir('vuelta', true); return; }
    pintar();
    viajar(programado, 'vuelta');
  }

  ponerLibre(libre);
  pintar();
  /* el ancho de las cifras: el de la más larga entre los valores posibles */
  const muestras = sel ? valores.map((_, i) => i) : Array.from({ length: 41 }, (_, k) => de + (a - de) * k / 40).concat(tutorial, inicial);
  const conDetalle = p => { const g = est.pos, h = destino; est.pos = p; destino = Math.round(p); const d = detalle('inicio', true); est.pos = g; destino = h; return d; };
  vivas.forEach(v => v.reservar(muestras.map(conDetalle)));
  if (cifra) {
    let w = 0;
    muestras.forEach(p => { cifra.textContent = M.fmt(+(+p).toFixed(dec), dec) + unidad; w = Math.max(w, cifra.offsetWidth); });
    if (w) cifra.style.minWidth = w + 'px';
  }
  emitir('inicio', true);

  const api = {
    el,
    get valor() { return valor(); }, get indice() { return sel ? destino : null; }, get posicion() { return est.pos; },
    poner(v, { animar = true } = {}) {
      const p = posDe(v);
      if (sel) return elegir(p, animar);
      soltarTween(); ensuciar(pieza);
      if (!animar) { est.pos = p; pintar(); emitir('mano', true); return; }
      viajar(p, 'mano');
    }
  };
  const c = {
    api, valor, detalle,
    reset() {
      gsap.killTweensOf(est);
      limpiar(pieza);
      est.pos = inicial; destino = Math.round(inicial); programado = inicial;
      ponerLibre(!tutorial.length);
      pintar(); emitir('reinicio', true);
    },
    entrada(tl, at) { if (entraSola(el)) A.sube(el, tl, at); },
    detener() { soltarTween(); }
  };
  if (tutorial.length) c.pasos = () => tutorial.map((p, i) => ({
    paso: Number.isFinite(fijos[i]) && fijos[i] > 0 ? fijos[i] : null,
    entrar(tl, at) {
      /* lo hecho a mano se descarta: el paso lleva la perilla a su valor desde donde esté */
      limpiar(pieza);
      soltarTween();
      programado = p;
      if (sel) tl.call(() => { destino = Math.round(p); pintar(); }, null, at);
      tl.to(est, { pos: p, duration: DUR, ease: MOV.cambio, onUpdate: () => { pintar(); emitir('paso', false); },
        onComplete: () => { pintar(); emitir('paso', true); } }, at);
      if (i === tutorial.length - 1) tl.call(ponerLibre, [true, true], at + DUR);
    }
  }));
  perillas.set(el, c);
  return c;
}
M.componente('.perilla', perilla);

M.vivo = (nombre, fn) => { vivos[nombre] = fn; };
M.perilla = {
  /* la figura escucha a su perilla: fn(valor, d) ya (si la perilla está hecha) y en cada cambio */
  escuchar(fig, fn) {
    const e = fig.matches && fig.matches('.perilla') ? fig : perillaDe(fig);
    if (!e) { avisar(`Motor.perilla.escuchar: ${describir(fig)} no tiene perilla (data-perilla="#id" o una .perilla en su diapositiva o secuencia)`); return () => {}; }
    if (!oyentes.has(e)) oyentes.set(e, new Set());
    oyentes.get(e).add(fn);
    const c = perillas.get(e);
    if (c) { const d = c.detalle('inicio', true); fn(d.valor, d); }
    return () => oyentes.get(e)?.delete(fn);
  },
  de(nodo) {
    const e = nodo && (nodo.matches('.perilla') ? nodo : perillaDe(nodo));
    return (e && perillas.get(e)?.api) || null;
  }
};

/* ======================= E · arrastrar fichas ======================= */
const arrastres = new Map();       // contenedor → api
const PAPEL = { principal: 'principal', x: 'principal', secundario: 'secundario', y: 'secundario' };
const papelDe = e => {
  for (const n of [e, e && e.parentElement]) if (n && n.classList) for (const c of n.classList) if (PAPEL[c]) return PAPEL[c];
  return null;
};
const escalaDe = e => { const r = (e.closest && e.closest('.escenario, .diapositiva')) || lienzo; return r.offsetWidth ? r.getBoundingClientRect().width / r.offsetWidth : 1; };
const rectDe = e => e.getBoundingClientRect();
const centro = r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

/* los botones «Ver propuesta» y «Empezar de nuevo» de un contenedor: en su .botones-arrastre, en el primero libre de su
   diapositiva o secuencia o, si no hay, al final del contenedor (no si está vacío: es un marcador). null si no van.
   Con todas, en cada .botones-arrastre libre de la secuencia (una por capa: el mismo arrastre en varias diapositivas) */
function botonesDe(cont, lista, todas = false) {
  if (cont.dataset.botones === 'no') return [];
  const libres = () => ambitos(cont).flatMap(z => $$('.botones-arrastre:not([data-m-dueno])', z)).filter(b => !b.closest('.arrastre'));
  let cajas = [cont.querySelector('.botones-arrastre')].filter(Boolean);
  if (!cajas.length || todas) cajas = [...new Set([...cajas, ...(todas ? libres() : libres().slice(0, 1))])];
  const vacio = !cont.children.length && !cont.textContent.trim();
  if (!cajas.length && vacio) return null;
  if (!cajas.length) { const caja = document.createElement('div'); caja.className = 'botones-arrastre'; cont.append(caja); cajas = [caja]; }
  return cajas.flatMap(caja => {
    caja.setAttribute('data-m-dueno', '');
    return lista.filter(Boolean).map(([txt, fn]) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: M.t(txt) });
      b.addEventListener('click', ev => { ev.stopPropagation(); b.blur(); if (leyendo()) return; fn(); });
      caja.append(b);
      return b;
    });
  });
}

/* ---------- fichas sobre un diagrama de senderos (senderos.js): <i class="arrastre" data-fichas="#sd"> ----------
   Las fichas son los indicadores que el diagrama tiene como fichas (estado «fichas»), las zonas son sus latentes y lo
   mueve el diagrama: al arrastrar, sus flechas (carga, única) siguen a la ficha; al soltarla en una latente vuelve a su
   fila conectada a ella (flecha sin cifra, la ficha en su color); fuera de toda latente, vuelve sin flecha. «Ver
   propuesta» (o data-propuesta como paso) es el estado { propuesta: true } del diagrama. */
function figuraSenderos(cont) {
  if (!cont.dataset.fichas) return null;
  const e = buscar(cont, cont.dataset.fichas)[0];
  const f = e && (e.matches('.senderos') ? e : e.closest('.senderos'));
  const c = f && M.controlador(f);
  return c && c.soltar ? f : null;
}
function arrastreSenderos(cont, fig) {
  const sd = M.controlador(fig), svg = fig.querySelector('svg');
  const pieza = { volver: () => sd.volverMano(aLaVista(cont)) };
  const conPaso = cont.hasAttribute('data-propuesta'), fijo = num(cont.dataset.propuesta, null);
  let arr = null, encima = null;
  const resaltar = id => {
    if (encima === id) return;
    if (encima) sd.parte(encima)?.classList.remove('m-encima');
    encima = id;
    if (id) sd.parte(id)?.classList.add('m-encima');
  };
  svg.addEventListener('pointerdown', ev => {
    if (leyendo() || ev.button > 0 || !aLaVista(cont) || arr) return;
    const g = ev.target.closest && ev.target.closest('.sd-parte.indicador');
    if (!g || !sd.esFicha(g.dataset.parte)) return;
    ev.preventDefault(); ev.stopPropagation();
    const id = g.dataset.parte, p = sd.punto(ev.clientX, ev.clientY), c = sd.centro(id);
    arr = { id, g, pid: ev.pointerId, x: ev.clientX, y: ev.clientY, ox: c.x - p.x, oy: c.y - p.y, movido: false, sig: g.nextSibling };
    /* encima de las demás mientras se arrastra (antes de capturar el puntero: moverla después lo soltaría) */
    g.parentNode.appendChild(g);
    try { g.setPointerCapture(ev.pointerId); } catch (_) { /* sin captura: siguen los eventos que lleguen */ }
  });
  svg.addEventListener('pointermove', ev => {
    if (!arr || ev.pointerId !== arr.pid) return;
    if (!arr.movido) {
      if (Math.hypot(ev.clientX - arr.x, ev.clientY - arr.y) < 6) return;
      arr.movido = true;
      arr.g.classList.add('m-arrastrando');
    }
    const p = sd.punto(ev.clientX, ev.clientY);
    sd.arrastrar(arr.id, p.x + arr.ox, p.y + arr.oy);
    resaltar(sd.latenteEn(p.x, p.y));
  });
  const soltar = ev => {
    if (!arr || ev.pointerId !== arr.pid) return;
    const a = arr;
    arr = null;
    try { a.g.releasePointerCapture(ev.pointerId); } catch (_) { /* ya soltada */ }
    if (a.sig && a.sig.parentNode === a.g.parentNode) a.g.parentNode.insertBefore(a.g, a.sig);
    a.g.classList.remove('m-arrastrando');
    resaltar(null);
    if (!a.movido) return;
    tragarHasta = performance.now() + 400;
    const p = sd.punto(ev.clientX, ev.clientY), lat = ev.type === 'pointercancel' ? null : sd.latenteEn(p.x, p.y);
    sd.soltar(a.id, lat, aLaVista(cont));
    ensuciar(pieza);
    a.g.dispatchEvent(new CustomEvent('motor:ficha', { bubbles: true,
      detail: { ficha: a.g, zona: lat ? sd.parte(lat) : null, zonas: [], origen: 'mano', instantaneo: false } }));
  };
  svg.addEventListener('pointerup', soltar);
  svg.addEventListener('pointercancel', soltar);
  botonesDe(cont, [
    ['Ver propuesta', () => { sd.propuesta(aLaVista(cont)); ensuciar(pieza); }],
    ['Empezar de nuevo', () => { sd.volverMano(aLaVista(cont)); limpiar(pieza); }]
  ], true);
  const api = {
    el: cont, senderos: fig,
    ver() { sd.propuesta(aLaVista(cont)); ensuciar(pieza); },
    reiniciar() { sd.volverMano(aLaVista(cont)); limpiar(pieza); },
    estado: () => ({ senderos: fig, aMano: sd.aMano(), plan: sd.plan() })
  };
  arrastres.set(cont, api);
  const c = {
    api,
    reset() { arr = null; resaltar(null); limpiar(pieza); },
    entrada(tl, at) { if (entraSola(cont)) A.sube(cont, tl, at); },
    detener() { arr = null; resaltar(null); }
  };
  if (conPaso) c.pasos = () => [{
    paso: fijo > 0 ? fijo : null,
    entrar(tl, at) { limpiar(pieza); sd.estado({ propuesta: true }, tl, at); }
  }];
  return c;
}

function arrastre(cont) {
  const fsd = figuraSenderos(cont);
  if (fsd) return arrastreSenderos(cont, fsd);
  const pieza = { volver };
  const conPaso = cont.hasAttribute('data-propuesta');
  const fijo = num(cont.dataset.propuesta, null);
  const enBandeja = () => !conPaso && (leyendo() || ESTATICO);     // sin paso: la lectura muestra la propuesta
  const colorear = cont.dataset.colorZona !== 'no';
  let fs = [], zs = [], programado = 'sueltas', botones = null;
  const conexiones = new Map();    // svg → <g class="m-conexiones">

  /* ---------- fichas y zonas (se buscan al construir y, si faltan, en cada reinicio) ---------- */
  function zonaDe(e) {
    let z = zs.find(x => x.el === e);
    if (z) return z;
    const svg = e instanceof SVGElement && !(e instanceof SVGSVGElement);
    z = { el: e, svg, modo: e.dataset.alSoltar || cont.dataset.alSoltar || (svg ? 'conectar' : 'contener'),
      lado: e.dataset.lado || cont.dataset.lado || null, papel: papelDe(e), lista: [] };
    if (!/^(contener|conectar)$/.test(z.modo)) { avisar(`data-al-soltar="${z.modo}" no vale (contener o conectar) en ${describir(e)}`); z.modo = svg ? 'conectar' : 'contener'; }
    if (z.modo === 'conectar' && !svg && !(z.el.ownerSVGElement)) z.flechas = false;
    zs.push(z);
    return z;
  }
  function resolver() {
    const nuevasZ = [...$$('.zona', cont).filter(z => !z.closest('.recta, .d-decision')), ...(cont.dataset.zonas ? buscar(cont, cont.dataset.zonas) : [])];
    nuevasZ.forEach(zonaDe);
    const halladas = [...new Set([...$$('.ficha', cont), ...(cont.dataset.fichas ? buscar(cont, cont.dataset.fichas) : [])])];
    halladas.forEach(e => {
      if (fs.some(f => f.el === e)) return;
      const svg = e instanceof SVGElement && !(e instanceof SVGSVGElement);
      let mueve = e, ancla = null;
      if (svg) {
        mueve = M.svg('g', { class: 'm-ficha' });
        e.parentNode.insertBefore(mueve, e);
        mueve.appendChild(e);
        ancla = document.createComment(' lugar de la ficha ');
        mueve.after(ancla);
      }
      e.classList.add('ficha');
      e.setAttribute('data-interactivo', '');
      const f = { el: e, mueve, svg, ancla, x: 0, y: 0, lugar: null, mano: false, enMolde: false, orden: fs.length, flecha: null };
      f.va = (e.dataset.va ? buscar(e, e.dataset.va) : []).map(zonaDe);
      if (e.dataset.va && !f.va.length) avisar(`data-va="${e.dataset.va}" no encuentra la zona (${describir(e)})`);
      f.molde = e.dataset.propuesta ? buscar(e, e.dataset.propuesta)[0] || null : null;
      escucharFicha(f);
      fs.push(f);
    });
    if (!fs.length && !avisados.has('sin fichas ' + describir(cont))) avisar(`${describir(cont)} no tiene fichas (.ficha o data-fichas)`);
    /* la capa de las flechas que se dibujan al soltar, debajo de las fichas */
    zs.forEach(z => {
      const svg = z.el.ownerSVGElement;
      if (z.modo !== 'conectar' || !svg || conexiones.has(svg)) return;
      const g = M.svg('g', { class: 'm-conexiones' });
      const primera = fs.find(f => f.svg && f.mueve.parentNode && svg.contains(f.mueve));
      if (primera) primera.mueve.parentNode.insertBefore(g, primera.mueve); else svg.appendChild(g);
      conexiones.set(svg, g);
    });
  }

  /* ---------- mover ---------- */
  function aplicar(f) {
    const x = r1(f.x), y = r1(f.y);
    if (f.svg) { if (x || y) f.mueve.setAttribute('transform', `translate(${x} ${y})`); else f.mueve.removeAttribute('transform'); }
    else if (x || y) { f.el.style.left = x + 'px'; f.el.style.top = y + 'px'; }
    else { f.el.style.removeProperty('left'); f.el.style.removeProperty('top'); }
  }
  /* un desplazamiento en la pantalla, en las unidades en que se mueve la ficha */
  function local(f, x0, y0, x1, y1) {
    if (f.svg) {
      const m = f.mueve.parentNode.getScreenCTM && f.mueve.parentNode.getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      const inv = m.inverse(), p = new DOMPoint(x0, y0).matrixTransform(inv), q = new DOMPoint(x1, y1).matrixTransform(inv);
      return { x: q.x - p.x, y: q.y - p.y };
    }
    const k = f.el.offsetWidth ? rectDe(f.el).width / f.el.offsetWidth : 1;
    return { x: (x1 - x0) / k, y: (y1 - y0) / k };
  }
  /* el desplazamiento que pone el centro de la ficha en un punto de la pantalla (null: su lugar en el HTML) */
  function objetivo(f, p) {
    if (!p) return { x: 0, y: 0 };
    const c = centro(rectDe(f.el)), d = local(f, c.x, c.y, p.x, p.y);
    return { x: r1(f.x + d.x), y: r1(f.y + d.y) };
  }

  /* ---------- dónde va cada ficha: bandeja, una zona o entre zonas (la ambigua) ---------- */
  function asignar(modo) {
    zs.forEach(z => { z.lista = []; });
    fs.forEach(f => {
      f.mano = false;
      f.enMolde = false;
      f.lugar = null;
      if (modo !== 'propuesta' || !f.va.length) return;
      f.lugar = f.va.length > 1 ? 'entre' : f.va[0];
      if (f.molde) f.enMolde = true;
      else if (f.va.length === 1) f.va[0].lista.push(f);
    });
  }
  function ladoAuto(z) {
    if (z.ladoAuto) return z.ladoAuto;
    const zc = centro(rectDe(z.el));
    const bm = cont.dataset.bandeja ? buscar(cont, cont.dataset.bandeja)[0] : null;
    const bc = bm ? centro(rectDe(bm)) : { x: media(fs.map(f => centro(rectDe(f.el)).x)), y: media(fs.map(f => centro(rectDe(f.el)).y)) };
    const dx = bc.x - zc.x, dy = bc.y - zc.y;
    return Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'izquierda' : 'derecha') : (dy < 0 ? 'arriba' : 'abajo');
  }
  /* px de pantalla por unidad de la figura: las del SVG si las fichas son de un SVG; si no, las del lienzo */
  function escala() {
    const s = fs.find(f => f.svg)?.el.ownerSVGElement, m = s && s.getScreenCTM();
    return m ? Math.hypot(m.a, m.b) : escalaDe(cont);
  }
  function disponer() {
    const K = escala(), gap = 12 * K, pad = 16 * K, hueco = num(cont.dataset.hueco, 40) * K;
    const out = new Map(), tam = new Map(fs.map(f => { const r = rectDe(f.el); return [f, { w: r.width, h: r.height }]; }));
    const wTodas = Math.max(0, ...fs.map(f => tam.get(f).w)), hTodas = Math.max(0, ...fs.map(f => tam.get(f).h));
    zs.forEach(z => {
      const r = rectDe(z.el), lst = z.lista, ts = lst.map(f => tam.get(f));
      z.caja = r;
      if (z.modo === 'contener') {
        const cab = z.svg ? null : z.el.querySelector(':scope > h3, :scope > h4, :scope > .rotulo-zona');
        let y = cab ? rectDe(cab).bottom + gap : r.top + pad;
        lst.forEach((f, i) => { out.set(f, { x: r.left + r.width / 2, y: y + ts[i].h / 2 }); y += ts[i].h + gap; });
        z.fin = y; z.ancla = { x: r.left + r.width / 2, y };
        return;
      }
      const lado = z.lado || ladoAuto(z), c = centro(r);
      if (lado === 'izquierda' || lado === 'derecha') {
        const H = ts.reduce((s, t) => s + t.h, 0) + gap * Math.max(0, lst.length - 1);
        const x = lado === 'izquierda' ? r.left - hueco - wTodas / 2 : r.right + hueco + wTodas / 2;
        let y = c.y - H / 2;
        lst.forEach((f, i) => { out.set(f, { x, y: y + ts[i].h / 2 }); y += ts[i].h + gap; });
        z.ancla = { x, y: c.y };
      } else {
        const W = ts.reduce((s, t) => s + t.w, 0) + gap * Math.max(0, lst.length - 1);
        const y = lado === 'arriba' ? r.top - hueco - hTodas / 2 : r.bottom + hueco + hTodas / 2;
        let x = c.x - W / 2;
        lst.forEach((f, i) => { out.set(f, { x: x + ts[i].w / 2, y }); x += ts[i].w + gap; });
        z.ancla = { x: c.x, y };
      }
    });
    /* la ambigua: entre sus zonas, en el medio */
    const grupos = new Map();
    fs.filter(f => f.lugar === 'entre' && !f.enMolde).forEach(f => {
      const k = f.va.map(z => zs.indexOf(z)).join(' ');
      if (!grupos.has(k)) grupos.set(k, { zonas: f.va, fichas: [] });
      grupos.get(k).fichas.push(f);
    });
    grupos.forEach(({ zonas, fichas }) => {
      const cs = zonas.map(z => centro(z.caja)), an = zonas.map(z => z.ancla);
      const dx = Math.max(...cs.map(c => c.x)) - Math.min(...cs.map(c => c.x)), dy = Math.max(...cs.map(c => c.y)) - Math.min(...cs.map(c => c.y));
      let x, y, arriba = false;
      if (zonas.every(z => z.modo === 'contener')) {
        x = media(cs.map(c => c.x));
        if (dx >= dy) { y = Math.max(...zonas.map(z => z.fin)); arriba = true; } else y = media(cs.map(c => c.y));
      } else { x = media(an.map(p => p.x)); y = dx >= dy ? media(an.map(p => p.y)) : media(cs.map(c => c.y)); }
      fichas.forEach(f => {
        const h = tam.get(f).h;
        out.set(f, { x, y: arriba ? y + h / 2 : y });
        y += h + gap;
      });
    });
    /* con molde en la propuesta: el centro del molde */
    fs.filter(f => f.enMolde).forEach(f => out.set(f, centro(rectDe(f.molde))));
    /* sueltas en un molde de bandeja: en su orden, cada una en su lugar */
    const bm = cont.dataset.bandeja ? buscar(cont, cont.dataset.bandeja)[0] : null;
    if (bm) {
      const r = rectDe(bm);
      let y = r.top;
      fs.forEach(f => {
        const h = tam.get(f).h;
        if (!f.lugar) out.set(f, { x: r.left + r.width / 2, y: y + h / 2 });
        y += h + gap;
      });
    }
    return out;
  }

  /* ---------- llevar las fichas a sus lugares (en un paso, a mano o al instante) ---------- */
  function clases(f) {
    const z = f.lugar && f.lugar !== 'entre' ? f.lugar : null;
    f.el.classList.toggle('m-en-principal', colorear && !!z && z.papel === 'principal');
    f.el.classList.toggle('m-en-secundario', colorear && !!z && z.papel === 'secundario');
    f.el.classList.toggle('m-ambigua', f.lugar === 'entre');
    f.el.classList.toggle('m-en-zona', !!f.lugar);
  }
  function llevar(tl, at, { dur = DUR, cascada = .05, ease = MOV.cambio, origen = 'propuesta', animarFlechas = false } = {}) {
    const destinos = disponer();
    let n = 0;
    fs.forEach(f => {
      const o = objetivo(f, destinos.get(f));
      tl.call(clases, [f], at);
      if (o.x !== r1(f.x) || o.y !== r1(f.y)) {
        tl.to(f, { x: o.x, y: o.y, duration: dur, ease, onUpdate: () => aplicar(f), onComplete: () => aplicar(f) }, at + cascada * n++);
      } else { f.x = o.x; f.y = o.y; tl.call(aplicar, [f], at); }
      const d = { ficha: f.el, zona: f.lugar && f.lugar !== 'entre' ? f.lugar.el : null, zonas: f.lugar === 'entre' ? f.va.map(z => z.el) : [], origen };
      tl.call(() => f.el.dispatchEvent(new CustomEvent('motor:ficha', { detail: Object.assign({ instantaneo: !!M.instantaneo }, d), bubbles: true })), null, at + dur);
    });
    tl.call(flechas, [destinos, animarFlechas], at);
  }
  /* a mano: una línea de tiempo propia, animada si está a la vista */
  function llevarMano(op) {
    const tl = gsap.timeline();
    llevar(tl, 0, Object.assign({ origen: 'mano', animarFlechas: true }, op));
    if (!aLaVista(cont)) tl.progress(1);
  }

  /* ---------- las flechas sin cifra de lo que se soltó a mano en una zona de «conectar» ---------- */
  function quitarFlecha(f) { if (f.flecha) { f.flecha._m?.punta?.remove(); f.flecha.remove(); f.flecha = null; } }
  function flechas(destinos, animar) {
    fs.forEach(f => {
      quitarFlecha(f);
      const z = f.lugar && f.lugar !== 'entre' ? f.lugar : null;
      if (!f.mano || !z || z.modo !== 'conectar' || z.flechas === false) return;
      const svg = z.el.ownerSVGElement, capa = svg && conexiones.get(svg), p = destinos.get(f);
      if (!capa || !p) return;
      const zr = z.caja || rectDe(z.el), zc = centro(zr), fr = rectDe(f.el), K = escala();
      const ang = Math.atan2(p.y - zc.y, p.x - zc.x), ux = Math.cos(ang), uy = Math.sin(ang), eps = 1e-9;
      const t1 = z.el.matches('ellipse, circle')
        ? 1 / Math.sqrt((ux * ux) / ((zr.width / 2) ** 2 || eps) + (uy * uy) / ((zr.height / 2) ** 2 || eps))
        : Math.min(Math.abs(zr.width / 2 / (ux || eps)), Math.abs(zr.height / 2 / (uy || eps)));
      const t2 = Math.min(Math.abs(fr.width / 2 / (ux || eps)), Math.abs(fr.height / 2 / (uy || eps)));
      const sep = 8 * K, inv = capa.getScreenCTM().inverse();
      const a = new DOMPoint(zc.x + ux * (t1 + sep), zc.y + uy * (t1 + sep)).matrixTransform(inv);
      const b = new DOMPoint(p.x - ux * (t2 + sep), p.y - uy * (t2 + sep)).matrixTransform(inv);
      const path = M.svg('path', { d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
        class: 'flecha m-conexion' + (z.papel ? ' ' + z.papel : '') }, capa);
      M.flecha(path);
      f.flecha = path;
      if (animar && aLaVista(cont)) A.dibujar(path, gsap.timeline(), 0, .5);
    });
  }

  /* ---------- arrastrar con el ratón o con el dedo ---------- */
  let arr = null;
  function zonaBajo(x, y) {
    const K = escala(), iman = num(cont.dataset.iman, 40) * K;
    let mejor = null, dist = Infinity;
    zs.forEach(z => {
      const r = rectDe(z.el);
      if (x < r.left - iman || x > r.right + iman || y < r.top - iman || y > r.bottom + iman) return;
      const c = centro(r), d = Math.hypot(x - c.x, y - c.y);
      if (d < dist) { dist = d; mejor = z; }
    });
    return mejor;
  }
  function resaltar(z) { zs.forEach(x => x.el.classList.toggle('m-encima', x === z)); }
  function restaurarOrden(f) { if (f.ancla && f.ancla.parentNode) f.ancla.before(f.mueve); }
  function escucharFicha(f) {
    const e = f.el;
    e.addEventListener('pointerdown', ev => {
      if (leyendo() || ev.button > 0 || !aLaVista(cont) || arr) return;
      ev.preventDefault(); ev.stopPropagation();
      /* encima de las demás desde que se toca (moverla después de capturar el puntero soltaría la captura) */
      if (f.svg && f.mueve.parentNode.lastChild !== f.mueve) f.mueve.parentNode.appendChild(f.mueve);
      arr = { f, id: ev.pointerId, x: ev.clientX, y: ev.clientY, x0: f.x, y0: f.y, movido: false };
      try { e.setPointerCapture(ev.pointerId); } catch (_) { /* sin captura: sigue con los eventos que lleguen */ }
    });
    e.addEventListener('pointermove', ev => {
      if (!arr || arr.f !== f || ev.pointerId !== arr.id) return;
      if (!arr.movido) {
        if (Math.hypot(ev.clientX - arr.x, ev.clientY - arr.y) < 6) return;
        arr.movido = true;
        gsap.killTweensOf(f);
        arr.x0 = f.x; arr.y0 = f.y;
        quitarFlecha(f);
        e.classList.add('m-arrastrando');
      }
      const d = local(f, arr.x, arr.y, ev.clientX, ev.clientY);
      f.x = arr.x0 + d.x; f.y = arr.y0 + d.y;
      aplicar(f);
      resaltar(zonaBajo(ev.clientX, ev.clientY));
    });
    const soltar = ev => {
      if (!arr || arr.f !== f || ev.pointerId !== arr.id) return;
      const movido = arr.movido;
      arr = null;
      try { e.releasePointerCapture(ev.pointerId); } catch (_) { /* ya soltada */ }
      if (!movido) { restaurarOrden(f); return; }
      tragarHasta = performance.now() + 400;
      e.classList.remove('m-arrastrando');
      resaltar(null);
      const z = ev.type === 'pointercancel' ? null : zonaBajo(ev.clientX, ev.clientY);
      zs.forEach(x => { x.lista = x.lista.filter(g => g !== f); });
      f.enMolde = false;
      f.lugar = z; f.mano = !!z;
      if (z) z.lista.push(f);
      ensuciar(pieza);
      llevarMano({ dur: .35, cascada: 0, ease: 'power3.out' });
    };
    e.addEventListener('pointerup', soltar);
    e.addEventListener('pointercancel', soltar);
  }

  /* ---------- botones ---------- */
  function ponerBotones() {
    if (botones) return;
    botones = botonesDe(cont, [
      fs.some(f => f.va.length) && ['Ver propuesta', () => { asignar('propuesta'); ensuciar(pieza); llevarMano({}); }],
      ['Empezar de nuevo', () => { asignar('sueltas'); ensuciar(pieza); llevarMano({ cascada: .03 }); }]
    ]);
  }

  /* ---------- estado programado, vuelta y reinicio ---------- */
  function volver() {
    asignar(programado);
    fs.forEach(restaurarOrden);
    const tl = gsap.timeline();
    llevar(tl, 0, { dur: .6, cascada: .03, origen: 'vuelta' });
    if (!aLaVista(cont)) tl.progress(1);
  }
  function instantaneo(modo) {
    asignar(modo);
    const tl = gsap.timeline();
    llevar(tl, 0, { dur: .01, cascada: 0, origen: modo });
    tl.progress(1); tl.kill();
  }

  resolver();
  ponerBotones();
  const api = {
    el: cont,
    ver() { asignar('propuesta'); ensuciar(pieza); llevarMano({}); },
    reiniciar() { asignar('sueltas'); ensuciar(pieza); llevarMano({ cascada: .03 }); },
    estado: () => ({ programado, fichas: fs.map(f => ({ ficha: f.el, zona: f.lugar === 'entre' ? 'entre' : f.lugar ? f.lugar.el : null, mano: f.mano, x: r1(f.x), y: r1(f.y) })) })
  };
  arrastres.set(cont, api);
  const c = {
    api,
    reset() {
      if (!fs.length) { resolver(); ponerBotones(); }
      arr = null;
      limpiar(pieza);
      fs.forEach(f => { gsap.killTweensOf(f); quitarFlecha(f); restaurarOrden(f); f.x = 0; f.y = 0; aplicar(f); f.el.classList.remove('m-arrastrando'); });
      zs.forEach(z => { z.ladoAuto = null; z.el.classList.remove('m-encima'); });
      asignar('sueltas');
      fs.forEach(clases);
      zs.forEach(z => { if (z.modo === 'conectar' && !z.lado) z.ladoAuto = ladoAuto(z); });
      programado = enBandeja() ? 'propuesta' : 'sueltas';
      if (programado === 'propuesta' || cont.dataset.bandeja) instantaneo(programado);
    },
    /* lo que tenga adentro (un svg.diagrama) entra con él: motor.js llama la entrada de los componentes anidados */
    entrada(tl, at) { if (entraSola(cont)) A.sube(cont, tl, at); },
    detener() { fs.forEach(f => gsap.killTweensOf(f)); }
  };
  if (conPaso) c.pasos = () => [{
    paso: fijo > 0 ? fijo : null,
    entrar(tl, at) {
      limpiar(pieza);
      programado = 'propuesta';
      asignar('propuesta');
      fs.forEach(restaurarOrden);
      llevar(tl, at, { origen: 'propuesta' });
    }
  }];
  return c;
}
M.componente('.arrastre', arrastre);
M.arrastre = { de: nodo => arrastres.get(nodo && nodo.closest ? nodo.closest('.arrastre') || nodo : nodo) || null };

/* ======================= burbuja en SVG (29 nov) =======================
   data-explica="texto" en cualquier elemento de un SVG (una casilla, un nodo, una barra): al pasar el puntero sale una
   burbuja pequeña encima, con el texto. Es información complementaria, que no hace falta para seguir la clase (excepción
   del docente al «sin hover», DECISIONES.md). En HTML sigue la burbuja de CSS de motor.css. El texto se escribe con
   Motor.t si lo arma el JavaScript (se traduce). No sale en el PDF, en ?estatico ni en el celular. */
(() => {
  const q = new URLSearchParams(location.search);
  if (q.has('estatico') || q.has('prueba') || q.has('imprimir')) return;
  const lienzo = document.getElementById('lienzo');
  let b = null;
  const ocultar = () => { if (b) b.hidden = true; };
  function mostrar(el) {
    const t = el.getAttribute('data-explica');
    if (!t || document.body.classList.contains('desplazar') || document.body.classList.contains('imprimir')) return;
    if (!b) { b = document.createElement('div'); b.className = 'm-burbuja'; b.setAttribute('role', 'tooltip'); document.body.append(b); }
    const e = lienzo ? lienzo.getBoundingClientRect().width / 1920 || 1 : 1, r = el.getBoundingClientRect();
    b.textContent = t;
    b.style.fontSize = (24 * e) + 'px';
    b.style.maxWidth = (520 * e) + 'px';
    b.hidden = false;
    const w = b.offsetWidth, h = b.offsetHeight, m = 8;
    let x = r.left + r.width / 2 - w / 2, y = r.top - h - 12 * e;
    if (y < m) y = r.bottom + 12 * e;                                       // si no cabe encima, va debajo
    x = Math.min(Math.max(x, m), innerWidth - w - m);
    b.style.left = x + 'px'; b.style.top = y + 'px';
  }
  const objetivo = n => n && n.closest ? n.closest('svg [data-explica]') : null;
  document.addEventListener('pointerover', ev => { const el = objetivo(ev.target); if (el) mostrar(el); });
  document.addEventListener('pointerout', ev => { const el = objetivo(ev.target); if (el && !el.contains(ev.relatedTarget)) ocultar(); });
  document.addEventListener('keydown', ocultar);
  document.addEventListener('motor:mostrado', ocultar);
  addEventListener('resize', ocultar);
})();
})();
