/* 02-casoguia.js — S2-casoguia (D5 a D13). Lo que no es declarativo:
   · GAP-local de la D6: la perilla es el punto de la recta (data-arrastrar="sim"). Se escucha su valor p y con
     DATOS.simstudent (p → diferencia → t) el grupo experimental se corre (Motor.controlador(fig).desplazar('E', d − 6,40))
     y la frase viva escribe la diferencia, t y p. Solo manda entre 2.0 y 3.0 (s.activa): el estado sigue siendo función
     de (diapositiva, paso).
   · las medidas de GruposR (variables CSS del escenario) con que 02-casoguia.css coloca las notas y las cotas;
   · 8.1 a 8.6: la línea que une cada elemento de la lista con su tramo del párrafo (una a la vez).
   Valores absolutos; sin globales ni temporizadores. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const D = window.DATOS || {}, S = D.simstudent || {}, REAL = S.real || { diferencia: 6.4, t: 3.5, p: 0.000914 };
  const RES = ((D.tratamiento || {}).resumen || {}).rendimiento || {};

  /* la tabla de la simulación, de p alto a p bajo, con el caso guía en su lugar (su fila es la última de DATOS) */
  const filas = (() => {
    const t = (S.tabla || []).map(r => ({ p: r[0], d: r[1], t: r[2] }));
    const real = { p: REAL.p, d: REAL.diferencia, t: REAL.t };
    if (!t.length) return [{ p: .5, d: 1.243, t: .679 }, real];
    t.pop();
    const i = t.findIndex(f => f.p < real.p);
    t.splice(i < 0 ? t.length : i, 0, real);
    return t;
  })();
  /* la fila de un valor p: la del caso guía si es su p; si no, entre las dos vecinas (en log p, donde d es casi recta) */
  const filaDe = p => {
    if (Math.abs(p - REAL.p) < 2e-6) return { p: REAL.p, d: REAL.diferencia, t: REAL.t };
    const n = filas.length - 1;
    if (p >= filas[0].p) return filas[0];
    if (p <= filas[n].p) return filas[n];
    let i = 0;
    while (i < n - 1 && filas[i + 1].p > p) i++;
    const a = filas[i], b = filas[i + 1], f = (Math.log(a.p) - Math.log(p)) / (Math.log(a.p) - Math.log(b.p));
    return { p, d: a.d + (b.d - a.d) * f, t: a.t + (b.t - a.t) * f };
  };
  const P0 = .5, DES0 = filaDe(P0).d - REAL.diferencia;      // el corrimiento con que entra la figura (data-desplazar)
  const estados = new WeakMap();                             // section.secuencia (o su copia de lectura) → estado

  function estadoDe(sec) {
    let s = estados.get(sec);
    if (!s) {
      s = { sec, esc: sec.querySelector('.escenario'), fig: sec.querySelector('#casoguia-grupos'), recta: sec.querySelector('#casoguia-recta'),
        dif: sec.querySelector('.cg-dif'), t: sec.querySelector('.cg-t'), p: sec.querySelector('.cg-p'),
        lineas: [...sec.querySelectorAll('.cg-linea')], pv: P0, activa: false, des: DES0, medido: false, oye: false };
      estados.set(sec, s);
    }
    if (!s.oye && s.recta) {
      const r = M.controlador(s.recta);
      if (r && r.escuchar) { s.oye = true; r.escuchar((v, d) => { s.pv = d && Number.isFinite(d.posicion) ? d.posicion : v; pintar(s); }); }
    }
    medir(s);
    return s;
  }

  /* las medidas de GruposR, en unidades de su SVG (a su tamaño natural son px del escenario) */
  function medir(s) {
    if (s.medido || !s.fig || !s.esc) return;
    const svg = s.fig.querySelector('svg.d-grupos'), eje = svg && svg.querySelector('line.eje');
    if (!eje || !svg.viewBox.baseVal.width) return;
    const vb = svg.viewBox.baseVal, x0 = +eje.getAttribute('x1'), aw = +eje.getAttribute('x2') - x0, st = s.esc.style;
    const X = v => x0 + (v - 50) / 40 * aw;
    st.setProperty('--gw', vb.width + 'px'); st.setProperty('--gh', vb.height + 'px'); st.setProperty('--gx0', x0 + 'px');
    [['e', RES.E], ['c', RES.C]].forEach(([k, g]) => {
      if (!g || !g.bigotes) return;
      st.setProperty(`--cg-${k}0`, X(g.bigotes[0]).toFixed(1) + 'px'); st.setProperty(`--cg-${k}1`, X(g.bigotes[1]).toFixed(1) + 'px');
    });
    s.medido = true;
  }

  /* la frase viva, al instante */
  function escribir(s, f) {
    if (s.dif) s.dif.textContent = M.fmt(f.d, 2);
    if (s.t) s.t.textContent = M.fmt(f.t, 2);
    if (s.p) s.p.textContent = (f.p < .001 ? '< ' + M.fmt(.001, 3) : '= ' + M.fmt(f.p, 3));
  }
  /* el punto de la recta lleva la figura cuadro a cuadro: el experimental y la frase */
  function pintar(s) {
    const f = filaDe(s.pv);
    escribir(s, f);
    if (!s.activa) return;
    const des = Math.abs(f.d - REAL.diferencia) < 1e-9 ? 0 : f.d - REAL.diferencia;
    const g = s.fig && M.controlador(s.fig);
    if (g && g.estado && g.estado() && Math.abs(des - s.des) > 1e-9) { g.desplazar('E', des); s.des = des; }
  }

  /* D13: la línea del elemento k de la lista al renglón donde empieza su tramo (hasta el borde del párrafo) */
  function trazar(s, k) {
    const g = s.lineas[k - 1], svg = g && g.ownerSVGElement;
    const li = s.sec.querySelector(`.cg-lista > li:nth-child(${k})`), sp = s.sec.querySelector('.cg-t' + k), caja = s.sec.querySelector('.cg-parrafo');
    if (!g || !li || !sp || !caja) return;
    const R = svg.getBoundingClientRect(), e = R.width / 1640;
    if (!(e > 0)) return;
    const a = li.getBoundingClientRect(), b = sp.getClientRects()[0] || sp.getBoundingClientRect(), c = caja.getBoundingClientRect();
    const r1 = n => Math.round(n * 10) / 10;
    const x1 = r1((a.right - R.left) / e + 10), y1 = r1((a.top + a.height / 2 - R.top) / e);
    const x2 = r1((c.left - R.left) / e - 12), y2 = r1((b.top + b.height / 2 - R.top) / e), m = r1((x1 + x2) / 2);
    g.querySelector('path').setAttribute('d', `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`);
    const p = g.querySelector('circle');
    p.setAttribute('cx', x2); p.setAttribute('cy', y2);
  }
  const unir = k => (sec, tl, at = 0) => {
    const s = estadoDe(sec);
    trazar(s, k);
    if (k > 1 && s.lineas[k - 2]) tl.fromTo(s.lineas[k - 2], { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
    if (s.lineas[k - 1]) tl.fromTo(s.lineas[k - 1], { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.out', immediateRender: false }, at + .15);
  };

  M.secuencia('casoguia', {
    reiniciar(sec) {
      const s = estadoDe(sec);
      s.activa = false; s.des = DES0;
      escribir(s, filaDe(s.pv));
      if (s.lineas.length) gsap.set(s.lineas, { opacity: 0 });
      /* lo que escriben los momentos vuelve a su partida: las líneas del reporte */
      s.lineas.forEach(g => { g.querySelector('path').setAttribute('d', 'M0 0'); const c = g.querySelector('circle'); c.setAttribute('cx', 0); c.setAttribute('cy', 0); });
    },
    momentos: {
      '2.0': (sec, tl, at = 0) => { const s = estadoDe(sec); tl.call(() => { s.activa = true; pintar(s); }, null, at); },
      '3.0': (sec, tl, at = 0) => { const s = estadoDe(sec); tl.call(() => { s.activa = false; }, null, at); },
      '8.1': unir(1), '8.2': unir(2), '8.3': unir(3), '8.4': unir(4), '8.5': unir(5),
      '8.6': (sec, tl, at = 0) => {
        const s = estadoDe(sec);
        if (s.lineas[4]) tl.fromTo(s.lineas[4], { opacity: 1 }, { opacity: 0, duration: .3, ease: 'power1.out', immediateRender: false }, at);
      }
    }
  });
})();
