/* 01-apertura.js: D2. El recuadro «¿diferencia real o azar?» (lo dibuja CONTENER en el paso 2) se retira cuando el
   selector pasa a cajas (paso 3). Al retroceder, el motor lo vuelve a dibujar desde el paso 2. */
(() => {
  const M = window.Motor;
  if (!M) return;
  M.diapositiva('apertura-d2', {
    pasos: {
      3: (el, tl) => {
        const recintos = [...el.querySelectorAll('[data-v-creado]')];
        if (recintos.length) tl.fromTo(recintos, { opacity: 1 }, { opacity: 0, duration: .3 }, 0);
      }
    }
  });
})();
