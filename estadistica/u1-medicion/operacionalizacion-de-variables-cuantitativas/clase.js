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

/* ═════════ La Ruta (figure.cadena) en columna, con class="en-columna" (23 dic, estilo «a los lados»; de la Clase 2) ═════════
   El motor la dibuja en fila; aquí, apenas la construye, cada caja y cada flecha pasan a su lugar en la columna. Los estados,
   los pasos y los textos siguen siendo del motor. Opciones: data-col-altos (alto de cada caja), data-col-huecos (el espacio de
   cada flecha) y data-col-caja (ancho de la caja). Con data-col-texto (dónde empieza, en x) lo que va «bajo la caja» (columna=)
   queda a su derecha, y data-col-renglones dice cuántos renglones ocupa, para centrarlo con la caja (D3). */
(() => {
  const M = window.Motor;
  if (!M || !M.momentosDe) return;
  const nums = s => String(s || '').trim().split(/\s+/).map(Number);
  M.momentosDe('figure.cadena.en-columna', fig => {
    const svg = fig.querySelector('svg.d-cadena'); if (!svg) return null;
    const cajas = [...svg.querySelectorAll('.cajas > .caja')], flechas = [...svg.querySelectorAll('.flechas > .flecha')];
    const altos = nums(fig.dataset.colAltos), huecos = nums(fig.dataset.colHuecos), ancho = +fig.dataset.colCaja || 430, X = 8, Y = 6;
    const n = (e, a) => +e.getAttribute(a);
    const ALTO0 = n(cajas[0].querySelector('.marco-caja'), 'height'), X0 = cajas.map(g => n(g.querySelector('.marco-caja'), 'x'));   /* las del motor, antes de moverlas */
    let y = Y;
    const lugar = cajas.map((g, k) => { const p = { y, h: altos[k] ?? altos[0] }; y += p.h + (huecos[k] ?? huecos[0] ?? 0); return p; });
    cajas.forEach((g, k) => {
      const r = g.querySelector('.marco-caja'), xr = n(r, 'x') + (n(r, 'width') - ancho) / 2;
      r.setAttribute('x', xr); r.setAttribute('width', ancho); r.setAttribute('height', lugar[k].h);
      g.setAttribute('transform', `translate(${X - xr} ${lugar[k].y - n(r, 'y')})`);
      /* el nombre y lo del caso suben un poco: en columna la caja es más baja */
      const t = g.querySelector('text.nombre-caja'); if (t) t.setAttribute('y', fig.dataset.colTexto ? n(r, 'y') + lugar[k].h / 2 : n(t, 'y') - 9);
      g.querySelector('.rotulo-caja').setAttribute('transform', 'translate(0 -16)');
    });
    /* lo de cada caja (columna=), a su derecha y centrado con ella */
    if (fig.dataset.colTexto) {
      const xT = +fig.dataset.colTexto, ren = nums(fig.dataset.colRenglones), L = +fig.dataset.letra || 28, LH = Math.round(L * 1.25);
      const m0 = cajas[0].querySelector('.marco-caja'), yCol = n(m0, 'y') + ALTO0 + 26 + LH / 2;
      [...svg.querySelectorAll('.columnas > .columna')].forEach((g, k) => {
        const yc = lugar[k].y + lugar[k].h / 2;
        g.setAttribute('transform', `translate(${xT - X0[k]} ${yc - ((ren[k] || 1) - 1) * LH / 2 - yCol})`);
      });
    }
    flechas.forEach((g, k) => {
      const a = lugar[k].y + lugar[k].h + 5, b = lugar[k + 1].y - 5, x = X + ancho / 2;
      g.querySelector('.linea-flecha').setAttribute('d', `M${x} ${a}V${b - 12}`);
      g.querySelector('.punta').setAttribute('d', `M${x} ${b}L${x - 10} ${b - 17}L${x + 10} ${b - 17}Z`);
    });
    svg.setAttribute('viewBox', `0 0 ${+fig.dataset.colAncho || ancho + 2 * X} ${+fig.dataset.colAlto || 866}`);
    return null;
  });
})();
