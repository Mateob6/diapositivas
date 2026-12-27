/* 02-distancias.js: los datos de las dos rectas (D7 y D11), el dato que llega, lo que se releva a la izquierda, las cifras que
   viajan de la escena a la tabla (D8 y D10), el vaivén del deslizador y la tabla frente a cada recta (D11). */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D || !D.sueno) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  /* la persona 21 es la que llega: va al final de su grupo */
  D.distanciasRango = { normal: [...D.sueno.normal, D.sueno.atipico], parciales: D.sueno.parciales };
  D.distanciasSemanas = { normal: D.sueno.normal, parciales: D.sueno.parciales };

  /* el cuadro crece con sus viñetas: las que todavía no entran no guardan su lugar */
  const crece = (raiz, caja, p) => $$(raiz, caja + ' .def-caja li[data-paso]').forEach(li => li.classList.toggle('di-falta', +li.dataset.paso > p));

  /* ---------- D7 ---------- */
  M.diapositiva('distancias-d7', {
    entrada(el) {
      $(el, '.di-f-normal').classList.remove('di-tenue'); crece(el, '', 0);
      const fig = $(el, '#distancias-rango'), m = M.controlador(fig)?.medidas?.(), nota = $(el, '.di-aviso');
      if (!m) return;
      const k = fig.offsetWidth / m.ancho, [a, b] = D.sueno.dominio.split(' ').map(Number);
      nota.style.left = fig.offsetLeft + (m.x0 + (D.sueno.atipico - a) / (b - a) * (m.x1 - m.x0)) * k - 40 + 'px';
      nota.style.top = fig.offsetTop + m.grupos.normal.recta * k - 82 + 'px';
    },
    pasos: { 2(el, tl) {   /* las 40 respuestas, escritas y en desorden, caen cada una a su punto */
      const marcas = ['normal', 'parciales'].flatMap(g => $$(el, `#distancias-rango circle.marca.g-${g}`).slice(0, 20).map((c, i) => ({ el: c, v: D.sueno[g][i] })));
      M.numerosCaen(tl, $(el, '#distancias-numeros'), marcas.map(m => ({ el: m.el, texto: M.fmt(m.v, m.v % 1 ? 1 : 0) })), { figura: $(el, '#distancias-rango'), en: .3 });
    }, 6(el, tl) { tl.call(() => { $(el, '.di-f-normal').classList.add('di-tenue'); crece(el, '', 6); }, null, 0); } }
  });

  /* ---------- la secuencia ---------- */
  const sale = (sec, sel, tl) => tl.to($$(sec, sel), { autoAlpha: 0, duration: .35 }, 0);
  const vuelve = (sec, sel) => gsap.set($$(sec, sel), { autoAlpha: 1 });
  const foco = (sec, sel) => { $$(sec, '#distancias-d8 .di-foco').forEach(x => x.classList.remove('di-foco')); if (sel) $(sec, '#distancias-d8 ' + sel).classList.add('di-foco'); };
  const tenue = (sec, n) => $$(sec, '#distancias-medidas tbody tr').forEach((f, i) => f.classList.toggle('di-tenue', i < n));
  /* CONVERGER: cada cifra sale de su rótulo en la escena (los cinco primeros, en el orden de las personas) y llega a su celda */
  function viajan(sec, tabla, rotulo, tl) {
    const celdas = $$(sec, tabla + ' .di-viaja'), rot = $$(sec, '#distancias-escena text.' + rotulo).slice(0, celdas.length);
    gsap.set(celdas, { x: 0, y: 0 });
    if (M.instantaneo || rot.length < celdas.length) return;
    const k = document.getElementById('lienzo').getBoundingClientRect().width / 1920;
    celdas.forEach((c, i) => {
      const a = c.getBoundingClientRect(), b = rot[i].getBoundingClientRect();
      if (!b.width) return;
      tl.fromTo(c, { x: (b.left + b.width / 2 - a.left - a.width / 2) / k, y: (b.top + b.height / 2 - a.top - a.height / 2) / k }, { x: 0, y: 0, duration: 1, ease: 'power2.inOut' }, .1 + i * .12);
    });
  }
  /* D11: la tabla, con cada fila a la altura de su recta */
  function alinear(sec) {
    const fig = $(sec, '#distancias-bandas'), t = $(sec, '#distancias-semanas'), m = M.controlador(fig)?.medidas?.();
    if (!m || !fig.offsetWidth) return;
    const k = fig.offsetWidth / m.ancho, y = ['normal', 'parciales'].map(c => m.grupos[c].recta * k), alto = y[1] - y[0], cab = 54;
    $(t, 'thead tr').style.height = cab + 'px';
    $$(t, 'tbody tr').forEach(f => { f.style.height = alto + 'px'; });
    t.style.top = fig.offsetTop + y[0] - alto * .72 - cab + 'px';
  }
  /* D11: con el deslizador fuera de su lugar (1 = los datos reales), la cuenta y la frase de la DE = 3 bajan */
  const mandaPerilla = (sec, v) => $$(sec, '#distancias-d11 :is(.di-cuenta, .di-lee)').forEach(x => x.classList.toggle('di-tenue', Math.abs(v - 1) > .01));
  M.secuencia('distancias', {
    preparar(sec) { $(sec, '#distancias-separar').addEventListener('motor:perilla', e => mandaPerilla(sec, +e.detail.valor)); },
    momentos: {
      '1.0': sec => { vuelve(sec, '#distancias-d8 .di-a, #distancias-d8 .di-rel1'); foco(sec, ''); },
      '1.4': (sec, tl) => tl.call(() => foco(sec, '.di-neg'), null, 0),
      '1.5': (sec, tl) => tl.call(() => foco(sec, '.di-pos'), null, 0),
      '1.6': (sec, tl) => { sale(sec, '#distancias-d8 .di-a', tl); tl.call(() => foco(sec, ''), null, .4); viajan(sec, '#distancias-tabla', 'di3-dis', tl); },
      '1.8': (sec, tl) => sale(sec, '#distancias-d8 .di-rel1', tl),
      '2.0': sec => { vuelve(sec, '#distancias-d9 .di-frase'); tenue(sec, 0); },
      '2.2': (sec, tl) => sale(sec, '#distancias-d9 .di-frase', tl),
      '2.3': (sec, tl) => tl.call(() => tenue(sec, 1), null, 0),
      '2.4': (sec, tl) => tl.call(() => tenue(sec, 2), null, 0),
      '2.5': (sec, tl) => tl.call(() => tenue(sec, 0), null, 0),
      '3.0': sec => vuelve(sec, '#distancias-d10 .di-a, #distancias-d10 .di-b'),
      '3.4': (sec, tl) => { sale(sec, '#distancias-d10 .di-a', tl); viajan(sec, '#distancias-cuadrados', 'di3-area', tl); },
      '3.7': (sec, tl) => sale(sec, '#distancias-d10 .di-b', tl),
      '4.0': sec => { vuelve(sec, '#distancias-d11 .di-a'); mandaPerilla(sec, 1); crece(sec, '#distancias-d11', 0); alinear(sec); },
      '4.2': (sec, tl) => tl.call(() => crece(sec, '#distancias-d11', 2), null, 0),
      '4.3': (sec, tl) => tl.call(() => crece(sec, '#distancias-d11', 3), null, 0),
      '4.8': (sec, tl) => tl.call(() => crece(sec, '#distancias-d11', 8), null, 0),
      /* el deslizador se mueve solo una vez, de 3 a 0 y de vuelta; después queda libre */
      '4.5': (sec, tl) => {
        const p = M.perilla.de($(sec, '#distancias-separar')), v = { k: 1 }, pon = () => p.poner(v.k, { animar: false });
        if (!p || M.instantaneo) return;
        const solo = gsap.timeline().to(v, { k: 0, duration: 1.4, ease: 'power2.inOut', onUpdate: pon }, 0).to(v, { k: 1, duration: 1.4, ease: 'power2.inOut', onUpdate: pon }, 1.9);
        tl.add(solo, .9);
        p.el.addEventListener('pointerdown', () => solo.kill(), { once: true });   /* si el docente lo toma antes, manda la mano */
      },
      '4.6': (sec, tl) => sale(sec, '#distancias-d11 .di-a', tl)
    },
    reiniciar(sec) {
      vuelve(sec, '.di-a, .di-b, .di-frase, .di-rel1'); mandaPerilla(sec, 1); foco(sec, ''); tenue(sec, 0);
      gsap.set($$(sec, '.di-viaja'), { x: 0, y: 0 });
    }
  });
})();
