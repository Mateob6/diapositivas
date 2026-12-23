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

/* La cadena (figure.cadena) en columna, con class="en-columna" (23 dic, estilo «a los lados»). El motor la dibuja en fila;
   aquí, apenas la construye, cada caja, flecha y texto pasa a su lugar en la columna. Los estados, los pasos y los textos
   siguen siendo del motor. Opciones: data-col-altos (alto de cada caja), data-col-huecos (el espacio de cada flecha),
   data-col-caja (ancho de la caja) y data-col-texto (dónde empieza, a la derecha, lo de «columna=»). */
(() => {
  const M = window.Motor;
  if (!M || !M.momentosDe) return;
  const nums = s => String(s || '').trim().split(/\s+/).map(Number);
  M.momentosDe('figure.cadena.en-columna', fig => {
    const svg = fig.querySelector('svg.d-cadena'); if (!svg) return null;
    const cajas = [...svg.querySelectorAll('.cajas > .caja')], flechas = [...svg.querySelectorAll('.flechas > .flecha')], cols = [...svg.querySelectorAll('.columnas > .columna')];
    const altos = nums(fig.dataset.colAltos), huecos = nums(fig.dataset.colHuecos), ancho = +fig.dataset.colCaja || 360, X = 8, Y = 6;
    const texto = +fig.dataset.colTexto || 0, n = (e, a) => +e.getAttribute(a);
    let y = Y;
    const lugar = cajas.map((g, k) => { const p = { y, h: altos[k] ?? altos[0] }; y += p.h + (huecos[k] ?? 0); return p; });
    cajas.forEach((g, k) => {
      const r = g.querySelector('.marco-caja'), x0 = n(r, 'x'), w0 = n(r, 'width'), y0 = n(r, 'y'), h0 = n(r, 'height'), xr = x0 + (w0 - ancho) / 2;
      r.setAttribute('x', xr); r.setAttribute('width', ancho); r.setAttribute('height', lugar[k].h);
      g.setAttribute('transform', `translate(${X - xr} ${lugar[k].y - y0})`);
      if (cols[k] && texto) cols[k].setAttribute('transform', `translate(${texto - x0} ${lugar[k].y + 24 - (y0 + h0 + 26 + 21.5)})`);   /* el primer renglón, a 24 px de lo alto de la caja */
    });
    flechas.forEach((g, k) => {
      const a = lugar[k].y + lugar[k].h + 7, b = lugar[k + 1].y - 7, x = X + 44, m = (a + b) / 2, rot = g.querySelector('.rotulo-flecha'), v = g.querySelector('text.verbo');
      const linea = g.querySelector('.linea-flecha'), [, x0, yc] = linea.getAttribute('d').match(/M([\d.]+) ([\d.]+)/).map(Number), x1 = +linea.getAttribute('d').match(/H([\d.]+)/)[1] + 14;
      linea.setAttribute('d', `M${x} ${a}V${b - 14}`);
      g.querySelector('.punta').setAttribute('d', `M${x} ${b}L${x - 10} ${b - 20}L${x + 10} ${b - 20}Z`);
      const dos = fig.dataset.colRotulo === String(k + 1);      /* bajo este verbo va su rótulo: el verbo sube medio renglón */
      if (v) { v.setAttribute('x', x + 26); v.setAttribute('y', m - (dos ? 20 : 0)); }
      /* el motor escribe el rótulo en (centro de la flecha, yc + 14 + medio renglón) */
      if (rot) rot.setAttribute('transform', `translate(${x + 26 - (x0 + x1) / 2} ${m + 20 - (yc + 14 + 21.5)})`);
    });
    svg.setAttribute('viewBox', `0 0 ${+fig.dataset.colAncho || ancho + 2 * X} ${+fig.dataset.colAlto || 895}`);
    return null;
  });
})();
