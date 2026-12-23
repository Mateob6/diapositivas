/* S2-likert: la afirmación y las respuestas de cada ítem salen de DATOS.vapeo (se escriben en la figura antes de que el
   motor la arme). Estados de cada ítem: marca de A (1.2), marca de B (1.3), la marca de B queda libre (1.4) y se fija
   otra vez cuando responde el curso (1.5). */
(() => {
  const V = window.DATOS && window.DATOS.vapeo;
  if (!V) return;
  V.items.forEach((it, i) => {
    const f = document.getElementById('likert-i' + (i + 1));
    if (!f) return;
    f.dataset.nombre = it.nombre;
    f.dataset.categorias = window.DATOS.esquemas.likert.categorias.replace(/\d+ /g, '');   /* el número va dentro de la casilla (data-numeros) */
    f.dataset.estados = `marca=a:${it.respuestas.a} | marca=b:${it.respuestas.b} | arrastrar=b | arrastrar=no`;
  });
  /* D4, paso 5: el conteo del curso (registro en vivo) lleva las barras; con data-crecer crecen al escribir */
  const M = window.Motor;
  /* las guías de las dos frases miden su frase, así sirven también en inglés; cada ítem se apoya arriba en su caja, porque con
     palabras más cortas el dibujo es más bajo y, centrado, se correría de sus guías */
  document.addEventListener('motor:listo', () => {
    /* en el PDF y el celular hay una copia de la secuencia por diapositiva: se miden todas (23 dic) */
    document.querySelectorAll('[id="likert"]').forEach(sec => [1, 2].forEach(i => {
      const svg = sec.querySelector(`#likert-i${i} > svg`), frase = svg && svg.querySelector('.nombre-escala');
      if (!frase) return;
      svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');
      const w = Math.ceil(frase.getComputedTextLength());
      if (!w) return;
      sec.querySelectorAll(`.lk-guias [data-frase="${i}"]`).forEach(g => g.matches('rect') ? g.setAttribute('width', w + 24) : g.setAttribute('x', w + 34));
    }));
  });
  if (!M || !M.registro) return;
  M.registro.escuchar('#likert-registro', d => {
    const fig = d.registro.closest('.diapositiva').querySelector('#likert-barras'), c = fig && M.controlador(fig);
    if (c) c.valores(d.efectivos.n.map(v => v == null ? 0 : v));
  });
})();
