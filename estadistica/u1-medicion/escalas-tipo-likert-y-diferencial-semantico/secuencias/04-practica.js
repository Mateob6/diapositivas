/* 04-practica: desde la cosecha del 13 dic todo lo de esta secuencia es del motor. Las guías de mirada de la D8 y la D9
   (data-guia) las ubica el motor al entrar; el recuadro de la bandeja «Ninguno de los dos» en el paso 8 es el estado
   recuadro=ninguno de figure.arbol, y el ítem de cada tarjeta es el campo «item» de sus datos (interaccion.js). */
/* El número de cada opción va dentro de su casilla (data-numeros): la palabra, desde los datos, sin repetirlo. */
(() => {
  const E = window.DATOS && window.DATOS.esquemas, f = document.getElementById('practica-ml');
  if (E && f) f.dataset.categorias = E.likert.categorias.replace(/\d+ /g, '');
})();
