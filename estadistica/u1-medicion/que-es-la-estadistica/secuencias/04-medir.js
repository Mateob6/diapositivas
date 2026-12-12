/* S4-medir: la fila de un participante en tres renglones (D16, GAP-local, con DATOS.experimento.filas[0]),
   la regla de Müller-Lyer que baja al segmento B (D15.3) y el recinto de «medir» que se apaga al entrar a D16. */
(() => {
  const M = window.Motor;
  if (!M) return;
  /* tres renglones (horas, secuencias, intentos), con el rótulo a la izquierda, para caber en la columna del ejemplo (980 px) */
  const CEL = 44, HUECO = 4, ALTO = 62, PASO_Y = 80, X0 = 296, ANCHO_H = 110, RX = 280;

  function fila(sec) {
    const svg = sec.querySelector('#medir-fila');
    const E = (window.DATOS || {}).experimento;
    if (!svg || !E || !E.filas || !E.filas.length) return;
    const f = E.filas[0];
    const celda = (g, x0, y0, w, v) => {
      const c = M.svg('g', { class: 'celda' }, g);
      M.svg('rect', { x: x0, y: y0, width: w, height: ALTO, rx: 4, class: 'f-casilla' }, c);
      const t = M.svg('text', { x: x0 + w / 2, y: y0 + ALTO / 2, class: 'm-txt f-valor' }, c);
      t.textContent = v;
    };
    const rotulo = (g, y0, s) => {
      const t = M.svg('text', { x: RX, y: y0 + ALTO / 2, class: 'm-txt f-rotulo fin' }, g);
      t.textContent = M.t(s);
    };
    const gH = svg.querySelector('.f-horas'), gS = svg.querySelector('.f-sec'), gT = svg.querySelector('.f-int');
    rotulo(gH, 0, 'horas de sueño');
    celda(gH, X0, 0, ANCHO_H, M.fmt(f.horas, 1));
    rotulo(gS, PASO_Y, 'secuencias de dígitos');
    f.s.forEach((v, i) => celda(gS, X0 + i * (CEL + HUECO), PASO_Y, CEL, String(v)));
    rotulo(gT, 2 * PASO_Y, 'intentos con la tira');
    f.t.forEach((v, i) => celda(gT, X0 + i * (CEL + HUECO), 2 * PASO_Y, CEL, String(v)));
    const tag = svg.querySelector('.m-tag');
    if (tag) tag.textContent = M.t(E.rotulo || 'Datos de ejemplo');
  }

  M.secuencia('medir', {
    preparar(sec) { fila(sec); },
    momentos: {
      /* D15.3 (COMPARAR): la regla baja del segmento A al B; las guías punteadas entran con su data-paso */
      '5.3': (sec, tl, at) => {
        const r = sec.querySelector('#medir-regla');
        if (r) tl.fromTo(r, { y: 0 }, { y: 220, duration: .9, ease: 'power2.inOut' }, at);
      },
      /* D16.0: el recinto de «medir» (CONTENER de D15.4) se apaga */
      '6.0': (sec, tl, at) => {
        tl.call(() => sec.querySelectorAll('.escenario [data-v-creado]').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
      }
    },
    reiniciar(sec) {
      const r = sec.querySelector('#medir-regla');
      if (r) gsap.set(r, { y: 0 });
    }
  });
})();
