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
/* 23 dic (estilo «a los lados»): una igualdad no se parte entre dos renglones («r =» | «0,50»). Los espacios alrededor de = < > ≥ ≤ ≠
   antes de un número pasan a ser de no separación. Se hace aquí, después de la traducción, para que las claves del inglés no cambien. */
(() => {
  const M = window.Motor;
  if (!M || !M.componente) return;
  M.componente('.diapositiva :is(li, p, td), .escenario :is(.cg-lista li, .cg-parrafo p)', el => {
    if (el.closest('svg')) return null;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, t = n.textContent.replace(/ ?([=<>≥≤≠]) (?=[−-]?\d)/g, m => m.replace(/ /g, '\u00a0'));
      if (t !== n.textContent) n.textContent = t;
    }
    return null;
  });
})();
