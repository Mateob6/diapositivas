/* 01-apertura (D2): la primera pregunta baja al 60 % en el paso 1 (data-sale) y vuelve al 100 % con el árbol (paso 2) */
(() => {
  const M = window.Motor;
  M.diapositiva('apertura-d2', {
    entrada(el, tl) { tl.set(el.querySelector('.ap-q1'), { clearProps: 'opacity' }, 0); },
    pasos: { 2: (el, tl) => { tl.fromTo(el.querySelector('.ap-q1'), { opacity: 0.6 }, { opacity: 1, duration: 0.45, immediateRender: false }, 0); } }
  });
})();
