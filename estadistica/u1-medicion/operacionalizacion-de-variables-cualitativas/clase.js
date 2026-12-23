/* clase.js: lo propio de esta clase (figuras, simulaciones, actividades interactivas).
   Va después del motor. Cada diapositiva con código propio se registra por su id:

   Motor.diapositiva('id-de-la-section', {
     preparar(el) { },                // una vez, al cargar: construir el SVG
     entrada(el, tl) { },             // se suma a la entrada automática
     pasos: [ (el, tl) => { } ]       // pasos propios (o { 3: fn } para sumarse al paso 3)
   });

   Utilidades: Motor.anim (sube, aparece, dibujar, contar…), Motor.svg, Motor.flecha, Motor.fmt, Motor.color.
   Los datos van en datos/*.js (window.DATOS = …), porque fetch no funciona al abrir el archivo desde el disco.
   Si algo de aquí sirve para otras clases, se sube al motor central (diapositivas-web/motor/). */

/* ═════════ Burbujas al pasar el puntero (tanda A de la puerta 3, 12 dic; pieza local, primera vez) ═════════
   Información complementaria, que no sale en el PDF ni en el celular (excepción del docente al «sin hover»):
   · cada tarjeta que cayó en su bandeja del árbol (D11, D16, D22 y D24) lleva su clasificación, su razón y sus
     categorías u opciones, de DATOS.tarjetas (las tarjetas las arma el motor: el atributo se pone aquí);
   · cada encabezado de la ficha (figure.tabla-esquema, D8, D13, D19 y D25) dice qué va en esa columna o campo.
   El motor solo arma la burbuja en SVG (interaccion.js); en HTML su burbuja de CSS (::after) se recorta dentro de la
   capa escalada del árbol y no se parte en renglones, así que aquí se usa la misma burbuja .m-burbuja del motor. */
(() => {
  const M = window.Motor, D = window.DATOS || {};
  if (!M) return;
  const T = s => (M.t ? M.t(s) : s);
  const q = new URLSearchParams(location.search);
  const sinBurbuja = () => q.has('estatico') || q.has('prueba') || q.has('imprimir') || M.leyendo ||
    document.body.classList.contains('desplazar') || document.body.classList.contains('imprimir');

  /* tarjetero → las tarjetas de DATOS (lista o { lista, va, razon } con lo común) */
  const TARJETEROS = ['cualicuanti-ej', 'nominal-ej', 'ordinal-ej', 'ordinal-quiz'];
  const NOMBRE_VA = { cuali: 'Cualitativa', cuanti: 'Cuantitativa', nominal: 'Nominal', ordinal: 'Ordinal' };
  const ruta = s => String(s || '').replace(/^DATOS\./, '').split('.').reduce((o, k) => (o == null ? o : o[k]), D);
  const textoTarjeta = (d, comun) => {
    const va = d.va ?? comun.va, razon = d.razon ?? comun.razon;
    const punto = s => /[.…?!»)]$/.test(s) ? s : s + '.';
    const partes = [];
    if (va && NOMBRE_VA[va]) partes.push(T(NOMBRE_VA[va]) + '.');
    if (razon) partes.push(punto(T(razon)));
    if (d.registro) partes.push(punto(T('Se registra') + ': ' + T(d.registro)));
    else if (d.categorias) partes.push(punto(T('Categorías') + ': ' + T(d.categorias)));
    else if (d.opciones) partes.push(punto(T('Opciones') + ': ' + T(d.opciones)));
    return partes.join(' ');
  };
  /* la ficha: qué va en cada columna o campo (por su clave en DATOS.esquemas.ficha) */
  const FICHA = {
    concepto: 'El concepto psicológico que se quiere estudiar.',
    conceptual: 'Qué es el concepto, según la teoría: sus atributos y cómo se comporta.',
    pregunta: 'Lo que se le pregunta u observa a cada persona.',
    opciones: 'Las categorías entre las que se elige: exhaustivas, excluyentes y de un solo criterio.',
    tipo: 'Cualitativa o cuantitativa.',
    escala: 'Si es cualitativa, nominal u ordinal.'
  };

  function marcar() {
    TARJETEROS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const datos = ruta(el.dataset.tarjetas);
      if (!datos) return;
      const lista = Array.isArray(datos) ? datos : (datos.lista || []), comun = Array.isArray(datos) ? {} : datos;
      const porTitulo = new Map(lista.map(d => [T(d.titulo ?? d.variable ?? d.pregunta ?? '').trim(), d]));
      const arbol = el.dataset.arbol && document.querySelector(el.dataset.arbol);
      if (!arbol) return;
      arbol.querySelectorAll('.tarjeta-chica').forEach(chip => {
        const t = chip.querySelector('.t-titulo'), d = t && porTitulo.get(t.textContent.trim());
        if (d && !chip.hasAttribute('data-explica')) chip.setAttribute('data-explica', textoTarjeta(d, comun));
      });
    });
    document.querySelectorAll('figure.tabla-esquema').forEach(fig => {
      Object.entries(FICHA).forEach(([k, txt]) => fig.querySelectorAll(`th.c-${k}, .te-campo.b-${k}`).forEach(e => {
        if (!e.hasAttribute('data-explica')) e.setAttribute('data-explica', T(txt));
      }));
    });
  }

  /* la burbuja: la misma .m-burbuja del motor (interaccion.css), encima del elemento y con la letra escalada al lienzo */
  let b = null;
  const SEL = '.tarjeta-chica[data-explica], figure.tabla-esquema [data-explica]';
  const ocultar = () => { if (b) b.hidden = true; };
  function mostrar(el) {
    if (sinBurbuja()) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity < .1) return;
    const lienzo = document.getElementById('lienzo');
    if (!b) { b = document.createElement('div'); b.className = 'm-burbuja'; b.setAttribute('role', 'tooltip'); document.body.append(b); }
    const e = lienzo ? lienzo.getBoundingClientRect().width / 1920 || 1 : 1, r = el.getBoundingClientRect();
    b.textContent = el.getAttribute('data-explica');
    b.style.fontSize = (26 * e) + 'px';
    b.style.maxWidth = (560 * e) + 'px';
    b.hidden = false;
    const w = b.offsetWidth, h = b.offsetHeight, m = 8;
    let x = r.left + r.width / 2 - w / 2, y = r.top - h - 12 * e;
    if (y < m) y = r.bottom + 12 * e;
    x = Math.min(Math.max(x, m), innerWidth - w - m);
    b.style.left = x + 'px'; b.style.top = y + 'px';
  }
  document.addEventListener('pointerover', ev => { const el = ev.target.closest && ev.target.closest(SEL); if (el) mostrar(el); });
  document.addEventListener('pointerout', ev => { const el = ev.target.closest && ev.target.closest(SEL); if (el && !el.contains(ev.relatedTarget)) ocultar(); });
  document.addEventListener('keydown', ocultar);
  document.addEventListener('motor:mostrado', ocultar);
  document.addEventListener('motor:cambio', () => { ocultar(); marcar(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', marcar); else marcar();
})();

/* ═════════ La Ruta (figure.cadena) en columna, con class="en-columna" (23 dic, estilo «a los lados»; de la Clase 2) ═════════
   El motor la dibuja en fila; aquí, apenas la construye, cada caja y cada flecha pasan a su lugar en la columna. Los estados,
   los pasos y los textos siguen siendo del motor. Opciones: data-col-altos (alto de cada caja), data-col-huecos (el espacio de
   cada flecha) y data-col-caja (ancho de la caja). */
(() => {
  const M = window.Motor;
  if (!M || !M.momentosDe) return;
  const nums = s => String(s || '').trim().split(/\s+/).map(Number);
  M.momentosDe('figure.cadena.en-columna', fig => {
    const svg = fig.querySelector('svg.d-cadena'); if (!svg) return null;
    const cajas = [...svg.querySelectorAll('.cajas > .caja')], flechas = [...svg.querySelectorAll('.flechas > .flecha')];
    const altos = nums(fig.dataset.colAltos), huecos = nums(fig.dataset.colHuecos), ancho = +fig.dataset.colCaja || 430, X = 8, Y = 6;
    const n = (e, a) => +e.getAttribute(a);
    let y = Y;
    const lugar = cajas.map((g, k) => { const p = { y, h: altos[k] ?? altos[0] }; y += p.h + (huecos[k] ?? huecos[0] ?? 0); return p; });
    cajas.forEach((g, k) => {
      const r = g.querySelector('.marco-caja'), xr = n(r, 'x') + (n(r, 'width') - ancho) / 2;
      r.setAttribute('x', xr); r.setAttribute('width', ancho); r.setAttribute('height', lugar[k].h);
      g.setAttribute('transform', `translate(${X - xr} ${lugar[k].y - n(r, 'y')})`);
      /* el nombre y lo del caso suben un poco: en columna la caja es más baja */
      const t = g.querySelector('text.nombre-caja'); if (t) t.setAttribute('y', n(t, 'y') - 9);
      g.querySelector('.rotulo-caja').setAttribute('transform', 'translate(0 -16)');
    });
    flechas.forEach((g, k) => {
      const a = lugar[k].y + lugar[k].h + 5, b = lugar[k + 1].y - 5, x = X + ancho / 2;
      g.querySelector('.linea-flecha').setAttribute('d', `M${x} ${a}V${b - 12}`);
      g.querySelector('.punta').setAttribute('d', `M${x} ${b}L${x - 10} ${b - 17}L${x + 10} ${b - 17}Z`);
    });
    svg.setAttribute('viewBox', `0 0 ${ancho + 2 * X} ${+fig.dataset.colAlto || 866}`);
    return null;
  });
})();
