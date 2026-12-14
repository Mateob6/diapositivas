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
    f.dataset.estados = `marca=a:${it.respuestas.a} | marca=b:${it.respuestas.b} | arrastrar=b | arrastrar=no`;
  });
  /* D4, paso 5: el conteo del curso (registro en vivo) lleva las barras; con data-crecer crecen al escribir */
  const M = window.Motor;
  if (!M || !M.registro) return;
  M.registro.escuchar('#likert-registro', d => {
    const fig = d.registro.closest('.diapositiva').querySelector('#likert-barras'), c = fig && M.controlador(fig);
    if (c) c.valores(d.efectivos.n.map(v => v == null ? 0 : v));
  });
})();
