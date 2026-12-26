/* 05-graficos.js: los relevos y las guías medidas de D19, D20 y D22, las dos fases de D21 y los deslizadores de D23. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  const fuera = (tl, xs, at = 0) => tl.to(xs, { opacity: 0, duration: .35 }, at);
  const pon = (n, o) => Object.entries(o).forEach(([k, v]) => { n.style[k] = v + 'px'; });
  /* cajas en px de la diapositiva */
  const medidor = el => {
    const caja = el.getBoundingClientRect(), k = caja.width / el.offsetWidth || 1;
    return n => { const r = n.getBoundingClientRect(); return { x: (r.left - caja.left) / k, y: (r.top - caja.top) / k, w: r.width / k, h: r.height / k }; };
  };
  /* x de un valor en una figure.grupos: medidas() da x0 y x1 en unidades del dibujo */
  const escalaX = (fig, de, a) => { const m = M.controlador(fig).medidas(), k = fig.offsetWidth / m.ancho; return v => fig.offsetLeft + (m.x0 + (v - de) / (a - de) * (m.x1 - m.x0)) * k; };

  /* de una variable a dos: el caso, las frases y, en su lugar, el árbol de dos variables */
  const salen = (el, tl, s) => { if (!M.leyendo) tl.to([...el.querySelectorAll(s)], { opacity: 0, duration: .35 }, 0); };
  M.diapositiva('grupos-cruce', {
    entrada(el) { gsap.set([...el.querySelectorAll('.cz-caso-caja, .cz-frases, .cz-linea-caja')], { opacity: 1 }); },
    pasos: { 2: (el, tl) => salen(el, tl, '.cz-caso-caja'), 6: (el, tl) => salen(el, tl, '.cz-frases, .cz-linea-caja') }
  });

  /* ---------- D19 ---------- */
  M.diapositiva('graficos-d19', {
    entrada(el) {
      const fig = $(el, '#graficos-hist'), x = escalaX(fig, 40, 300), arriba = fig.offsetTop;
      pon($(el, '.gr-mitad'), { left: x(80) + 50, top: arriba - 2 });
      pon($(el, '.gr-cola'), { left: x(200), width: x(300) - x(200), top: arriba + 124 });
    },
    pasos: {
      3(el, tl) { fuera(tl, $$(el, '.gr-caso')); },
      5(el, tl) { fuera(tl, $$(el, '.gr-apuesta')); }
    }
  });

  /* ---------- D20 (la guía del control empieza después de «15,69», para no cruzar las cifras): las guías punteadas, «casi iguales» y el recuadro de los más repartidos, con la escala del eje ---------- */
  M.diapositiva('graficos-d20', {
    entrada(el) {
      const fig = $(el, '#graficos-barras'), svg = $(fig, 'svg'), r = medidor(el), t = $$(svg, 'text').filter(n => !n.closest('.barra')), num = v => r(t.find(n => n.textContent.trim() === String(v)));
      const a = num(0), b = num(24), y = v => a.y + a.h / 2 + (b.y - a.y) * v / 24;
      const xs = ['violentos', 'no_violentos', 'control'].map(c => { const q = r($(svg, `[class~="b-${c}"] text.nombre-barra`)); return q.x + q.w / 2; });
      const paso = xs[1] - xs[0], medio = paso * .32, m = D.memoria.publicada, L = xs[0] - medio, R = xs[2] + medio;
      let g = $(el, 'svg.gr-guia');
      if (!g) {
        g = M.svg('svg', { class: 'gr-guia', 'aria-hidden': 'true' });
        M.svg('line', {}, g); M.svg('line', {}, g);
        el.insertBefore(g, $(el, '.gr-iguales'));
      }
      g.setAttribute('viewBox', `${L} ${b.y} ${R - L} ${a.y - b.y}`);
      pon(g, { left: L, top: b.y, width: R - L, height: a.y - b.y });
      [m.no_violentos, m.control].forEach((v, i) => Object.entries({ x1: i ? xs[1] + 74 : L, x2: R, y1: y(v), y2: y(v) }).forEach(([k, z]) => g.children[i].setAttribute(k, z)));
      gsap.set(g, { opacity: 0 });
      /* los nombres de los grupos se ven antes que sus barras: una copia que se va cuando el motor trae los suyos */
      if (!$(svg, 'g.gr-nombres')) {
        const N = M.svg('g', { class: 'gr-nombres', 'aria-hidden': 'true' }), inv = svg.getScreenCTM().inverse();
        $$(svg, 'text.nombre-barra').forEach(t => {
          const c = t.cloneNode(true), m = inv.multiply(t.getScreenCTM()), e = getComputedStyle(t);
          c.setAttribute('transform', `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);
          c.style.cssText = `font: ${e.font}; fill: var(--tinta); text-anchor: ${e.textAnchor}; opacity: 1`;
          N.appendChild(c);
        });
        svg.appendChild(N);
      }
      gsap.set($(svg, 'g.gr-nombres'), { opacity: 1 });
      const ig = $(el, '.gr-iguales'); pon(ig, { left: (xs[0] + xs[1]) / 2 - ig.offsetWidth / 2, top: y(21) - 18 });
      pon($(el, '.gr-reparte'), { left: xs[1] - paso * .47, width: paso * .94, top: y(24.2), height: y(4.8) - y(24.2) });
      const re = $(el, '.gr-repartidos'); pon(re, { left: xs[1] - re.offsetWidth / 2, top: y(24.2) - 44 });
    },
    pasos: {
      3(el, tl) { fuera(tl, $$(el, 'g.gr-nombres'), .3); },
      4(el, tl) { tl.to($$(el, 'svg.gr-guia'), { opacity: 1, duration: .5 }, 0); },
      5(el, tl) { fuera(tl, $$(el, '.gr-medias, svg.gr-guia')); }
    }
  });

  /* ---------- D21: el histograma se retira y entran las barras; el contador pasa de 3 a 4 ---------- */
  const contador = (el, c3, c4) => { $(el, '#graficos-c3').className = c3; $(el, '#graficos-c4').className = c4; };
  M.diapositiva('graficos-d21', {
    entrada(el) { gsap.set($$(el, '.gr-f1'), { opacity: 1 }); contador(el, 'actual', ''); },
    pasos: { 3(el, tl) { fuera(tl, $$(el, '.gr-f1')); tl.call(() => contador(el, 'vista', 'actual'), null, 0); } }
  });

  /* ---------- D22: una forma a la vez; la flecha sigue la cola; la nota de jamovi releva las viñetas ---------- */
  const foco22 = (el, tl, i) => tl.call(() => ['.gr-tres', '.gr-vin'].forEach(s => $$(el, s).forEach((t, k) => t.classList.toggle('gr-tenue', i >= 0 && k !== i && (s === '.gr-tres' || k < i)))), null, 0);
  /* figura, dominio, de dónde a dónde va la flecha y su altura sobre la recta al salir y al llegar */
  const FLECHAS = [['.gr-t2', 0, 13, 5.3, 12.4, 128, 44], ['.gr-t3', 50, 100, 77, 52, 118, 44]];
  M.diapositiva('graficos-d22', {
    entrada(el) {
      $$(el, '.gr-tenue').forEach(t => t.classList.remove('gr-tenue'));
      gsap.set($$(el, '.gr-vinetas'), { opacity: 1 });
      FLECHAS.forEach(([s, de, a, v0, v1, h0, h1]) => {
        const c = $(el, s), fig = $(c, 'figure'), m = M.controlador(fig).medidas(), k = fig.offsetWidth / m.ancho, x = escalaX(fig, de, a);
        const base = fig.offsetTop + Object.values(m.grupos)[0].recta * k, w = c.offsetWidth, h = c.offsetHeight;
        let g = $(c, 'svg.gr-flecha');
        if (!g) { g = M.svg('svg', { class: 'gr-flecha', 'aria-hidden': 'true' }); M.svg('path', {}, g); c.appendChild(g); }
        const p = [x(v0), base - h0], q = [x(v1), base - h1], ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
        const pt = d => `${q[0] - 24 * Math.cos(ang + d)} ${q[1] - 24 * Math.sin(ang + d)}`;
        g.setAttribute('viewBox', `0 0 ${w} ${h}`); pon(g, { left: 0, top: 0, width: w, height: h });
        g.firstChild.setAttribute('d', `M ${p[0]} ${p[1]} L ${q[0]} ${q[1]} M ${pt(.5)} L ${q[0]} ${q[1]} L ${pt(-.5)}`);
        gsap.set(g, { opacity: 0 });
      });
    },
    pasos: {
      2(el, tl) { foco22(el, tl, 0); },
      3(el, tl) { foco22(el, tl, 1); tl.to($(el, '.gr-t2 svg.gr-flecha'), { opacity: 1, duration: .5 }, .6); },
      4(el, tl) { foco22(el, tl, 2); tl.to($(el, '.gr-t3 svg.gr-flecha'), { opacity: 1, duration: .5 }, .6); },
      5(el, tl) { foco22(el, tl, -1); fuera(tl, $$(el, '.gr-cual')); },
      6(el, tl) { fuera(tl, $$(el, '.gr-vinetas')); }
    }
  });

  /* ---------- D23: la mezcla de las cuatro listas (la fórmula de fuente/datos/datos_web.py), en vivo ---------- */
  const C = D.controles, P = C.parametros, alReves = C.cola.map(v => -v).reverse();
  const mezcla = (a, c) => {
    const otra = c >= 0 ? C.apuntada : C.aplanada, t = Math.abs(c), q = a >= 0 ? C.cola : alReves, w = P.peso * Math.abs(a);
    return C.normal.map((n, i) => 50 - P.corre * a + P.escala * ((1 - w) * ((1 - t) * n + t * otra[i]) + w * q[i]));
  };
  D.graficosForma = mezcla(0, 0);
  const d23 = document.getElementById('graficos-d23'), api = id => M.perilla.de(document.getElementById(id));
  const boton = b => C.escenarios.find(e => e.clave === b.dataset.esc);
  function forma() {
    const A = api('graficos-asimetria'), K = api('graficos-curtosis'), fig = M.controlador(document.getElementById('graficos-vivo'));
    if (!A || !K || !fig) return;
    const a = A.valor, c = K.valor, v = mezcla(a, c), o = [...v].sort((x, y) => x - y), n = o.length;
    fig.valores(v);
    const media = v.reduce((x, y) => x + y, 0) / n, mediana = (o[n / 2 - 1] + o[n / 2]) / 2, lejos = Math.abs(media - mediana) >= C.umbral, r = $(d23, '#graficos-veredicto');
    r.textContent = M.t(lejos ? 'la mediana, y se reportan las dos' : 'la media');
    r.classList.toggle('es-mediana', lejos);
    const libre = [A, K].every(p => p.el.classList.contains('libre'));
    $$(d23, '.gr-botones > button').forEach(b => {
      const e = boton(b), on = e.asimetria === a && e.curtosis === c;
      b.classList.toggle('activo', on); b.setAttribute('aria-pressed', String(on)); b.disabled = !libre;
    });
  }
  addEventListener('motor:perilla', ev => { if (/^graficos-(asimetria|curtosis)$/.test(ev.target.id || '')) forma(); });
  if (d23) $$(d23, '.gr-botones > button').forEach(b => b.addEventListener('click', ev => {
    ev.stopPropagation(); b.blur();
    if (M.leyendo) return;
    const e = boton(b); api('graficos-asimetria').poner(e.asimetria); api('graficos-curtosis').poner(e.curtosis);
  }));
  M.diapositiva('graficos-d23', {
    entrada(el) { gsap.set($$(el, '.gr-casos'), { opacity: 1 }); forma(); },
    pasos: {
      4(el, tl) { fuera(tl, $$(el, '.gr-casos')); },
      6(el, tl) { fuera(tl, $$(el, '.gr-fr1')); tl.call(forma, null, '>'); },
      7(el, tl) { tl.call(forma, null, 0); }
    }
  });
})();
