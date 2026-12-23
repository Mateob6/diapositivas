/* S6-cierre (D26 a D29 de la web) · lo que no es declarativo.
   El diagrama del quiz va en renglones (figure.arbol, data-bandejas-en="renglones"), donde todas las bandejas miden lo mismo. Aquí
   cada una mide según lo que cae en ella (data-renglones, en el orden de las hojas), y las cajas y las ramas se corren con ella.
   El alto total es el que dibujó el motor, así que la escala y la letra no cambian. Las bandejas del quiz son fijas, así que basta con
   ponerlo una vez: los atributos que el motor vuelve a escribir al reconstruir pasan por la misma cuenta. */
(() => {
  const M = window.Motor;
  if (!M || !M.momentosDe) return;
  /* la escalera baja en la D29, para dejar arriba el diagrama; cambia sin verse, porque en la D28 el escenario está oculto */
  const ESC = { 1: { top: 128 }, 4: { top: 236 } };
  const poner = sec => { const e = sec.querySelector('#cierre-escalera'); if (e) window.gsap.set(e, ESC[1]); };
  M.secuencia('cierre', {
    preparar: poner,
    reiniciar: poner,
    momentos: { '4.0': (sec, tl, at) => { const e = sec.querySelector('#cierre-escalera'); if (e) tl.fromTo(e, { ...ESC[1] }, { ...ESC[4], duration: .01, immediateRender: false }, at); } }
  });

  M.momentosDe('figure.arbol[data-renglones]', fig => {
    const svg = fig.querySelector('svg.d-arbol.en-renglones');
    if (!svg) return null;
    const x = M.controlador(fig);
    if (x && x.reset) x.reset();                    /* el motor escribe las medidas al reconstruir: aquí hacen falta ya */
    const pesos = fig.dataset.renglones.trim().split(/\s+/).map(Number), n = (e, a) => +e.getAttribute(a);
    const bandejas = [...svg.querySelectorAll('.bandejas > .bandeja')].map(g => ({ id: [...g.classList].find(c => c.startsWith('b-')), r: g.querySelector('rect') }))
      .filter(b => n(b.r, 'height') > 0).sort((a, b) => n(a.r, 'y') - n(b.r, 'y'));
    if (bandejas.length !== pesos.length) return null;
    /* el alto que se reparte: cada bandeja, una base (su aire y su caja) y lo demás según sus renglones */
    const alto = n(bandejas[0].r, 'height'), N = pesos.length, caja = n(svg.querySelector('.nodos rect'), 'height'), base = caja * .3;
    const suma = pesos.reduce((a, b) => a + b, 0), libre = alto * N - base * N;
    const altos = pesos.map(p => Math.max(caja, base + libre * p / suma)), sobra = altos.reduce((a, b) => a + b, 0) - alto * N;
    altos[altos.indexOf(Math.max(...altos))] -= sobra;
    const viejas = bandejas.map(b => ({ y: n(b.r, 'y'), h: alto }));
    /* de la altura del motor a la nueva: los tramos entre bandejas se corren y cada bandeja se estira desde su centro */
    let corre = 0;
    const nuevas = viejas.map((v, k) => { const o = { y: v.y + corre, h: altos[k] }; corre += altos[k] - v.h; return o; });
    const f = y => {
      let d = 0;
      for (let k = 0; k < N; k++) {
        const v = viejas[k], w = nuevas[k];
        if (y < v.y - .5) return y + d;
        if (y <= v.y + v.h + .5) return w.y + w.h / 2 + (y - (v.y + v.h / 2));
        d = w.y + w.h - (v.y + v.h);
      }
      return y + d;
    };
    const set = Element.prototype.setAttribute, r1 = v => Math.round(v * 10) / 10;
    const pasa = (e, cuenta) => { e.setAttribute = (a, v) => set.call(e, a, cuenta(a, String(v))); };
    svg.querySelectorAll('.nodos > g').forEach(g => {
      const h = n(g.querySelector('rect'), 'height');
      const c = (a, v) => a !== 'transform' ? v : v.replace(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/, (_, x, y) => `translate(${x} ${r1(f(+y + h / 2) - h / 2)})`);
      const t = g.getAttribute('transform'); pasa(g, c); g.setAttribute('transform', t);
    });
    svg.querySelectorAll('.ramas path').forEach(p => {
      const c = (a, v) => a !== 'd' ? v : v.replace(/^M([-\d.]+) ([-\d.]+)V([-\d.]+)H([-\d.]+)$/, (_, x, y0, y1, x1) => `M${x} ${r1(f(+y0 - caja / 2) + caja / 2)}V${r1(f(+y1))}H${x1}`);
      const d = p.getAttribute('d'); pasa(p, c); p.setAttribute('d', d);
    });
    bandejas.forEach((b, k) => {
      const w = nuevas[k], c = (a, v) => a === 'y' ? r1(w.y) : a === 'height' ? r1(w.h) : v;
      pasa(b.r, c); b.r.setAttribute('y', 0); b.r.setAttribute('height', 0);
      const div = fig.querySelector(`.arbol-capa > .bandeja-caja.${b.id}`);
      if (div) { div.style.setProperty('--y', r1(w.y) + 'px'); div.style.setProperty('--h', r1(w.h) + 'px'); }
    });
    return null;
  });
})();
