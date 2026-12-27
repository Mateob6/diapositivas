/* motor/interaccion.js — perilla con tutorial tácito y frase viva (D), arrastrar fichas (E), registro en vivo (F, 11 dic)
   y tarjetas de clasificación (G, 11 dic), con el quiz de una pregunta por vez (G2, 24 dic).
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
   - data-comprobar="si" (22 dic): verde con ✓ si cae en su zona; rojo con ✕ y vuelve si cae en otra.
   - data-tocar="si" (25 dic 2026; Clase 5 de Estadística PUJ): tocar una ficha la lleva a la zona de su data-va, además de arrastrarla; sin
     data-comprobar no hay error. data-corta="210 → 21" en una ficha: dentro de una zona se encoge a ese renglón. En la zona, data-ancho="2"
     (ocupa dos partes) y data-columnas="2". data-bandeja-en="arriba|abajo" (con --columnas-bandeja) y .zonas.camino (los lugares en fila,
     unidos, con .punta en los extremos y su número en .rotulo-zona). Las fichas se toman también con el teclado.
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

   ══════ F · REGISTRO EN VIVO (11 dic 2026; GAP C de la Clase 2 de Estadística PUJ 2027-1) ══════
   <figure class="registro" id="manos" data-columnas="Ronda 1 | Ronda 2 | Ronda 3" data-filas="izq=Izquierda | der=Derecha"
           data-ejemplo="DATOS.puntos.ejemplo.manos" data-calculadas="ok=Acertaron"></figure>
   - Una tabla de casillas numéricas que el docente llena con el teclado sin que la diapositiva avance: un conteo a mano
     alzada, las respuestas del grupo, las monedas de una simulación. data-columnas y data-filas («clave=Nombre | …»; sin
     clave, las columnas son 1, 2, … y las filas, el nombre sin tildes), data-rotulo-filas (la esquina), data-calculadas
     (filas de solo lectura, debajo: las llena una función, ver abajo), data-decimales (los de las filas calculadas),
     data-ancho-rotulos y data-ancho-columna (px: para alinear las columnas con una figura, como las barras de cada ronda).
   - Los valores son datos, no estado: duran entre pasos y diapositivas y no vuelven atrás al retroceder. Al presentar se
     guardan en el navegador por clase (localStorage, con la llave data-guardar o el id) y el botón «Borrar» (dos clics)
     los quita. ?prueba, ?estatico, el PDF y el celular no leen lo guardado: muestran el ejemplo.
   - Comprobar (17 dic; Clase 6 de Estadística PUJ 2027-1): data-correctos (o data-respuestas) con el correcto de cada
     casilla (como el ejemplo; «15 %» vale), data-tolerancia y data-fijas="<columnas>" (se leen, no se escriben). El estado
     comprobar=<fila | columna | fila:columna | todas>|no pone cada casilla nombrada en su correcto: verde con ✓ si lo
     escrito estaba bien (td.acierto), roja con ✕ y un temblor si no (td.fallo), solo el valor si estaba vacía; después el
     foco pasa a la primera casilla por escribir que sigue. Es estado: al retroceder vuelve lo escrito. Con data-correctos,
     Enter avanza por filas (data-orden="columnas|filas").
   - El ejemplo: data-ejemplo (un objeto por fila, { izq: [24, 8, …] }, una matriz o «24 8 …; 6 22 …»). Una casilla vacía
     lo muestra en tenue y, mientras haya alguna, se ve el rótulo «Datos de ejemplo» (data-rotulo-ejemplo lo cambia). En el
     PDF y el celular va escrito en tenue. Una fila calculada va en tenue en las columnas con algún dato de ejemplo.
     data-ejemplo-en="lectura" (12 dic): el ejemplo solo en la lectura (PDF, ?imprimir y celular); en vivo, vacío.
   - Teclado: Enter o ↓ pasan a la casilla siguiente (por columna: izquierda y derecha de la ronda 1, después la ronda 2…),
     ↑ a la anterior, Esc suelta la casilla. El control remoto (PageDown, PageUp) sigue pasando diapositivas, y al cambiar
     de paso la casilla suelta el foco. Un clic en el registro no avanza.
   - Estados (lo visual; data-estados y data-pasos-en, como en datos.js): entra=<filas o columnas> (lo que entra en un
     estado empieza oculto, sin mover la tabla) · sale · atenuar=<lista>|no (al 60 %) · recuadro=<fila o columna>|no (un
     marco en el principal que viaja de una a otra; el encabezado de la columna toma el principal) · ver=si|no.
     data-atenuar y data-recuadro dan el estado inicial. En el escenario, data-caja="x y ancho" (en %) lo ubica.
   - Partes: table.registro-tabla > th.col.c-<columna>, tr.fila.f-<fila> (.calculada) > td.casilla.c-<columna> >
     input.casilla-entrada (u output); .registro-ejemplo, .registro-borrar, .registro-recuadro. Sirven de actores.
   - Evento 'motor:registro' (burbujea) al construir (origen «inicio») y con cada cambio («mano», «borrar», «otro»: llegó
     de otra copia), con d = { valores (null donde no hay dato), efectivos (con el ejemplo donde falta), ejemplo (true donde
     se ve el ejemplo), filas, columnas, cambio: { fila, columna, valor }, origen, registro }.
   - Desde JavaScript: Motor.registro.de('#manos') da { valores(), efectivos(), ejemplos(), poner(fila, columna, v),
     borrar(), calcular(fila, fn), escuchar(fn) }. Motor.registro.calcular('#manos', 'ok', (E, d) => [ … ]) llena una fila
     calculada (un valor por columna) y se recalcula con cada cambio; Motor.registro.escuchar('#manos', d => …) llama ya
     y en cada cambio. Las dos sirven antes de que el registro exista (al cargar el JavaScript de la clase).

   ══════ G · TARJETAS DE CLASIFICACIÓN (11 dic 2026; GAP C de la Clase 3 de Estadística PUJ 2027-1) ══════
   <div class="tarjetas" id="tj" data-tarjetas="DATOS.tarjetas.ejemplos" data-arbol="#tipos" data-ritmo="entra-cae"></div>
   - Una tarjeta por ejemplo, tomada de DATOS: una lista de { tema, titulo (o variable, o pregunta), detalle (o registro,
     categorias, opciones), va, razon, par, clave }, o { lista: […], botones: […], va } con lo común. Cada tarjeta tiene
     dos formas: la grande, que entra al centro (la caja del .tarjetas, que ubica la clase), y la chica, encogida a su
     título, que vive en su bandeja: el elemento con data-bandeja="<va>" del árbol que diga data-arbol (figure.arbol
     vertical con bandejas=…, datos.js) o, sin data-arbol, de su secuencia o diapositiva. La chica que acaba de llegar va
     abierta (en el principal, con lo que diga data-abierta: «razon» por defecto, «detalle razon», «detalle» o «no») y se
     cierra cuando llega la siguiente. Las tarjetas con el mismo «par» van juntas, lado a lado.
   - item (13 dic; cosecha de la Clase 3b de Estadística PUJ 2027-1): { tipo: likert|pares|linea|cantidad, … } dibuja el
     ítem literal en el cuerpo de la grande (div.t-item.ti-<tipo>), con el dibujo de figure.escala (ver itemLiteral, abajo).
   - Estados (data-estados y data-pasos-en, como las figuras de datos; se nombra una tarjeta por su número, su clave, su
     par o «todas»): entra=<tarjetas> (al centro) · cae=<tarjetas> (queda resuelta y va a su bandeja: si estaba en el
     centro, vuela y se encoge; si no, entra ya en su bandeja) · resuelve= (marca su respuesta y muestra su razón, sin
     moverse) · revela= (además, la corrección: el detalle pasa al corregido o, con dos, se separa en dos partes) ·
     sale= · abierta=<tarjetas>|no · atenuar=<tarjetas>|no (al 60 %). data-inicio="cae=todas" deja un estado ya puesto.
   - data-ritmo arma los estados de siempre, un grupo por paso: «entra-cae» (entra y en el paso siguiente cae), «cae»
     (cada una entra ya en su bandeja), «entra-revela» (entra y en el siguiente se revela; las anteriores bajan al
     60 %) y «entra». Los de data-estados van después. data-lugares="fila" pone las grandes lado a lado, cada una en su
     lugar (por defecto, todas en el mismo lugar, una a la vez).
   - Botones (opcional): data-botones="nominal=Nominal | ordinal=Ordinal" o botones: [{ clave, texto }] en los datos. La
     respuesta correcta de cada tarjeta es su «va» o su lista «correctas» (una o varias); «tambien» son las que no son
     la de fondo pero valen. Al tocar un botón queda marcado (✓ acierto, ✕ fallo, + también) y sale su línea de retro:
     retro: { clave: texto } en la tarjeta o, si no, «Sí.» con su razón o «No.» (data-acierto y data-fallo los cambian).
     Con todas las correctas marcadas, la revelación sale sin esperar el paso. No guarda votos. Lo tocado dura hasta
     el próximo cambio de paso; el paso deja el estado resuelto (si ya estaba a mano, solo lo confirma).
   - Lectura (PDF y celular): el estado final de cada diapositiva; los botones no responden.
   - Partes: article.tarjeta.t-<clave> (.resuelta, .revelada) > p.t-tema, p.t-titulo, div.t-cuerpo > p.t-detalle y
     div.t-correccion > p.t-parte, div.t-botones > button.t-boton (.marcado.acierto|.fallo|.tambien), div.t-retro; en la
     bandeja, div.tarjeta-chica.t-<clave> (.abierta) > p.t-titulo, p.t-detalle, p.t-razon. Sirven de actores.
   - Evento 'motor:tarjeta' (burbuja) al tocar un botón, con d = { tarjeta, boton, marcado, acierto, revelada, tarjetas }.
     Motor.tarjetas.de('#tj') da { estado(), aplicar('cae=3') }. ?prueba avisa si lo que cayó no cabe en su bandeja.

   ══════ LO HECHO A MANO (las piezas) ══════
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
  if (conPersonas(cont)) return arrastrePersonas(cont);   /* 25 dic 2026: personas por turnos, aparte (más abajo) */
  const pieza = { volver };
  const conPaso = cont.hasAttribute('data-propuesta');
  const fijo = num(cont.dataset.propuesta, null);
  const enBandeja = () => !conPaso && (leyendo() || ESTATICO);     // sin paso: la lectura muestra la propuesta
  const colorear = cont.dataset.colorZona !== 'no';
  /* data-comprobar="si" (22 dic 2026; Clase 7 de Estadística PUJ): al soltar a mano, la zona de su data-va deja la ficha en verde
     con ✓ y quieta; otra zona la pone en rojo con ✕ y la devuelve a su lugar. Fuera de las zonas vuelve sin color */
  const comprobar = cont.hasAttribute('data-comprobar') && !/^(no|false|0)$/i.test(cont.dataset.comprobar);
  function signo(f, v) {
    f.el.classList.toggle('m-acierto', v === 'acierto'); f.el.classList.toggle('m-fallo', v === 'fallo');
    if (!f.svg) return;
    if (f.signo) { f.signo.remove(); f.signo = null; }
    if (!v) return;
    const b = f.el.getBBox();
    f.signo = M.svg('text', { x: b.x + b.width - 2, y: b.y + 4, class: 'm-signo ' + v }, f.mueve); f.signo.textContent = v === 'acierto' ? '✓' : '✕';
  }
  /* 25 dic 2026 (Clase 5 de Estadística PUJ 2027-1). data-tocar="si": tocar una ficha la lleva a la zona de su data-va; sin data-comprobar
     no hay error (soltarla en cualquier zona también la lleva a la suya). data-corta="210 → 21" en una ficha: dentro de una zona se encoge a
     ese renglón, y en la zona con data-columnas="2" cada una tiene su lugar fijo. Con cualquiera de las dos, las fichas se manejan con el teclado */
  const tocar = cont.hasAttribute('data-tocar') && !/^(no|false|0)$/i.test(cont.dataset.tocar);
  const nueva = tocar || !!cont.querySelector('.ficha[data-corta]');
  const camino = nueva && cont.querySelector('.zonas.camino');      /* las fichas miden lo que un lugar y empiezan debajo de ellos */
  const propia = f => f.va.length === 1 ? f.va[0] : null;
  const olvidar = f => { if (f.vuelve) { f.vuelve.kill(); f.vuelve = null; } };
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
      if (!svg && e.dataset.corta != null) encogible(f);
      if (nueva) { e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); }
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

  /* ---------- la ficha que se encoge (data-corta) ---------- */
  /* Su texto queda en .f-larga y el renglón en .f-corta. f.p va de 0 (entera) a 1 (el renglón), con su ancho y su alto; el margen compensa
     lo que pierde, así su lugar en la bandeja sigue siendo el mismo y nada se corre */
  function encogible(f) {
    const larga = document.createElement('span'), corta = document.createElement('span');
    larga.className = 'f-larga'; corta.className = 'f-corta'; corta.setAttribute('aria-hidden', 'true');
    larga.append(...f.el.childNodes); corta.innerHTML = M.t(f.el.dataset.corta);
    f.el.append(larga, corta);
    f.corta = { larga, corta }; f.p = 0; f.w = f.h = f.w0 = f.h0 = 0;
  }
  function medir(f) { if (f.corta && !f.p) { f.w = f.w0 = f.el.offsetWidth; f.h = f.h0 = f.el.offsetHeight; f.corta.w = f.corta.corta.offsetWidth; f.corta.h = f.corta.corta.offsetHeight; } }
  function encoger(f) {
    const e = f.el, { larga } = f.corta, p = f.p, on = p > .001;
    e.classList.toggle('m-corta', on);
    if (!on) { ['width', 'height', 'margin-right', 'margin-bottom', '--f-p'].forEach(k => e.style.removeProperty(k)); larga.style.removeProperty('width'); return; }
    if (!larga.style.width) { const c = getComputedStyle(e); larga.style.width = f.w0 - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - parseFloat(c.borderLeftWidth) - parseFloat(c.borderRightWidth) + 'px'; }
    e.style.width = r1(f.w) + 'px'; e.style.height = r1(f.h) + 'px';
    e.style.marginRight = r1(f.w0 - f.w) + 'px'; e.style.marginBottom = r1(f.h0 - f.h) + 'px';
    e.style.setProperty('--f-p', p.toFixed(3));
  }

  /* ---------- mover ---------- */
  function aplicar(f) {
    if (f.corta) encoger(f);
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
    if (!p) return f.corta ? { x: 0, y: 0, w: f.w0, h: f.h0, p: 0 } : { x: 0, y: 0 };
    if (f.corta) {                                                  /* la esquina no se mueve al cambiar de tamaño: se mide desde ella */
      const r = rectDe(f.el), K = escalaDe(cont), w = p.w || f.w0, h = p.w ? f.corta.h : f.h0, d = local(f, r.left, r.top, p.x - w * K / 2, p.y - h * K / 2);
      return { x: r1(f.x + d.x), y: r1(f.y + d.y), w, h, p: p.w ? 1 : 0 };
    }
    const c = centro(rectDe(f.el)), d = local(f, c.x, c.y, p.x, p.y);
    return { x: r1(f.x + d.x), y: r1(f.y + d.y) };
  }

  /* ---------- dónde va cada ficha: bandeja, una zona o entre zonas (la ambigua) ---------- */
  function asignar(modo) {
    zs.forEach(z => { z.lista = []; });
    fs.forEach(f => {
      olvidar(f);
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
    fs.forEach(medir);
    const out = new Map(), tam = new Map(fs.map(f => { const r = rectDe(f.el); return [f, { w: r.width, h: r.height }]; }));
    const wTodas = Math.max(0, ...fs.map(f => tam.get(f).w)), hTodas = Math.max(0, ...fs.map(f => tam.get(f).h));
    zs.forEach(z => {
      const r = rectDe(z.el), lst = z.lista, ts = lst.map(f => tam.get(f));
      z.caja = r;
      if (z.modo === 'contener') {
        const cab = z.svg ? null : z.el.querySelector(':scope > h3, :scope > h4, :scope > .rotulo-zona');
        let y = cab ? rectDe(cab).bottom + gap : r.top + pad;
        /* fichas que se encogen: en columnas, cada una en su lugar fijo (el de su orden entre las de la zona) */
        if (!z.svg && lst.some(f => f.corta)) {
          const C = Math.max(1, Math.round(num(z.el.dataset.columnas, 1))), propias = fs.filter(f => propia(f) === z), ajenas = lst.filter(f => !propias.includes(f));
          const w = (r.width - 2 * pad - gap * (C - 1)) / C, alto = Math.max(...fs.filter(f => f.corta).map(f => f.corta.h)) * K;
          lst.forEach(f => {
            const i = propias.includes(f) ? propias.indexOf(f) : propias.length + ajenas.indexOf(f);
            if (f.corta && f.corta.w * K > w + 1) { const k = `«${f.el.dataset.corta}» no cabe en la columna de su zona`; if (!avisados.has(k)) { avisados.add(k); avisar(k); } }
            out.set(f, { x: r.left + pad + (i % C) * (w + gap) + w / 2, y: y + Math.floor(i / C) * (alto + gap) + alto / 2, w: f.corta ? w / K : 0 });
          });
          y += Math.ceil((propias.length + ajenas.length) / C) * (alto + gap);
          z.fin = y; z.ancla = { x: r.left + r.width / 2, y };
          return;
        }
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
    if (nueva) zs.forEach(x => x.el.classList.toggle('m-llena', fs.some(g => g.lugar === x)));
    if (comprobar) signo(f, f.mano && z && f.va.includes(z) ? 'acierto' : null);
  }
  function llevar(tl, at, { dur = DUR, cascada = .05, ease = MOV.cambio, origen = 'propuesta', animarFlechas = false } = {}) {
    const destinos = disponer();
    let n = 0;
    fs.forEach(f => {
      const o = objetivo(f, destinos.get(f));
      tl.call(clases, [f], at);
      if (o.x !== r1(f.x) || o.y !== r1(f.y) || (f.corta && o.p !== f.p)) {
        tl.to(f, { ...o, duration: dur, ease, onUpdate: () => aplicar(f), onComplete: () => aplicar(f) }, at + cascada * n++);
      } else { Object.assign(f, o); tl.call(aplicar, [f], at); }
      const d = { ficha: f.el, zona: f.lugar && f.lugar !== 'entre' ? f.lugar.el : null, zonas: f.lugar === 'entre' ? f.va.map(z => z.el) : [], origen };
      if (comprobar && origen === 'mano') d.acierto = f.mano && f.va.includes(f.lugar);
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
      /* la que ya acertó no se mueve, y arrastrarla no avanza la clase */
      if (comprobar && (f.vuelve || (f.mano && f.va.includes(f.lugar)))) { addEventListener('pointerup', () => { tragarHasta = performance.now() + 400; }, { once: true, capture: true }); return; }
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
      if (!movido) {
        restaurarOrden(f);
        if (tocar && ev.type === 'pointerup' && propia(f)) { tragarHasta = performance.now() + 400; tocarFicha(f); }
        return;
      }
      tragarHasta = performance.now() + 400;
      e.classList.remove('m-arrastrando');
      resaltar(null);
      dejarEn(f, ev.type === 'pointercancel' ? null : zonaBajo(ev.clientX, ev.clientY));
    };
    /* dejar la ficha en una zona (o en ninguna: vuelve a la bandeja), venga del ratón, del dedo o del teclado */
    function dejarEn(f, z) {
      if (z && tocar && !comprobar && propia(f)) z = propia(f);
      if (comprobar && z && f.va.length && !f.va.includes(z)) {
        signo(f, 'fallo');
        ensuciar(pieza);
        e.dispatchEvent(new CustomEvent('motor:ficha', { bubbles: true, detail: { ficha: e, zona: z.el, zonas: [], origen: 'mano', instantaneo: false, acierto: false } }));
        f.vuelve = gsap.delayedCall(.9, () => { f.vuelve = null; restaurarOrden(f); llevarMano({ dur: .45, cascada: 0, ease: 'power3.out', origen: 'regreso' }); });
        return;
      }
      zs.forEach(x => { x.lista = x.lista.filter(g => g !== f); });
      f.enMolde = false;
      f.lugar = z; f.mano = !!z;
      if (z) z.lista.push(f);
      ensuciar(pieza);
      llevarMano({ dur: .35, cascada: 0, ease: 'power3.out' });
    }
    function tocarFicha(f) {
      const z = propia(f);
      if (!z || f.lugar === z || f.vuelve) return;
      zs.forEach(x => { x.lista = x.lista.filter(g => g !== f); });
      f.enMolde = false; f.lugar = z; f.mano = true; z.lista.push(f);
      ensuciar(pieza);
      llevarMano({ dur: .7, cascada: 0, ease: MOV.cambio });
    }
    /* teclado: con data-tocar, Intro o espacio la lleva; si no, la toman, las flechas eligen la zona y otra vez Intro la suelta (Escape la deja) */
    if (nueva) {
      let en = -1;
      const soltarla = () => { en = -1; e.classList.remove('m-arrastrando'); resaltar(null); };
      e.addEventListener('blur', () => { if (en >= 0) soltarla(); });
      e.addEventListener('keydown', ev => {
        if (leyendo() || !aLaVista(cont) || arr) return;
        const si_ = ev.key === 'Enter' || ev.key === ' ', d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
        const quieta = f.vuelve || (f.lugar && (tocar || (comprobar && f.va.includes(f.lugar))));
        if (en < 0 ? !si_ || quieta : !(si_ || d || ev.key === 'Escape')) return;
        ev.preventDefault(); ev.stopPropagation();
        if (en < 0) { if (tocar) tocarFicha(f); else { en = 0; e.classList.add('m-arrastrando'); resaltar(zs[0]); } return; }
        if (d) { en = (en + d + zs.length) % zs.length; resaltar(zs[en]); return; }
        const z = si_ ? zs[en] : null;
        soltarla();
        if (z) dejarEn(f, z);
      });
    }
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
      fs.forEach(f => { gsap.killTweensOf(f); quitarFlecha(f); restaurarOrden(f); f.x = 0; f.y = 0; if (f.corta) f.p = 0; aplicar(f); f.el.classList.remove('m-arrastrando'); });
      zs.forEach(z => { z.ladoAuto = null; z.el.classList.remove('m-encima'); });
      if (camino) { const z = zs.find(x => camino.contains(x.el)), b = cont.querySelector('.bandeja'); if (z && b && z.el.offsetWidth) { b.style.setProperty('--ancho-lugar', z.el.offsetWidth + 'px'); b.style.setProperty('--inicio', z.el.offsetLeft - camino.offsetLeft + 'px'); } }
      asignar('sueltas');
      fs.forEach(clases);
      zs.forEach(z => { if (z.modo === 'conectar' && !z.lado) z.ladoAuto = ladoAuto(z); });
      programado = enBandeja() ? 'propuesta' : 'sueltas';
      if (programado === 'propuesta' || cont.dataset.bandeja) instantaneo(programado);
    },
    /* lo que tenga adentro (un svg.diagrama) entra con él: motor.js llama la entrada de los componentes anidados */
    entrada(tl, at) { if (entraSola(cont)) A.sube(cont, tl, at); },
    detener() { fs.forEach(f => { gsap.killTweensOf(f); olvidar(f); }); }
  };
  if (conPaso) c.pasos = () => [{
    paso: fijo > 0 ? fijo : null,
    entrar(tl, at) {
      limpiar(pieza);
      programado = 'propuesta';
      asignar('propuesta');
      fs.forEach(restaurarOrden);
      llevar(tl, at, nueva ? { origen: 'propuesta', cascada: .18 } : { origen: 'propuesta' });
    }
  }];
  return c;
}
/* ======================= E · arrastrar personas, por turnos (data-persona; 25 dic 2026, Clase 11 de Estadística PUJ 2027-1, D7) =======================
   Personas de pie que pasan al frente de a una, muestran su ficha en grande y caminan a uno de los lugares.
   <div class="arrastre" data-persona="si" data-turnos="si" data-comprobar="si" data-personas="DATOS.criterios" data-foco="inclusion excluye">
     <div class="ap-def" data-lugar="inclusion"> … </div>     opcional: la definición que se vuelve la regla de ese lugar
     <p class="ap-pregunta"> … </p>                          opcional: la pregunta, mientras nadie está al frente
     <div class="ap-cierre"> … </div>                        opcional: la idea que cierra, en el paso del foco
   </div>
   - Datos: { personas: [{ nombre, edad, ficha, va, porque }], lugares: [{ clave, nombre, regla }] }. Cada frase de «ficha» va en su renglón.
   - Pasos, en orden (o donde diga data-pasos-en, uno por paso): las definiciones bajan y son los lugares (solo si hay .ap-def) · la
     persona 1 al frente · la 1 camina y pasa la 2 · … · la última camina · el foco (data-foco) y el cierre (si hay alguno de los dos).
   - A mano: tocar un lugar (o Tab e Intro) responde por quien está al frente; también se arrastra a la persona. Con data-comprobar, si
     acierta camina hasta allá, con ✓ y su porqué; si no, ✕, y vuelve al frente. Sin él, va al lugar que se diga, sin signo, y el paso la
     lleva al suyo. El clic siguiente la lleva si no ha ido y, si ya fue, trae a la que sigue.
   - data-detalle-en="#panel": la ficha se lee en ese elemento (con position: relative) y no en la banda del centro. data-alto (778), px.
   - Lectura (PDF y celular): los lugares llenos, más altos, con la edad, la ficha y el porqué de cada persona, y el cierre arriba.
   - Todo es función de st (el paso) y de mano (lo tocado); la mide y la pinta esta función, sin .ficha ni .zona, que no cambian. */
const conPersonas = c => c.hasAttribute('data-persona') && !/^(no|false|0)$/i.test(c.dataset.persona);
M.armar(() => $$('.arrastre').filter(conPersonas).forEach(cont => {
  const D = leerDatos(cont.dataset.personas), quien = `arrastre con personas ${describir(cont)}`;
  if (!D || !Array.isArray(D.personas) || !Array.isArray(D.lugares)) return avisar(`${quien}: faltan los datos (data-personas="DATOS.criterios", con personas y lugares)`);
  const T = s => M.t(String(s)), hacer = (cls, padre, html, tag = 'div') => { const e = document.createElement(tag); e.className = cls; if (html != null) e.innerHTML = html; padre.append(e); return e; };
  const defs = [...cont.querySelectorAll(':scope > .ap-def')];
  D.lugares.forEach(l => {
    const z = hacer('ap-lugar', cont);
    z.dataset.clave = l.clave; z.setAttribute('role', 'button'); z.setAttribute('tabindex', '0'); z.setAttribute('data-interactivo', '');
    const c = hacer('ap-texto', z); hacer('', c, T(l.nombre), 'h3'); if (l.regla) hacer('', c, T(l.regla), 'p');
    z.setAttribute('aria-label', c.firstChild.textContent);
    const d = defs.find(x => x.dataset.lugar === l.clave); if (d) z.append(d);
  });
  defs.filter(d => d.parentElement === cont).forEach(d => avisar(`${quien}: no hay un lugar «${d.dataset.lugar}» para su definición`));
  const banda = hacer('ap-banda', cont), panel = cont.dataset.detalleEn ? buscar(cont, cont.dataset.detalleEn)[0] : null;
  if (cont.dataset.detalleEn && !panel) avisar(`${quien}: no encuentro data-detalle-en="${cont.dataset.detalleEn}"`);
  [...cont.querySelectorAll(':scope > .ap-pregunta, :scope > .ap-cierre')].forEach(e => banda.append(e));
  D.personas.forEach((p, i) => {
    const l = D.lugares.find(x => x.clave === p.va), anos = p.edad != null ? `, ${p.edad}` : '', frases = p.ficha ? T(p.ficha).split(/\.\s+/) : [];
    if (!l) avisar(`${quien}: ${p.nombre} va a «${p.va}», que no es un lugar`);
    const e = hacer('ap-persona', cont); e.dataset.n = i + 1; e.setAttribute('data-interactivo', '');
    /* la silueta de figure.posicion, con las piernas aparte para que camine */
    e.innerHTML = '<svg viewBox="-24 -9 48 100" aria-hidden="true"><path class="ap-pierna" d="M-9.2 50H-.8V86.8A4.2 4.2 0 0 1 -9.2 86.8Z"/><path class="ap-pierna" d="M.8 50H9.2V86.8A4.2 4.2 0 0 1 .8 86.8Z"/><path d="M-9 12H9A8 8 0 0 1 17 20V48A3.2 3.2 0 0 1 10.6 48V24H9.2V53H-9.2V24H-10.6V48A3.2 3.2 0 0 1 -17 48V20A8 8 0 0 1 -9 12Z"/><circle r="9"/></svg><b class="ap-signo" aria-hidden="true"></b>';
    const r = hacer('ap-rotulo', cont); r.dataset.n = i + 1;
    r.innerHTML = `<b>${p.nombre}<span class="ap-lee">${anos}</span></b><i class="ap-lee">${frases.join('. ')}</i><i class="ap-porque">${p.porque ? T(p.porque) : ''}</i>`;
    const f = hacer('ap-ficha', panel || banda); f.dataset.n = i + 1; f.dataset.de = 'ficha';
    f.innerHTML = `<p class="ap-nombre">${p.nombre}${anos}</p>${frases.map(t => `<p>${t}</p>`).join('')}`;
    const v = hacer('ap-ficha', panel || banda); v.dataset.n = i + 1; v.dataset.de = 'respuesta';
    v.innerHTML = `<p class="ap-nombre"><span class="ap-bien">✓</span> ${l ? T(l.nombre) : ''}</p>${p.porque ? `<p>${T(p.porque)}</p>` : ''}`;
  });
}));
function arrastrePersonas(cont) {
  const D = leerDatos(cont.dataset.personas), eP = $$('.ap-persona', cont), N = eP.length;
  if (!N) return null;
  const quien = `arrastre con personas ${describir(cont)}`, comprobar = cont.hasAttribute('data-comprobar') && !/^(no|false|0)$/i.test(cont.dataset.comprobar);
  const panel = cont.dataset.detalleEn ? buscar(cont, cont.dataset.detalleEn)[0] : null, banda = cont.querySelector('.ap-banda');
  const W = 1640, ALTO = num(cont.dataset.alto, 778), HUECO = 28, S = 196;                /* S: el alto de quien está al frente */
  const FILA = 100, YFILA = 100, FX = 560, YB = 152, HB = 198, YZ = 362;                   /* la fila, el frente, la banda y los lugares */
  const cierre = banda.querySelector('.ap-cierre'), pregunta = banda.querySelector('.ap-pregunta');
  const focos = partes(cont.dataset.foco);
  /* lo que se mueve: P, las personas (x, y son sus pies); Z, los lugares; B, los textos de la banda */
  const fichas = $$('.ap-ficha', panel || banda);
  const P = eP.map((el, i) => ({ el, i, r: cont.querySelector(`.ap-rotulo[data-n="${i + 1}"]`), piernas: $$('.ap-pierna', el), va: D.personas[i].va,
    x: 0, y: 0, s: 1, o: 0, m: 0, lx: 0, ly: 0, lo: 0, po: 0, o2: 1 }));
  const Z = $$('.ap-lugar', cont).map((el, i) => ({ el, i, k: el.dataset.clave, def: el.querySelector('.ap-def'), tx: el.querySelector('.ap-texto'), x: 0, y: 0, w: 0, h: 0, o: 0, a: 0, b: 0 }));
  const conDef = Z.some(z => z.def);
  const B = [...(pregunta ? [{ el: pregunta, k: 'pregunta' }] : []), ...(cierre ? [{ el: cierre, k: 'cierre' }] : []), ...fichas.map(el => ({ el, k: el.dataset.de + el.dataset.n }))].map(b => Object.assign(b, { o: 0 }));
  focos.forEach(k => { if (!Z.some(z => z.k === k)) avisar(`${quien}: data-foco="${k}" no es un lugar`); });
  const todo = [...P, ...Z, ...B], INI = { lugares: !conDef, turno: 0, foco: false };
  let st = Object.assign({}, INI), mano = {}, suelta = null, arr = null;
  const ATEN = () => (leyendo() ? 1 : (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--atenuado')) || .6));

  /* ---------- pintar: de los números a la pantalla ---------- */
  const ver = (el, o) => { el.style.opacity = o < .999 ? o.toFixed(3) : ''; el.style.visibility = o > .002 ? '' : 'hidden'; };
  function pintaP(p) {
    const env = Math.sin(Math.PI * p.m), n = p.pasos || 3, w = Math.sin(p.m * Math.PI * 2 * n) * Math.min(1, env * 1.6), k = p.s;
    p.el.style.transform = `translate(${r1(p.x - S * .24)}px, ${r1(p.y - S - Math.abs(w) * 9 * k)}px) scale(${k.toFixed(4)})`;
    p.piernas.forEach((g, j) => { if (Math.abs(w) > .002) g.setAttribute('transform', `rotate(${((j ? -1 : 1) * w * 20).toFixed(2)} ${j ? 5 : -5} 50)`); else g.removeAttribute('transform'); });
    ver(p.el, p.o * p.o2); ver(p.r, p.lo * p.o2);
    p.r.style.transform = `translate(${r1(p.lx)}px, ${r1(p.ly)}px)`; p.r.style.setProperty('--ap-po', p.po.toFixed(3));
  }
  function pintaZ(z) {
    Object.assign(z.el.style, { transform: `translate(${r1(z.x)}px, ${r1(z.y)}px)`, width: r1(z.w) + 'px', height: r1(z.h) + 'px' });
    ver(z.el, z.o); ver(z.tx, z.b); if (z.def) { ver(z.def, z.a); z.def.style.display = z.a > .002 ? '' : 'none'; }   /* sin display, no ensancha la página del celular */
  }
  const pinta = q => (q.piernas ? pintaP(q) : q.tx ? pintaZ(q) : ver(q.el, q.o));

  /* ---------- los lugares de cada cosa ---------- */
  let med = null;
  /* la forma de lectura (PDF y celular) es la del final; una diapositiva que se lee con alguien al frente queda como al presentar */
  const lect = () => leyendo() && st.turno > N;
  function medir() {
    const cap = Math.max(1, ...Z.map(z => P.filter(p => p.va === z.k).length)), ancho = (W - HUECO * (Z.length - 1)) / Z.length;
    Z.forEach(z => { z.el.style.width = ancho + 'px'; if (z.def) z.def.style.display = ''; });
    med = { cap, w: P.map(p => p.r.querySelector('b').offsetWidth), hDef: Math.max(0, ...Z.map(z => (z.def ? z.def.offsetHeight : 0))), cab: Math.max(...Z.map(z => z.tx.offsetHeight)) };
    const libre = ancho - 22 - geoZ().fig * .48 - 16 - 14;
    med.libre = libre;
    P.forEach(p => { const w = Math.max(...[...p.r.children].map(c => (c.classList.contains('ap-lee') ? 0 : c.offsetWidth))); if (w > libre) avisar(`${quien}: «${p.r.querySelector('.ap-porque').textContent}» no cabe en su lugar (${Math.round(w)} px en ${Math.round(libre)})`); });
    if (geoZ().fila < 70) avisar(`${quien}: los lugares quedan bajos para ${cap} personas; suba data-alto`);
  }
  function geoZ() {
    const y = lect() ? (cierre ? 160 : 0) : YZ, alto = ALTO - y, cab = med.cab + 10, fila = Math.min(lect() ? 152 : 92, (alto - cab - 8) / med.cap);
    return { y, h: lect() ? cab + fila * med.cap + 14 : alto, cab, fila, fig: Math.min(lect() ? 116 : 76, fila - 6) };
  }
  function cajaZ(z, s) {
    if (s.lugares || !conDef) { const w = (W - HUECO * (Z.length - 1)) / Z.length, g = geoZ(); return { x: z.i * (w + HUECO), y: g.y, w, h: g.h }; }
    const ds = Z.filter(q => q.def), i = ds.indexOf(z), hueco = 60, w = (W - hueco * (ds.length - 1)) / ds.length, h = med.hDef;
    if (i < 0) { const c = cajaZ(z, { lugares: true }); return Object.assign(c, { y: c.y + 40 }); }
    return { x: i * (w + hueco), y: Math.max(0, (ALTO - h) / 2 - 30), w, h };
  }
  /* dónde está cada persona: en la fila, al frente, en su lugar o en el que se dijo a mano */
  const lugarDe = p => (st.turno > p.i + 1 ? p.va : st.turno === p.i + 1 && mano.lugar ? mano.lugar : st.turno === p.i + 1 ? 'frente' : 'fila');
  const alFrente = () => (st.turno >= 1 && st.turno <= N && !mano.lugar ? P[st.turno - 1] : null);
  function destinoP(p) {
    const l = lugarDe(p), n = ATEN(), q = { o: st.lugares ? 1 : 0, o2: st.foco && focos.length && !focos.includes(l) ? n : 1, po: 0 };
    if (l === 'fila') { const x = (p.i + .5) * W / N; return Object.assign(q, { x, y: YFILA + (st.lugares ? 0 : 24), s: FILA / S, lx: x - med.w[p.i] / 2, ly: YFILA + 4, lo: q.o }); }
    if (l === 'frente') return Object.assign(q, { x: FX, y: YB + HB, s: 1, lx: p.lx, ly: p.ly, lo: 0 });
    const z = Z.find(z => z.k === l) || Z[0], g = geoZ(), c = cajaZ(z, { lugares: true });
    const van = P.filter(o => o.va === z.k), fijo = van.indexOf(p), i = fijo >= 0 ? fijo : Math.min(P.filter(o => o !== p && lugarDe(o) === z.k).length, med.cap - 1);
    const y0 = c.y + g.cab + i * g.fila;
    return Object.assign(q, { x: c.x + 22 + g.fig * .24, y: y0 + (g.fila + g.fig) / 2, s: g.fig / S, lx: c.x + 22 + g.fig * .48 + 16, ly: y0 + (lect() ? 6 : (g.fila - 72) / 2), lo: 1, po: l === p.va ? 1 : 0 });
  }
  const textoB = () => {
    if (!st.lugares) return '';
    if (st.foco || lect()) return 'cierre';
    if (st.turno > N) return '';
    if (st.turno < 1) return 'pregunta';
    if (mano.fallo) return '';
    return !mano.lugar ? 'ficha' + st.turno : comprobar ? 'respuesta' + st.turno : '';
  };
  /* clases: siempre las del estado de ahora, así una llamada que llega tarde no deja lo de antes */
  function clases() {
    const f = alFrente();
    cont.classList.toggle('ap-turno', !!f && !mano.fallo && !leyendo());
    cont.classList.toggle('ap-lectura', lect());
    Object.assign(banda.style, lect() ? { top: '0px', height: '150px' } : { top: YB + 'px', height: HB + 'px' });
    if (med) P.forEach(p => { p.r.style.width = lect() ? r1(med.libre - 24) + 'px' : ''; });
    P.forEach(p => {
      const l = lugarDe(p), bien = comprobar && !st.foco && !leyendo() && l !== 'fila' && l !== 'frente' && (mano.lugar ? p.i === st.turno - 1 : p.i === st.turno - 2);
      p.el.classList.toggle('ap-espera', l === 'fila' && st.turno > 0);
      p.el.classList.toggle('ap-frente', p === f);
      p.el.classList.toggle('ap-acierto', bien); p.r.classList.toggle('ap-acierto', bien);
      p.el.classList.toggle('ap-fallo', p === f && !!mano.fallo);
      p.el.querySelector('.ap-signo').textContent = p === f && mano.fallo ? '✕' : '';
    });
    Z.forEach(z => {
      z.el.classList.toggle('ap-mal', mano.fallo === z.k);
      z.el.classList.toggle('ap-foco', st.foco && focos.includes(z.k));
      z.el.setAttribute('aria-disabled', f ? 'false' : 'true');
    });
  }

  /* ---------- ir al estado: en un paso (la línea de tiempo del motor) o a mano (una propia) ---------- */
  function ir(tl, at, antes = null) {
    const mueve = (q, v, t, d, ease = MOV.cambio) => { if (Object.keys(v).some(k => Math.abs(q[k] - v[k]) > .01)) tl.to(q, Object.assign({ duration: d, ease, onUpdate: pinta, onUpdateParams: [q], onComplete: pinta, onCompleteParams: [q] }, v), t); };
    const abre = antes && antes.lugares !== st.lugares;
    tl.call(clases, null, at);
    /* las definiciones se encogen hasta ser los lugares: primero se va su texto y al final entra la regla */
    Z.forEach(z => {
      const c = cajaZ(z, st), o = st.lugares || z.def ? (st.foco && focos.length && !focos.includes(z.k) ? ATEN() : 1) : 0;
      mueve(z, { a: z.def && !st.lugares ? 1 : 0 }, at, .3, 'power1.out');
      mueve(z, { x: c.x, y: c.y, w: c.w, h: c.h }, at + (abre ? .2 : 0), .9);
      mueve(z, { o }, at + (abre && !z.def ? .7 : 0), .5, 'power1.out');
      mueve(z, { b: st.lugares ? 1 : 0 }, at + (abre ? .85 : 0), .45, 'power1.out');
    });
    let sale = 0;
    P.forEach(p => {
      const q = destinoP(p), l = lugarDe(p), dist = Math.hypot(q.x - p.x, q.y - p.y), camina = dist > 3 && p.o > .5;
      const t = at + (abre ? .8 + .06 * p.i : l === 'frente' && sale ? .55 : 0), d = camina ? Math.min(1.25, Math.max(.7, dist / 620)) : .6;
      if (camina) {
        tl.call(() => { p.pasos = Math.max(2, Math.round(dist / 150)); }, null, t);
        tl.fromTo(p, { m: 0 }, { m: 1, duration: d, ease: 'none', immediateRender: false, onUpdate: pintaP, onUpdateParams: [p], onComplete: () => { p.m = 0; pintaP(p); } }, t);
        if (l !== 'fila' && l !== 'frente') sale = 1;
      } else if (p.m) { p.m = 0; pintaP(p); }
      mueve(p, { x: q.x, y: q.y, s: q.s }, t, d, camina ? 'sine.inOut' : MOV.entrada);
      mueve(p, { o: q.o, o2: q.o2 }, t, .4, 'power1.out');
      /* el nombre no viaja con la escala: se va, cambia de lugar y vuelve al llegar */
      if (Math.abs(p.lx - q.lx) > .5 || Math.abs(p.ly - q.ly) > .5) {
        mueve(p, { lo: 0 }, t, .15, 'none');
        tl.to(p, { lx: q.lx, ly: q.ly, po: q.po, duration: .001, onComplete: pintaP, onCompleteParams: [p] }, t + (camina ? d - .15 : .16));
        tl.to(p, { lo: q.lo, duration: .3, ease: 'power1.out', onUpdate: pintaP, onUpdateParams: [p], onComplete: pintaP, onCompleteParams: [p] }, t + (camina ? d - .14 : .17));
      } else mueve(p, { lo: q.lo, po: q.po }, t, .3, 'power1.out');
    });
    const k = textoB();
    B.forEach(b => mueve(b, { o: b.k === k ? 1 : 0 }, at + (b.k !== k ? 0 : abre ? 1 : sale && /^ficha/.test(k) ? .95 : /^respuesta/.test(k) ? .8 : .3), b.k === k ? .4 : .2, 'power1.out'));
    return tl;
  }
  const soltarMano = () => { if (suelta) { suelta.kill(); suelta = null; } if (arr) { arr.p.el.classList.remove('ap-arrastra'); arr = null; Z.forEach(z => z.el.classList.remove('ap-encima')); } gsap.killTweensOf(todo); };
  function aMano(antes) {
    suelta = ir(gsap.timeline(), 0, antes);
    if (!aLaVista(cont) || leyendo()) suelta.progress(1);
  }
  const pieza = { volver() { soltarMano(); mano = {}; aMano(); } };
  const avisa = (p, z, bien) => p.el.dispatchEvent(new CustomEvent('motor:ficha', { bubbles: true, detail: { ficha: p.el, persona: p.i + 1, zona: z.el, zonas: [], origen: 'mano', acierto: bien, instantaneo: false } }));

  /* ---------- la respuesta del curso ---------- */
  function responder(z) {
    const p = alFrente();
    if (!p || mano.fallo || leyendo() || !z) return;
    soltarMano();
    ensuciar(pieza);
    const bien = p.va === z.k;
    if (bien || !comprobar) { mano = { lugar: z.k }; avisa(p, z, bien); return aMano(); }
    /* se equivocó de lugar: llega hasta su borde, ✕, y vuelve al frente, donde se lee otra vez su ficha */
    mano = { fallo: z.k }; avisa(p, z, false);
    B.forEach(b => { if (b.o) { gsap.to(b, { o: 0, duration: .2, onUpdate: pinta, onUpdateParams: [b] }); } });
    const c = cajaZ(z, st), x = c.x + c.w / 2, y = c.y, dist = Math.hypot(x - p.x, y - p.y), d = Math.min(1, Math.max(.35, dist / 700));
    p.pasos = Math.max(2, Math.round(dist / 150));
    cont.classList.remove('ap-turno');
    suelta = gsap.timeline();
    suelta.fromTo(p, { m: 0 }, { m: 1, duration: d, ease: 'none', onUpdate: pintaP, onUpdateParams: [p] }, 0);
    suelta.to(p, { x, y, s: .86, duration: d, ease: 'sine.inOut' }, 0);
    suelta.call(clases, null, d);
    suelta.call(() => { mano = {}; clases(); aMano(); }, null, d + 1);
  }
  Z.forEach(z => {
    z.el.addEventListener('click', ev => { if (leyendo()) return; ev.stopPropagation(); z.el.blur(); responder(z); });
    z.el.addEventListener('keydown', ev => {
      if ((ev.key !== 'Enter' && ev.key !== ' ') || !alFrente() || leyendo()) return;   /* sin nadie al frente, la tecla avanza la clase */
      ev.preventDefault(); ev.stopPropagation(); responder(z);
    });
  });
  const zonaEn = (x, y) => { const K = escalaDe(cont), m = 30 * K; return Z.find(z => { const r = rectDe(z.el); return x > r.left - m / 2 && x < r.right + m / 2 && y > r.top - m && y < r.bottom + m; }); };
  P.forEach(p => {
    const e = p.el;
    e.addEventListener('pointerdown', ev => {
      if (ev.button > 0 || leyendo() || !aLaVista(cont) || arr || p !== alFrente() || mano.fallo) return;
      ev.preventDefault(); ev.stopPropagation();
      arr = { p, id: ev.pointerId, x: ev.clientX, y: ev.clientY, x0: p.x, y0: p.y, va: false };
      try { e.setPointerCapture(ev.pointerId); } catch (_) { /* sigue con los eventos que lleguen */ }
    });
    e.addEventListener('pointermove', ev => {
      if (!arr || arr.p !== p || ev.pointerId !== arr.id) return;
      if (!arr.va) {
        if (Math.hypot(ev.clientX - arr.x, ev.clientY - arr.y) < 6) return;
        const a = arr; arr = null; soltarMano(); arr = a;
        Object.assign(p, { s: 1, m: 0, o: 1, lo: 0 }); arr.va = true; arr.x0 = p.x; arr.y0 = p.y; e.classList.add('ap-arrastra');
        B.forEach(b => { b.o = b.k === textoB() ? 1 : 0; pinta(b); });
        [...P.filter(o => o !== p), ...Z].forEach(q => { Object.assign(q, q.piernas ? destinoP(q) : Object.assign(cajaZ(q, st), { o: 1, a: 0, b: 1 }), q.piernas ? { m: 0 } : {}); pinta(q); });
        ensuciar(pieza);
      }
      const K = escalaDe(cont); p.x = arr.x0 + (ev.clientX - arr.x) / K; p.y = arr.y0 + (ev.clientY - arr.y) / K; pintaP(p);
      const z = zonaEn(ev.clientX, ev.clientY); Z.forEach(q => q.el.classList.toggle('ap-encima', q === z));
    });
    const soltar = ev => {
      if (!arr || arr.p !== p || ev.pointerId !== arr.id) return;
      const va = arr.va, z = ev.type === 'pointerup' && va ? zonaEn(ev.clientX, ev.clientY) : null;
      arr = null; tragarHasta = performance.now() + 400;
      try { e.releasePointerCapture(ev.pointerId); } catch (_) { /* ya suelta */ }
      e.classList.remove('ap-arrastra'); Z.forEach(q => q.el.classList.remove('ap-encima'));
      if (!va) return;
      if (z) responder(z); else { soltarMano(); aMano(); }
    };
    e.addEventListener('pointerup', soltar); e.addEventListener('pointercancel', soltar);
  });

  const api = { el: cont, responder: k => responder(Z.find(z => z.k === k)), ver() {}, reiniciar() { pieza.volver(); },
    estado: () => Object.assign({}, st, { mano: Object.assign({}, mano), personas: P.map(p => ({ nombre: D.personas[p.i].nombre, lugar: lugarDe(p), x: r1(p.x), y: r1(p.y) })) }) };
  arrastres.set(cont, api);
  const serie = [...(conDef ? [{ lugares: true }] : []), ...P.map((_, i) => ({ turno: i + 1 })), { turno: N + 1 }, ...(focos.length || cierre ? [{ foco: true }] : [])];
  const fijos = cont.closest('.escenario') ? [] : partes(cont.dataset.pasosEn).map(Number);
  return {
    api,
    reset() {
      soltarMano(); limpiar(pieza);
      st = Object.assign({}, INI); mano = {};
      cont.style.height = ALTO + 'px';
      clases(); medir();
      P.forEach(p => { Object.assign(p, { lx: 0, ly: 0, m: 0 }); Object.assign(p, destinoP(p)); pintaP(p); });
      Z.forEach(z => { Object.assign(z, cajaZ(z, st), { o: st.lugares || z.def ? 1 : 0, a: z.def && !st.lugares ? 1 : 0, b: st.lugares ? 1 : 0 }); pintaZ(z); });
      const k = textoB(); B.forEach(b => { b.o = b.k === k ? 1 : 0; pinta(b); });
    },
    entrada(tl, at) { if (entraSola(cont)) A.sube(cont, tl, at); },
    detener() { soltarMano(); },
    pasos: () => serie.map((e, i) => ({ paso: fijos[i] > 0 ? fijos[i] : null, entrar(tl, at) {
      soltarMano(); limpiar(pieza);
      const antes = st;
      st = Object.assign({}, st, e); mano = {};
      ir(tl, at, antes);
    } }))
  };
}
M.componente('.arrastre', arrastre);
M.arrastre = { de: nodo => arrastres.get(nodo && nodo.closest ? nodo.closest('.arrastre') || nodo : nodo) || null };

/* ======================= F · registro en vivo (11 dic 2026; GAP C de la Clase 2 de Estadística PUJ 2027-1) ======================= */
const registros = new Map();       // elemento .registro → api
const hermanos = new Map();        // llave de guardado → Set de api (las copias del PDF, o dos registros con la misma llave)
const pendientesR = [];            // Motor.registro.calcular / escuchar antes de construir: { ref, clave?, fn, tipo }
/* lo escrito se guarda en el navegador solo al presentar; ?prueba, ?estatico, el PDF y el celular muestran el ejemplo */
const GUARDA = !(P.has('prueba') || P.has('estatico') || P.has('imprimir'));
const leerDatos = v => (M.datos && M.datos.leer ? M.datos.leer(v) : v);
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
/* «clave=Nombre | clave=Nombre» (sin «=», la clave sale del nombre; en columnas, 1, 2, …), un arreglo o una ruta */
function conClaves(v, numerar) {
  v = leerDatos(v);
  const l = Array.isArray(v) ? v.map(String) : String(v ?? '').split('|');
  return l.map(s => s.trim()).filter(Boolean).map((s, i) => {
    const m = s.match(/^([\w-]+)\s*=\s*(.+)$/);
    return m ? { k: m[1], nombre: m[2].trim() } : { k: numerar ? String(i + 1) : slug(s), nombre: s };
  });
}
/* un número escrito a mano: «12», «12,5», «1.250» (miles) o «−3»; vacío o sin número es null */
function leerNumero(t) {
  t = String(t ?? '').trim().replace(/−/g, '-');
  if (!t) return null;
  if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const v = M.numero(t);
  return Number.isFinite(v) ? v : null;
}
/* estados «a=1; b=2 | c=3» (como en datos.js) */
function estadosR(v) {
  if (v == null || !String(v).trim()) return [];
  return String(v).split('|').map(e => {
    const o = {};
    e.split(';').forEach(par => { const i = par.indexOf('='); const k = (i < 0 ? par : par.slice(0, i)).trim(); if (k) o[k] = i < 0 ? '' : par.slice(i + 1).trim(); });
    return o;
  });
}
/* al cambiar de paso o de diapositiva, una casilla con el foco lo suelta: las flechas vuelven a pasar diapositivas */
document.addEventListener('motor:cambio', () => {
  const a = document.activeElement;
  if (a && a.matches && a.matches('.m-registro input.casilla-entrada')) a.blur();
});

function registro(el) {
  const filas = conClaves(el.dataset.filas), cols = conClaves(el.dataset.columnas, true), calc = conClaves(el.dataset.calculadas);
  if (!filas.length || !cols.length) { avisar(`registro ${describir(el)}: faltan data-filas o data-columnas («clave=Nombre | …»)`); return null; }
  const quien = `registro ${describir(el)}`;
  const vistas = new Set();
  [...filas, ...calc].forEach(f => { if (vistas.has(f.k)) avisar(`${quien}: la fila «${f.k}» está dos veces`); vistas.add(f.k); });
  const dec = el.dataset.decimales != null ? Math.max(0, +el.dataset.decimales || 0) : 0;
  const fmt = v => (v == null || v === '' ? '' : typeof v === 'number' ? (Number.isFinite(v) ? M.fmt(v, Number.isInteger(v) ? 0 : dec) : '—') : M.t(String(v)));
  const leyendoYa = leyendo();

  /* ---------- 17 dic: comprobar (Clase 6 de Estadística PUJ 2027-1). data-correctos (o data-respuestas): el valor correcto de
     cada casilla, como el ejemplo (un objeto por fila, una matriz o «6 0,15 15 %; 20 0,50 50 %»; «-» deja la casilla sin
     valor). Se acepta coma o punto decimal y el «%». data-tolerancia (por defecto, media unidad del último decimal del
     correcto: 0,15 acepta de 0,145 a 0,155). data-fijas="<columnas>": columnas que se leen y no se escriben (muestran su
     correcto). Con data-correctos, Enter pasa por filas (data-orden="columnas" lo cambia). Sin data-correctos, todo sigue
     igual. ---------- */
  const correctosTxt = el.dataset.correctos ?? el.dataset.respuestas;
  const CORR = correctosTxt != null && String(correctosTxt).trim() !== '';
  const C = Object.fromEntries(filas.map(f => [f.k, cols.map(() => null)]));     // { v, txt, tol } por casilla
  if (CORR) {
    let x = leerDatos(correctosTxt);
    if (typeof x === 'string') x = x.replace(/\s+%/g, '%').split(';').map(f => f.trim().split(/\s+/).filter(Boolean));
    const tolFija = el.dataset.tolerancia != null ? leerNumero(el.dataset.tolerancia) : null;
    const uno = t => {
      if (t == null || /^[-–—]$/.test(String(t).trim())) return null;
      const s = String(t).trim(), v = leerNumero(s.replace(/\s*%$/, ''));
      if (v == null) { avisar(`${quien}: data-correctos trae «${s}», que no es un número`); return null; }
      const d = typeof t === 'number' ? M.decimales(String(t)) : ((s.replace(/\s*%$/, '').split(/[.,]/)[1] || '').length);
      const txt = typeof t === 'number' ? M.fmt(t, d) : s.replace(/\s*%$/, '') + (/%$/.test(s) ? ' %' : '');
      return { v, txt, tol: tolFija != null ? tolFija : .5 * 10 ** -d };
    };
    /* una fila: una lista (por columna) o un objeto por clave de columna ({ fr: "0,15", pct: "15 %" }) */
    const fila = (k, l) => {
      if (!C[k] || !l || typeof l !== 'object') return;
      cols.forEach((c, j) => { const t = Array.isArray(l) ? l[j] : (l[c.k] ?? l[Object.keys(l).find(q => slug(q) === slug(c.k))]); if (t != null || Array.isArray(l)) C[k][j] = uno(t); });
    };
    const filaK = k => (C[k] ? k : (filas.find(f => slug(f.k) === slug(k)) || {}).k);
    if (Array.isArray(x)) filas.forEach((f, i) => fila(f.k, x[i]));
    else if (x && typeof x === 'object') for (const k in x) { if (filaK(k)) fila(filaK(k), x[k]); else avisar(`${quien}: data-correctos trae la fila «${k}», que no está en data-filas`); }
    else avisar(`${quien}: data-correctos no se entiende`);
  }
  const fijasK = new Set(partes(el.dataset.fijas).map(t => { const c = cols.find(c0 => c0.k === t || slug(c0.k) === slug(t)); if (!c) avisar(`${quien}: data-fijas «${t}» no es una columna`); return c && c.k; }).filter(Boolean));
  const esFija = j => fijasK.has(cols[j].k);
  const porFilas = (el.dataset.orden || (CORR ? 'filas' : 'columnas')).trim() === 'filas';
  /* ¿lo escrito es el correcto? true, false o null (sin dato o sin correcto) */
  const juzgar = (k, j, v) => { const c = C[k] && C[k][j]; if (!c || v == null) return null; return Math.abs(v - c.v) <= c.tol + 1e-9; };

  /* ---------- el ejemplo: un objeto por fila ({ izq: [24, 8, …] }), una matriz o «24 8 …; 6 22 …» ---------- */
  const E = Object.fromEntries(filas.map(f => [f.k, cols.map(() => null)]));
  {
    /* data-ejemplo-en="lectura" (12 dic): en vivo el registro arranca vacío y el ejemplo solo va en la lectura (PDF,
       ?imprimir y celular, M.leyendo), para que el PDF no salga vacío */
    const soloLectura = /^lectura$/i.test(String(el.dataset.ejemploEn || '').trim());
    let x = soloLectura && !M.leyendo ? null : leerDatos(el.dataset.ejemplo);
    if (typeof x === 'string') x = x.split(';').map(f => f.trim().split(/\s+/).filter(Boolean));
    const fila = (k, l) => { if (E[k] && Array.isArray(l)) cols.forEach((_, j) => { E[k][j] = l[j] == null ? null : leerNumero(l[j]); }); };
    if (Array.isArray(x)) filas.forEach((f, i) => fila(f.k, x[i]));
    else if (x && typeof x === 'object') for (const k in x) { if (E[k]) fila(k, x[k]); else avisar(`${quien}: el ejemplo trae la fila «${k}», que no está en data-filas`); }
  }

  /* ---------- la tabla ---------- */
  const nuevo = (tag, cls, padre, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (padre) padre.append(e); return e; };
  [...el.children].forEach(c => { if (!c.matches('figcaption')) c.remove(); });
  el.classList.add('m-registro');
  el.setAttribute('data-interactivo', '');
  const tabla = nuevo('table', 'registro-tabla');
  el.prepend(tabla);
  const wRot = el.dataset.anchoRotulos, wCol = el.dataset.anchoColumna;
  if (wRot || wCol) {
    const cg = nuevo('colgroup', '', tabla);
    nuevo('col', '', cg).style.width = wRot ? parseFloat(wRot) + 'px' : '';
    cols.forEach(() => { nuevo('col', '', cg).style.width = wCol ? parseFloat(wCol) + 'px' : ''; });
    tabla.classList.add('fija');
  }
  const trH = nuevo('tr', '', nuevo('thead', '', tabla));
  const esquina = nuevo('th', 'esquina', trH, el.dataset.rotuloFilas ? M.t(el.dataset.rotuloFilas) : '');
  esquina.scope = 'col';
  const thC = cols.map(c => { const th = nuevo('th', `col c-${slug(c.k)}`, trH, M.t(c.nombre)); th.scope = 'col'; return th; });
  const tb = nuevo('tbody', '', tabla);
  const celdas = { f: {}, c: {} };                          // las celdas de cada fila y de cada columna (para los estados)
  cols.forEach((c, j) => { celdas.c[c.k] = [thC[j]]; });
  const entradas = {}, salidas = {};
  const filaHTML = (f, calculada) => {
    const tr = nuevo('tr', `fila f-${slug(f.k)}${calculada ? ' calculada' : ''}`, tb);
    const th = nuevo('th', '', tr, M.t(f.nombre)); th.scope = 'row';
    celdas.f[f.k] = [th];
    const ins = cols.map((c, j) => {
      const td = nuevo('td', `casilla c-${slug(c.k)}`, tr);
      celdas.f[f.k].push(td); celdas.c[c.k].push(td);
      if (calculada) return nuevo('output', '', td);
      const i = nuevo('input', 'casilla-entrada', td);
      Object.assign(i, { type: 'text', inputMode: 'decimal', autocomplete: 'off', spellcheck: false });
      i.setAttribute('aria-label', `${M.t(f.nombre)} · ${M.t(c.nombre)}`);
      i.dataset.fila = f.k; i.dataset.columna = j;
      /* 17 dic: una columna fija se lee y no se escribe; con data-correctos, cada casilla lleva su marca ✓ o ✕ */
      if (esFija(j)) { td.classList.add('fija'); i.readOnly = true; i.tabIndex = -1; }
      else if (CORR) { const mk = nuevo('span', 'marca-comprobar', td); mk.setAttribute('aria-hidden', 'true'); }
      return i;
    });
    (calculada ? salidas : entradas)[f.k] = ins;
  };
  filas.forEach(f => filaHTML(f, false));
  calc.forEach(f => filaHTML(f, true));
  const pie = nuevo('div', 'registro-pie', el);
  const rotEj = nuevo('span', 'registro-ejemplo', pie, M.t(el.dataset.rotuloEjemplo || 'Datos de ejemplo'));
  const borrar = nuevo('button', 'registro-borrar', pie, M.t('Borrar'));
  borrar.type = 'button';
  const recuadro = nuevo('div', 'registro-recuadro', el);
  recuadro.setAttribute('aria-hidden', 'true');
  const cap = el.querySelector(':scope > figcaption');
  if (cap) el.append(cap);
  /* en el escenario de una secuencia, data-caja="x y ancho" (en % de su caja) lo ubica, como a las figuras de datos.js */
  if (el.closest('.escenario')) {
    const c = String(el.dataset.caja || '').trim().split(/[\s,]+/).map(Number);
    if (c.length >= 3 && c.every(Number.isFinite)) Object.assign(el.style, { left: c[0] + '%', top: c[1] + '%', width: c[2] + '%' });
  }

  /* ---------- los valores: datos, no estado (duran entre pasos y diapositivas y se guardan en el navegador) ---------- */
  const llave = el.dataset.guardar || el.id ? `motor-registro:${location.pathname}:${el.dataset.guardar || el.id}` : '';
  if (!llave) avisar(`${quien}: sin id ni data-guardar, lo escrito no se guarda en el navegador`);
  const V = Object.fromEntries(filas.map(f => [f.k, cols.map(() => null)]));
  const puedeGuardar = GUARDA && !leyendoYa && !!llave;
  if (puedeGuardar) {
    try {
      const g = JSON.parse(localStorage.getItem(llave) || 'null');
      if (g && typeof g === 'object') filas.forEach(f => { if (Array.isArray(g[f.k])) cols.forEach((_, j) => { const v = g[f.k][j]; V[f.k][j] = typeof v === 'number' && Number.isFinite(v) ? v : null; }); });
    } catch (e) { /* sin almacenamiento (un navegador que lo bloquea): se escribe igual, sin guardar */ }
  }
  const guardar = () => {
    if (!puedeGuardar) return;
    try {
      if (filas.every(f => V[f.k].every(v => v == null))) localStorage.removeItem(llave);
      else localStorage.setItem(llave, JSON.stringify(V));
    } catch (e) { /* idem */ }
  };
  const copia = o => Object.fromEntries(Object.entries(o).map(([k, l]) => [k, l.slice()]));
  const efectivos = () => Object.fromEntries(filas.map(f => [f.k, V[f.k].map((v, j) => (v != null ? v : E[f.k][j]))]));
  const ejemplos = () => Object.fromEntries(filas.map(f => [f.k, V[f.k].map((v, j) => v == null && E[f.k][j] != null)]));
  const calculos = new Map();      // fila calculada → fn(efectivos, d) → un valor por columna
  const oyentesR = new Set();

  /* lo que se ve: en vivo, el ejemplo es el placeholder (tenue) de la casilla vacía; en la lectura (PDF, celular) va escrito
     en tenue y la casilla es de solo lectura */
  /* 17 dic: con data-correctos, lo escrito se ve con sus propios decimales («0,2», no «0»); sin él, como antes */
  const fmtE = v => (CORR && typeof v === 'number' && !Number.isInteger(v) ? M.fmt(v, Math.min(4, (String(v).split('.')[1] || '').length)) : fmt(v));
  function pintar() {
    const ej = ejemplos();
    const comp = st && st.comprobadas ? new Set(st.comprobadas) : new Set();
    filas.forEach(f => entradas[f.k].forEach((i, j) => {
      const v = V[f.k][j], e = E[f.k][j];
      /* 17 dic: la columna fija muestra su correcto; la casilla comprobada, el correcto con su marca (verde ✓ si lo escrito
         estaba bien, rojo ✕ si no; sin nada escrito, solo el valor). En la lectura se juzga lo que se ve (el ejemplo) */
      if (CORR || fijasK.size) {
        const td = i.parentElement, c = C[f.k][j];
        if (esFija(j)) { i.value = c ? M.t(c.txt) : fmt(v != null ? v : e); i.classList.remove('es-ejemplo'); return; }
        const hecha = comp.has(`${f.k}|${j}`) && !!c;
        const juicio = hecha ? juzgar(f.k, j, v != null ? v : (leyendoYa ? e : null)) : null;
        td.classList.toggle('comprobada', hecha);
        td.classList.toggle('acierto', juicio === true);
        td.classList.toggle('fallo', juicio === false);
        const mk = td.querySelector(':scope > .marca-comprobar');
        if (mk) mk.textContent = juicio === true ? '✓' : juicio === false ? '✕' : '';
        if (hecha) { i.value = M.t(c.txt); i.readOnly = true; i.classList.remove('es-ejemplo'); if (document.activeElement === i) i.blur(); return; }
        if (!leyendoYa) i.readOnly = false;
      }
      if (leyendoYa) { i.value = fmtE(v != null ? v : e); i.readOnly = true; i.classList.toggle('es-ejemplo', ej[f.k][j]); return; }
      if (document.activeElement !== i) i.value = v != null ? fmtE(v) : '';
      i.placeholder = e != null ? fmtE(e) : '';
      i.classList.toggle('es-ejemplo', false);
    }));
    const hayEj = filas.some(f => ej[f.k].some(Boolean));
    rotEj.classList.toggle('oculto', !hayEj);
    /* las filas calculadas: una función de lo que se ve; una columna con algún dato de ejemplo va en tenue */
    const ef = efectivos(), colEj = cols.map((_, j) => filas.some(f => ej[f.k][j])), d = detalle('calculo', null);
    calc.forEach(f => {
      const fn = calculos.get(f.k);
      let r = [];
      if (fn) { try { r = fn(ef, d) || []; } catch (err) { console.error(err); } }
      salidas[f.k].forEach((o, j) => { o.textContent = fmt(r[j]); o.classList.toggle('es-ejemplo', colEj[j] && r[j] != null && r[j] !== ''); });
    });
  }
  function detalle(origen, cambio) {
    return { valores: copia(V), efectivos: efectivos(), ejemplo: ejemplos(), filas: filas.map(f => f.k), columnas: cols.map(c => c.k),
      cambio, origen, registro: el, instantaneo: !!M.instantaneo };
  }
  function emitir(origen, cambio) {
    pintar();
    const d = detalle(origen, cambio);
    oyentesR.forEach(fn => { try { fn(d); } catch (err) { console.error(err); } });
    el.dispatchEvent(new CustomEvent('motor:registro', { detail: d, bubbles: true }));
  }
  /* lo escrito en una copia (la misma llave) pasa a las demás */
  const avisarHermanos = () => (hermanos.get(llave) || []).forEach(h => { if (h !== api) h._recibir(V); });

  /* ---------- escribir con el teclado (no avanza la diapositiva) ---------- */
  const orden = (porFilas ? filas.flatMap(f => entradas[f.k]) : cols.flatMap((_, j) => filas.map(f => entradas[f.k][j])))   // por columna: izquierda y derecha de la ronda 1, …
    .filter(i => !esFija(+i.dataset.columna));                                 // (17 dic: por filas con data-correctos; sin las fijas)
  const ir = (i, paso) => { const k = orden.indexOf(i) + paso; if (k >= 0 && k < orden.length) { orden[k].focus(); orden[k].select(); } else i.blur(); };
  el.addEventListener('input', e => {
    const i = e.target;
    if (!i.matches || !i.matches('input.casilla-entrada') || leyendoYa) return;
    const limpio = i.value.replace(CORR ? /[^\d.,−%\s-]/g : /[^\d.,−-]/g, '');
    if (limpio !== i.value) i.value = limpio;
    const f = i.dataset.fila, j = +i.dataset.columna, v = leerNumero(limpio);
    if (V[f][j] === v) return;
    V[f][j] = v;
    guardar(); avisarHermanos();
    emitir('mano', { fila: f, columna: cols[j].k, valor: v });
  });
  el.addEventListener('keydown', e => {
    const i = e.target;
    if (!i.matches || !i.matches('input.casilla-entrada')) return;
    const k = e.key;
    /* el control remoto (PageDown, PageUp) sigue pasando diapositivas; lo demás se queda en la casilla */
    if (k === 'PageDown' || k === 'PageUp') { i.blur(); return; }
    e.stopPropagation();
    if (k === 'Enter' || k === 'ArrowDown') { e.preventDefault(); ir(i, 1); }
    else if (k === 'ArrowUp') { e.preventDefault(); ir(i, -1); }
    else if (k === 'Escape') i.blur();
  });
  el.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input.casilla-entrada')) e.target.select(); });
  el.addEventListener('focusout', e => { if (e.target.matches && e.target.matches('input.casilla-entrada')) pintar(); });
  /* «Borrar»: dos clics (el primero pide confirmar, por 4 s), para no perder lo escrito con un clic suelto */
  let confirmar = null;
  const normalBoton = () => { clearTimeout(confirmar); confirmar = null; borrar.classList.remove('confirmar'); borrar.textContent = M.t('Borrar'); };
  borrar.addEventListener('click', e => {
    e.stopPropagation(); borrar.blur();
    if (leyendoYa) return;
    if (!confirmar) { borrar.classList.add('confirmar'); borrar.textContent = M.t('¿Borrar todo?'); confirmar = setTimeout(normalBoton, 4000); return; }
    normalBoton();
    filas.forEach(f => V[f.k].fill(null));
    guardar(); avisarHermanos();
    emitir('borrar', null);
  });

  /* ---------- estados (lo visual): filas o columnas que entran, salen o se atenúan, y el recuadro ---------- */
  const refs = new Map();
  filas.concat(calc).forEach(f => refs.set(f.k, { tipo: 'f', k: f.k }));
  cols.forEach(c => { if (refs.has(c.k)) avisar(`${quien}: «${c.k}» es una fila y una columna; los estados la toman como fila`); else refs.set(c.k, { tipo: 'c', k: c.k }); });
  const resolver = t => {
    if (/^tod[oa]s?$/i.test(t)) return [...refs.keys()].filter(k => refs.get(k).tipo === 'f');
    if (refs.has(t)) return [t];
    const s = [...refs.keys()].find(k => slug(k) === slug(t));
    if (s) return [s];
    avisar(`${quien}: «${t}» no es una fila (${[...filas, ...calc].map(f => f.k).join(', ')}) ni una columna (${cols.map(c => c.k).join(', ')})`);
    return [];
  };
  const listaR = v => { const s = String(v ?? '').trim(); if (!s || /^no$/i.test(s)) return []; return [...new Set(s.split(/[\s,]+/).filter(Boolean).flatMap(resolver))]; };
  const CLAVES_E = ['entra', 'sale', 'atenuar', 'recuadro', 'ver', 'comprobar'];
  /* comprobar=<filas, columnas, fila:columna o todas>|no (17 dic): las casillas escribibles que nombra, con su correcto */
  const celdasComprobar = v => {
    if (/^no$/i.test(v)) return { limpiar: true, celdas: [] };
    const out = [];
    const colDe = t => cols.findIndex(c => c.k === t || slug(c.k) === slug(t));
    const filaDe = t => (filas.find(f => f.k === t || slug(f.k) === slug(t)) || {}).k;
    v.split(/[\s,]+/).filter(Boolean).forEach(t => {
      const [a, b] = t.split(':');
      let fs = [], js = [];
      if (/^tod[oa]s?$/i.test(a)) { fs = filas.map(f => f.k); js = cols.map((_, j) => j); }
      else if (b != null) { const fk = filaDe(a), j = colDe(b); if (fk && j >= 0) { fs = [fk]; js = [j]; } }
      else if (filaDe(a)) { fs = [filaDe(a)]; js = cols.map((_, j) => j); }
      else if (colDe(a) >= 0) { fs = filas.map(f => f.k); js = [colDe(a)]; }
      if (!fs.length) { avisar(`${quien}: comprobar=«${t}» no es una fila, una columna ni «fila:columna»`); return; }
      fs.forEach(fk => js.forEach(j => { if (!esFija(j) && C[fk][j]) out.push(`${fk}|${j}`); }));
    });
    return { limpiar: false, celdas: out };
  };
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'comprobar') { if (!CORR) avisar(`${quien}: comprobar= pide data-correctos`); else o.comprobar = celdasComprobar(v); continue; }
      if (k === 'recuadro') o.recuadro = /^no$/i.test(v) || !v ? '' : (resolver(v)[0] || '');
      else if (k === 'ver') o.ver = !/^(no|false|0)$/i.test(v);
      else o[k] = listaR(v);
    }
    return o;
  };
  const estados = estadosR(el.dataset.estados).map(normal);
  const entran = new Set(estados.flatMap(e => e.entra || []));
  const inicial = { ver: true, ocultas: [...entran], aten: listaR(el.dataset.atenuar), recuadro: el.dataset.recuadro ? (resolver(el.dataset.recuadro)[0] || '') : '', comprobadas: [] };
  const clon = s => JSON.parse(JSON.stringify(s));
  const siguiente = (s0, e) => {
    const s = clon(s0), oc = new Set(s.ocultas);
    (e.entra || []).forEach(k => oc.delete(k));
    (e.sale || []).forEach(k => oc.add(k));
    s.ocultas = [...oc];
    if (e.aten) s.aten = e.aten;
    if (e.recuadro != null) s.recuadro = e.recuadro;
    if (e.ver != null) s.ver = e.ver;
    if (e.comprobar) s.comprobadas = e.comprobar.limpiar ? [] : [...new Set([...(s.comprobadas || []), ...e.comprobar.celdas])];
    return s;
  };
  const ATEN = () => (leyendo() ? 1 : (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--atenuado')) || .6));
  /* el nivel de cada celda: oculta (0), atenuada (60 %) o entera, según su fila y su columna */
  const todasCeldas = [esquina, ...thC, ...Object.values(celdas.f).flatMap(l => l)];
  const nivelDe = s => {
    const oc = new Set(s.ocultas), at = new Set(s.aten), n = ATEN(), m = new Map();
    const marcar = (c, k) => { const o = m.get(c) || { oc: false, at: false }; if (oc.has(k)) o.oc = true; if (at.has(k)) o.at = true; m.set(c, o); };
    Object.entries(celdas.f).forEach(([k, l]) => l.forEach(c => marcar(c, k)));
    Object.entries(celdas.c).forEach(([k, l]) => l.forEach(c => marcar(c, k)));
    m.set(esquina, { oc: false, at: false });
    return new Map([...m].map(([c, o]) => [c, o.oc ? 0 : o.at ? n : 1]));
  };
  /* el recuadro: la caja de una fila (de su nombre a la última casilla) o de una columna (de su encabezado a la última fila visible) */
  const cajaDe = (k, s) => {
    const r = refs.get(k);
    if (!r) return null;
    const oc = new Set(s.ocultas);
    let l = r.tipo === 'f' ? celdas.f[k] : celdas.c[k].filter(c => { const f = Object.keys(celdas.f).find(fk => celdas.f[fk].includes(c)); return !f || !oc.has(f); });
    if (!l.length) return null;
    const base = el.getBoundingClientRect(), esc = el.offsetWidth ? base.width / el.offsetWidth : 1;
    const rs = l.map(c => c.getBoundingClientRect());
    const x0 = Math.min(...rs.map(q => q.left)), y0 = Math.min(...rs.map(q => q.top)), x1 = Math.max(...rs.map(q => q.right)), y1 = Math.max(...rs.map(q => q.bottom));
    const M_ = 6;
    return { left: (x0 - base.left) / esc - M_, top: (y0 - base.top) / esc - M_, width: (x1 - x0) / esc + 2 * M_, height: (y1 - y0) / esc + 2 * M_ };
  };
  let st = null;
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n0 = nivelDe(s0), n1 = nivelDe(s1);
    if (s0.ver !== s1.ver) tl.fromTo(el, { opacity: s0.ver ? 1 : 0 }, { opacity: s1.ver ? 1 : 0, duration: .45, immediateRender: false }, at);
    todasCeldas.forEach(c => { const a = n0.get(c) ?? 1, b = n1.get(c) ?? 1; if (a !== b) tl.fromTo(c, { opacity: a }, { opacity: b, duration: .45, immediateRender: false }, at); });
    if (s0.recuadro !== s1.recuadro) {
      const b = s1.recuadro ? cajaDe(s1.recuadro, s1) : null, a = s0.recuadro ? cajaDe(s0.recuadro, s0) : null;
      if (b && a) tl.fromTo(recuadro, Object.assign({ opacity: 1 }, a), Object.assign({ opacity: 1 }, b, { duration: .6, ease: MOV.cambio, immediateRender: false }), at);
      else if (b) { tl.set(recuadro, b, at); tl.fromTo(recuadro, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at); }
      else if (a) tl.fromTo(recuadro, { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, at);
      const th0 = s0.recuadro && refs.get(s0.recuadro)?.tipo === 'c' ? thC[cols.findIndex(c => c.k === s0.recuadro)] : null;
      const th1 = s1.recuadro && refs.get(s1.recuadro)?.tipo === 'c' ? thC[cols.findIndex(c => c.k === s1.recuadro)] : null;
      tl.call(() => { if (th0) th0.classList.remove('en-recuadro'); if (th1) th1.classList.add('en-recuadro'); }, null, at + .1);
    }
    /* 17 dic: comprobar. Las casillas nuevas pasan a su correcto con la marca; las que estaban mal tiemblan; al presentar,
       el foco pasa a la primera casilla por escribir que sigue */
    const c0 = s0.comprobadas || [], c1 = s1.comprobadas || [];
    if (c0.length !== c1.length || c1.some(k => !c0.includes(k))) {
      const nuevas = c1.filter(k => !c0.includes(k));
      const malas = nuevas.map(k => k.split('|')).filter(([fk, j]) => juzgar(fk, +j, V[fk][+j]) === false).map(([fk, j]) => entradas[fk][+j].parentElement);
      tl.call(() => pintar(), null, at);
      malas.forEach(td => {
        tl.fromTo(td, { x: 0 }, { keyframes: { x: [0, -10, 10, -7, 7, -3, 0] }, duration: .5, ease: 'none', immediateRender: false }, at + .05);
        tl.set(td, { clearProps: 'transform' }, at + .6);
      });
      const ultima = nuevas.length ? Math.max(...nuevas.map(k => { const [fk, j] = k.split('|'); return orden.indexOf(entradas[fk][+j]); })) : -1;
      tl.call(() => {
        if (ESTATICO || leyendo() || M.instantaneo || !aLaVista(el)) return;
        const hechas = new Set(st.comprobadas || []);
        const sig = orden.slice(ultima + 1).find(i => !hechas.has(`${i.dataset.fila}|${i.dataset.columna}`));
        if (sig) { sig.focus(); sig.select(); }
      }, null, at + .65);
    }
  };
  /* si la caja del escenario cambia de tamaño (otra composición), el recuadro sigue a su fila o columna */
  if (window.ResizeObserver) new ResizeObserver(() => { if (st && st.recuadro && !gsap.isTweening(recuadro)) { const b = cajaDe(st.recuadro, st); if (b) gsap.set(recuadro, b); } }).observe(tabla);

  const api = {
    el,
    valores: () => copia(V), efectivos, ejemplos,
    /* escribe una casilla desde JavaScript (como si la escribiera el docente) */
    poner(fila, columna, v) {
      const j = typeof columna === 'number' && !cols.some(c => c.k === String(columna)) ? columna : cols.findIndex(c => c.k === String(columna));
      if (!V[fila] || j < 0 || j >= cols.length) { avisar(`${quien}: poner(${fila}, ${columna}): no hay esa casilla`); return; }
      V[fila][j] = v == null || v === '' ? null : leerNumero(v);
      guardar(); avisarHermanos(); emitir('mano', { fila, columna: cols[j].k, valor: V[fila][j] });
    },
    borrar() { filas.forEach(f => V[f.k].fill(null)); guardar(); avisarHermanos(); emitir('borrar', null); },
    /* una fila calculada: fn(efectivos, d) devuelve un valor por columna (número o texto); se recalcula con cada cambio */
    calcular(clave, fn) {
      if (!salidas[clave]) { avisar(`${quien}: calcular('${clave}'): no es una fila de data-calculadas`); return; }
      calculos.set(clave, fn); pintar();
    },
    escuchar(fn) { oyentesR.add(fn); fn(detalle('inicio', null)); return () => oyentesR.delete(fn); },
    _recibir(W2) { filas.forEach(f => { V[f.k] = W2[f.k].slice(); }); emitir('otro', null); }
  };
  if (llave) { if (!hermanos.has(llave)) hermanos.set(llave, new Set()); hermanos.get(llave).add(api); }
  registros.set(el, api);
  pendientesR.forEach(p => { if (coincide(el, p.ref)) (p.tipo === 'calcular' ? api.calcular(p.clave, p.fn) : api.escuchar(p.fn)); });
  pintar();
  emitir('inicio', null);

  const c = {
    api,
    reset() {
      st = clon(inicial);
      gsap.set(el, { opacity: 1 });
      const n = nivelDe(st);
      todasCeldas.forEach(cel => gsap.set(cel, { opacity: n.get(cel) ?? 1 }));
      thC.forEach(th => th.classList.remove('en-recuadro'));
      const b = st.recuadro ? cajaDe(st.recuadro, st) : null;
      gsap.set(recuadro, { clearProps: 'left,top,width,height' });
      gsap.set(recuadro, Object.assign({ opacity: b ? 1 : 0 }, b || {}));
      if (b && refs.get(st.recuadro).tipo === 'c') thC[cols.findIndex(x => x.k === st.recuadro)].classList.add('en-recuadro');
      normalBoton();
      if (CORR) pintar();          // 17 dic: sin casillas comprobadas
    },
    entrada(tl, at) { if (entraSola(el)) A.sube(el, tl, at); },
    /* en una diapositiva, data-pasos-en="2 3" fija el paso de cada estado (como en datos.js); en un escenario, «1.1 2.0» */
    pasos: estados.length ? () => {
      const fijos = el.closest('.escenario') ? [] : partes(el.dataset.pasosEn ?? el.dataset.pasos).map(Number);
      return estados.map((e, i) => ({ paso: Number.isInteger(fijos[i]) && fijos[i] > 0 ? fijos[i] : null, entrar: (tl, at) => _ir(siguiente(st, e), tl, at) }));
    } : undefined,
    detener() { normalBoton(); }
  };
  Object.assign(c, api);
  return c;
}
/* ¿el registro es el que nombra una referencia? (un elemento, o un selector: en el PDF, todas las copias con ese id) */
function coincide(el, ref) {
  if (!ref) return false;
  if (typeof ref === 'string') { try { return el.matches(ref); } catch (e) { return false; } }
  return el === ref;
}
/* Registro en vivo (11 dic 2026; GAP C de la Clase 2 de Estadística PUJ 2027-1): una tabla de casillas que el docente llena
   con el teclado sin que la diapositiva avance (conteos, respuestas del grupo), guardada en el navegador, con ejemplo en
   tenue, filas calculadas y estados entra, sale, atenuar, recuadro y ver. 17 dic 2026 (Clase 6 de Estadística PUJ 2027-1):
   el registro que comprueba, con data-correctos, data-tolerancia, data-fijas y el estado comprobar=<fila>: con el clic que
   avanza, la casilla bien escrita se pone verde con ✓ y la mal escrita roja con ✕, tiembla y pasa al correcto; después el
   foco pasa a la casilla siguiente. MOTOR.md, «Registro en vivo». */
M.componente('.registro', registro);

M.registro = {
  /* la api del registro de un nodo (o de un selector): valores(), efectivos(), ejemplos(), poner(), borrar(), calcular(), escuchar() */
  de(nodo) {
    const e = typeof nodo === 'string' ? document.querySelector(nodo) : nodo;
    const r = e && (e.matches('.registro') ? e : e.closest('.registro'));
    return (r && registros.get(r)) || null;
  },
  /* una fila calculada de un registro, aunque todavía no esté hecho (la clase lo escribe al cargar su JavaScript) */
  calcular(ref, clave, fn) {
    pendientesR.push({ ref, clave, fn, tipo: 'calcular' });
    registros.forEach((api, el) => { if (coincide(el, ref)) api.calcular(clave, fn); });
  },
  /* fn(d) con cada cambio (y ya, si el registro está hecho); d = { valores, efectivos, ejemplo, cambio, origen, registro } */
  escuchar(ref, fn) {
    pendientesR.push({ ref, fn, tipo: 'escuchar' });
    const quitar = [];
    registros.forEach((api, el) => { if (coincide(el, ref)) quitar.push(api.escuchar(fn)); });
    return () => { quitar.forEach(q => q()); const i = pendientesR.findIndex(p => p.fn === fn); if (i >= 0) pendientesR.splice(i, 1); };
  }
};

/* ======================= G · tarjetas de clasificación (11 dic 2026; GAP C de la Clase 3 de Estadística PUJ 2027-1) ======================= */
const tarjeteros = new Map();      // elemento .tarjetas → api
function tarjetas(el) {
  const quien = `tarjetas ${describir(el)}`;
  const D0 = leerDatos(el.dataset.tarjetas);
  const comun = D0 && typeof D0 === 'object' && !Array.isArray(D0) ? D0 : {};
  const crudas = Array.isArray(D0) ? D0 : Array.isArray(comun.lista) ? comun.lista : null;
  if (!crudas || !crudas.length) { avisar(`${quien}: faltan las tarjetas (data-tarjetas="DATOS.tarjetas.ejemplos": una lista, o { lista: […], botones: […], va })`); return null; }
  const T = s => M.t(String(s));
  const campo = (c, nombres) => { for (const k of nombres) if (c[k] != null && String(c[k]).trim()) return String(c[k]); return ''; };
  const nuevo = (tag, cls, padre, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (padre) padre.append(e); return e; };
  /* los botones: «clave=Texto | clave=Texto», o una lista de { clave, texto } (en data-botones o en los datos) */
  const botones = (() => {
    const v = el.dataset.botones != null ? leerDatos(el.dataset.botones) : comun.botones;
    if (Array.isArray(v) && v.every(b => b && typeof b === 'object')) return v.map(b => ({ k: String(b.clave ?? slug(b.texto)), nombre: String(b.texto ?? b.clave) }));
    return v == null ? [] : conClaves(v);
  })();
  const ACIERTO = el.dataset.acierto ?? 'Sí.', FALLO = el.dataset.fallo ?? 'No.';
  const abre = partes(el.dataset.abierta ?? 'razon');
  const vaComun = comun.va ?? el.dataset.va ?? null;
  /* data-veredicto="no" (25 dic 2026; Clase 11 de Estadística PUJ 2027-1, D19): para preguntas con más de una respuesta razonable. Lo que se
     toca queda elegido (una opción por tarjeta), sin ✓ ni ✕ ni explicación; al resolver, la propuesta entra con aro y su porqué, y la
     elección sigue a la vista hasta que la tarjeta se va */
  const SIN_VER = /^no$/i.test(el.dataset.veredicto || '');
  if (SIN_VER) el.classList.add('sin-veredicto');

  /* ---------- las tarjetas: la grande (en el centro) y la chica (en su bandeja) ---------- */
  [...el.children].forEach(c => c.remove());
  el.classList.add('m-tarjetas');
  if (/^fila$/i.test(el.dataset.lugares || '')) el.classList.add('en-fila');
  /* 13 dic: «mesa», todas a la vista en una cuadrícula compacta (--columnas-mesa), cada una en su lugar, para arrastrarlas en
     cualquier orden; «fila» con data-desde="centro»: la que entra se ve en el centro y aparta= la lleva a su lugar */
  if (/^mesa$/i.test(el.dataset.lugares || '')) el.classList.add('en-fila', 'en-mesa');
  /* en el escenario de una secuencia, data-caja="x y ancho" (en % de su caja) las ubica, como al registro */
  if (el.closest('.escenario') && el.dataset.caja) {
    const q = String(el.dataset.caja).trim().split(/[\s,]+/).map(Number);
    if (q.length >= 2 && q.every(Number.isFinite)) Object.assign(el.style, { left: q[0] + '%', top: q[1] + '%' }, q[2] ? { width: q[2] + '%' } : {});
  }
  /* el ítem literal (13 dic 2026; cosecha de la Clase 3b de Estadística PUJ 2027-1): «item» en los datos de una tarjeta dibuja,
     en el cuerpo de la grande (div.t-item, debajo del detalle), el ítem como sale en un cuestionario, con el dibujo de
     figure.escala (casillas redondeadas, trazo de 2 px en --tinta-2 sobre --fondo, letra de 26 px). Cada texto pasa por
     Motor.t por separado. La chica de la bandeja sigue con solo su título.
       { tipo: 'likert', opciones: ['Totalmente en desacuerdo', …], desde: 1 } · las opciones en columnas, con su número
       { tipo: 'pares', pares: [['Inseguro', 'Seguro'], …] (o 'Inseguro | Seguro'), casillas: 7 } · un renglón por par
       { tipo: 'linea', anclas: ['Sin dolor', 'El peor dolor imaginable'] } · la línea continua con topes y sus anclas
       { tipo: 'cantidad', unidad: 'horas' } · un espacio para escribir y su unidad */
  function itemLiteral(it, k, cartaEl) {
    if (!it || typeof it !== 'object') { avisar(`${quien}: la tarjeta ${k}: «item» va como { tipo, … } (likert, pares, linea o cantidad)`); return; }
    const tipo = String(it.tipo || '').toLowerCase();
    const caja = cartaEl.querySelector(':scope > .t-cuerpo') || (() => { const cu = nuevo('div', 't-cuerpo'); cartaEl.querySelector(':scope > .t-titulo').after(cu); return cu; })();
    const span = (cls, padre, txt) => { const e = nuevo('span', cls, padre); if (txt != null) e.textContent = txt; return e; };
    const item = nuevo('div', `t-item ti-${tipo}`, caja);
    if (tipo === 'likert') {
      const ops = Array.isArray(it.opciones) ? it.opciones : [];
      item.style.setProperty('--ti-n', ops.length || 5);
      ops.forEach((o, i) => {
        const op = span('ti-op', item); span('ti-cas', op);
        const et = span('ti-et', op); span('ti-n', et, String((+it.desde || 1) + i)); et.append(' ' + T(o));
      });
    } else if (tipo === 'pares') {
      const n = Math.max(2, +it.casillas || 7);
      (Array.isArray(it.pares) ? it.pares : []).forEach(p => {
        const [a, b] = (Array.isArray(p) ? p : String(p).split('|')).map(x => String(x).trim());
        const fila = span('ti-par', item);
        span('ti-ext ti-izq', fila, T(a));
        const cas = span('ti-casillas', fila); for (let i = 0; i < n; i++) span('ti-cas', cas);
        span('ti-ext', fila, T(b));
      });
    } else if (tipo === 'linea') {
      span('ti-raya', item);
      const an = span('ti-anclas', item);
      (Array.isArray(it.anclas) ? it.anclas : []).forEach(a => span('', an, T(a)));
    } else if (tipo === 'cantidad') {
      span('ti-blanco', item);
      if (it.unidad != null) span('ti-unidad', item, T(it.unidad));
    } else avisar(`${quien}: la tarjeta ${k}: item.tipo «${it.tipo}» no existe (likert, pares, linea o cantidad)`);
  }
  const centro = nuevo('div', 'tarjetas-centro', el);
  const grupos = [];
  let grupoEl = null, parPrevio;
  const cartas = crudas.map((d, i) => {
    const k = String(d.clave ?? i + 1), par = d.par != null ? String(d.par) : null;
    const va = d.va ?? vaComun, razon = campo(d, ['razon']);
    const c = { i, k, par, va: va == null ? null : String(va), razon,
      correctas: (Array.isArray(d.correctas) ? d.correctas : va != null ? [va] : []).map(String),
      tambien: (Array.isArray(d.tambien) ? d.tambien : []).map(String),
      correccion: d.correccion == null ? [] : (Array.isArray(d.correccion) ? d.correccion : [d.correccion]).map(String) };
    const tema = campo(d, ['tema']), titulo = campo(d, ['titulo', 'variable', 'pregunta']), detalle = campo(d, ['detalle', 'registro', 'categorias', 'opciones']);
    if (!titulo) avisar(`${quien}: la tarjeta ${k} no tiene título (titulo, variable o pregunta)`);
    if (!grupoEl || par == null || par !== parPrevio) { grupoEl = nuevo('div', 't-grupo', centro); grupos.push([]); }
    parPrevio = par;
    grupos[grupos.length - 1].push(k);
    c.el = nuevo('article', `tarjeta t-${slug(k)}`, grupoEl);
    if (tema) nuevo('p', 't-tema', c.el, T(tema));
    nuevo('p', 't-titulo', c.el, T(titulo));
    if (detalle || c.correccion.length) {
      const cuerpo = nuevo('div', 't-cuerpo', c.el);
      if (detalle) c.det = nuevo('p', 't-detalle', cuerpo, T(detalle));
      if (c.correccion.length) { c.cor = nuevo('div', 't-correccion' + (c.correccion.length > 1 ? ' partida' : ''), cuerpo); c.partes = c.correccion.map(t => nuevo('p', 't-parte', c.cor, T(t))); }
    }
    if (d.item != null) itemLiteral(d.item, k, c.el);
    c.botones = [];
    c.retros = [];
    const retro = (botones.length || razon) ? nuevo('div', 't-retro') : null;
    if (botones.length) {
      const fila = nuevo('div', 't-botones', c.el);
      botones.forEach(b => {
        const bt = nuevo('button', 't-boton', fila, T(b.nombre));
        bt.type = 'button'; bt.dataset.clave = b.k;
        c.botones.push({ k: b.k, el: bt });
        const propio = d.retro && d.retro[b.k] != null ? T(d.retro[b.k]) : c.correctas.includes(b.k) ? T(ACIERTO) + (razon ? ' ' + T(razon) : '') : T(FALLO);
        c.retros.push({ k: b.k, el: nuevo('span', '', retro, propio) });
        bt.addEventListener('click', ev => { ev.stopPropagation(); bt.blur(); tocar(c, b.k); });
      });
    }
    const propuesta = SIN_VER ? botones.filter(b => c.correctas.includes(b.k)).map(b => T(b.nombre)).join(' / ') : '';
    if (retro) { if (razon) c.retros.push({ k: '_razon', el: nuevo('span', '', retro, (propuesta ? `<b>${propuesta}.</b> ` : '') + T(razon)) }); c.el.append(retro); }
    c.chip = nuevo('div', `tarjeta-chica t-${slug(k)}`);
    c.chip.hidden = true;
    nuevo('p', 't-titulo', c.chip, T(titulo));
    const dentro = nuevo('div', '', nuevo('div', 't-extra', c.chip));
    if (abre.includes('detalle') && detalle) nuevo('p', 't-detalle', dentro, T(detalle));
    if (abre.includes('razon') && razon) nuevo('p', 't-razon', dentro, T(razon));
    return c;
  });
  const porClave = Object.fromEntries(cartas.map(c => [c.k, c]));

  /* ---------- las bandejas: [data-bandeja="<va>"] del árbol que diga data-arbol o, sin él, de su secuencia o diapositiva ---------- */
  const bandejaDe = va => {
    const sel = `[data-bandeja="${String(va).replace(/["\\]/g, '\\$&')}"]`;
    if (el.dataset.arbol) { const a = buscar(el, el.dataset.arbol)[0]; return a ? a.querySelector(sel) : null; }
    return buscar(el, sel)[0] || null;
  };
  const colocar = () => cartas.forEach(c => { if (c.chip.isConnected || c.va == null) return; const b = bandejaDe(c.va); if (b) b.append(c.chip); });
  colocar();

  /* ---------- estados ---------- */
  const lista = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).flatMap(t => {
      if (/^tod[oa]s?$/i.test(t)) return cartas.map(c => c.k);
      if (porClave[t]) return [t];
      if (/^\d+$/.test(t) && cartas[+t - 1]) return [cartas[+t - 1].k];
      const p = cartas.filter(c => c.par === t).map(c => c.k);
      if (p.length) return p;
      avisar(`${quien}: «${t}» no es una tarjeta (su número, su clave, su par o «todas»)`);
      return [];
    }))];
  };
  const CLAVES_E = ['entra', 'cae', 'resuelve', 'revela', 'sale', 'abierta', 'atenuar', 'aparta'];
  const desdeCentro = el.classList.contains('en-fila') && !el.classList.contains('en-mesa') && /^centro$/i.test(String(el.dataset.desde || '').trim());
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      o[k] = Array.isArray(e[k0]) ? e[k0].slice() : lista(e[k0]);
    }
    return o;
  };
  /* data-ritmo arma los estados de siempre: «entra-cae» (entra al centro y en el paso siguiente cae), «cae» (cada una
     entra ya en su bandeja), «entra-revela» (entra y en el siguiente se revela; las anteriores bajan al 60 %), «entra» y
     «entra-arrastra» (13 dic: cada paso hace caer la que está en el centro y entra la siguiente; con data-arrastrar="si"
     el curso la lleva a su bandeja antes del clic) */
  const estados = [];
  {
    const r = String(el.dataset.ritmo || '').trim().toLowerCase(), antes = [];
    if (r && !['entra-cae', 'cae', 'entra-revela', 'entra', 'entra-arrastra'].includes(r)) avisar(`${quien}: data-ritmo="${r}" (entra-cae, cae, entra-revela, entra o entra-arrastra)`);
    grupos.forEach((g, i) => {
      if (r === 'entra-arrastra') estados.push(i ? { cae: grupos[i - 1], entra: g } : { entra: g, abierta: [] });
      else if (r === 'entra-cae') estados.push({ entra: g, abierta: [] }, { cae: g });
      else if (r === 'cae') estados.push({ cae: g });
      else if (r === 'entra-revela' && desdeCentro) estados.push(i ? { aparta: grupos[i - 1], entra: g, atenuar: antes.slice() } : { entra: g, atenuar: [] }, { revela: g });
      else if (r === 'entra-revela') estados.push({ entra: g, atenuar: antes.slice() }, { revela: g });
      else if (r === 'entra') estados.push({ entra: g });
      antes.push(...g);
    });
    if (r === 'entra-arrastra' && grupos.length) estados.push({ cae: grupos[grupos.length - 1] });
    if (r === 'entra-revela' && desdeCentro && grupos.length) estados.push({ aparta: grupos[grupos.length - 1] });
    estadosR(el.dataset.estados).forEach(e => estados.push(normal(e)));
  }
  const clon = s => JSON.parse(JSON.stringify(s));
  const vacio = () => ({ lugar: Object.fromEntries(cartas.map(c => [c.k, 'fuera'])), res: [], rev: [], abiertas: [], aten: [], apart: [] });
  const siguiente = (s0, e) => {
    const s = clon(s0), mas = (l, ks) => ks.forEach(k => { if (!l.includes(k)) l.push(k); });
    (e.entra || []).forEach(k => { s.lugar[k] = 'centro'; });
    (e.cae || []).forEach(k => { s.lugar[k] = 'bandeja'; });
    if (e.cae) { mas(s.res, e.cae); s.abiertas = e.cae.slice(); }
    if (e.resuelve) mas(s.res, e.resuelve);
    if (e.revela) { mas(s.res, e.revela); mas(s.rev, e.revela); }
    (e.sale || []).forEach(k => { s.lugar[k] = 'fuera'; });
    if (e.sale) s.abiertas = s.abiertas.filter(k => !e.sale.includes(k));
    if (e.abierta) s.abiertas = e.abierta.slice();
    if (e.atenuar) s.aten = e.atenuar.slice();
    s.apart = s.apart || [];
    if (e.aparta) mas(s.apart, e.aparta);
    if (e.sale) s.apart = s.apart.filter(k => !e.sale.includes(k));
    return s;
  };
  const inicial = el.dataset.inicio ? siguiente(vacio(), normal(estadosR(el.dataset.inicio)[0] || {})) : vacio();
  const ATEN = () => (leyendo() ? 1 : (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--atenuado')) || .6));

  /* ---------- lo hecho a mano: los botones tocados, hasta el próximo cambio de paso ---------- */
  let st = null, mano = { marcas: {}, ultima: {}, rev: [] };
  const pieza = { volver: () => {
    const rev = mano.rev;
    mano = { marcas: {}, ultima: {}, rev: [] };
    if (!st) return;
    cartas.forEach(c => { if (rev.includes(c.k) && !st.rev.includes(c.k)) revelar(c, false); pintar(c, st); });
  } };
  /* los botones, la línea de retro y la revelación de una tarjeta: una función del estado y de lo tocado */
  function pintar(c, s) {
    const res = s.res.includes(c.k), rev = s.rev.includes(c.k) || mano.rev.includes(c.k), m = mano.marcas[c.k] || [];
    if (SIN_VER) {
      c.botones.forEach(b => {
        const si = m.includes(b.k), pro = res && c.correctas.includes(b.k);
        b.el.classList.toggle('elegida', si); b.el.classList.toggle('propuesta', pro);
        b.el.setAttribute('aria-pressed', si ? 'true' : 'false');
        if (pro) b.el.setAttribute('aria-current', 'true'); else b.el.removeAttribute('aria-current');
      });
      c.retros.forEach(r => r.el.classList.toggle('ver', res && r.k === '_razon'));
      c.el.classList.toggle('resuelta', res);
      return;
    }
    c.botones.forEach(b => {
      const bien = c.correctas.includes(b.k), tam = c.tambien.includes(b.k), on = m.includes(b.k) || ((res || rev) && bien);
      b.el.classList.toggle('marcado', on);
      b.el.classList.toggle('acierto', on && bien);
      b.el.classList.toggle('tambien', on && !bien && tam);
      b.el.classList.toggle('fallo', on && !bien && !tam);
      b.el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const cual = mano.ultima[c.k] ?? (res && c.razon && (s.lugar[c.k] === 'centro' || c.botones.length) ? '_razon' : null);
    c.retros.forEach(r => r.el.classList.toggle('ver', r.k === cual));
    c.el.classList.toggle('resuelta', res);
    c.el.classList.toggle('revelada', rev);
  }
  /* la revelación: el detalle pasa al corregido en su lugar; con dos partes, se separan (cada una se aleja del medio) */
  const DY = 22;
  function revelar(c, on, tl, at) {
    if (!c.cor) return;
    if (!tl) {
      gsap.killTweensOf([c.det, c.cor, ...c.partes].filter(Boolean));
      if (c.det) gsap.set(c.det, { opacity: on ? 0 : 1 });
      gsap.set(c.cor, { opacity: on ? 1 : 0 });
      if (c.partes.length > 1) c.partes.forEach((p, i) => gsap.set(p, { y: on ? 0 : (i ? -DY : DY) }));
      return;
    }
    if (c.det) tl.fromTo(c.det, { opacity: on ? 1 : 0 }, { opacity: on ? 0 : 1, duration: .3, immediateRender: false }, at);
    tl.fromTo(c.cor, { opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0, duration: .4, immediateRender: false }, at + (on ? .2 : 0));
    if (c.partes.length > 1) c.partes.forEach((p, i) => tl.fromTo(p, { y: on ? (i ? -DY : DY) : 0 }, { y: on ? 0 : (i ? -DY : DY), duration: .6, ease: MOV.cambio, immediateRender: false }, at + (on ? .2 : 0)));
  }
  function tocar(c, clave) {
    if (leyendo() || !st || st.lugar[c.k] !== 'centro') return;
    const m = mano.marcas[c.k] || (mano.marcas[c.k] = []), i = m.indexOf(clave);
    if (SIN_VER) { const quita = i >= 0; m.length = 0; if (!quita) m.push(clave); }
    else if (i >= 0) { m.splice(i, 1); delete mano.ultima[c.k]; } else { m.push(clave); mano.ultima[c.k] = clave; }
    /* con todas las respuestas correctas marcadas, la revelación sale sin esperar el paso */
    if (c.correccion.length && c.correctas.length && c.correctas.every(k => m.includes(k)) && !mano.rev.includes(c.k) && !st.rev.includes(c.k)) {
      mano.rev.push(c.k);
      const t = gsap.timeline();
      revelar(c, true, t, 0);
      if (M.instantaneo) t.progress(1);
    }
    pintar(c, st);
    ensuciar(pieza);
    el.dispatchEvent(new CustomEvent('motor:tarjeta', { bubbles: true, detail: { tarjeta: c.k, boton: clave, marcado: i < 0, acierto: SIN_VER ? null : c.correctas.includes(clave), revelada: mano.rev.includes(c.k), tarjetas: el } }));
  }

  /* ---------- de un estado al siguiente ---------- */
  const medir = c => {
    const a = c.el.getBoundingClientRect(), b = c.chip.getBoundingClientRect();
    if (!a.width || !b.width || !c.el.offsetWidth) return { x: 0, y: 0, s: 1 };
    const e = a.width / c.el.offsetWidth;                 // la escala con que se ve la tarjeta (la del lienzo)
    return { x: (b.left - a.left) / e, y: (b.top - a.top) / e, s: Math.min(1, b.width / a.width) };
  };
  /* data-desde="centro" (13 dic): dónde va cada tarjeta de la fila. La que no se ha apartado, en el medio; la apartada, en su
     lugar, achicada hacia su borde (APARTE) mientras otra ocupa el medio, para que no se monten, y entera al final.
     La medida descuenta lo que ya tiene (x, y la escala desde la esquina de arriba a la izquierda) */
  const APARTE = .5;
  const geo = c => {
    const b = centro.getBoundingClientRect(), k = (b.width / (centro.offsetWidth || 1)) || 1, a = c.el.getBoundingClientRect();
    const W = c.el.offsetWidth, L0 = a.left - (Number(gsap.getProperty(c.el, 'x')) || 0) * k, medio = L0 + W * k / 2, cx = (b.left + b.right) / 2;
    return { dx: (cx - medio) / k, derecha: medio > cx + 1, W };
  };
  const lugarEn = (c, s) => {
    if (!desdeCentro || s.lugar[c.k] !== 'centro') return { x: 0, scale: 1 };
    const g = geo(c), ap = s.apart || [];
    if (!ap.includes(c.k)) return { x: g.dx, scale: 1 };
    const otra = cartas.some(o => o !== c && s.lugar[o.k] === 'centro' && !ap.includes(o.k));
    const e = otra ? APARTE : 1;
    return { x: g.derecha ? g.W * (1 - e) : 0, scale: e };
  };
  /* fuera del centro, la grande no ocupa lugar (con data-lugares="fila" sí: cada una guarda el suyo) */
  const enFila = el.classList.contains('en-fila');
  const guardar = (c, v) => { if (!enFila) c.el.hidden = v; };
  const _ir = (s1, tl, at) => {
    /* el paso parte de lo que se ve: si la revelación ya salió a mano, solo la confirma */
    const s0 = clon(st);
    mano.rev.forEach(k => { if (!s0.rev.includes(k)) s0.rev.push(k); });
    const elegidas = SIN_VER ? Object.fromEntries(Object.entries(mano.marcas).filter(([k]) => s1.lugar[k] === 'centro')) : {};
    mano = { marcas: elegidas, ultima: {}, rev: [] };
    limpiar(pieza);
    st = s1;
    const n = ATEN(), cierra = s0.abiertas.some(k => !s1.abiertas.includes(k));
    /* 13 dic: si en el mismo paso una cae del centro y otra entra (entra-arrastra), la que entra espera a que la otra se vaya;
       con data-desde="centro", espera a que la anterior se aparte */
    const apartan = desdeCentro ? cartas.filter(c => s1.lugar[c.k] === 'centro' && (s1.apart || []).includes(c.k) && !(s0.apart || []).includes(c.k)) : [];
    const espera = cartas.some(c => s0.lugar[c.k] === 'centro' && s1.lugar[c.k] === 'bandeja' && c.chip.isConnected) ? .9 : apartan.length ? .7 : 0;

    let nEntra = 0;
    const cascada = el.classList.contains('en-mesa') ? .06 : 0;
    cartas.forEach(c => {
      const a = s0.lugar[c.k], b = s1.lugar[c.k], at0 = s0.aten.includes(c.k) ? n : 1, at1 = s1.aten.includes(c.k) ? n : 1;
      const enBandeja = b === 'bandeja' && c.chip.isConnected;
      if (b === 'bandeja' && !c.chip.isConnected) avisar(`${quien}: la tarjeta ${c.k} no tiene bandeja donde caer (va: «${c.va}»; el árbol necesita bandejas=… con esa caja, o un elemento con data-bandeja="${c.va}")`);
      if (s0.res.includes(c.k) !== s1.res.includes(c.k) || s0.rev.includes(c.k) !== s1.rev.includes(c.k) || a !== b) tl.call(pintar, [c, s1], at);
      else pintar(c, s1);
      if (s0.rev.includes(c.k) !== s1.rev.includes(c.k)) revelar(c, s1.rev.includes(c.k), tl, at);
      if (s0.abiertas.includes(c.k) !== s1.abiertas.includes(c.k)) tl.call(() => c.chip.classList.toggle('abierta', s1.abiertas.includes(c.k)), null, at);
      if (a === b) {
        if (at0 !== at1 && a !== 'fuera') tl.fromTo(a === 'centro' ? c.el : c.chip, { opacity: at0 }, { opacity: at1, duration: .45, immediateRender: false }, at);
        if (desdeCentro && a === 'centro') {
          let L = null;
          const ll = () => L || (L = [lugarEn(c, s0), lugarEn(c, s1)]);
          const cambia = (s0.apart || []).includes(c.k) !== (s1.apart || []).includes(c.k)
            || cartas.some(o => o !== c && ((s0.lugar[o.k] === 'centro' && !(s0.apart || []).includes(o.k)) !== (s1.lugar[o.k] === 'centro' && !(s1.apart || []).includes(o.k))));
          if (cambia) tl.fromTo(c.el, { x: () => ll()[0].x, scale: () => ll()[0].scale }, { x: () => ll()[1].x, scale: () => ll()[1].scale, duration: .8, ease: MOV.cambio, immediateRender: false }, at);
        }
        /* la que cayó arrastrada guardaba su lugar en el centro mientras su par seguía ahí (13 dic) */
        if (a === 'bandeja') tl.call(guardar, [c, true], at + 1);
        return;
      }
      /* sale de donde estaba */
      if (a === 'centro' && enBandeja) {
        /* cae: vuela a su lugar en la bandeja y se encoge a su variable (primero marca su respuesta, si tiene botones) */
        const t0 = at + (c.botones.length ? .6 : cierra ? .4 : 0);
        let d = null;
        const dst = () => d || (d = medir(c));
        tl.call(() => { c.chip.hidden = false; d = null; }, null, at);
        tl.fromTo(c.el, { x: 0, y: 0, scale: 1 }, { x: () => dst().x, y: () => dst().y, scale: () => dst().s, duration: .8, ease: MOV.cambio, immediateRender: false }, t0);
        tl.fromTo(c.el, { autoAlpha: at0 }, { autoAlpha: 0, duration: .3, immediateRender: false }, t0 + .5);
        tl.fromTo(c.chip, { opacity: 0, y: 0 }, { opacity: at1, y: 0, duration: .35, immediateRender: false }, t0 + .55);
        /* ya oculta, la grande vuelve a su lugar: lo que queda no depende de lo que se midió */
        tl.set(c.el, { x: 0, y: 0, scale: 1 }, t0 + .9);
        tl.call(guardar, [c, true], t0 + .9);
        return;
      }
      if (a === 'centro') { tl.fromTo(c.el, { autoAlpha: at0 }, { autoAlpha: 0, duration: .3, immediateRender: false }, at); tl.call(guardar, [c, true], at + .3); }
      if (a === 'bandeja' && c.chip.isConnected) { tl.fromTo(c.chip, { opacity: at0 }, { opacity: 0, duration: .3, immediateRender: false }, at); tl.call(() => { c.chip.hidden = true; }, null, at + .3); }
      /* llega a donde va */
      if (b === 'centro') tl.call(guardar, [c, false], at + (a === 'fuera' ? espera : .3));
      if (b === 'centro') {
        let L1 = null;
        const l1 = () => L1 || (L1 = lugarEn(c, s1)), t1 = at + (a === 'fuera' ? espera : .3) + cascada * nEntra++;
        tl.fromTo(c.el, { autoAlpha: 0, x: () => l1().x, y: 20, scale: () => l1().scale },
          { autoAlpha: at1, x: () => l1().x, y: 0, scale: () => l1().scale, duration: MOV.duracion, ease: MOV.entrada, immediateRender: false }, t1);
      }
      if (enBandeja) {
        tl.call(() => { c.chip.hidden = false; }, null, at);
        tl.fromTo(c.chip, { opacity: 0, y: 16 }, { opacity: at1, y: 0, duration: .6, ease: MOV.entrada, immediateRender: false }, at + (cierra ? .2 : 0));
      }
    });
  };

  /* ---------- arrastrar a la bandeja (data-arrastrar="si"; 13 dic, D13 de la Clase 3 de Estadística PUJ 2027-1) ----------
     La tarjeta grande que está en el centro, sin resolver, se arrastra con el ratón o el dedo. Al soltarla sobre la bandeja
     o la caja del árbol de su respuesta (va o correctas): ✓ en verde, cae en su bandeja con su razón y el verde se apaga.
     Sobre otra: ✕ en rojo, tiembla y vuelve al centro. Fuera de las dos: vuelve. Soltar no avanza; lo que cae queda en el
     estado (el paso siguiente lo da por hecho) y al retroceder todo se reconstruye. Al leer (PDF, celular) no se arrastra. */
  const manuales = new Set();
  const corre = t => { manuales.add(t); t.eventCallback('onComplete', () => manuales.delete(t)); if (M.instantaneo) t.progress(1); return t; };
  if (/^(si|sí|true|1)$/i.test(String(el.dataset.arrastrar || '').trim())) {
    el.classList.add('m-arrastrable');
    const vas = [...new Set(cartas.flatMap(c => c.correctas.length ? c.correctas : c.va != null ? [c.va] : []))];
    const grupoDe = c => (grupos.find(g => g.includes(c.k)) || [c.k]).map(k => porClave[k]);
    const cajaDe = va => {
      const a = el.dataset.arbol ? buscar(el, el.dataset.arbol)[0] : null, id = CSS.escape(String(va));
      return a ? a.querySelector(`g.h-${id}, g.n-${id}`) : null;
    };
    const visible = e => { if (!e) return false; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 0 && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > .1; };
    /* la respuesta bajo el puntero: la bandeja o la caja que lo contiene (con un imán de 24 px), la más cercana */
    const zonaBajo = (x, y, k) => {
      const iman = 24 * k;
      let mejor = null, dist = Infinity;
      vas.forEach(va => [bandejaDe(va), cajaDe(va)].filter(visible).forEach(e => {
        const r = e.getBoundingClientRect();
        if (x < r.left - iman || x > r.right + iman || y < r.top - iman || y > r.bottom + iman) return;
        const d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2);
        if (d < dist) { dist = d; mejor = va; }
      }));
      return mejor;
    };
    const resaltar = va => vas.forEach(v => { const b = bandejaDe(v); if (b) b.classList.toggle('m-encima', v === va); });
    const volverAlCentro = (c, t0) => {
      const t = gsap.timeline();
      t.call(() => c.el.classList.remove('suelta-fallo', 'suelta-acierto'), null, t0);
      t.to(c.el, { x: 0, y: 0, duration: .45, ease: 'power3.out' }, t0);
      corre(t);
    };
    /* cae desde donde la soltaron: el estado cambia ya (un clic que llegue durante el vuelo no la vuelve a lanzar) */
    const caerDesde = c => {
      const s0 = st, s1 = siguiente(st, { cae: [c.k] });
      st = s1;
      cartas.forEach(x => { if (s0.abiertas.includes(x.k) && !s1.abiertas.includes(x.k)) x.chip.classList.remove('abierta'); });
      pintar(c, s1);
      let d = null;
      const t = gsap.timeline();
      t.call(() => { c.chip.hidden = false; gsap.set(c.chip, { opacity: 0, y: 0 }); }, null, .6);
      t.to(c.el, { x: () => { d = medir(c); return gsap.getProperty(c.el, 'x') + d.x; }, y: () => gsap.getProperty(c.el, 'y') + d.y,
        scale: () => d.s, duration: .8, ease: MOV.cambio }, .6);
      t.to(c.el, { autoAlpha: 0, duration: .3 }, 1.1);
      t.to(c.chip, { opacity: 1, duration: .35 }, 1.15);
      t.call(() => c.chip.classList.toggle('abierta', st.abiertas.includes(c.k)), null, 1.15);
      t.call(() => {
        c.el.classList.remove('suelta-acierto');
        gsap.set(c.el, { x: 0, y: 0, scale: 1 });
        const g = grupoDe(c);
        if (g.every(x => st.lugar[x.k] !== 'centro')) g.forEach(x => guardar(x, true));   // el par guarda su lugar hasta irse
      }, null, 1.5);
      corre(t);
    };
    let arr = null;
    const puede = c => !leyendo() && st && st.lugar[c.k] === 'centro' && !st.res.includes(c.k) && aLaVista(el);
    cartas.forEach(c => {
      const e = c.el;
      e.addEventListener('pointerdown', ev => {
        if (ev.button > 0 || arr || !puede(c)) return;
        ev.preventDefault(); ev.stopPropagation();
        arr = { c, id: ev.pointerId, x: ev.clientX, y: ev.clientY, x0: 0, y0: 0, k: 1, movido: false };
        try { e.setPointerCapture(ev.pointerId); } catch (_) { /* sin captura: sigue con los eventos que lleguen */ }
      });
      e.addEventListener('pointermove', ev => {
        if (!arr || arr.c !== c || ev.pointerId !== arr.id) return;
        if (!arr.movido) {
          if (Math.hypot(ev.clientX - arr.x, ev.clientY - arr.y) < 6) return;
          arr.movido = true;
          gsap.killTweensOf(e, 'x,y');
          arr.x0 = gsap.getProperty(e, 'x'); arr.y0 = gsap.getProperty(e, 'y');
          arr.k = e.getBoundingClientRect().width / (e.offsetWidth || 1) || 1;    // la escala con que se ve (la del lienzo)
          e.classList.remove('suelta-acierto', 'suelta-fallo');
          e.classList.add('m-arrastrando');
        }
        gsap.set(e, { x: arr.x0 + (ev.clientX - arr.x) / arr.k, y: arr.y0 + (ev.clientY - arr.y) / arr.k });
        resaltar(zonaBajo(ev.clientX, ev.clientY, arr.k));
      });
      const soltar = ev => {
        if (!arr || arr.c !== c || ev.pointerId !== arr.id) return;
        const { movido, k } = arr;
        arr = null;
        try { e.releasePointerCapture(ev.pointerId); } catch (_) { /* ya soltada */ }
        if (!movido) return;                                     // un toque sin mover es un clic: avanza, como siempre
        tragarHasta = performance.now() + 400;
        e.classList.remove('m-arrastrando');
        resaltar(null);
        const va = ev.type === 'pointercancel' || !puede(c) ? null : zonaBajo(ev.clientX, ev.clientY, k);
        if (va == null) return volverAlCentro(c, 0);
        const bien = (c.correctas.length ? c.correctas : [c.va]).includes(va);
        e.classList.add(bien ? 'suelta-acierto' : 'suelta-fallo');
        el.dispatchEvent(new CustomEvent('motor:tarjeta', { bubbles: true, detail: { tarjeta: c.k, suelta: va, acierto: bien, tarjetas: el } }));
        if (bien) return caerDesde(c);
        const t = gsap.timeline();
        t.to(e, { x: '+=12', duration: .06, repeat: 5, yoyo: true, ease: 'sine.inOut' }, 0);
        corre(t);
        volverAlCentro(c, .7);
      };
      e.addEventListener('pointerup', soltar);
      e.addEventListener('pointercancel', soltar);
    });
  }

  const api = {
    el,
    estado: () => { const s = clon(st || inicial); return Object.assign(s, { marcas: clon(mano.marcas) }); },
    /* un estado desde JavaScript («cae=3», { entra: [1] }): animado, o al instante si el motor está reconstruyendo */
    aplicar(e, tl, at) {
      const nn = typeof e === 'string' ? normal(estadosR(e)[0] || {}) : normal(e);
      if (tl) return _ir(siguiente(st, nn), tl, at || 0);
      const t = gsap.timeline();
      _ir(siguiente(st, nn), t, 0);
      if (M.instantaneo || leyendo()) { t.progress(1); t.kill(); }
    }
  };
  /* los dibujos de las opciones (data-dibujos en un .quiz, que los deja armados al lado): cada uno, encima del texto de su botón */
  const dibujos = el.previousElementSibling && el.previousElementSibling.matches('.q-dibujos') ? el.previousElementSibling : null;
  if (dibujos) {
    cartas.forEach(c => c.botones.forEach(b => { const d = [...dibujos.children].find(x => x.dataset.clave === b.k), t = nuevo('span', 't-nombre-boton', null, b.el.innerHTML); b.el.replaceChildren(...(d ? [d] : []), t); }));
    dibujos.remove();
  }
  tarjeteros.set(el, api);
  const c = {
    api,
    reset() {
      limpiar(pieza);
      mano = { marcas: {}, ultima: {}, rev: [] };
      manuales.forEach(t => t.kill()); manuales.clear();
      colocar();
      st = vacio();
      cartas.forEach(k => {
        gsap.killTweensOf([k.el, k.chip]);
        k.el.classList.remove('suelta-acierto', 'suelta-fallo', 'm-arrastrando');
        gsap.set(k.el, { autoAlpha: 0, x: 0, y: 0, scale: 1 });
        guardar(k, true);
        k.chip.hidden = true; k.chip.classList.remove('abierta');
        gsap.set(k.chip, { opacity: 0, y: 0 });
        revelar(k, false);
        pintar(k, st);
      });
    },
    /* lo que data-inicio deja puesto (las tarjetas que ya están en su bandeja) entra con la pieza */
    entrada(tl, at) { if (el.dataset.inicio) _ir(clon(inicial), tl, at); },
    pasos: estados.length ? () => {
      const fijos = el.closest('.escenario') ? [] : partes(el.dataset.pasosEn ?? el.dataset.pasos).map(Number);
      return estados.map((e, i) => ({ paso: Number.isInteger(fijos[i]) && fijos[i] > 0 ? fijos[i] : null, entrar: (tl, at) => _ir(siguiente(st, e), tl, at) }));
    } : undefined,
    /* ?prueba: lo que cayó en cada bandeja cabe en ella */
    detener() {
      if (!P.has('prueba') || !aLaVista(el)) return;
      new Set(cartas.map(k => k.chip.parentElement).filter(Boolean)).forEach(b => {
        if (b.scrollHeight > b.clientHeight + 4 && getComputedStyle(b).opacity !== '0') avisar(`${quien}: las tarjetas no caben en la bandeja «${b.dataset.bandeja}» (${b.scrollHeight} px en ${b.clientHeight}); suba data-alto-bandeja o data-ancho-bandeja del árbol`);
      });
    }
  };
  Object.assign(c, api);
  return c;
}
M.componente('.tarjetas', tarjetas);
M.tarjetas = {
  /* la api de las tarjetas de un nodo (o de un selector): estado() y aplicar(estado) */
  de(nodo) {
    const e = typeof nodo === 'string' ? document.querySelector(nodo) : nodo;
    const r = e && (e.matches('.tarjetas') ? e : e.closest('.tarjetas'));
    return (r && tarjeteros.get(r)) || null;
  }
};

/* ======================= G2 · quiz: preguntas de opciones, de a una (24 dic 2026; Clase 9 de Estadística PUJ 2027-1) =======================
   Nació local en las clases 7 y 8 (#cierre-quiz, .qz-); esta es la tercera vez. Se arma sobre .tarjetas, que no cambia.
   <h2>Quiz</h2>
   <div class="quiz" data-quiz="DATOS.quiz" data-preguntas="p1 p2 p3 p4">
     <figure class="grupos" data-pregunta="p1" … data-estados="bandas=si"></figure>
     <div data-pregunta="p2"><p class="q-nombre"><b>Horas de sueño</b> por jornada</p><figure class="tabla-esquema q-tabla" …></figure></div>
   </div>
   - Datos. Por pregunta, lo mismo que .tarjetas, { lista: [{ pregunta, va, razon, retro: { clave: texto } }], botones: [{ clave, texto }] },
     o la forma corta { pregunta, opciones: ['…', { texto, retro }], va: 2, razon }. «va» es la clave de la correcta o su número.
     data-preguntas dice cuáles y en qué orden (sin él, todas las de los datos). «retro» explica una opción incorrecta y sale tal
     como está escrito; sin él, «No.». No debe decir cuál es la correcta (?prueba avisa si contiene su texto).
   - Pasos. La pregunta n entra en el 2n − 1 (se va la anterior) y se resuelve en el 2n. No guarda votos.
   - La figura de cada pregunta es cualquier pieza, un <div> con varias o un <p class="q-formula">; data-pregunta es la clave o el
     número. Sus data-estados sin data-pasos-en caen solos: si es uno, en la respuesta; si son dos, en la entrada y la respuesta.
     Con data-pasos-en van en los pasos que diga (de la diapositiva).
   - El motor pone el contador (ol.forma-contador) después del <h2>, si no está.
   - Lectura (PDF y celular): resueltas y numeradas. Caben juntas si a la letra más pequeña de cada figura le quedan 26 px o
     más: dos por dos, dos por hoja y, si no, una por hoja. Las hojas de más repiten el título (Motor.alLeer).
   - Partes: .q-pregunta.q-<n> > .tarjetas + .q-fig.
   - data-veredicto="no" (25 dic 2026; Clase 11 de Estadística PUJ 2027-1, D19): sin verde ni rojo. La opción tocada queda con borde de tinta;
     la respuesta entra con aro, «Nombre.» y su porqué, y la elección sigue a la vista hasta la pregunta siguiente.
   - data-dibujos="DATOS.tecnicas": las opciones van en una fila, cada una con su dibujo encima. La opción se busca por su «nombre» en esos datos
     y el motor pone <figure class="poblacion" data-vista="mini" data-tecnica="<clave>" data-tecnicas="DATOS.tecnicas">, de 260 × 150.
     Para otro dibujo, un hijo del .quiz con data-dibujo="<nombre o número de la opción>" (un svg, una imagen, otra pieza): se copia en
     cada pregunta. Sirven los dos a la vez; el hijo gana. */
function armarQuiz(el) {
  const quien = `quiz ${describir(el)}`, D = leerDatos(el.dataset.quiz);
  if (!D || typeof D !== 'object') { avisar(`${quien}: faltan las preguntas (data-quiz="DATOS.quiz")`); return; }
  const es = d => !!d && typeof d === 'object' && (Array.isArray(d.lista) || d.pregunta != null);
  const claves = (el.dataset.preguntas ? partes(el.dataset.preguntas) : Object.keys(D).filter(k => es(D[k]))).filter(k => es(D[k]) || avisar(`${quien}: no encuentro la pregunta «${k}»`));
  if (!claves.length) { avisar(`${quien}: no hay preguntas`); return; }
  const figuras = [...el.children].filter(h => h.dataset.pregunta != null);
  /* 25 dic 2026 (Clase 11): el dibujo de una opción */
  const moldes = [...el.children].filter(h => h.dataset.dibujo != null), rutaD = el.dataset.dibujos, DD = rutaD ? leerDatos(rutaD) : null;
  moldes.forEach(m => m.remove());
  if (rutaD && (!DD || typeof DD !== 'object')) avisar(`${quien}: no encuentro data-dibujos="${rutaD}"`);
  const conDibujos = moldes.length > 0 || !!(DD && typeof DD === 'object');
  if (conDibujos) el.classList.add('con-dibujos');
  const dibujoDe = b => {
    const m = moldes.find(x => [String(b.clave), String(b.texto)].includes(x.dataset.dibujo));
    let f = m && m.cloneNode(true);
    if (!f && DD) {
      const k = Object.keys(DD).find(k => DD[k] && typeof DD[k] === 'object' && DD[k].nombre === b.texto);
      if (k) { f = document.createElement('figure'); f.className = 'poblacion'; Object.assign(f.dataset, { vista: 'mini', tecnica: k, tecnicas: rutaD }); }
    }
    if (!f) { avisar(`${quien}: la opción «${b.texto}» no tiene dibujo`); return null; }
    f.setAttribute('aria-hidden', 'true');
    const s = document.createElement('span'); s.className = 't-dibujo'; s.dataset.clave = b.clave; s.append(f);
    return s;
  };
  const pregs = claves.map((clave, i) => {
    const n = i + 1, d = D[clave], larga = Array.isArray(d.lista), carta = Object.assign({}, larga ? d.lista[0] : d);
    let botones = d.botones;
    if (!larga) {
      delete carta.opciones; delete carta.botones;
      const ops = (d.opciones || d.botones || []).map((o, j) => o && typeof o === 'object' ? Object.assign({ clave: String(j + 1) }, o) : { clave: String(j + 1), texto: String(o) });
      botones = ops.map(o => ({ clave: o.clave, texto: o.texto }));
      carta.retro = Object.assign({}, ...ops.filter(o => o.retro).map(o => ({ [o.clave]: o.retro })), d.retro);
    }
    const bien = (Array.isArray(carta.correctas) ? carta.correctas : [carta.va ?? d.va]).map(String);
    if (Array.isArray(botones) && botones.every(b => b && typeof b === 'object')) {
      const buena = botones.filter(b => bien.includes(String(b.clave)));
      if (!buena.length) avisar(`${quien}: la pregunta «${clave}» no dice cuál opción es la correcta (va)`);
      Object.entries(carta.retro || {}).forEach(([k, t]) => {
        if (!botones.some(b => String(b.clave) === k)) avisar(`${quien}: la pregunta «${clave}» explica la opción «${k}», que no existe`);
        if (!bien.includes(k) && buena.some(b => String(b.texto).length > 5 && String(t).toLowerCase().includes(String(b.texto).toLowerCase()))) avisar(`${quien}: en «${clave}», la explicación de la opción «${k}» revela la correcta`);
      });
    }
    const p = document.createElement('div');
    p.className = `q-pregunta q-${n}`;
    p.style.counterSet = `quiz ${n}`;
    const t = document.createElement('div');
    t.className = 'tarjetas';
    t.dataset.tarjetas = JSON.stringify({ lista: [carta], botones, va: d.va });
    t.dataset.estados = 'entra=1 | resuelve=1';
    t.dataset.pasosEn = `${2 * n - 1} ${2 * n}`;
    if (el.dataset.veredicto != null) t.dataset.veredicto = el.dataset.veredicto;
    if (conDibujos && Array.isArray(botones)) { const g = document.createElement('div'); g.className = 'q-dibujos'; g.append(...botones.map(dibujoDe).filter(Boolean)); p.append(g); }
    p.append(t);
    const suyas = figuras.filter(f => f.dataset.pregunta === clave || f.dataset.pregunta === String(n));
    if (suyas.length) {
      const f = document.createElement('div');
      f.className = 'q-fig';
      f.dataset.paso = String(2 * n - 1);
      f.append(...suyas);
      suyas.flatMap(s => [s, ...s.querySelectorAll('[data-estados]')]).forEach(s => {
        if (!s.dataset.estados || s.dataset.pasosEn) return;
        const c = s.dataset.estados.split('|').length;
        if (c > 2) avisar(`${quien}: la figura de «${clave}» tiene ${c} estados; dígale sus pasos con data-pasos-en`);
        s.dataset.pasosEn = c === 1 ? String(2 * n) : `${2 * n - 1} ${2 * n}`;
      });
      p.append(f);
    } else p.classList.add('sin-figura');
    return p;
  });
  figuras.filter(f => f.parentElement === el).forEach(f => { avisar(`${quien}: la figura de «${f.dataset.pregunta}» no tiene pregunta`); f.remove(); });
  el.append(...pregs);
  const capa = el.closest('.diapositiva'), h2 = capa && capa.querySelector(':scope > h2');
  if (h2 && !capa.querySelector(':scope > ol.forma-contador')) {
    const ol = document.createElement('ol');
    ol.className = 'forma-contador';
    ol.setAttribute('aria-label', `${M.t('Preguntas del quiz')}: ${claves.length}`);
    ol.innerHTML = claves.map((_, i) => `<li>${i + 1}</li>`).join('');
    h2.after(ol);
  }
}
M.armar(() => document.querySelectorAll('.quiz').forEach(armarQuiz));
/* .quiz (24 dic 2026, Clase 9 de Estadística PUJ 2027-1). Quiz de preguntas de opciones, de a una, cada una con su figura: un clic trae
   la pregunta y el siguiente la responde. El HTML lo arma armarQuiz, arriba. */
M.componente('.quiz', el => {
  /* en el PDF y el celular una secuencia se copia (desdoblar): las preguntas se leen de la copia */
  const pregs = [...el.querySelectorAll(':scope > .q-pregunta')];
  if (!pregs.length) return null;
  const turno = n => [...el.closest('.diapositiva').querySelectorAll(':scope > ol.forma-contador > li')].forEach((li, i) => {
    li.classList.toggle('vista', i + 1 < n); li.classList.toggle('actual', i + 1 === n);
    if (i + 1 === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  return {
    reset() { turno(0); gsap.killTweensOf(pregs); gsap.set(pregs, { autoAlpha: 0 }); },
    entrada() {},
    /* solo se ve la pregunta en turno: las otras no estorban al tocar ni al arrastrar. Al leer quedan todas */
    pasos: () => pregs.map((p, i) => ({ paso: 2 * i + 1, entrar(tl, at) {
      tl.call(turno, [i + 1], at);
      if (i && !leyendo()) tl.fromTo(pregs[i - 1], { autoAlpha: 1 }, { autoAlpha: 0, duration: .25, immediateRender: false }, at);
      tl.set(p, { autoAlpha: 1 }, at);
    } }))
  };
});

/* ---------- lectura: cuántas preguntas por hoja ----------
   Se mide lo que ya está dibujado, en su estado final. Cada pregunta pide un alto: el de su texto o el de su figura al menor
   ancho que le deja 26 px a la letra más pequeña. Con esos altos se busca el reparto de menos hojas. */
const LETRA_MIN = 26, HOJA = { ancho: 1640, alto: 830, renglon: 34, columna: 40 };
function repartirQuiz(el) {
  const capa = el.closest('.diapositiva'), raiz = capa.closest('section.secuencia') || capa;
  if (capa.classList.contains('m-oculta')) return;
  const pregs = [...el.querySelectorAll(':scope > .q-pregunta')], N = pregs.length;
  if (!N) return;
  const e = raiz.getBoundingClientRect().width / 1920 || 1;
  el.classList.add('q-lectura');
  /* las figuras sin lo que no se ve; la caja incluye los rótulos que salen del svg */
  const seVe = x => { for (let q = x; q && q !== el; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < .05) return false; } return true; };
  const textos = pregs.map(p => {
    const f = p.querySelector(':scope > .q-fig');
    return f ? [...f.querySelectorAll('*')].filter(x => [...x.childNodes].some(t => t.nodeType === 3 && t.textContent.trim()) && !x.closest('sub, sup, title, desc, script, style') && seVe(x)) : [];
  });
  const poner = (p, x, y, W, wf) => {
    const f = p.querySelector(':scope > .q-fig'), hueco = W < 1000 ? 18 : 60;
    p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.width = W + 'px';
    p.style.setProperty('--q-texto', (f ? W - wf - hueco : W) + 'px');
    if (f) { f.style.left = W - wf + 'px'; f.style.width = wf + 'px'; }
  };
  const medir = i => {
    const p = pregs[i], f = p.querySelector(':scope > .q-fig'), alto = p.querySelector(':scope > .tarjetas').offsetHeight;
    if (!f) return { alto, bien: true };
    const a = f.getBoundingClientRect(), cajas = [...f.querySelectorAll('svg, table, p'), ...textos[i]].map(x => x.getBoundingClientRect()).filter(r => r.width && r.height);
    const letra = Math.min(...textos[i].map(x => {
      const m = x instanceof SVGElement && x.getScreenCTM && x.getScreenCTM();
      return parseFloat(getComputedStyle(x).fontSize) * (m ? Math.hypot(m.a, m.b) / e : 1);
    }), 999);
    const izq = Math.min(...cajas.map(r => r.left)), der = Math.max(...cajas.map(r => r.right)), abajo = Math.max(...cajas.map(r => r.bottom));
    return { alto: Math.max(alto, (abajo - p.getBoundingClientRect().top) / e), bien: letra >= LETRA_MIN - .05 && izq >= a.left - 14 * e && der <= a.right + 14 * e };
  };
  /* las medidas de una pregunta en una celda de ancho W: un renglón por cada ancho de figura que sirve */
  const memo = {};
  const opciones = (i, forma, W) => memo[forma + i] ||= (() => {
    el.dataset.forma = forma;
    if (!pregs[i].querySelector(':scope > .q-fig')) { poner(pregs[i], 0, 0, W, 0); return [{ wf: 0, alto: medir(i).alto }]; }
    const out = [], [de, a] = W < 1000 ? [240, 440] : [400, 740];
    for (let wf = de; wf <= a; wf += 20) { poner(pregs[i], 0, 0, W, wf); const m = medir(i); if (m.bien) out.push({ wf, alto: m.alto }); }
    return out;
  })();
  /* una hoja con las preguntas de «g»: su reparto, o null si no caben */
  const hoja = (g, forma) => {
    const cols = forma === 'cuadro' ? 2 : 1, W = (HOJA.ancho - (cols - 1) * HOJA.columna) / cols, filas = [];
    for (let k = 0; k < g.length; k += cols) filas.push(g.slice(k, k + cols));
    const pide = [];
    for (const f of filas) {
      const m = f.map(i => Math.min(...opciones(i, forma, W).map(o => o.alto)));
      if (!m.every(Number.isFinite)) return null;
      pide.push(Math.max(...m));
    }
    const sobra = (forma === 'una' ? 770 : HOJA.alto) - HOJA.renglon * (filas.length - 1) - pide.reduce((s, x) => s + x, 0);
    if (sobra < 0) return null;
    /* lo que sobra agranda las figuras */
    const lugares = []; let y = 0;
    filas.forEach((f, k) => {
      const alto = pide[k] + sobra / filas.length;
      f.forEach((i, c) => { const o = opciones(i, forma, W).filter(q => q.alto <= alto + .5).pop(); lugares.push({ i, x: c * (W + HOJA.columna), y, W, wf: o.wf }); });
      y += (forma === 'una' ? pide[k] : alto) + HOJA.renglon;
    });
    return { forma, lugares };
  };
  const probar = g => (g.length > 2 && !el.classList.contains('con-dibujos') && hoja(g, 'cuadro')) || (g.length > 1 && hoja(g, 'filas')) || (g.length === 1 && hoja(g, 'una')) || null;
  /* los repartos en k hojas, en orden, del más parejo al menos parejo */
  const cortes = (n, k) => k === 1 ? [[n]] : Array.from({ length: n - k + 1 }, (_, j) => j + 1).flatMap(a => cortes(n - a, k - 1).map(r => [a, ...r]));
  let hojas = null;
  for (let k = 1; k <= N && !hojas; k++) {
    for (const r of cortes(N, k).sort((a, b) => Math.max(...a) - Math.max(...b))) {
      let j = 0;
      const h = r.map(c => probar(Array.from({ length: c }, () => j++)));
      if (h.every(Boolean)) { hojas = h; break; }
    }
  }
  if (!hojas) {
    avisar(`quiz ${describir(el)}: en el PDF hay una pregunta que no cabe en su hoja con letra de ${LETRA_MIN} px; agranda la letra de su figura o acorta el texto`);
    hojas = pregs.map((p, i) => probar([i]) || { forma: 'una', lugares: [{ i, x: 0, y: 0, W: HOJA.ancho, wf: p.querySelector(':scope > .q-fig') ? 740 : 0 }] });
  }
  let previa = raiz;
  hojas.forEach((h, k) => {
    let q = el;
    if (k) {
      q = el.cloneNode(false); q.removeAttribute('id');
      const c = capa.cloneNode(false), t = capa.querySelector(':scope > h2');
      if (t) { const t2 = t.cloneNode(true); t2.removeAttribute('id'); c.append(t2); }
      c.append(q);
      let r = c;
      if (raiz !== capa) { r = raiz.cloneNode(false); r.append(c); }
      previa.after(r); previa = r;
    }
    q.dataset.forma = h.forma;
    h.lugares.forEach(l => { q.append(pregs[l.i]); poner(pregs[l.i], l.x, l.y, l.W, l.wf); });
  });
}
M.alLeer(() => [...document.querySelectorAll('.quiz')].forEach(repartirQuiz));

/* ======================= H · guías de mirada medidas (13 dic 2026; cosecha de la Clase 3b de Estadística PUJ 2027-1) =======================
   data-guia="<selector de la figura> | <partes>" en un elemento HTML de la diapositiva (un recuadro o una nota): al entrar la
   diapositiva el motor lo ubica sobre esas partes de la figura, en px de la diapositiva (1920 × 1080), así la guía sigue al
   dibujo también en inglés. Las partes son un selector dentro de la figura (sin partes, la figura entera), o
   «extremos-izq» y «extremos-der» (los rótulos text.extremo a cada lado de las .casillas de figure.escala). La medida de lo
   que está en un SVG se toma con getBBox y la matriz de su <svg> (getScreenCTM), sin los desplazamientos que el motor anima
   en los grupos al entrar: la guía queda donde la parte termina. Si la figura ubica sus partes con el transform de un grupo
   (las cajas de figure.arbol, por ejemplo), data-medir="pantalla" las mide como se ven (getBoundingClientRect).
   - Sin data-lado es un recuadro que rodea las partes, con data-margen (10 por defecto).
   - Con data-lado="derecha|izquierda|arriba|abajo" es una nota al lado, separada data-separa (12); arriba o abajo,
     data-alinear="inicio|fin" la alinea a un borde (por defecto, centrada).
   El elemento va con position: absolute en su diapositiva (o en un contenedor sin desplazamiento); las clases .guia-recuadro
   (borde de 4 px en el principal, radio 10) y .guia-nota (600, 29 px, sans, en el principal, sin saltos) dan el estilo de
   siempre. Corre en cada entrada (también al reconstruir al ir y volver y en la lectura, PDF y celular) y al cambiar el
   tamaño de la ventana. La figura se busca en la diapositiva y, si no, en su secuencia. Motor.guias(el) las vuelve a
   ubicar a mano. */
(() => {
  const partesDe = (fig, sel) => {
    if (!sel) return [fig];
    const m = /^extremos-(izq|der)$/.exec(sel);
    if (!m) return [...fig.querySelectorAll(sel)];
    const cas = fig.querySelector('.casillas');
    if (!cas) return [];
    const c = cas.getBoundingClientRect(), cx = c.left + c.width / 2;
    return [...fig.querySelectorAll('text.extremo')].filter(t => {
      const r = t.getBoundingClientRect(), x = r.left + r.width / 2;
      return m[1] === 'izq' ? x < cx : x > cx;
    });
  };
  const cajas = (p, pantalla) => {
    if (pantalla || !(p instanceof SVGElement) || p.matches('svg')) return [p.getBoundingClientRect()];
    const hojas = p.matches('g') ? [...p.querySelectorAll('rect, text, path, line, circle, ellipse, polygon')] : [p];
    return hojas.map(h => {
      const s = h.ownerSVGElement, m = s && s.getScreenCTM();
      let b; try { b = h.getBBox(); } catch (e) { return { width: 0, height: 0 }; }
      if (!m) return h.getBoundingClientRect();
      const P = (x, y) => new DOMPoint(x, y).matrixTransform(m), q = [P(b.x, b.y), P(b.x + b.width, b.y + b.height)];
      const left = Math.min(q[0].x, q[1].x), top = Math.min(q[0].y, q[1].y), right = Math.max(q[0].x, q[1].x), bottom = Math.max(q[0].y, q[1].y);
      return { left, top, right, bottom, width: right - left, height: bottom - top };
    });
  };
  const offset = n => { let x = 0, y = 0; for (; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x, y]; };
  const ubicar = (el, g, k) => {
    const [a, sel] = g.dataset.guia.split('|').map(s => s.trim());
    let fig = null;
    try { fig = el.querySelector(a) || el.closest('section.secuencia')?.querySelector(a) || null; } catch (e) { avisar(`guía ${describir(g)}: «${a}» no es un selector`); return; }
    if (!fig) { avisar(`guía ${describir(g)}: no encuentro la figura «${a}»`); return; }
    const F = fig.getBoundingClientRect();
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, partes;
    try { partes = partesDe(fig, sel); } catch (e) { avisar(`guía ${describir(g)}: «${sel}» no es un selector`); return; }
    const pantalla = g.dataset.medir === 'pantalla';
    partes.forEach(p => cajas(p, pantalla).forEach(r => {
      if (!r.width && !r.height) return;
      x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
    }));
    if (!isFinite(x0)) return;
    const [fx, fy] = offset(fig), [ex, ey] = offset(g.offsetParent);
    const b = { x: fx - ex + (x0 - F.left) / k, y: fy - ey + (y0 - F.top) / k, w: (x1 - x0) / k, h: (y1 - y0) / k };
    const lado = g.dataset.lado;
    if (!lado) {
      const m = +(g.dataset.margen ?? 10);
      Object.assign(g.style, { left: `${b.x - m}px`, top: `${b.y - m}px`, width: `${b.w + 2 * m}px`, height: `${b.h + 2 * m}px` });
      return;
    }
    const w = g.offsetWidth, h = g.offsetHeight, s = +(g.dataset.separa ?? 12), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    const al = g.dataset.alinear, hx = al === 'fin' ? b.x + b.w - w : al === 'inicio' ? b.x : cx - w / 2;
    const [L, T] = lado === 'derecha' ? [b.x + b.w + s, cy - h / 2] : lado === 'izquierda' ? [b.x - s - w, cy - h / 2]
      : lado === 'arriba' ? [hx, b.y - s - h] : [hx, b.y + b.h + s];
    Object.assign(g.style, { left: `${L}px`, top: `${T}px` });
  };
  M.guias = el => {
    if (!el) return;
    const gs = el.querySelectorAll('[data-guia]');
    if (!gs.length) return;
    const k = el.getBoundingClientRect().width / (el.offsetWidth || 1920) || 1;
    gs.forEach(g => ubicar(el, g, k));
  };
  /* Guías de mirada medidas (13 dic 2026; cosecha de la Clase 3b de Estadística PUJ 2027-1): un recuadro o una nota HTML con
     data-guia="<figura> | <partes>" se ubica sobre esas partes de la figura (selector, o extremos-izq / extremos-der de
     figure.escala); sin data-lado es un recuadro (data-margen), con data-lado una nota al lado (data-separa, data-alinear);
     data-medir="pantalla" para partes ubicadas con el transform de un grupo. Estilo: .guia-recuadro y .guia-nota. El motor
     las ubica en cada entrada (motor.js) y al cambiar el tamaño de la ventana. MOTOR.md, «Guías de mirada medidas». */
  M.momentosDe('[data-guia]', () => ({ momentos: () => [] }));
  addEventListener('resize', () => { if (!M.lectura) document.querySelectorAll('#lienzo .diapositiva.on').forEach(M.guias); });
})();

/* ======================= I · variantes con botón (17 dic 2026; Clase 6 de Estadística PUJ 2027-1) =======================
   <div class="variantes" data-preferencia="programa" data-defecto="jamovi">
     <div data-variante="jamovi" data-rotulo="jamovi"> … </div>
     <div data-variante="r" data-rotulo="R"> <pre class="codigo">…</pre> <pre class="salida">…</pre> </div>
   </div>
   - Muestra una variante a la vez, con pestañas pequeñas encima (div.variantes-pestanas > button.variantes-pestana.activa)
     para elegir: el programa (jamovi, R, Python y, después, SPSS), fila o columna de una tabla, el estilo de un reporte.
     Las variantes son los hijos directos con data-variante (su valor) y data-rotulo (la pestaña; sin él, el valor). Las
     demás quedan con el atributo hidden. También vale [data-variantes] en lugar de la clase. data-inicial es sinónimo de
     data-defecto; sin ninguno, la primera.
   - data-preferencia="<nombre>": la elección se comparte. Todas las variantes con la misma preferencia (en la página)
     cambian juntas y la elección se guarda en el navegador (localStorage «motor-preferencia:<nombre>», para todas las
     clases del sitio; si no hay almacenamiento, sigue sin guardar). La preferencia «programa» es además la fila
     «Programa» del menú Apariencia de la portada (apariencia.js), que lista los programas que hay en la clase. Sin
     data-preferencia, la elección es local.
   - Pasos: dentro de cada variante pueden ir data-paso (con su número: «Pedir» el 1, «Leer» el 2…) y data-en. Los de la
     variante oculta corren igual (así ida y vuelta dan lo mismo), pero los verbos cuyos actores están todos en una
     variante oculta no dibujan nada (motor.js, conVerbo). Al cambiar de variante a mitad de la diapositiva, el motor la
     reconstruye en su paso, así recuadros y notas se miden sobre la variante nueva; la nueva entra con un fundido corto.
   - Las pestañas no avanzan la diapositiva (clic y teclado; ← y → pasan de pestaña). En la lectura (PDF, ?imprimir,
     celular) va la variante por defecto y las pestañas no responden; ?prueba y ?estatico no leen lo guardado.
   - ?variante=<clave>:<valor>[,<clave>:<valor>] la fuerza sin guardarla. La clave es la preferencia o, si no hay, el id
     del contenedor (sin id, «variantes-N», en orden de la página). clase.py revisar hace con eso una pasada extra por cada
     valor que no es el de defecto (Motor.variantes.inventario(), que ?prueba devuelve en «variantes»).
   - Evento 'motor:variante' (en document) con d = { clave, valor, preferencia }. Motor.variantes da { elegir(clave, valor),
     actual(clave), opciones(clave), inventario() }.
   - Código: pre.codigo y pre.salida (interaccion.css); el motor no traduce su texto (motor.js, traducirDOM), salvo lo que
     va en <span class="comentario">. <mark> resalta la cifra de la salida. */
const CLAVE_PREF = 'motor-preferencia:';
const forzadas = (() => {
  const o = {};
  String(P.get('variante') || '').split(',').forEach(s => { const i = s.indexOf(':'); if (i > 0) o[s.slice(0, i).trim()] = s.slice(i + 1).trim(); });
  return o;
})();
/* se guarda solo al presentar (no en ?prueba, ?estatico, el PDF ni el celular, ni cuando la dirección fuerza una variante) */
const GUARDA_V = !(P.has('prueba') || P.has('estatico') || P.has('imprimir') || P.has('variante'));
const conjuntos = [];          // un controlador por contenedor de variantes, en orden de la página
let anonimos = 0;
const leerPref = n => { if (!GUARDA_V || M.leyendo) return null; try { return localStorage.getItem(CLAVE_PREF + n); } catch (e) { return null; } };
const guardarPref = (n, v) => { if (!GUARDA_V || leyendo()) return; try { localStorage.setItem(CLAVE_PREF + n, v); } catch (e) { /* sin almacenamiento */ } };

function variantes(el) {
  const quien = `variantes ${describir(el)}`;
  const vs = [...el.children].filter(c => c.hasAttribute('data-variante'));
  if (vs.length < 2) { avisar(`${quien}: hacen falta dos hijos o más con data-variante`); return null; }
  const pref = String(el.dataset.preferencia || '').trim();
  const clave = pref || el.id || `variantes-${++anonimos}`;
  const valores = vs.map(v => ({ v: String(v.dataset.variante).trim(), rotulo: v.dataset.rotulo || v.dataset.variante, el: v }));
  const vistos = new Set();
  valores.forEach(x => { if (!x.v || vistos.has(x.v)) avisar(`${quien}: data-variante «${x.v}» vacía o repetida`); vistos.add(x.v); });
  const tiene = v => valores.some(x => x.v === v);
  const pedidoDef = String(el.dataset.defecto ?? el.dataset.inicial ?? '').trim();
  if (pedidoDef && !tiene(pedidoDef)) avisar(`${quien}: data-defecto «${pedidoDef}» no es una variante (${valores.map(x => x.v).join(', ')})`);
  const defecto = tiene(pedidoDef) ? pedidoDef : valores[0].v;
  /* los pasos dentro de una variante llevan su número: sin él, se sumarían de una variante a la otra */
  vs.forEach(v => v.querySelectorAll('[data-paso]').forEach(n => {
    if (!/^\d+$/.test(String(n.dataset.paso).trim())) avisar(`${quien}: en una variante, data-paso lleva su número (${describir(n)})`);
  }));
  const forzada = forzadas[clave];
  if (forzada && !tiene(forzada)) avisar(`?variante=${clave}:${forzada}: no hay esa variante en ${quien}`);
  /* la de entrada: la que fuerza la dirección, la guardada (al presentar) o la de defecto. En la lectura, la de defecto
     (salvo ?variante) */
  const guardada = pref ? leerPref(pref) : null;
  let actual = tiene(forzada) ? forzada : !leyendo() && tiene(guardada) ? guardada : defecto;

  el.classList.add('m-variantes');
  const barra = document.createElement('div');
  barra.className = 'variantes-pestanas';
  barra.setAttribute('role', 'tablist');
  barra.setAttribute('data-interactivo', '');
  if (el.dataset.titulo) barra.setAttribute('aria-label', M.t(el.dataset.titulo));
  const botones = valores.map(x => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'variantes-pestana'; b.textContent = M.t(x.rotulo);
    b.setAttribute('role', 'tab'); b.dataset.valor = x.v;
    b.addEventListener('click', ev => { ev.stopPropagation(); b.blur(); if (leyendo()) return; elegirVariante(clave, x.v); });
    barra.append(b);
    return b;
  });
  /* el teclado en las pestañas no pasa diapositivas (salvo el control remoto); ← y → cambian de pestaña */
  barra.addEventListener('keydown', ev => {
    const k = ev.key;
    if (k === 'PageDown' || k === 'PageUp') { document.activeElement?.blur?.(); return; }
    ev.stopPropagation();
    if (k !== 'ArrowRight' && k !== 'ArrowLeft') return;
    ev.preventDefault();
    if (leyendo()) return;
    const i = valores.findIndex(x => x.v === actual), j = (i + (k === 'ArrowRight' ? 1 : -1) + valores.length) % valores.length;
    elegirVariante(clave, valores[j].v);
    botones[j].focus();
  });
  el.prepend(barra);

  /* poner una variante: las demás con hidden y la pestaña marcada (sin animar: es dato, no paso) */
  const poner = v => {
    if (!tiene(v)) return false;
    actual = v;
    valores.forEach((x, i) => {
      const on = x.v === v;
      x.el.hidden = !on;
      botones[i].classList.toggle('activa', on);
      botones[i].setAttribute('aria-selected', String(on));
      botones[i].tabIndex = on ? 0 : -1;
    });
    return true;
  };
  /* el fundido de la que entra (al elegir a mano) */
  const fundir = v => {
    const x = valores.find(y => y.v === v);
    if (x) gsap.fromTo(x.el, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'power1.out', clearProps: 'opacity' });
  };
  poner(actual);
  const c = { el, clave, pref, defecto, valores: () => valores.map(x => ({ valor: x.v, rotulo: x.rotulo })), actual: () => actual, tiene, poner, fundir,
    entrada(tl, at) { if (entraSola(el)) A.sube(el, tl, at); } };
  conjuntos.push(c);
  if (pref && conjuntos.some(o => o !== c && o.pref === pref && o.defecto !== defecto))
    avisar(`${quien}: la preferencia «${pref}» tiene otro data-defecto en otra diapositiva (conviene el mismo: es el del PDF)`);
  return c;
}

/* elegir a mano (pestaña, menú Apariencia o JavaScript): cambian todas las de la misma clave, se guarda la preferencia y,
   si la diapositiva está a mitad de sus pasos, se reconstruye en su paso para que los verbos midan la variante nueva */
function elegirVariante(clave, v) {
  const cs = conjuntos.filter(c => c.clave === clave && c.tiene(v));
  if (!cs.length) { avisar(`variantes: no hay «${v}» en «${clave}»`); return false; }
  const cambia = cs.filter(c => c.actual() !== v);
  const pref = cs[0].pref;
  if (pref) guardarPref(pref, v);
  cs.forEach(c => c.poner(v));
  if (!cambia.length) return true;
  const vista = cambia.filter(c => aLaVista(c.el));
  let e = null;
  try { e = M.estado(); } catch (err) { e = null; }
  if (vista.length && e && e.paso > 0 && !ESTATICO && !leyendo() && M.ir) M.ir(e.diapositiva, e.paso);
  if (!ESTATICO && !leyendo()) vista.forEach(c => c.fundir(v));
  document.dispatchEvent(new CustomEvent('motor:variante', { detail: { clave, valor: v, preferencia: pref || null } }));
  return true;
}
/* Variantes con botón (17 dic 2026; Clase 6 de Estadística PUJ 2027-1): un contenedor .variantes con hijos data-variante
   muestra uno a la vez y pone pestañas para elegir (el programa con Pedir y Leer, fila o columna, el estilo de un reporte);
   data-preferencia comparte la elección entre diapositivas y clases (localStorage) y la preferencia «programa» es la fila
   del menú Apariencia; ?variante=<clave>:<valor> la fuerza para revisar; el PDF va con data-defecto. MOTOR.md, «Variantes
   con botón». */
M.componente('.variantes, [data-variantes]', variantes);
M.variantes = {
  elegir: (clave, valor) => elegirVariante(clave, valor),
  actual: clave => (conjuntos.find(c => c.clave === clave) || {}).actual?.() ?? null,
  /* los valores de una clave en la clase, sin repetir, en orden de la página: [{ valor, rotulo }] */
  opciones(clave) {
    const vistos = new Map();
    conjuntos.filter(c => c.clave === clave).forEach(c => c.valores().forEach(x => { if (!vistos.has(x.valor)) vistos.set(x.valor, x); }));
    return [...vistos.values()];
  },
  /* para ?prueba (clase.py revisar): cada clave con sus valores, su defecto y sus contenedores */
  inventario() {
    const out = new Map();
    conjuntos.forEach(c => {
      if (!out.has(c.clave)) out.set(c.clave, { clave: c.clave, preferencia: c.pref || null, defecto: c.defecto, valores: [], elementos: [] });
      const o = out.get(c.clave);
      c.valores().forEach(x => { if (!o.valores.includes(x.valor)) o.valores.push(x.valor); });
      o.elementos.push(c.el);
    });
    return [...out.values()];
  }
};

/* ======================= I. copiar un texto (24 dic 2026; D23 de la Clase 10 de Estadística PUJ 2027-1) =======================
   <button class="copiar" data-texto="DATOS.mapa.copiar" data-aviso="Copiado: el prompt y la matriz">Copiar prompt</button>
   Un clic copia el texto literal, con sus saltos de línea, y solo si de verdad se copió lo confirma junto al botón (4 s).
   - data-texto        una ruta a los datos, «#id» de un elemento (un pre.codigo: copia lo que se lee) o el texto mismo.
   - data-aviso        lo que confirma, tras el ✓ («Copiado»).
   - data-lectura      lo que ocupa el lugar del botón en el PDF: otra ruta o texto, o «si» (lo mismo que se copia). Sin él, en
                       el PDF no sale nada. En el celular el botón sigue y copia.
   - data-traducir="no"  el texto no pasa por Motor.t (código). Si pasa, va renglón por renglón, para guardar los saltos.
   Orden: navigator.clipboard.writeText (en el Chrome también vale con file://); si falta o falla, execCommand('copy'), que
   cuenta solo si el evento «copy» llegó a escribir; si también falla, el texto queda a la vista y seleccionado, con «Presione
   ⌘C o Ctrl+C». No avanza la clase, y el aviso se va al cambiar de paso.
   El motor lo envuelve en <span class="m-copiar"> (con el data-paso, el data-en o el data-verbo del botón) y pone el aviso al
   lado, con su lugar reservado para que nada salte. Evento «motor:copiar» (burbujea) con { copiado, texto }. */
const RUTA_COPIAR = /^[\p{L}_$][\p{L}\p{N}_$]*(?:\.[\p{L}\p{N}_$]+)+$/u;
function textoDeCopiar(el, v) {
  const s = String(v ?? '').trim();
  let t = v;
  if (/^#[\w-]+$/.test(s)) { const n = buscar(el, s)[0]; if (!n) { avisar(`${describir(el)}: no está ${s}, el texto que copia`); return null; } return n.textContent.replace(/^\n|\s+$/g, ''); }
  if (RUTA_COPIAR.test(s)) t = s.split('.').reduce((o, k) => o == null ? undefined : o[k], window);
  if (typeof t !== 'string' || !t) { avisar(`${describir(el)}: «${s.slice(0, 60)}» no da un texto que copiar`); return null; }
  return el.dataset.traducir === 'no' ? t : t.split('\n').map(r => M.t(r)).join('\n');
}
M.armar(() => document.querySelectorAll('button.copiar').forEach(b => {
  if (b.closest('.m-copiar')) return;
  b.type = 'button';
  const caja = document.createElement('span'), aviso = document.createElement('span'), dicho = document.createElement('span');
  caja.className = 'm-copiar'; aviso.className = 'copiar-aviso'; dicho.className = 'copiar-dicho';
  /* el paso y el verbo son de la caja, para que el aviso entre y salga con el botón */
  [...b.attributes].filter(a => /^data-(paso|en|sale|sale-en|foco|foco-en|clase-en|verbo|de|desde|hacia)$/.test(a.name)).forEach(a => { caja.setAttribute(a.name, a.value); b.removeAttribute(a.name); });
  aviso.dataset.reserva = '✓ ' + M.t(b.dataset.aviso || 'Copiado');
  dicho.setAttribute('role', 'status'); dicho.setAttribute('aria-live', 'polite');
  b.replaceWith(caja); aviso.append(dicho); caja.append(b, aviso);
  if (b.dataset.lectura != null) {
    const l = document.createElement('span');
    l.className = 'copiar-lectura';
    l.textContent = textoDeCopiar(b, /^(si|sí|)$/i.test(b.dataset.lectura.trim()) ? b.dataset.texto : b.dataset.lectura) || '';
    caja.append(l);
  }
}));
/* el respaldo sin permiso: cuenta como copiado solo si el evento «copy» llegó y se pudo escribir en él */
function copiarViejo(texto) {
  const foco = document.activeElement, a = document.createElement('textarea');
  a.value = texto; a.readOnly = true; a.className = 'copiar-oculto'; a.setAttribute('aria-hidden', 'true');
  document.body.append(a);
  let llego = false, dijo = false;
  const oir = e => { try { e.clipboardData.setData('text/plain', texto); e.preventDefault(); llego = true; } catch (err) { /* sin permiso */ } };
  document.addEventListener('copy', oir, true);
  try { a.focus({ preventScroll: true }); a.select(); a.setSelectionRange(0, texto.length); dijo = document.execCommand('copy'); } catch (err) { dijo = false; }
  document.removeEventListener('copy', oir, true);
  a.remove(); foco?.focus?.({ preventScroll: true });
  return dijo && llego;
}
async function copiarTexto(texto) {
  try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(texto); return true; } } catch (e) { /* sin permiso o sin foco: el respaldo */ }
  return copiarViejo(texto);
}
M.componente('button.copiar', b => {
  const caja = b.closest('.m-copiar'), dicho = caja && caja.querySelector('.copiar-dicho');
  if (!dicho) return null;
  const texto = textoDeCopiar(b, b.dataset.texto);
  let tl = null, manual = null, turno = 0;
  const callar = () => {
    turno++;
    tl?.kill(); tl = null; dicho.textContent = ''; gsap.set(dicho, { opacity: 0 }); caja.classList.remove('copiado');
    manual?.remove(); manual = null;
  };
  const confirmar = () => {
    dicho.textContent = '✓ ' + M.t(b.dataset.aviso || 'Copiado');
    caja.classList.add('copiado');
    tl = gsap.timeline({ onComplete: callar });
    tl.fromTo(dicho, { opacity: 0 }, { opacity: 1, duration: .2 }, 0).to(dicho, { opacity: 0, duration: .4 }, 4);
  };
  /* si nada copió: el texto a la vista, seleccionado, para copiarlo con el teclado */
  const mostrarTexto = () => {
    const d = document.createElement('div'), p = document.createElement('p'), a = document.createElement('textarea'), x = document.createElement('button');
    d.className = 'copiar-manual'; d.setAttribute('role', 'dialog'); d.setAttribute('data-interactivo', '');
    p.textContent = M.t('No se pudo copiar solo. Presione ⌘C o Ctrl+C.'); d.setAttribute('aria-label', p.textContent);
    a.value = texto; a.readOnly = true; x.type = 'button'; x.textContent = M.t('Cerrar');
    d.append(p, a, x); (leyendo() ? b.closest('.diapositiva') : lienzo).append(d);   /* fuera de la diapositiva, para no mover lo que hay en ella */
    d.addEventListener('click', e => e.stopPropagation());
    d.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') callar(); });
    x.addEventListener('click', callar);
    manual = d; a.focus({ preventScroll: true }); a.select();
  };
  b.addEventListener('click', async e => {
    e.stopPropagation();
    callar();
    if (texto == null) return;
    const mio = turno, copiado = await copiarTexto(texto);
    b.dispatchEvent(new CustomEvent('motor:copiar', { bubbles: true, detail: { copiado, texto } }));
    if (mio !== turno) return;                       /* otro clic o un cambio de paso mientras copiaba */
    if (copiado) confirmar(); else mostrarTexto();
    if (e.detail && copiado) b.blur();               /* con el ratón o el dedo, el teclado vuelve a la clase */
  });
  if (!leyendo()) document.addEventListener('motor:cambio', callar);
  return { reset: callar, entrada() {}, detener: callar };
});

/* ══════ H · figure.video (25 dic 2026): un video dentro de la diapositiva, enlazado o propio ══════
   <figure class="video" data-fuente="youtube" data-id="M7lc1UVf-VE" data-desde="0:30" data-hasta="1:10"
           data-titulo="…" data-autor="Canal o autor (año)"></figure>
   <figure class="video" data-fuente="instagram" data-id="<código del reel>" data-titulo="…" data-autor="@cuenta"></figure>
   <figure class="video" data-fuente="archivo" data-titulo="…"><video src="medios/videos/x.mp4" poster="medios/videos/x.jpg"></video></figure>
   - Uso, opciones y límites: MOTOR.md, «Video». En reposo hay una portada con su botón; nada se reproduce solo, salvo data-auto="si" en un
     archivo propio (sin sonido, al llegar a su paso). Al cambiar de diapositiva o de paso, el video se detiene y vuelve la portada.
   - YouTube no reproduce dentro de una página abierta como archivo (file://): ahí, y sin red, el botón abre el video en una pestaña. */
const segundosDe = v => { const s = String(v || '').trim(); if (!s) return null; if (!/^\d+(:\d{1,2}){0,2}$/.test(s)) return NaN; return s.split(':').reduce((a, b) => a * 60 + +b, 0); };
const relojDe = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
M.componente('figure.video', fig => {
  const d = fig.dataset, quien = 'figure.video' + (fig.id ? '#' + fig.id : '');
  const fuente = d.fuente || 'youtube', id = (d.id || '').trim(), ini = segundosDe(d.desde), fin = segundosDe(d.hasta), propio = fig.querySelector(':scope > video');
  const mal = !/^(youtube|instagram|archivo)$/.test(fuente) ? `data-fuente «${fuente}» no existe (youtube, instagram o archivo)`
    : fuente === 'archivo' ? (propio ? '' : 'falta el <video src="medios/videos/…">')
    : !/^[\w-]{5,20}$/.test(id) ? 'data-id no es el código del video' : '';
  if (mal) { avisar(`${quien}: ${mal}`); return null; }
  if (Number.isNaN(ini) || Number.isNaN(fin) || (ini != null && fin != null && fin <= ini)) { avisar(`${quien}: data-desde y data-hasta van como 1:05, y el final es mayor que el comienzo`); return null; }
  if (!d.titulo) avisar(`${quien}: falta data-titulo`);
  if (fuente !== 'archivo' && !d.autor) avisar(`${quien}: falta data-autor (el crédito)`);
  const nodo = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const q = new URLSearchParams(location.search), quieto = q.has('prueba') || q.has('estatico') || q.has('imprimir');
  const url = fuente === 'youtube' ? `https://www.youtube.com/watch?v=${id}${ini ? `&t=${ini}s` : ''}` : fuente === 'instagram' ? `https://www.instagram.com/reel/${id}/` : '';
  const red = { youtube: 'YouTube', instagram: 'Instagram' }[fuente];
  fig.classList.toggle('vertical', d.forma ? d.forma === 'vertical' : fuente === 'instagram');
  const marco = nodo('div', 'v-marco'), portada = nodo('button', 'v-portada'), tri = nodo('span', 'v-tri'), titulo = nodo('span', 'v-titulo', M.t(d.titulo || ''));
  portada.type = 'button'; tri.setAttribute('aria-hidden', 'true');
  portada.append(tri, titulo);
  const tramo = ini != null && fin != null ? `${relojDe(ini)} – ${relojDe(fin)}` : ini ? `${M.t('desde')} ${relojDe(ini)}` : '';
  if (tramo) portada.append(nodo('span', 'v-tramo', tramo));
  portada.setAttribute('aria-label', `${M.t('Ver el video')}: ${M.t(d.titulo || '')}`);
  marco.append(portada);
  if (propio) { propio.preload = 'metadata'; propio.playsInline = true; propio.muted = d.sonido !== 'si'; propio.loop = d.bucle === 'si'; propio.controls = false; marco.prepend(propio); if (propio.getAttribute('poster')) fig.classList.add('con-imagen'); }
  const pie = nodo('figcaption', 'v-pie'), mando = nodo('button', 'v-parar', M.t('Detener')); mando.type = 'button';
  if (d.autor) pie.append(nodo('span', 'v-autor', M.t(d.autor)));
  if (url) { const a = nodo('a', 'v-enlace', `${M.t('Ver en')} ${red}`); a.href = url; a.target = '_blank'; a.rel = 'noopener'; pie.append(a); }
  pie.append(mando); fig.append(marco, pie);
  /* la imagen de YouTube se pide al sitio y no se copia en la clase; sin red queda la portada escrita */
  if (fuente === 'youtube' && !quieto && navigator.onLine) { const im = new Image(); im.className = 'v-imagen'; im.alt = ''; im.onload = () => { marco.prepend(im); fig.classList.add('con-imagen'); }; im.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }
  let caja = null;
  const parar = () => {
    if (caja) { caja.remove(); caja = null; }
    if (propio && (!propio.paused || propio.played.length)) { propio.pause(); propio.load(); }   /* load() devuelve la portada; mover currentTime la quitaría */
    fig.classList.remove('andando');
  };
  const ver = () => {
    if (propio) { fig.classList.add('andando'); try { propio.currentTime = ini || 0; } catch (e) { /* aún sin datos */ } propio.play()?.catch(() => parar()); return; }
    if (!navigator.onLine || (fuente === 'youtube' && location.protocol === 'file:')) { window.open(url, '_blank', 'noopener'); return; }
    caja = document.createElement('iframe'); caja.className = 'v-caja'; caja.title = M.t(d.titulo || ''); caja.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; caja.referrerPolicy = 'strict-origin-when-cross-origin';
    const p = new URLSearchParams({ autoplay: 1, rel: 0, playsinline: 1 }); if (ini) p.set('start', ini); if (fin) p.set('end', fin); if (d.subtitulos) { p.set('cc_load_policy', 1); p.set('cc_lang_pref', d.subtitulos); }
    caja.src = fuente === 'youtube' ? `https://www.youtube-nocookie.com/embed/${id}?${p}` : `https://www.instagram.com/reel/${id}/embed/`;
    marco.append(caja); fig.classList.add('andando');
  };
  portada.addEventListener('click', e => { e.stopPropagation(); ver(); portada.blur(); });
  mando.addEventListener('click', e => { e.stopPropagation(); parar(); mando.blur(); });
  if (propio) {
    propio.addEventListener('ended', parar);
    propio.addEventListener('timeupdate', () => { if (fin != null && propio.currentTime >= fin) { if (propio.loop) propio.currentTime = ini || 0; else parar(); } });
  }
  /* un clic dentro del reproductor se lleva el teclado: se le devuelve a la clase, para que el control remoto siga avanzando */
  addEventListener('blur', () => setTimeout(() => { if (caja && document.activeElement === caja) { caja.blur(); window.focus(); } }, 400));
  document.addEventListener('motor:cambio', parar);
  if (d.auto === 'si' && propio && !quieto) document.addEventListener('motor:mostrado', () => {
    if (document.body.classList.contains('desplazar') || !propio.muted || !fig.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
    ver();
  });
  return { reset: parar, entrada(tl, at) { M.anim.aparece(fig, tl, at); }, detener: parar };
});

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
  function mostrar(el, dicho) {
    const t = dicho || el.getAttribute('data-explica');
    if (!t || (!dicho && document.body.classList.contains('desplazar')) || document.body.classList.contains('imprimir')) return;
    if (!b) { b = document.createElement('div'); b.className = 'm-burbuja'; b.setAttribute('role', 'tooltip'); document.body.append(b); }
    const e = lienzo ? lienzo.getBoundingClientRect().width / 1920 || 1 : 1, r = el.getBoundingClientRect();
    b.textContent = t;
    b.style.fontSize = (dicho ? Math.max(15, 30 * e) : 24 * e) + 'px';
    b.style.maxWidth = (dicho ? Math.max(260, 640 * e) : 520 * e) + 'px';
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

  /* ---------- los símbolos se explican solos (26 dic; regla del docente para todos los cursos) ----------
     Todo símbolo estadístico escrito en cursiva (<i>n</i>), con class="sim" o como texto de una figura dice qué es al pasar el puntero o al
     tocarlo. No hay que marcar nada: el motor lo reconoce por el diccionario. Una clase agrega o cambia los suyos en window.SIMBOLOS =
     { k: 'número de grupos' }, y '' apaga uno. data-simbolos="no" en un elemento lo deja sin ayuda (las referencias ya van sin ella). */
  const EN = document.documentElement.lang === 'en' || q.has('en');
  const BASE = {
    'n': ['número de datos: cuántas personas o casos hay', 'number of data points: how many people or cases there are'],
    'N': ['número total de datos', 'total number of data points'],
    'M': ['media: la suma de los valores dividida por cuántos son', 'mean: the sum of the values divided by how many there are'],
    'X̄': ['media de los valores de X', 'mean of the values of X'],
    'Mdn': ['mediana: el valor que parte los datos ordenados en dos mitades', 'median: the value that splits the ordered data into two halves'],
    'Mo': ['moda: el valor que más se repite', 'mode: the value that is repeated most often'],
    'f': ['frecuencia absoluta: cuántas veces aparece un valor', 'absolute frequency: how many times a value appears'],
    'X': ['los valores de la variable', 'the values of the variable'],
    'Σ': ['sumatoria: sumar todos los valores que siguen', 'summation: add up all the values that follow'],
    'DE': ['desviación estándar: cuánto se alejan, en general, los datos de la media', 'standard deviation: how far, in general, the data are from the mean'],
    'SD': ['desviación estándar', 'standard deviation: how far, in general, the data are from the mean'],
    's': ['desviación estándar de la muestra', 'standard deviation of the sample'],
    's²': ['varianza de la muestra', 'variance of the sample'],
    'σ': ['desviación estándar de la población', 'standard deviation of the population'],
    'σ²': ['varianza de la población', 'variance of the population'],
    'μ': ['media de la población', 'mean of the population'],
    'CV': ['coeficiente de variación: la desviación estándar como porcentaje de la media', 'coefficient of variation: the standard deviation as a percentage of the mean'],
    'RIC': ['rango intercuartílico: de Q1 a Q3, donde está la mitad central de los datos', 'interquartile range: from Q1 to Q3, where the middle half of the data lies'],
    'r': ['correlación de Pearson: dirección y fuerza de una relación lineal, de −1 a 1', 'Pearson correlation: direction and strength of a linear relationship, from −1 to 1'],
    'ρ': ['correlación de Spearman: la relación entre los rangos de dos variables', 'Spearman correlation: the relationship between the ranks of two variables'],
    'p': ['valor p: la probabilidad de un resultado así o más extremo si la hipótesis nula fuera cierta', 'p value: the probability of a result this extreme or more if the null hypothesis were true'],
    'α': ['nivel de significancia: el límite con el que se compara el valor p', 'significance level: the threshold the p value is compared with'],
    't': ['estadístico t: la diferencia dividida por su error estándar', 't statistic: the difference divided by its standard error'],
    'F': ['estadístico F: la variación entre los grupos frente a la variación dentro de ellos', 'F statistic: the variation between groups relative to the variation within them'],
    'gl': ['grados de libertad', 'degrees of freedom'],
    'd': ['d de Cohen: la diferencia entre dos medias, en desviaciones estándar', 'Cohen’s d: the difference between two means, in standard deviations'],
    'χ²': ['chi cuadrado: cuánto se alejan las frecuencias observadas de las esperadas', 'chi-square: how far the observed frequencies are from the expected ones']
  };
  const claveDe = n => n.textContent.replace(/\s+/g, ' ').trim().normalize('NFC');
  const dice = t => { const propio = (window.SIMBOLOS || {})[t]; if (propio !== undefined) return propio ? M.t(propio) : ''; return BASE[t] ? BASE[t][EN ? 1 : 0] : ''; };
  const CURSIVA = 'i, em, .sim';
  const esSimbolo = n => {
    const el = n && n.closest ? n.closest('i, em, .sim, svg text') : null;
    if (!el || el.closest('[data-explica], [data-simbolos="no"], .referencias, pre') || !lienzo || !lienzo.contains(el)) return null;
    /* en una figura, el tspan o el texto que es solo el símbolo */
    const x = el.localName === 'text' ? [n.closest('tspan'), el].find(t => t && dice(claveDe(t))) : el;
    return x && dice(claveDe(x)) ? x : null;
  };
  const marcar = () => lienzo && lienzo.querySelectorAll(CURSIVA).forEach(el => el.classList.toggle('m-simbolo', esSimbolo(el) === el));
  const decir = el => { const t = dice(claveDe(el)); if (t) mostrar(el, t); };
  document.addEventListener('pointerover', ev => { const el = esSimbolo(ev.target); if (el) decir(el); });
  document.addEventListener('pointerout', ev => { const el = esSimbolo(ev.target); if (el && !el.contains(ev.relatedTarget)) ocultar(); });
  document.addEventListener('click', ev => { const el = ev.target.closest && ev.target.closest('.m-simbolo'); if (el) decir(el); });
  /* las siglas escritas en el texto corriente (DE, CV, RIC, Mdn, Mo, gl): se mira qué palabra queda bajo el puntero, sin tocar el HTML */
  const SIGLA = /^(DE|CV|RIC|Mdn|Mo|gl)$/; let sigla = false;
  const bajo = (x, y) => { const r = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null; if (r) return [r.startContainer, r.startOffset]; const p = document.caretPositionFromPoint && document.caretPositionFromPoint(x, y); return p ? [p.offsetNode, p.offset] : null; };
  document.addEventListener('pointermove', ev => {
    if (ev.buttons || !lienzo || !lienzo.contains(ev.target) || esSimbolo(ev.target)) return;
    const c = bajo(ev.clientX, ev.clientY); let ve = false;
    if (c && c[0] && c[0].nodeType === 3 && !c[0].parentElement.closest('[data-explica], [data-simbolos="no"], .referencias, pre')) {
      const t = c[0].data, L = /[\p{L}\d]/u; let i = c[1], j = c[1]; while (i > 0 && L.test(t[i - 1])) i--; while (j < t.length && L.test(t[j])) j++;
      const w = t.slice(i, j);
      if (SIGLA.test(w) && dice(w)) {
        const g = document.createRange(); g.setStart(c[0], i); g.setEnd(c[0], j); const q = g.getBoundingClientRect();
        if (ev.clientX >= q.left - 2 && ev.clientX <= q.right + 2 && ev.clientY >= q.top && ev.clientY <= q.bottom) { ve = true; if (sigla !== w) { mostrar(g, dice(w)); sigla = w; } }
      }
    }
    if (!ve && sigla) { sigla = false; ocultar(); }
  }, { passive: true });
  document.addEventListener('motor:mostrado', marcar);
  if (document.readyState === 'complete') marcar(); else addEventListener('load', marcar);
})();

/* ======================= los números que caen en su figura (26 dic; regla del docente: «los números se transforman») =======================
   Motor.numerosCaen(tl, capa, destinos, { en, espera, escala, junto }): los números escritos, en desorden, vuelan cada uno a su marca y la figura
   aparece debajo. capa: un div vacío sobre la figura (.numeros-caen). destinos: [{ texto, el }], con el elemento SVG de cada marca.
   figura: la figure.grupos cuyas marcas se descubren al final (solo se tapan con una clase: su estado no se toca). Con ?estatico, en la lectura y al saltar queda solo la figura. Se llama en el paso en que entra la figura. */
M.numerosCaen = (tl, capa, destinos, { figura = null, en = 0, espera = .9, escala = .45, dura = .7, reparto = 1.3 } = {}) => {
  const tapa = si => figura && figura.classList.toggle('numeros-tapa', si);
  if (M.leyendo || M.instantaneo) { capa.replaceChildren(); tapa(false); return 0; }
  const k = (document.getElementById('lienzo').getBoundingClientRect().width / 1920) || 1, r0 = capa.getBoundingClientRect(), W = r0.width / k, H = r0.height / k, n = destinos.length;
  const cols = Math.max(1, Math.round(Math.sqrt(n * W / H / 1.5))), filas = Math.ceil(n / cols); let q = 11; const az = () => (q = (q * 16807) % 2147483647) / 2147483647;
  const puestos = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(az() * (i + 1)); [puestos[i], puestos[j]] = [puestos[j], puestos[i]]; }
  capa.replaceChildren(...destinos.map(d => { const s = document.createElement('span'); s.textContent = d.texto; return s; }));
  const nums = [...capa.children];
  nums.forEach((s, i) => {
    const p = puestos[i], w = s.offsetWidth, h = s.offsetHeight, m = destinos[i].el.getBoundingClientRect();
    gsap.set(s, { x: (p % cols + .5) * W / cols - w / 2 + (az() - .5) * W / cols * .4, y: (Math.floor(p / cols) + .5) * H / filas - h / 2 + (az() - .5) * H / filas * .4, scale: 1, opacity: 0 });
    tl.to(s, { opacity: 1, duration: .25 }, en + i / n * .4);
    tl.to(s, { x: (m.left + m.width / 2 - r0.left) / k - w / 2, y: (m.top + m.height / 2 - r0.top) / k - h / 2, scale: escala, duration: dura, ease: 'power2.in' }, en + espera + i / n * reparto);
  });
  const fin = en + espera + reparto + dura;
  tapa(true); tl.call(() => tapa(false), null, fin - .02);
  tl.to(nums, { opacity: 0, duration: .3 }, fin); tl.call(() => capa.replaceChildren(), null, fin + .35);
  return fin;
};
})();
