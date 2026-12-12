/* S2-puntos (la consigna, las rondas, las manos, lo que respondimos y la definición). GAP-local:
   1. Las cinco rondas sobre el campo 3D: cada una cae, queda DATOS.puntos.exposicion segundos y se oculta dentro de la
      línea de tiempo de su paso. En la lectura (PDF y celular) la ronda 5 se queda a la vista.
   2. En vivo el registro arranca vacío: el ejemplo (DATOS.puntos.ejemplo.manos, con «Datos de ejemplo») solo se le da
      en la lectura (PDF, ?imprimir y celular), para que el PDF no salga vacío.
   3. Los aciertos de cada ronda son las manos del lado correcto (DATOS.puntos.rondas) y el porcentaje, aciertos sobre el
      total de manos de la ronda (cuando ya están los dos lados). Salen del registro; al escribir, las barras van
      animadas a su valor nuevo (no saltan).
   4. La pila (barras y registro; las cuentas reales salieron el 11 dic) se mueve entre diapositivas y un marco guía la mirada sobre ella. */
(() => {
  const M = window.Motor, D = window.DATOS.puntos;
  const LADO = { izquierda: 'izq', derecha: 'der' }, C = D.rondas.map(r => LADO[r.correcta]);
  const AT = () => (M.lectura || M.leyendo) ? 1 : .6;
  const $ = (sec, s) => sec.querySelector(s), $$ = (sec, s) => [...sec.querySelectorAll(s)];

  /* 3 · la fila «Acertaron» y las barras. El porcentaje existe cuando la ronda tiene las manos de los dos lados */
  const porcentajes = E => C.map((lado, j) => {
    const a = E.izq[j], b = E.der[j];
    return a == null || b == null || a + b <= 0 ? null : 100 * E[lado][j] / (a + b);
  });
  /* las barras van a sus valores: al instante (al reconstruir, en la lectura o si todavía no entraron) o, cuando el
     docente escribe con las barras a la vista, creciendo desde lo que se ve (datos en vivo, interpolados) */
  const visto = new WeakMap(), enCurso = new WeakMap();
  const llevar = (fig, p, animar) => {
    const c = fig && M.controlador(fig);
    if (!c) return;
    const de = visto.get(fig) || p.map(() => null), tw = enCurso.get(fig);
    if (tw) tw.kill();
    if (!animar || M.instantaneo || M.lectura || M.leyendo || !c.calculo().visibles.length) { visto.set(fig, p); c.valores(p); return; }
    const o = { t: 0 };
    enCurso.set(fig, gsap.to(o, { t: 1, duration: .8, ease: 'power2.out', onUpdate() {
      const v = p.map((b, j) => (b == null ? null : (de[j] || 0) + (b - (de[j] || 0)) * o.t));
      visto.set(fig, v); c.valores(v);
    } }));
  };
  M.registro.calcular('#puntos-registro', 'ok', E => C.map((lado, j) => E[lado][j]));
  M.registro.escuchar('#puntos-registro', d => {
    const fig = d.registro.closest('section.secuencia').querySelector('#puntos-acierto');
    llevar(fig, porcentajes(d.efectivos), d.origen !== 'inicio' && d.origen !== 'calculo');
  });
  const sincronizar = sec => {
    const r = M.registro.de($(sec, '#puntos-registro')) || M.registro.de('#puntos-registro');
    if (r) llevar($(sec, '#puntos-acierto'), porcentajes(r.efectivos()), false);
  };

  /* 4 · la caja de unos elementos de la pila, en px de la pila (sirve con la pila movida o la clase a otra escala) */
  const caja = (sec, sel, m = 8) => {
    const pila = $(sec, '#puntos-pila'), p = pila.getBoundingClientRect(), k = (p.width / pila.offsetWidth) || 1;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    $$(sec, sel).forEach(e => { const r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
      x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); });
    if (x0 === Infinity) return { left: 0, top: 0, width: 0, height: 0 };
    return { left: (x0 - p.left) / k - m, top: (y0 - p.top) / k - m, width: (x1 - x0) / k + 2 * m, height: (y1 - y0) / k + 2 * m };
  };
  /* el marco va a la caja de «sel» (aparece si no estaba); sin «sel», se va */
  const marco = (sec, tl, at, cual, sel, m, otro) => {
    const el = $(sec, '#puntos-marco-' + cual);
    if (!sel) { tl.to(el, { opacity: 0, duration: .3 }, at); return tl.set(el, { visibility: 'hidden' }, at + .3); }
    /* visible con «inherit», para que no se vea desde otra diapositiva */
    /* sin nada que rodear (las barras sin datos), rodea «otro» */
    const b = () => { const q = caja(sec, sel, m); return otro && q.height < 90 ? caja(sec, otro, m) : q; }, visto = el.style.visibility === 'inherit';
    if (!visto) tl.set(el, { visibility: 'inherit', opacity: 0, left: () => b().left, top: () => b().top, width: () => b().width, height: () => b().height }, at);
    tl.to(el, { left: () => b().left, top: () => b().top, width: () => b().width, height: () => b().height, opacity: 1, duration: visto ? .6 : .35 }, at);
  };
  const MANOS = '#puntos-registro tr.f-izq td, #puntos-registro tr.f-der td';
  const BARRAS = '#puntos-acierto rect.barra, #puntos-acierto text.cifra-barra';

  /* dónde va la pila: en «Las manos», el registro grande y centrado en la caja del escenario (1640 × 815); en «Lo que
     respondimos», arriba a la izquierda y a escala 1; en la definición, un poco más abajo */
  const GRANDE = 1.7;
  const lugarManos = sec => {
    const reg = $(sec, '#puntos-registro');
    return { x: (1640 - GRANDE * reg.offsetWidth) / 2 - GRANDE * reg.offsetLeft, y: Math.max(0, (815 - GRANDE * reg.offsetHeight) / 2 - 60) - GRANDE * reg.offsetTop };
  };
  const verbos = sec => $$(sec, '#puntos-def .puntos-def > li');

  M.secuencia('puntos', {
    preparar(sec) {
      const n = D.rondas.length;
      /* el ejemplo, solo en la lectura */
      if (M.leyendo) $(sec, '#puntos-registro').dataset.ejemplo = 'DATOS.puntos.ejemplo.manos';
      $(sec, '#puntos-campo').dataset.estados = D.rondas.map((r, i) =>
        'caer=tanda ' + (i + 1) + (M.leyendo && i === n - 1 ? '' : '; exponer=' + D.exposicion)).join(' | ');
    },
    momentos: {
      '2.0': (sec, tl, at) => { tl.set($(sec, '#puntos-campo'), { display: 'block' }, at); },
      '3.0': (sec, tl, at) => {
        tl.set($(sec, '#puntos-campo'), { display: 'none' }, at + .5);
        tl.set($(sec, '#puntos-pila'), { transformOrigin: '0 0', scale: GRANDE, x: () => lugarManos(sec).x, y: () => lugarManos(sec).y }, at);
      },
      '4.0': (sec, tl, at) => {
        tl.call(sincronizar, [sec], at);
        tl.to($(sec, '#puntos-pila'), { x: 0, y: 0, scale: 1, duration: .9, ease: 'power2.inOut' }, at);
      },
      '5.0': (sec, tl, at) => {
        tl.call(sincronizar, [sec], at);
        tl.to($(sec, '#puntos-adivinar'), { '--p-ref': 0, duration: .3 }, at);
        tl.to($(sec, '#puntos-pila'), { x: 0, y: 30, duration: .6 }, at);
      },
      '5.2': (sec, tl, at) => { marco(sec, tl, at + .3, 'a', MANOS, 4); },
      '5.3': (sec, tl, at) => {
        tl.to(verbos(sec)[2], { '--p-at': AT(), duration: .4 }, at);
        marco(sec, tl, at, 'a', '#puntos-registro tr.f-izq th, #puntos-registro tr.f-der th', 0);
        marco(sec, tl, at, 'b', '#puntos-registro thead th.col', 0);
      },
      '5.4': (sec, tl, at) => {
        tl.to(verbos(sec)[3], { '--p-at': AT(), duration: .4 }, at);
        marco(sec, tl, at, 'a', null); marco(sec, tl, at, 'b', null);
      },
      '5.5': (sec, tl, at) => {
        tl.to(verbos(sec)[4], { '--p-at': AT(), duration: .4 }, at);
        marco(sec, tl, at + .2, 'a', BARRAS, 12, '#puntos-acierto svg');
      },
      '4.3': (sec, tl, at) => {
        /* «adivinar», bajo la marca del 50 %, a la izquierda del eje. La posición sale de la disposición (offset*) y de
           las coordenadas del SVG, no de cajas en pantalla: la entrada de las barras las corre unos px */
        const el = $(sec, '#puntos-adivinar'), fig = $(sec, '#puntos-acierto');
        const b = () => {
          const svg = fig.querySelector('svg'), ln = svg.querySelector('.linea-referencia'), m = ln.parentNode.getCTM();
          const k = svg.viewBox.baseVal.width ? svg.clientWidth / svg.viewBox.baseVal.width : 1;
          return { left: fig.offsetLeft + k * (Math.min(ln.x1.baseVal.value, ln.x2.baseVal.value) * m.a + m.e),
            top: fig.offsetTop + k * (ln.y1.baseVal.value * m.d + m.f) };
        };
        tl.set(el, { visibility: 'inherit', opacity: 0, left: () => Math.round(b().left - 14 - el.offsetWidth), top: () => Math.round(b().top + 16) }, at);
        tl.to(el, { opacity: 1, '--p-ref': 1, duration: .4 }, at + .3);   // Gemini: la línea del 50 % entra resaltada
      },
      '5.6': (sec, tl, at) => {
        tl.to($(sec, '#puntos-adivinar'), { '--p-ref': 1, duration: .4 }, at);
        tl.to(verbos(sec)[5], { '--p-at': AT(), duration: .4 }, at);
        marco(sec, tl, at, 'a', null);
      },
      '5.7': (sec, tl, at) => {
        tl.to(verbos(sec).slice(0, -1), { '--p-at': AT(), duration: .4 }, at);   // Gemini: lo anterior baja al 60 %
        tl.to(verbos(sec).slice(-1), { '--p-at': 1, duration: .4 }, at);
        tl.to($(sec, '#puntos-adivinar'), { '--p-ref': 0, duration: .4 }, at);
      }
    },
    reiniciar(sec) {
      gsap.set($(sec, '#puntos-pila'), { clearProps: 'transform,transformOrigin,x,y,scale' });
      gsap.set($$(sec, '.puntos-marco'), { clearProps: 'left,top,width,height,opacity,visibility' });
      gsap.set($(sec, '#puntos-campo'), { clearProps: 'display' });
      gsap.set($(sec, '#puntos-adivinar'), { clearProps: 'left,top,opacity,visibility,--p-ref' });
      gsap.set(verbos(sec), { clearProps: '--p-at' });
    }
  });
})();
