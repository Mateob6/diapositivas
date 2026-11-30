/* 04-causalidad.js: D14. Alinea el eje de años de las dos series y pone las guías punteadas en los años en que las
   dos cambian de dirección a la vez (se eligen con los datos de DATOS.espuria). */
(() => {
  const M = window.Motor;
  if (!M) return;
  const ID = 'causalidad-espuria';
  let guias = [];

  /* los años (posición desde 0) en que las dos series cambian de dirección juntas y en el mismo sentido */
  const giros = (a, b) => {
    const out = [];
    for (let i = 1; i < a.length - 1; i++) {
      const ga = Math.sign(a[i] - a[i - 1]) * Math.sign(a[i + 1] - a[i]), gb = Math.sign(b[i] - b[i - 1]) * Math.sign(b[i + 1] - b[i]);
      if (ga < 0 && gb < 0 && Math.sign(a[i] - a[i - 1]) === Math.sign(b[i] - b[i - 1])) out.push(i);
    }
    return out;
  };

  M.diapositiva(ID, {
    preparar(el) {
      const E = (window.DATOS || {}).espuria;
      const figs = ['#causalidad-queso', '#causalidad-sabanas'].map(s => el.querySelector(s));
      if (!E || figs.some(f => !f || !f.querySelector('svg'))) return;
      /* el mismo eje de años: se corre a la derecha la serie cuyo eje y queda más a la izquierda */
      const ejes = figs.map(f => { const l = f.querySelectorAll('line.eje')[1]; return l ? +l.getAttribute('x1') : 0; });
      const maxE = Math.max(...ejes);
      figs.forEach((f, k) => { f.querySelector('svg').style.marginLeft = (maxE - ejes[k]) + 'px'; });
      guias = [];
      giros(E.queso, E.sabanas).slice(0, 3).forEach(i => figs.forEach(f => {
        /* las marcas del eje x se crean primero y en el orden de los años: su x es la del año */
        const m = f.querySelectorAll('line.marca-eje')[i], ejeY = f.querySelectorAll('line.eje')[1];
        if (!m || !ejeY) return;
        const x = m.getAttribute('x1');
        guias.push(M.svg('line', { class: 'causalidad-guia', x1: x, x2: x, y1: ejeY.getAttribute('y1'), y2: ejeY.getAttribute('y2'), opacity: 0 }, f.querySelector('.d-raiz')));
      }));
    },
    entrada(el, tl) { if (guias.length) tl.set(guias, { opacity: 0 }, 0); },
    pasos: {
      3: (el, tl) => { if (guias.length) tl.fromTo(guias, { opacity: 0 }, { opacity: 1, duration: .5, immediateRender: false }, 0); },
      4: (el, tl) => { if (guias.length) tl.fromTo(guias, { opacity: 1 }, { opacity: .6, duration: .4, immediateRender: false }, 0); }
    }
  });
})();
