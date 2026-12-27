/* 02-medidas.js: las respuestas que se vuelven barras (moda), los números que bajan a la recta (mediana), las tarjetas a mano y la tabla y los
   hilos de los tres grupos. Los números que se vuelven puntos: Numeros, en clase.js. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];

  /* ---------- D7 · un panel por edad, con lo de Colombia y lo de España ---------- */
  D.medidasBarras = Object.fromEntries(D.jubilacion.edades.map(e => [`e${e.edad}`, [{ clave: 'co', valor: e.colombia }, { clave: 'es', valor: e.espana }]]));
  const ESPANA = D.jubilacion.edades.filter(e => e.espana).map(e => `e${e.edad}.es`).join(' ');
  const modas = (el, dos) => { gsap.set($$(el, '.me-una'), { opacity: dos ? 0 : 1 }); gsap.set($$(el, '.me-dos'), { opacity: dos ? 1 : 0 }); };
  /* el oyente del botón: solo responde a la mano; en el paso 5, lo mismo lo hace el estado de la figura */
  addEventListener('motor:perilla', ev => {
    if (ev.target.id !== 'medidas-boton' || !/^(mano|vuelta)$/.test(ev.detail.origen)) return;
    const el = ev.target.closest('.diapositiva'), fig = $(el, '#medidas-barras'), dos = ev.detail.valor === 'dos';
    if (fig.dataset.meVe === ev.detail.valor) return;
    fig.dataset.meVe = ev.detail.valor;
    const c = M.controlador(fig);
    if (c) c.aplicar(dos ? `entra=${ESPANA}; resalta=e55 e60` : `sale=${ESPANA}; resalta=e55`);
    modas(el, dos);
  });
  /* «Mo = 55 años» y «bimodal», junto al pico de 55; «Edad», al comienzo de los años */
  function ubicar7(el) {
    const caja = el.getBoundingClientRect(), k = caja.width / el.offsetWidth, fig = $(el, '#medidas-barras');
    const x = n => { const t = $$(fig, 'text.titulo-panel').find(q => q.textContent.trim() === String(n)); return t && t.getBoundingClientRect(); };
    const a = x(55), b = x(60), svg = $(fig, 'svg').getBoundingClientRect();
    if (!a || !b) return;
    const m = r => (r.left + r.width / 2 - caja.left) / k;
    $(el, '.me-rotulo.me-una').style.left = m(a) + 34 + 'px';
    const d2 = $(el, '.me-rotulo.me-dos'); d2.style.left = (m(a) + m(b)) / 2 - d2.offsetWidth / 2 + 'px';
    const alto = (svg.top - caja.top) / k;
    $(el, '.me-rotulo.me-una').style.top = alto + 132 + 'px'; d2.style.top = alto + 118 + 'px';
    $(el, '.me-edad').style.top = (a.top + a.height / 2 - caja.top) / k - 19 + 'px';
  }
  /* las 40 respuestas, primero escritas y en desorden; después cada una cae en la columna de su edad y las columnas se vuelven barras */
  const N = window.Numeros;
  function respuestas(el) {
    const caja = $(el, '#medidas-respuestas'); if (caja.childElementCount) return;
    const l = D.jubilacion.edades.flatMap(e => Array.from({ length: e.colombia }, () => e.edad)); let q = 7; const az = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(az() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; }
    l.forEach((v, i) => { const s = document.createElement('span'); s.textContent = v; s.dataset.x = 40 + (i % 10) * 96 + (az() - .5) * 44; s.dataset.y = 30 + Math.floor(i / 10) * 100 + (az() - .5) * 50; caja.appendChild(s); });
  }
  M.diapositiva('medidas-d7', {
    preparar: respuestas,
    entrada(el) { $(el, '#medidas-barras').dataset.meVe = 'una'; ubicar7(el); $$(el, '#medidas-respuestas > span').forEach(s => gsap.set(s, { x: +s.dataset.x, y: +s.dataset.y, scale: 1, opacity: M.leyendo ? 0 : 1 })); gsap.set($$(el, 'ul.me-una'), { opacity: 1 }); },
    pasos: {
      4(el, tl) {
        const caja = $(el, '#medidas-respuestas'), fig = $(el, '#medidas-barras'), k = el.getBoundingClientRect().width / el.offsetWidth, r0 = caja.getBoundingClientRect(), cuantos = {};
        const caja5 = v => $$(fig, 'text.titulo-panel').find(q => q.textContent.trim() === String(v)).getBoundingClientRect(), a = caja5(50), z = caja5(70), base = a.top, uni = 11.5, centro = v => a.left + a.width / 2 + (v - 50) / 20 * (z.left + z.width / 2 - a.left - a.width / 2);
        $$(caja, 'span').forEach((s, i) => {
          const v = s.textContent, n = cuantos[v] = (cuantos[v] || 0) + 1;
          const x = (centro(+v) - r0.left) / k - s.offsetWidth / 2, y = (base - r0.top) / k - 16 - uni * (n - .5) - s.offsetHeight / 2;
          tl.to(s, { x, y, scale: .42, duration: .8, ease: 'power2.in' }, .1 + i * .028);
        });
        tl.to($$(caja, 'span'), { opacity: 0, duration: .4 }, 2.2);
        if (!M.leyendo) tl.fromTo($$(el, '.me-edad'), { opacity: 0 }, { opacity: 1, duration: .4 }, 1.9);
        tl.fromTo($$(fig, 'svg'), { opacity: M.leyendo ? 1 : 0 }, { opacity: 1, duration: .5 }, 1.9);
      },
      6(el, tl) {
        tl.call(() => { $(el, '#medidas-barras').dataset.meVe = 'dos'; }, null, 0);
        if (!M.leyendo) tl.to($$(el, '.me-una'), { opacity: 0, duration: .3 }, 0);
      }
    }
  });

  /* ---------- Mediana · los números llegan en desorden, bajan ordenados a la recta y se van descartando por pares, de afuera hacia adentro ---------- */
  const AIRE = [[70, 120], [168, 44], [262, 150], [352, 60], [450, 128], [548, 40], [640, 142], [738, 66], [842, 124]];
  const mx = v => 30 + (v - 10) / 85 * 860, MY = 352;
  function recta8(el) {
    const fig = $(el, '#medidas-recta'); if (fig._r) return fig._r;
    const svg = N.pon(fig, 'svg', { viewBox: '0 0 920 490' }), p = (t, a, x) => N.pon(svg, t, a, x);
    p('line', { class: 'me-eje', x1: 10, x2: 910, y1: 384, y2: 384 });
    [20, 40, 60, 80].forEach(v => { p('line', { class: 'me-eje', x1: mx(v), x2: mx(v), y1: 384, y2: 394 }); p('text', { class: 'me-num', x: mx(v), y: 420 }, v); });
    p('text', { class: 'me-num me-titulo-eje', x: 460, y: 466 }, M.t('Minutos'));
    const raya = p('g', {}); N.pon(raya, 'line', { class: 'me-raya', x1: mx(35), x2: mx(35), y1: 190, y2: MY - 34 }); N.pon(raya, 'text', { class: 'me-mdn', x: mx(35), y: 164 }, 'Mdn = 35');
    const lado = (a, b, l1, l2) => { const g = p('g', {}), c = (mx(a) + mx(b)) / 2; N.pon(g, 'path', { class: 'me-llave', d: `M${mx(a) - 20} ${MY - 38}v-16H${mx(b) + 20}v16` }); [l1, l2].forEach((t, i) => N.pon(g, 'text', { class: 'me-mitad', x: c, y: MY - 118 + i * 38 }, M.t(t))); return g; };
    const lados = [lado(15, 30, '4 tardan', 'menos'), lado(40, 90, '4 tardan', 'más')];
    const d = D.desplazamiento, bolas = d.ordenadas.map(v => { const b = N.crear(svg, v, { r: 24, letra: 28, grande: 56 }); b.v = v; b.aire = AIRE[d.tarjetas.indexOf(v)]; return b; });
    bolas[4].g.classList.add('nu-centro');
    return (fig._r = { raya, lados, bolas });
  }
  M.diapositiva('medidas-d8', {
    preparar: recta8,
    entrada(el) { const r = recta8(el); r.bolas.forEach(b => N.suelto(b, ...b.aire)); gsap.set([r.raya, ...r.lados], { opacity: 0 }); r.bolas[4].g.classList.remove('nu-mediana'); },
    pasos: {
      4(el, tl) { recta8(el).bolas.forEach((b, i) => N.volar(tl, b, mx(b.v), MY, i * .32)); },
      5(el, tl) {
        const r = recta8(el), b = r.bolas;
        if (!M.leyendo) [0, 1, 2, 3].forEach(k => tl.to([b[k].g, b[8 - k].g], { opacity: .28, duration: .3 }, .1 + k * .5));
        tl.call(() => b[4].g.classList.add('nu-mediana'), null, 2.1); tl.to(b[4].c, { scale: 1.2, duration: .4, ease: 'back.out(2)' }, 2.1); tl.to(r.raya, { opacity: 1, duration: .4 }, 2.2);
      },
      6(el, tl) { const r = recta8(el); tl.to(r.bolas.map(b => b.g), { opacity: 1, duration: .4 }, 0); tl.to(r.lados, { opacity: 1, duration: .5 }, .2); }
    }
  });

  /* ---------- D9 · las tarjetas y los puestos, desde los datos (antes de que el motor construya los .arrastre) ---------- */
  const PASO = 164, d = D.desplazamiento, sec = document.getElementById('medidas-d9');
  if (sec) {
    const zonas = (id, n) => `<div class="zonas">${Array.from({ length: n }, (_, i) => `<div class="zona" id="${id}-${i + 1}" data-n="${i + 1}" style="left: ${i * PASO}px"></div>`).join('')}</div>`;
    const ficha = (v, i, zona) => `<p class="ficha" data-va="#${zona}" style="--i: ${i}">${v}</p>`;
    const botones = '<div class="botones-arrastre"></div>';
    $(sec, '#medidas-nueve').innerHTML = `<div class="bandeja">${d.tarjetas.map((v, i) => ficha(v, i, `medidas-p9-${d.ordenadas.indexOf(v) + 1}`)).join('')}</div>${zonas('medidas-p9', d.ordenadas.length)}${botones}`;
    $(sec, '#medidas-diez').innerHTML = `<div class="bandeja">${ficha(d.llega, d.ordenadas.length, `medidas-p10-${d.ordenadasPar.indexOf(d.llega) + 1}`)}</div>${zonas('medidas-p10', d.ordenadasPar.length)}${botones}`;
    $(sec, '#medidas-llegada').innerHTML = d.tarjetas.map((v, i) => `<span style="--i: ${i}">${v}</span>`).join('');
    $(sec, '#medidas-puestas').innerHTML = d.ordenadas.map(v => `<span data-valor="${v}" style="--i: ${d.ordenadasPar.indexOf(v)}">${v}</span>`).join('');
  }
  M.diapositiva('medidas-d9', {
    entrada(el) { gsap.set($$(el, '.me-ronda-9, .me-centro-9 > span'), { opacity: 1 }); gsap.set($$(el, '.me-ronda-10'), { opacity: 0 }); gsap.set($$(el, '.me-puestas > span, .me-n1, .me-n2'), { x: 0, y: 0 }); },
    pasos: {
      5(el, tl) {
        const corren = $$(el, '.me-puestas > span').filter(s => +s.dataset.valor > d.llega);
        tl.to($$(el, '.me-centro-9'), { opacity: 0, duration: .3 }, 0);
        tl.set($$(el, '.me-ronda-10'), { opacity: 1 }, .05).set($$(el, '.me-ronda-9'), { opacity: 0 }, .05);
        tl.fromTo(corren, { x: -PASO }, { x: 0, duration: .9, ease: 'power2.inOut', immediateRender: false }, .3);
      },
      7(el, tl) {   /* CONVERGER: las dos del centro bajan a la cuenta */
        const cta = $(el, '.me-cuenta'), y0 = 424 - cta.offsetTop - 10;
        $$(el, '.me-n1, .me-n2').forEach((s, k) => tl.fromTo(s, { x: 140 + (4 + k) * PASO + 30 - cta.offsetLeft - s.offsetLeft, y: y0 }, { x: 0, y: 0, duration: 1.1, ease: 'power2.inOut', immediateRender: false }, .1));
      }
    }
  });

  /* ---------- Media · la cuenta sigue a los cubos que mueve el curso ---------- */
  document.addEventListener('motor:balancin', ev => {
    const el = ev.target.closest('#medidas-media'); if (!el) return;
    const { valores: v, media, quieta } = ev.detail, n = x => M.fmt(x, Math.abs(x - Math.round(x)) < .005 ? 0 : 1), lado = q => v.map(x => q * (x - media)).filter(x => x > .001).sort((a, b) => b - a).map(n).join(' + ') || '0';
    $(el, '.me-suma').textContent = v.join(' + '); $(el, '.me-m').textContent = quieta || M.leyendo ? n(media) : '?'; $(el, '.me-dist').textContent = quieta || M.leyendo ? `${lado(-1)} = ${lado(1)}` : '?';
  });

  /* ---------- D10 · la tabla frente a cada recta, la nota y los hilos del último paso ---------- */
  M.diapositiva('medidas-d10', {
    preparar(el) {
      const fig = $(el, '#medidas-tres'), m = M.controlador(fig)?.medidas?.(), tabla = $(el, '#medidas-tabla');
      if (!m) return;
      const k = fig.offsetWidth / m.ancho, Y = Object.keys(D.memoria.valores).map(c => m.grupos[c].recta * k), paso = Y[1] - Y[0];
      const x = v => fig.offsetLeft + (m.x0 + (v - 4) / 20 * (m.x1 - m.x0)) * k, y = i => fig.offsetTop + Y[i];
      /* cada fila termina un poco bajo su recta */
      const cab = 48, bajo = .3 * paso;
      tabla.style.top = y(0) + bajo - paso - cab + 'px';
      $(tabla, 'thead tr').style.height = cab + 'px';
      $$(tabla, 'tbody tr').forEach(tr => { tr.style.height = paso + 'px'; });
      const nota = $(el, '.me-aqui'); nota.style.left = x(D.memoria.publicada.violentos) - 34 - nota.offsetWidth + 'px'; nota.style.top = y(0) + 14 + 'px';
      const svg = M.svg('svg', { class: 'me-hilos', 'aria-hidden': 'true', 'data-paso': '6' });
      const fin = y(2) + 40, hilo = (v, y0) => M.svg('line', { x1: x(v), x2: x(v), y1: y0, y2: fin }, svg);
      hilo((D.memoria.publicada.violentos + D.memoria.publicada.no_violentos) / 2, y(0) + 34);
      hilo(D.memoria.publicada.control, y(2) + 34);
      const vx = fig.offsetLeft, vy = y(0);
      svg.setAttribute('viewBox', `${vx} ${vy} ${fig.offsetWidth} ${fin - vy}`);
      Object.assign(svg.style, { left: vx + 'px', top: vy + 'px', width: fig.offsetWidth + 'px', height: fin - vy + 'px' });
      el.appendChild(svg);
    }
  });
})();
