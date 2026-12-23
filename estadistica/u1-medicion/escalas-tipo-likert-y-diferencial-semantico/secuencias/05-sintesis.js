/* 05-sintesis: las notas de la D10 se ubican junto a su fila o su columna de la ficha al entrar la diapositiva
   (data-guia="<figura> | <partes>": desde el 13 dic lo hace el motor, interaccion.js). La afirmación del ítem Likert de arriba sale de
   DATOS.vapeo (se escribe antes de que el motor arme la figura, como en 02-likert.js). Pasos 3 y 4: las clases sn-v3 y
   sn-v4 bajan al 60 % los dibujos y, en el 4, también la ficha, para que la frase de cierre quede sola (no en la lectura). */
(() => {
  const V = window.DATOS && window.DATOS.vapeo, lk = document.getElementById('sintesis-lk');
  const item = V && V.items.find(it => it.clave === 'molesta');
  if (lk && item) {
    lk.dataset.nombre = item.nombre;
    lk.dataset.categorias = window.DATOS.esquemas.likert.categorias.replace(/\d+ /g, '');   /* el número va dentro de la casilla (data-numeros) */
  }
  const M = window.Motor;
  if (!M) return;
  const velo = (el, n) => { el.classList.toggle('sn-v3', n === 3 && !M.lectura); el.classList.toggle('sn-v4', n === 4 && !M.lectura); };   /* en la lectura (PDF, celular) nada queda atenuado */
  M.diapositiva('sintesis-d10', {
    entrada(el) { velo(el, 0); },
    pasos: { 3: (el, tl) => tl.call(() => velo(el, 3), null, 0.1), 4: (el, tl) => tl.call(() => velo(el, 4), null, 0.1) }
  });
})();
