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

  /* D3 (1 dic): el marco encierra las viñetas de H0 (2.1), se desplaza a las de H1 (2.2) y vuelve a H0 con el juicio
     (2.3). La caja se mide con offset* (sin transformaciones), relativa al padre posicionado del marco. */
  const MARGEN = { izq: 18, der: 18, arr: 12, aba: 12 };
  function cajaDe(marco, sel) {
    const ref = marco.offsetParent, els = [...marco.parentNode.querySelectorAll(sel)];
    if (!ref || !els.length) return null;
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    els.forEach(e => {
      let x = 0, y = 0, n = e;
      while (n && n !== ref) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      x1 = Math.min(x1, x); y1 = Math.min(y1, y); x2 = Math.max(x2, x + e.offsetWidth); y2 = Math.max(y2, y + e.offsetHeight);
    });
    return { left: x1 - MARGEN.izq, top: y1 - MARGEN.arr, width: x2 - x1 + MARGEN.izq + MARGEN.der, height: y2 - y1 + MARGEN.arr + MARGEN.aba };
  }
  function marcoA(sec, tl, at, sel, entra) {
    const m = sec.querySelector('#valorp-d3 > .valorp-caja'), c = m && cajaDe(m, sel);
    if (!c) return;
    if (entra) {
      /* «inherit» y no «visible»: así el marco se oculta con su diapositiva (con «visible» se veía en la D4 a la D7) */
      tl.set(m, Object.assign({ visibility: 'inherit' }, c), at);
      tl.fromTo(m, { clipPath: 'inset(0 100% 0 0 round 12px)' }, { clipPath: 'inset(0 0% 0 0 round 12px)', duration: .6, ease: 'power2.out', immediateRender: false }, at);
    } else tl.to(m, Object.assign({ duration: .6, ease: 'power2.inOut' }, c), at);
  }

  /* PDF y celular (23 dic): la D5 queda en r = 0,50 y el texto habla también del área de r = 0,10. Ahí se dibujan las
     dos colas de 0,10 bajo la misma curva, con su cifra (la de DATOS por la misma cuenta del motor). */
  function colasDe010(sec) {
    const svg = sec.querySelector('#valorp-azar svg'), linea = svg && svg.querySelector('.k-h0 path.linea');
    if (!linea || svg.querySelector('.colas-010')) return;
    const n = t => parseFloat(t.replace('−', '-').replace(',', '.')), eje = [...svg.querySelectorAll('text')].filter(t => /^[−-]?0[,.]\d$/.test(t.textContent.trim()));
    const de = v => { const t = eje.find(e => Math.abs(n(e.textContent.trim()) - v) < 1e-6), b = t && t.getBBox(); return b && b.x + b.width / 2; };
    const a = de(.2), b = de(.4); if (a == null || b == null) return;
    const x = v => a + (v - .2) * (b - a) / .2, L = linea.getTotalLength(), P = [];
    for (let i = 0; i <= 600; i++) P.push(linea.getPointAtLength(L * i / 600));
    const base = Math.max(...P.map(p => p.y)), g = M.svg('g', { class: 'colas-010' });
    [P.filter(p => p.x <= x(-.1)), P.filter(p => p.x >= x(.1))].forEach(c => M.svg('path', { d: `M${c[0].x} ${base} ` + c.map(p => `L${p.x} ${p.y}`).join(' ') + ` L${c[c.length - 1].x} ${base} Z` }, g));
    [['r', ' = ' + M.fmt(.1, 2)], ['p', ' = ' + M.fmt(.18, 2)]].forEach(([s, v], i) => {
      const t = M.svg('text', { x: x(-.27), y: base - 62 + i * 40, style: 'text-anchor: end' }, g), e = M.svg('tspan', { 'font-style': 'italic' }, t);
      e.textContent = s; t.appendChild(document.createTextNode(v));
    });
    linea.closest('svg').insertBefore(g, linea.closest('svg').firstChild);
  }

  M.secuencia('valorp', {
    reiniciar(sec) {
      const m = sec.querySelector('#valorp-d3 > .valorp-caja');
      if (m) gsap.set(m, { visibility: 'hidden', clipPath: 'none', left: 0, top: 0, width: 0, height: 0 });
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
      },
      '4.3': sec => { if (M.lectura) colasDe010(sec); },
      '2.1': (sec, tl, at = 0) => marcoA(sec, tl, at + .2, '.valorp-h0', true),
      '2.2': (sec, tl, at = 0) => marcoA(sec, tl, at, '.valorp-h1', false),
      '2.3': (sec, tl, at = 0) => marcoA(sec, tl, at, '.valorp-h0', false)
    }
  });
})();
