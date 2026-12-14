/* S5-reglas (D20 y D21) · lo que no es declarativo.
   1. Al entrar la segunda viñeta de cada diapositiva, la primera baja al 60 % (en el PDF y el celular queda completa).
   2. El recuadro del candado del dinero (D20.2) se apaga cuando las dos rectas se van. */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !gsap) return;
  const aten = () => (M.lectura || M.leyendo) ? 1 : (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--atenuado')) || .6);
  const primera = (sec, d) => sec.querySelector(`#reglas-${d} .rg-primera`);
  const bajar = d => (sec, tl, at) => { const li = primera(sec, d); if (li) tl.fromTo(li, { opacity: 1 }, { opacity: aten(), duration: .4, immediateRender: false }, at); };
  const apagar = (sec, tl, at) => tl.call(() => sec.querySelectorAll('[data-v-creado]:not(svg.v-capa)').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
  const limpiar = sec => ['d20', 'd21'].forEach(d => { const li = primera(sec, d); if (li) gsap.set(li, { clearProps: 'opacity' }); });
  M.secuencia('reglas', {
    preparar: limpiar,
    reiniciar: limpiar,
    momentos: {
      '1.3': (sec, tl, at) => { bajar('d20')(sec, tl, at); apagar(sec, tl, at); },
      '2.2': bajar('d21')
    }
  });
})();
