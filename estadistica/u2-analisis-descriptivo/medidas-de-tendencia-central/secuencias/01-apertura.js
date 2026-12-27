/* 01-apertura.js: los relevos de D2 y la respuesta de los dos casos de D3. Los estados son clases o valores absolutos, así que ir, volver y
   saltar dan lo mismo. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const $$ = (el, s) => [...el.querySelectorAll(s)];
  const fuera = (tl, xs) => tl.to(xs, { opacity: 0, duration: .35 }, 0);
  M.diapositiva('apertura-d2', {
    entrada(el) { gsap.set($$(el, 'h2, .ap-dos'), { opacity: 1 }); gsap.set($$(el, '.ap-juego'), { autoAlpha: 1 }); },
    pasos: {
      4(el, tl) { if (!M.leyendo) tl.to($$(el, '.ap-juego'), { autoAlpha: 0, duration: .35 }, 0); },   /* la diana le deja su lugar a la lista */
      5(el, tl) { fuera(tl, $$(el, 'h2, .ap-dos')); }
    }
  });

  /* ---------- D3: la respuesta de cada caso. Un punto por persona cae en su valor y dos cuentas crecen con ellos; la línea del
     promedio (principal) ya está puesta. En urgencias los puntos caen al ritmo del reloj: casi todos al comienzo y unos pocos, muy tarde ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const CASOS = {
    parcial: { hasta: 5, marcas: [0, 1, 2, 3, 4, 5], r: 23, media: 3, prom: () => M.t('promedio') + ' ' + M.fmt(3, 1), eje: 'Nota del parcial · datos de ejemplo',
      lleno: v => v >= 3, izq: ['perdieron', false], der: ['aprobaron', true], seg: 2.6 },
    urgencias: { hasta: 16, marcas: [0, 2, 4, 6, 8, 10, 12, 14, 16], r: 6.1, media: 2, prom: () => M.t('promedio: 2 horas'), eje: 'Horas de espera · datos de ejemplo',
      lleno: v => v <= 2, izq: ['esperaron 2 horas o menos', true], der: ['esperaron más de 2 horas', false], seg: 5.5, reloj: true }
  };
  const armar = fig => {
    if (fig._pt) return fig._pt;
    const c = CASOS[fig.dataset.caso], vals = window.DATOS.situaciones[fig.dataset.caso], svg = document.createElementNS(NS, 'svg'), X = v => 30 + v / c.hasta * 820, base = 610;
    svg.setAttribute('viewBox', '0 0 880 700');
    const pon = (t, a, txt) => { const n = document.createElementNS(NS, t); Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v)); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; };
    pon('line', { class: 'pt-linea', x1: 20, x2: 860, y1: base, y2: base });
    c.marcas.forEach(m => pon('text', { class: 'pt-marca', x: X(m), y: base + 38, 'text-anchor': 'middle' }, m));
    pon('text', { class: 'pt-eje', x: 440, y: base + 88, 'text-anchor': 'middle' }, M.t(c.eje));
    const media = pon('line', { class: 'pt-media', x1: X(c.media), x2: X(c.media), y1: 50, y2: base });
    pon('text', { class: 'pt-prom', x: X(c.media) + (c.reloj ? -14 : 0), y: 32, 'text-anchor': c.reloj ? 'start' : 'middle' }, c.prom());
    /* las dos cuentas: a cada lado de la línea o, si la línea queda pegada al borde, una debajo de la otra */
    const cuenta = ([txt, lleno], der) => {
      const xm = X(c.media), a = c.reloj ? { x: 260, y: der ? 290 : 170, 'text-anchor': 'start' } : { x: xm + (der ? 28 : -28), y: 130, 'text-anchor': der ? 'start' : 'end' };
      const n = pon('text', { ...a, class: 'pt-cifra' }, '0'), t = pon('text', { ...a, x: a.x + (c.reloj ? 32 : 0), y: a.y + 40 }, M.t(txt));
      if (c.reloj) pon('circle', { cx: a.x + 12, cy: a.y + 30, r: 9, class: lleno ? 'si' : '' });
      return { n, t, lleno };
    };
    const cuentas = [cuenta(c.izq, false), cuenta(c.der, true)];
    /* cada punto, en el primer nivel libre de su columna */
    const niveles = [], puntos = vals.map(v => {
      const x = X(v); let k = 0; while (niveles[k] != null && x - niveles[k] < c.r * 2 + .5) k++; niveles[k] = x;
      return pon('circle', { cx: x, cy: base - 4 - c.r - k * (c.r * 2 + .7), r: c.r - 1.2, class: c.lleno(v) ? 'si' : '' });
    });
    const aguja = c.reloj ? [pon('line', { class: 'pt-aguja', x1: 0, x2: 0, y1: 420, y2: base }), pon('text', { class: 'pt-reloj', x: 0, y: 404, 'text-anchor': 'middle' }, '')] : [];
    fig.appendChild(svg);
    const llega = vals.map((v, i) => c.reloj ? v / c.hasta * c.seg : i / vals.length * c.seg);
    const poner = s => {
      const ya = vals.filter((v, i) => llega[i] <= s + 1e-6);
      cuentas.forEach(q => { q.n.textContent = ya.filter(v => c.lleno(v) === q.lleno).length; });
      if (aguja[0]) { const h = Math.min(c.hasta, s / c.seg * c.hasta); aguja[1].textContent = Math.floor(h) + ' h'; aguja.forEach(n => n.setAttribute('transform', `translate(${X(h)} 0)`)); }
    };
    return (fig._pt = { c, puntos, llega, media, aguja, poner });
  };
  const dice = fig => fig.closest('section').querySelectorAll(fig.dataset.caso === 'parcial' ? '.ap-caso-1 .ap-resp > li' : '.ap-caso-2 .ap-resp > li');
  const vaciar = fig => { const p = armar(fig); gsap.set(dice(fig), { autoAlpha: 0 }); gsap.set(p.puntos, { opacity: 0, y: -46 }); gsap.set(p.aguja, { opacity: 0 }); p.poner(-1); if (p.aguja[0]) p.aguja[1].textContent = ''; };
  const caer = (fig, tl) => {
    const p = armar(fig), t0 = .7, s = { t: 0 };
    if (p.aguja.length) tl.to(p.aguja, { opacity: 1, duration: .2 }, t0);
    p.puntos.forEach((n, i) => { tl.to(n, { opacity: 1, duration: .12 }, t0 + p.llega[i]); tl.to(n, { y: 0, duration: .32, ease: 'power2.in' }, t0 + p.llega[i]); });
    tl.to(s, { t: p.c.seg, duration: p.c.seg, ease: 'none', onUpdate: () => p.poner(s.t), onComplete: () => p.poner(p.c.seg) }, t0 + .2);
    tl.to(dice(fig), { autoAlpha: 1, duration: .5 }, t0 + p.c.seg + .5);   /* la conclusión, cuando ya cayeron todos */
    if (p.aguja.length) tl.to(p.aguja, { opacity: 0, duration: .3 }, t0 + p.c.seg + .4);
  };
  M.diapositiva('apertura-d3', {
    entrada(el) { $$(el, '.ap-puntos').forEach(vaciar); gsap.set($$(el, '.ej-lamina'), { autoAlpha: 1 }); },
    pasos: {
      3(el, tl) { if (!M.leyendo) tl.to($$(el, '.ap-caso-1 .ej-lamina'), { autoAlpha: 0, duration: .4 }, 0); caer(el.querySelector('.ap-puntos-1'), tl); },
      4(el, tl) { if (!M.leyendo) tl.to($$(el, '.ap-caso-1, .ap-puntos-1'), { opacity: 0, duration: .35 }, 0); },
      5(el, tl) { if (!M.leyendo) tl.to($$(el, '.ap-caso-2 .ej-lamina'), { autoAlpha: 0, duration: .4 }, 0); caer(el.querySelector('.ap-puntos-2'), tl); }
    }
  });
})();
