/* 02-medidas.js: las barras y el botón de D7, las tarjetas de D9 y la tabla y los hilos de D10. */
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
  M.diapositiva('medidas-d7', {
    entrada(el) { $(el, '#medidas-barras').dataset.meVe = 'una'; ubicar7(el); },
    pasos: { 5(el, tl) {
      tl.call(() => { $(el, '#medidas-barras').dataset.meVe = 'dos'; }, null, 0);
      tl.to($$(el, '.me-una'), { opacity: 0, duration: .3 }, 0);
    } }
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
      const svg = M.svg('svg', { class: 'me-hilos', 'aria-hidden': 'true', 'data-paso': '7' });
      const fin = y(2) + 40, hilo = (v, y0) => M.svg('line', { x1: x(v), x2: x(v), y1: y0, y2: fin }, svg);
      hilo((D.memoria.publicada.violentos + D.memoria.publicada.no_violentos) / 2, y(0) + 34);
      hilo(D.memoria.publicada.control, y(2) + 34);
      const vx = fig.offsetLeft, vy = y(0);
      svg.setAttribute('viewBox', `${vx} ${vy} ${fig.offsetWidth} ${fin - vy}`);
      Object.assign(svg.style, { left: vx + 'px', top: vy + 'px', width: fig.offsetWidth + 'px', height: fin - vy + 'px' });
      el.appendChild(svg);
    },
    pasos: { 3(el, tl) { tl.to($(el, '#medidas-estudio'), { opacity: 0, duration: .35 }, 0); } }   /* el estudio deja su lugar a las rectas */
  });
})();
