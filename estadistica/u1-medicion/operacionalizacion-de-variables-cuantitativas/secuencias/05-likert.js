/* 05-likert (D21): la columna Ordinal baja al 60 % cuando entra la de Intervalo (paso 3) y las dos vuelven al 100 % (paso 4) */
(() => {
  const M = window.Motor;
  M.diapositiva('likert-d21', {
    entrada(el, tl) { tl.set(el.querySelector('.lk-ordinal'), { clearProps: 'opacity' }, 0); },
    pasos: {
      3: (el, tl) => { tl.fromTo(el.querySelector('.lk-ordinal'), { opacity: 1 }, { opacity: 0.6, duration: 0.45, immediateRender: false }, 0); },
      4: (el, tl) => { tl.fromTo(el.querySelector('.lk-ordinal'), { opacity: 0.6 }, { opacity: 1, duration: 0.45, immediateRender: false }, 0); }
    }
  });
})();
