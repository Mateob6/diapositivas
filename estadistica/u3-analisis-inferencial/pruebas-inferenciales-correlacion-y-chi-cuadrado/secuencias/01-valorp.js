/* 01-valorp.js: lo que no es declarativo de S1-valorp.
   1.0  los 180 puntos de la nube real reciben su turno en la cascada (un retardo fijo por punto; el CSS los muestra en 1.1).
   1.3  ESCALAR: la cifra de r cuenta de 0 a su valor (DATOS.deportes) mientras la recta se dibuja.
   D5   GAP-local (el de 03-fuerza.js): la barra de r elige la columna de la nube simulada (DATOS.nubesim, una columna de
        Y por cada r); entre dos columnas vecinas los puntos se interpolan. La curva del azar escucha la misma barra
        (marca=perilla, en el motor). El estado es función del valor de la barra. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !M.secuencia || !window.gsap) return;
  const rReal = () => {
    const c = window.DATOS && window.DATOS.deportes && window.DATOS.deportes.correlaciones;
    return c && c.horas_autoconfianza ? c.horas_autoconfianza.r : 0;
  };
  const estados = new WeakMap();                                 // section.secuencia (o su copia de lectura) → estado
  const clave = k => (k < 0 ? 'n' : 'p') + String(Math.abs(k)).padStart(3, '0');
  /* el progreso que deja la transición de la nube (power2.inOut) en la fracción f */
  const inversa = f => (f < .5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2));

  function estadoDe(sec) {
    let s = estados.get(sec);
    if (s) return s;
    const fig = sec.querySelector('#valorp-sim'), ctl = fig && M.controlador(fig);
    if (!ctl) return null;
    s = { fig, ctl, r: 0 };
    estados.set(sec, s);
    ctl.reset();                                                 // la nube todavía no tiene estado: el motor la reinicia después
    /* las dos figuras de la D5, a su tamaño natural: la letra queda en sus 26 a 30 px */
    [fig, sec.querySelector('#valorp-azar')].forEach(f => {
      const svg = f && f.querySelector('svg');
      if (!svg) return;
      const vb = svg.viewBox.baseVal;
      f.style.width = vb.width + 'px'; f.style.height = vb.height + 'px';
    });
    const pr = sec.querySelector('#valorp-r');
    if (pr && M.perilla) M.perilla.escuchar(pr, (v, d) => { s.r = d.posicion; nubeEn(s); });
    return s;
  }
  /* la nube simulada en r, al instante: la columna de abajo y, si r cae entre dos, la parte que falta hacia la de arriba */
  function nubeEn(s) {
    const c = Math.max(0, Math.min(100, s.r * 100)), lo = Math.min(99, Math.floor(c + 1e-9)), f = c - lo;
    let t = gsap.timeline({ paused: true });
    s.ctl.par('x', clave(f > .999 ? lo + 1 : lo), t, 0);
    t.progress(1); t.kill();
    if (f > .001 && f <= .999) {
      t = gsap.timeline({ paused: true });
      s.ctl.par('x', clave(lo + 1), t, 0);
      t.progress(inversa(f)); t.kill();
    }
  }

  M.secuencia('valorp', {
    reiniciar(sec) {
      const s = estadoDe(sec);
      if (!s) return;
      s.r = 0; nubeEn(s);
    },
    momentos: {
      '1.0': sec => {
        sec.querySelectorAll('#valorp-nube circle.punto').forEach((p, k) => { p.style.transitionDelay = (k * 2) + 'ms'; });
      },
      '1.3': (sec, tl, at = 0) => {
        const t = sec.querySelector('#valorp-nube text.valor-r > tspan:nth-of-type(2)');
        if (!t) return;
        const o = { v: 0 }, r = rReal();
        tl.fromTo(o, { v: 0 }, { v: r, duration: .9, ease: 'power2.out', immediateRender: false,
          onUpdate: () => { t.textContent = ' = ' + M.fmt(o.v, 2); } }, at + .3);
      }
    }
  });
})();
